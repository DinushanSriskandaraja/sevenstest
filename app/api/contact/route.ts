import { NextResponse } from "next/server";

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
}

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

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently accept to avoid tipping off automated bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const isQuickForm = body.source === "hero";
    const notGiven = "Not provided (quick form)";

    const fullName = asTrimmedString(body.fullName, 120);
    const businessName =
      asTrimmedString(body.businessName, 150) || (isQuickForm ? notGiven : "");
    const email = asTrimmedString(body.email, 160);
    const phone = asTrimmedString(body.phone, 40);
    const country =
      asTrimmedString(body.country, 80) || (isQuickForm ? notGiven : "");
    const service = asTrimmedString(body.service, 80);
    const budget =
      asTrimmedString(body.budget, 100) || (isQuickForm ? notGiven : "");
    const timeline =
      asTrimmedString(body.timeline, 100) || (isQuickForm ? notGiven : "");
    const description =
      asTrimmedString(body.description, 3000) || (isQuickForm ? notGiven : "");
    const consent = body.consent === true;

    if (
      !fullName ||
      !businessName ||
      !email ||
      !phone ||
      !country ||
      !service ||
      !budget ||
      !timeline ||
      !description
    ) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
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

    const submission = {
      source: isQuickForm ? "home_hero_quick_form" : "contact_page_form",
      fullName,
      businessName,
      email,
      phone,
      country,
      service,
      budget,
      timeline,
      description,
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Unable to deliver your enquiry right now. Please email or WhatsApp us directly.",
          },
          { status: 502 }
        );
      }
    } else {
      console.info("[Contact Enquiry]", {
        service: submission.service,
        country: submission.country,
        submittedAt: submission.submittedAt,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request format." },
      { status: 400 }
    );
  }
}
