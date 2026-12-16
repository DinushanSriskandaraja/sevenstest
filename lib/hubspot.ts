export interface HubSpotLeadInput {
  source: string;
  pageUri?: string;
  fullName: string;
  businessName?: string;
  email?: string;
  phone?: string;
  country?: string;
  service: string;
  budget?: string;
  timeline?: string;
  description?: string;
  submittedAt: string;
}

export type HubSpotSyncResult =
  | {
      ok: true;
      confirmed: true;
      contactId: string;
      action: "created" | "updated";
    }
  | { ok: false; skipped: true; reason: "not_configured" }
  | { ok: false; skipped: false; status: number; error: string };

export type HubSpotConnectionStatus =
  | { ok: true; connected: true }
  | { ok: false; connected: false; status: number; reason: string };

interface HubSpotObjectResponse {
  id?: string;
}

interface HubSpotSearchResponse {
  total?: number;
  results?: Array<{ id?: string }>;
}

interface HubSpotErrorPayload {
  status?: string;
  message?: string;
  category?: string;
}

const DEFAULT_HUBSPOT_BASE_URL = "https://api.hubapi.com";
const REQUEST_TIMEOUT_MS = 20_000;
const MAX_TRANSIENT_ATTEMPTS = 3;
const RETRY_BASE_DELAY_MS = 800;
const PLACEHOLDER_EMAIL = "whatsapp-lead@sevenssolutions.com";

function isMeaningfulValue(value?: string): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/^not provided\b/i.test(trimmed)) return false;
  return true;
}

function splitFullName(fullName: string): {
  firstname: string;
  lastname: string;
} {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstname: "", lastname: "" };
  }
  if (parts.length === 1) {
    return { firstname: parts[0], lastname: "" };
  }
  return {
    firstname: parts[0],
    lastname: parts.slice(1).join(" "),
  };
}

function formatEnquiryMessage(lead: HubSpotLeadInput): string {
  const lines: string[] = [`Service Requested: ${lead.service}`];

  if (isMeaningfulValue(lead.budget)) {
    lines.push(`Estimated Budget: ${lead.budget}`);
  }
  if (isMeaningfulValue(lead.timeline)) {
    lines.push(`Target Timeline: ${lead.timeline}`);
  }
  if (isMeaningfulValue(lead.description)) {
    lines.push(`Project Details: ${lead.description}`);
  }

  lines.push(`Form Source: ${lead.source}`);
  if (isMeaningfulValue(lead.pageUri)) {
    lines.push(`Page: ${lead.pageUri}`);
  }
  lines.push(`Submitted At: ${lead.submittedAt}`);

  return lines.join("\n");
}

function buildContactProperties(
  lead: HubSpotLeadInput,
  options: { includeExtended: boolean; isCreate: boolean }
): Record<string, string> {
  const props: Record<string, string> = {};
  const { firstname, lastname } = splitFullName(lead.fullName);

  if (
    isMeaningfulValue(lead.email) &&
    lead.email.toLowerCase() !== PLACEHOLDER_EMAIL
  ) {
    props.email = lead.email.toLowerCase();
  }

  if (firstname) props.firstname = firstname;
  if (lastname) props.lastname = lastname;
  if (isMeaningfulValue(lead.phone)) props.phone = lead.phone;
  if (isMeaningfulValue(lead.businessName)) props.company = lead.businessName;
  if (isMeaningfulValue(lead.country)) props.country = lead.country;

  if (options.includeExtended) {
    props.message = formatEnquiryMessage(lead);

    if (options.isCreate) {
      props.lifecyclestage = "lead";
    }

    const propService = process.env.HUBSPOT_PROP_SERVICE?.trim();
    const propBudget = process.env.HUBSPOT_PROP_BUDGET?.trim();
    const propTimeline = process.env.HUBSPOT_PROP_TIMELINE?.trim();
    const propSource = process.env.HUBSPOT_PROP_SOURCE?.trim();

    if (propService && isMeaningfulValue(lead.service)) {
      props[propService] = lead.service;
    }
    if (propBudget && isMeaningfulValue(lead.budget)) {
      props[propBudget] = lead.budget;
    }
    if (propTimeline && isMeaningfulValue(lead.timeline)) {
      props[propTimeline] = lead.timeline;
    }
    if (propSource && isMeaningfulValue(lead.source)) {
      props[propSource] = lead.source;
    }
  }

  return props;
}

function extractExistingIdFromConflict(message?: string): string | null {
  if (!message) return null;
  const match = message.match(/Existing ID:\s*(\d+)/i);
  return match?.[1] ?? null;
}

function isTransientStatus(status: number): boolean {
  return status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function hubspotFetchWithRetry(
  path: string,
  accessToken: string,
  init: RequestInit
): Promise<Response> {
  const baseUrl = (
    process.env.HUBSPOT_API_BASE_URL || DEFAULT_HUBSPOT_BASE_URL
  ).replace(/\/$/, "");

  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_TRANSIENT_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(`${baseUrl}${path}`, {
        ...init,
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(init.headers || {}),
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!isTransientStatus(response.status) || attempt === MAX_TRANSIENT_ATTEMPTS) {
        return response;
      }
    } catch (err) {
      lastError = err;
      if (attempt === MAX_TRANSIENT_ATTEMPTS) {
        throw err;
      }
    }

    await sleep(RETRY_BASE_DELAY_MS * attempt);
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Failed to reach HubSpot CRM API.");
}

async function parseJsonSafe<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Confirms that a Contact record with `contactId` is readable and persisted in HubSpot.
 * If the token lacks `contacts.read` (403), accepts the confirmed write ID from the 200/201 mutation response.
 */
async function confirmContactPersisted(
  contactId: string,
  accessToken: string
): Promise<boolean> {
  const checkRes = await hubspotFetchWithRetry(
    `/crm/v3/objects/contacts/${encodeURIComponent(contactId)}?properties=email,firstname,phone`,
    accessToken,
    { method: "GET" }
  );

  if (checkRes.ok) {
    const record = await parseJsonSafe<HubSpotObjectResponse>(checkRes);
    return Boolean(record?.id);
  }

  // Write succeeded with a valid ID, token only had write scope
  if (checkRes.status === 403) {
    return true;
  }

  return false;
}

export function isHubSpotConfigured(): boolean {
  return Boolean(process.env.HUBSPOT_ACCESS_TOKEN?.trim());
}

/**
 * Verifies live connectivity and authentication against HubSpot CRM v3 Contacts endpoint.
 */
export async function verifyHubSpotConnection(): Promise<HubSpotConnectionStatus> {
  const accessToken = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    return {
      ok: false,
      connected: false,
      status: 503,
      reason: "HUBSPOT_ACCESS_TOKEN is not set in environment variables.",
    };
  }

  try {
    const res = await hubspotFetchWithRetry(
      "/crm/v3/objects/contacts?limit=1",
      accessToken,
      { method: "GET" }
    );

    if (res.ok) {
      return { ok: true, connected: true };
    }

    const errBody = await parseJsonSafe<HubSpotErrorPayload>(res);
    return {
      ok: false,
      connected: false,
      status: res.status,
      reason: errBody?.category || `HubSpot responded with status ${res.status}`,
    };
  } catch {
    return {
      ok: false,
      connected: false,
      status: 502,
      reason: "Unable to reach HubSpot CRM API.",
    };
  }
}

/**
 * Creates or updates a Contact in HubSpot CRM v3 and waits for explicit HubSpot confirmation
 * (valid Contact ID returned and verified) before resolving.
 */
export async function syncContactToHubSpot(
  lead: HubSpotLeadInput
): Promise<HubSpotSyncResult> {
  const accessToken = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    return { ok: false, skipped: true, reason: "not_configured" };
  }

  const hasValidEmail =
    isMeaningfulValue(lead.email) &&
    lead.email.toLowerCase() !== PLACEHOLDER_EMAIL;

  try {
    // Phone-only leads (e.g., WhatsApp number submitted in HeroQuickBar without an email)
    if (!hasValidEmail && isMeaningfulValue(lead.phone)) {
      const searchRes = await hubspotFetchWithRetry(
        "/crm/v3/objects/contacts/search",
        accessToken,
        {
          method: "POST",
          body: JSON.stringify({
            filterGroups: [
              {
                filters: [
                  {
                    propertyName: "phone",
                    operator: "EQ",
                    value: lead.phone,
                  },
                ],
              },
            ],
            limit: 1,
          }),
        }
      );

      if (searchRes.ok) {
        const searchData = await parseJsonSafe<HubSpotSearchResponse>(searchRes);
        const existingId = searchData?.results?.[0]?.id;
        if (existingId) {
          return await patchContact(
            `/crm/v3/objects/contacts/${encodeURIComponent(existingId)}`,
            lead,
            accessToken
          );
        }
      }
    }

    // Attempt to create the Contact first
    const createProps = buildContactProperties(lead, {
      includeExtended: true,
      isCreate: true,
    });

    let createRes = await hubspotFetchWithRetry(
      "/crm/v3/objects/contacts",
      accessToken,
      {
        method: "POST",
        body: JSON.stringify({ properties: createProps }),
      }
    );

    // Retry once with core guaranteed Contact properties if portal rejected an optional/custom property
    if (createRes.status === 400) {
      const coreCreateProps = buildContactProperties(lead, {
        includeExtended: false,
        isCreate: false,
      });
      createRes = await hubspotFetchWithRetry(
        "/crm/v3/objects/contacts",
        accessToken,
        {
          method: "POST",
          body: JSON.stringify({ properties: coreCreateProps }),
        }
      );
    }

    if (createRes.ok) {
      const created = await parseJsonSafe<HubSpotObjectResponse>(createRes);
      const contactId = created?.id?.trim();

      if (!contactId) {
        return {
          ok: false,
          skipped: false,
          status: 502,
          error: "HubSpot did not return a confirmed Contact ID.",
        };
      }

      const confirmed = await confirmContactPersisted(contactId, accessToken);
      if (!confirmed) {
        return {
          ok: false,
          skipped: false,
          status: 502,
          error: "HubSpot did not confirm the newly created Contact record.",
        };
      }

      return {
        ok: true,
        confirmed: true,
        contactId,
        action: "created",
      };
    }

    // Contact with this email already exists -> update existing Contact
    if (createRes.status === 409 && hasValidEmail && lead.email) {
      const errBody = await parseJsonSafe<HubSpotErrorPayload>(createRes);
      const existingId = extractExistingIdFromConflict(errBody?.message);
      const patchPath = existingId
        ? `/crm/v3/objects/contacts/${encodeURIComponent(existingId)}`
        : `/crm/v3/objects/contacts/${encodeURIComponent(
            lead.email.toLowerCase()
          )}?idProperty=email`;

      return await patchContact(patchPath, lead, accessToken);
    }

    const errBody = await parseJsonSafe<HubSpotErrorPayload>(createRes);
    console.error("[HubSpot Sync Error]", {
      status: createRes.status,
      category: errBody?.category || "UNKNOWN",
    });

    return {
      ok: false,
      skipped: false,
      status: createRes.status,
      error: errBody?.category || `HubSpot responded with ${createRes.status}`,
    };
  } catch (err) {
    console.error("[HubSpot Network Error]", {
      name: err instanceof Error ? err.name : "UnknownError",
    });
    return {
      ok: false,
      skipped: false,
      status: 502,
      error: "Failed to reach HubSpot CRM API.",
    };
  }
}

async function patchContact(
  patchPath: string,
  lead: HubSpotLeadInput,
  accessToken: string
): Promise<HubSpotSyncResult> {
  const updateProps = buildContactProperties(lead, {
    includeExtended: true,
    isCreate: false,
  });

  if (patchPath.includes("idProperty=email")) {
    delete updateProps.email;
  }

  let patchRes = await hubspotFetchWithRetry(patchPath, accessToken, {
    method: "PATCH",
    body: JSON.stringify({ properties: updateProps }),
  });

  if (patchRes.status === 400) {
    const coreUpdateProps = buildContactProperties(lead, {
      includeExtended: false,
      isCreate: false,
    });
    if (patchPath.includes("idProperty=email")) {
      delete coreUpdateProps.email;
    }

    patchRes = await hubspotFetchWithRetry(patchPath, accessToken, {
      method: "PATCH",
      body: JSON.stringify({ properties: coreUpdateProps }),
    });
  }

  if (patchRes.ok) {
    const updated = await parseJsonSafe<HubSpotObjectResponse>(patchRes);
    const contactId = updated?.id?.trim();

    if (!contactId) {
      return {
        ok: false,
        skipped: false,
        status: 502,
        error: "HubSpot did not return a confirmed Contact ID on update.",
      };
    }

    const confirmed = await confirmContactPersisted(contactId, accessToken);
    if (!confirmed) {
      return {
        ok: false,
        skipped: false,
        status: 502,
        error: "HubSpot did not confirm the updated Contact record.",
      };
    }

    return {
      ok: true,
      confirmed: true,
      contactId,
      action: "updated",
    };
  }

  const errBody = await parseJsonSafe<HubSpotErrorPayload>(patchRes);
  console.error("[HubSpot Update Error]", {
    status: patchRes.status,
    category: errBody?.category || "UNKNOWN",
  });

  return {
    ok: false,
    skipped: false,
    status: patchRes.status,
    error: errBody?.category || `HubSpot update failed with ${patchRes.status}`,
  };
}
