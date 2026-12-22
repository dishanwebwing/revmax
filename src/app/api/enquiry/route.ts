import { NextResponse } from "next/server";
import { findPropertyType, findService, validateEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";

const DEDUPE_MS = 10 * 60 * 1000;
/** Per-process guard against double clicks and retries. The receiving system should also dedupe on submissionId. */
const delivered = new Map<string, number>();
const inFlight = new Map<string, Promise<boolean>>();

async function deliver(url: string, payload: unknown): Promise<boolean> {
  const token = process.env.ENQUIRY_WEBHOOK_TOKEN;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 8_000) {
    return NextResponse.json({ error: "too_large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Hidden field that people never see. Automated posts tend to fill it in.
  if (typeof body.website === "string" && body.website !== "") {
    return NextResponse.json({ error: "rejected" }, { status: 400 });
  }

  const { data, errors } = validateEnquiry(body);
  if (Object.keys(errors).length > 0) return NextResponse.json({ error: "invalid", errors }, { status: 422 });

  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) {
    console.error("ENQUIRY_WEBHOOK_URL is not set, so the enquiry was not delivered.");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }

  const id =
    typeof body.submissionId === "string" && /^[\w-]{8,64}$/.test(body.submissionId)
      ? body.submissionId
      : crypto.randomUUID();

  const now = Date.now();
  for (const [key, time] of delivered) if (now - time > DEDUPE_MS) delivered.delete(key);
  if (delivered.has(id)) return NextResponse.json({ ok: true });

  let job = inFlight.get(id);
  if (!job) {
    job = deliver(url, {
      // Unchanged since the first version, so existing receivers keep working. `service` says what was asked for.
      type: "free-revenue-snapshot",
      submissionId: id,
      submittedAt: new Date(now).toISOString(),
      ...data,
      service: findService(data.service)?.label,
      serviceId: data.service,
      propertyType: findPropertyType(data.propertyType)?.label ?? "",
    }).finally(() => inFlight.delete(id));
    inFlight.set(id, job);
  }

  if (!(await job)) return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  delivered.set(id, now);
  return NextResponse.json({ ok: true });
}
