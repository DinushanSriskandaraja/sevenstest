import { NextResponse, connection } from "next/server";
import {
  syncContactToHubSpot,
  verifyHubSpotConnection,
} from "@/lib/hubspot";

interface ContactPayload {
  fullName?: unknown;
  businessName?: unknown;
  email?: unknown;
  phone?: unknown;
  country?: unknown;
  service?: unknown;
  budget?: unknown;
  timeline?: unknown;
  description?: unknown;
  consent?: unknown;
  website?: unknown; // Honeypot
  source?: unknown;
  pageUri?: unknown;
}

const QUICK_FORM_SOURCES = new Set([
  "hero",
  "hero_lead_form",
  "hero_quick_bar",
  "quick_lead_banner",
]);

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = ipHits.get(ip);
  if (!record || now > record.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  record.count += 1;
  return false;
}

function asTrimmedString(val: unknown, maxLen = 500): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

/**
 * Connection health check (`GET /api/contact`): verifies live HubSpot CRM v3 connectivity.
 */
export async function GET(request: Request) {
  await connection();
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(`health:${ip}`)) {
    return NextResponse.json(
      { ok: false, hubspotConnected: false, error: "Too many requests." },
      { status: 429 }
    );
  }

  const status = await verifyHubSpotConnection();
  if (!status.ok) {
    return NextResponse.json(
      {
        ok: false,
        hubspotConnected: false,
        error: status.reason,
      },
      { status: status.status }
    );
  }

  return NextResponse.json({
    ok: true,
    hubspotConnected: true,
  });
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many requests. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently accept to avoid tipping off automated bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, hubspotConfirmed: true });
    }

    const rawSource = asTrimmedString(body.source, 60);
    const isQuickForm = QUICK_FORM_SOURCES.has(rawSource);
    const normalizedSource =
      rawSource === "hero"
        ? "home_hero_quick_form"
        : rawSource || "contact_page_form";

    const fullName = asTrimmedString(body.fullName, 120);
    const businessName = asTrimmedString(body.businessName, 150);
    const email = asTrimmedString(body.email, 160);
    const phone = asTrimmedString(body.phone, 40);
    const country = asTrimmedString(body.country, 80);
    const service = asTrimmedString(body.service, 80);
    const budget = asTrimmedString(body.budget, 100);
    const timeline = asTrimmedString(body.timeline, 100);
    const description = asTrimmedString(body.description, 3000);
    const pageUri = asTrimmedString(body.pageUri, 300);
    const consent = body.consent === true;

    if (!fullName || !service) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (
      !isQuickForm &&
      (!businessName ||
        !email ||
        !phone ||
        !country ||
        !budget ||
        !timeline ||
        !description)
    ) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const hasEmail = email.length > 0;
    const hasPhone = phone.length >= 5 && !/^not provided\b/i.test(phone);

    if (hasEmail && !emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!hasEmail && !(isQuickForm && hasPhone)) {
      return NextResponse.json(
        {
          ok: false,
          error: isQuickForm
            ? "Please provide a valid email address or phone/WhatsApp number."
            : "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please confirm consent to process your enquiry details.",
        },
        { status: 400 }
      );
    }

    const submittedAt = new Date().toISOString();

    const leadData = {
      source: normalizedSource,
      pageUri: pageUri || undefined,
      fullName,
      businessName: businessName || undefined,
      email: hasEmail ? email : undefined,
      phone: hasPhone ? phone : undefined,
      country: country || undefined,
      service,
      budget: budget || undefined,
      timeline: timeline || undefined,
      description: description || undefined,
      submittedAt,
    };

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    // Wait until HubSpot explicitly confirms the Contact creation/update (plus optional secondary webhook)
    const [hubspotResult] = await Promise.all([
      syncContactToHubSpot(leadData),
      webhookUrl
        ? fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(leadData),
            signal: AbortSignal.timeout(10_000),
          }).catch(() => null)
        : Promise.resolve(null),
    ]);

    if (!hubspotResult.ok) {
      if (hubspotResult.skipped) {
        return NextResponse.json(
          {
            ok: false,
            hubspotConfirmed: false,
            error:
              "CRM connection is not configured on the server. Please contact us via email or WhatsApp.",
          },
          { status: 503 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          hubspotConfirmed: false,
          error:
            "Unable to confirm your enquiry with our CRM right now. Please try again or reach us via WhatsApp or email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      hubspotConfirmed: true,
      contactId: hubspotResult.contactId,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request format." },
      { status: 400 }
    );
  }
}
