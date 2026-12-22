"use client";

import { ChevronDown, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ENQUIRY_EVENT, type EnquiryRequest } from "@/components/EnquiryLink";
import { Arrow } from "@/components/ui/Arrow";
import {
  EMPTY_ENQUIRY, ENQUIRY_SERVICES, enquiryHeading, findPropertyType, findService, PROPERTY_TYPES, ROOM_COUNTS, validateEnquiry,
  type EnquiryErrors, type EnquiryFields, type EnquiryService,
} from "@/lib/enquiry";
import { SITE } from "@/lib/site";
import s from "./Snapshot.module.css";

type Status = "idle" | "sending" | "sent" | "failed";
type Name = keyof EnquiryFields;

const ORDER: Name[] = ["fullName", "hotelName", "location", "roomCount", "mobile", "propertyType", "service"];

/** Typed details stay in memory while the visitor moves between pages. They are never written to storage. */
let draft: Partial<EnquiryFields> = {};

export function SnapshotForm({ initialService, headingLevel }: { initialService: EnquiryService; headingLevel: 2 | 3 }) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  const [values, setValues] = useState<EnquiryFields>(() => ({ ...EMPTY_ENQUIRY, ...draft, service: initialService }));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const busy = useRef(false);
  /** Kept across retries so the server can recognise a repeat of the same enquiry. */
  const submissionId = useRef<string | null>(null);

  useEffect(() => {
    if (status === "sent") done.current?.focus({ preventScroll: true });
  }, [status]);

  useEffect(() => {
    const apply = ({ service, property }: EnquiryRequest) => {
      if (busy.current) return;
      submissionId.current = null;
      setStatus("idle");
      setErrors((prev) => ({ ...prev, service: undefined, propertyType: undefined }));
      setValues((prev) => {
        const next = { ...prev };
        if (findPropertyType(property)) next.propertyType = property!;
        if (findService(service)) next.service = service!;
        // "Explore resort solutions" is broader than one service, but must not undo a service already chosen.
        else if (property && prev.service === "free-revenue-snapshot") next.service = "general-consultation";
        return next;
      });
    };
    const fromUrl = () => {
      const params = new URLSearchParams(location.search);
      const request = { service: params.get("service") ?? undefined, property: params.get("property") ?? undefined };
      if (request.service || request.property) apply(request);
    };
    const onRequest = (event: Event) => apply((event as CustomEvent<EnquiryRequest>).detail);

    // Runs right after the page becomes interactive. Waiting for a frame here could lose text typed in between.
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      // On a slow connection someone can start typing before the scripts arrive. Keep what they typed.
      const early: Partial<EnquiryFields> = {};
      for (const name of ORDER) {
        const field = form.current?.elements.namedItem(name);
        if (name !== "service" && (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) && field.value) early[name] = field.value;
      }
      draft = { ...draft, ...early };
      setValues((prev) => ({ ...prev, ...early }));
      fromUrl();
    });
    window.addEventListener(ENQUIRY_EVENT, onRequest);
    window.addEventListener("popstate", fromUrl);
    return () => {
      active = false;
      window.removeEventListener(ENQUIRY_EVENT, onRequest);
      window.removeEventListener("popstate", fromUrl);
    };
  }, []);

  const set = (name: Name, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (name !== "service") draft = { ...draft, [name]: value };
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    submissionId.current = null;
  };

  const showErrors = (next: EnquiryErrors) => {
    setErrors(next);
    const first = ORDER.find((name) => next[name]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy.current) return;
    const result = validateEnquiry(values);
    if (Object.keys(result.errors).length > 0) {
      setStatus("idle");
      showErrors(result.errors);
      return;
    }

    busy.current = true;
    submissionId.current ??= "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, submissionId: submissionId.current, website: trap.current?.value ?? "" }),
      });
      const body: { ok?: boolean; errors?: EnquiryErrors } = await response.json().catch(() => ({}));
      if (response.ok && body.ok) {
        setStatus("sent");
        draft = {};
      } else if (response.status === 422 && body.errors) {
        setStatus("idle");
        showErrors(body.errors);
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      busy.current = false;
    }
  }

  const isSnapshot = values.service === "free-revenue-snapshot";

  if (status === "sent") {
    return (
      <div id="enquiry" className={`${s.form} ${s.done}`} role="status">
        <CircleCheck size={52} strokeWidth={1.5} className="text-lime" aria-hidden="true" />
        <Title ref={done} tabIndex={-1} data-enquiry-heading className="h-sub">Thank you. Your enquiry has been sent.</Title>
        <p className="muted">
          We will contact you on {values.mobile} about {findService(values.service)?.label} for {values.hotelName}. If you would prefer to
          speak now, please call <a className="whitespace-nowrap text-white underline underline-offset-4" href={SITE.phoneHref}>{SITE.phone}</a>.
        </p>
      </div>
    );
  }

  const describe = (name: Name) => ({
    name,
    id: `enquiry-${name}`,
    value: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
  });

  const field = (name: Name, label: ReactNode, control: ReactNode, full = false) => (
    <div className={`${s.field} ${full ? s.full : ""}`}>
      <label htmlFor={`enquiry-${name}`}>{label}</label>
      {control}
      {errors[name] && <p id={`enquiry-${name}-error`} className={s.error}>{errors[name]}</p>}
    </div>
  );
  const select = (name: Name, options: ReactNode, required = true) => (
    <div className={s.selectWrap}>
      <select {...describe(name)} required={required} onChange={(e) => set(name, e.target.value)}>{options}</select>
      <ChevronDown size={20} aria-hidden="true" />
    </div>
  );

  return (
    <form id="enquiry" ref={form} className={s.form} onSubmit={submit} noValidate aria-labelledby="enquiry-title">
      <Title id="enquiry-title" tabIndex={-1} data-enquiry-heading className={s.title}>
        {enquiryHeading(values.service, values.propertyType)}
      </Title>
      <div className={s.fields}>
        {field("fullName", "Full name", <input {...describe("fullName")} required type="text" autoComplete="name" autoCapitalize="words" onChange={(e) => set("fullName", e.target.value)} />)}
        {field("hotelName", "Hotel name", <input {...describe("hotelName")} required type="text" autoComplete="organization" autoCapitalize="words" onChange={(e) => set("hotelName", e.target.value)} />)}
        {field("location", "Town or city", <input {...describe("location")} required type="text" autoComplete="address-level2" autoCapitalize="words" onChange={(e) => set("location", e.target.value)} />)}
        {field("roomCount", "Number of rooms", select("roomCount", <>
          <option value="">Select</option>
          {ROOM_COUNTS.map((count) => <option key={count}>{count}</option>)}
        </>))}
        {field("mobile", "Mobile number", <input {...describe("mobile")} required type="tel" inputMode="tel" autoComplete="tel" onChange={(e) => set("mobile", e.target.value)} />)}
        {field("propertyType", <>Property type <span className={s.optional}>(optional)</span></>, select("propertyType", <>
          <option value="">Select</option>
          {PROPERTY_TYPES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
        </>, false))}
        {field("service", "Service interested in", select("service",
          ENQUIRY_SERVICES.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)), true)}
      </div>
      <div className={s.trap} aria-hidden="true">
        <label>Website<input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {status === "failed" && (
        <div className={s.alert} role="alert">
          We could not send your enquiry, so we have not received it. Your details are still here. Please try again or call{" "}
          <a href={SITE.phoneHref}>{SITE.phone}</a>.
        </div>
      )}

      <button type="submit" className={`btn btn-lime ${s.submit}`} disabled={status === "sending"}>
        {status === "sending" ? "Sending" : status === "failed" ? "Try again" : isSnapshot ? "Get your free snapshot" : "Send enquiry"}
        {status === "sending" ? <LoaderCircle size={20} className={s.spin} aria-hidden="true" /> : <Arrow />}
      </button>
      <span className="sr-only" role="status">{status === "sending" ? "Sending your enquiry." : ""}</span>
      <p className={s.note}>
        We use these details to contact you about your enquiry. <Link href="/privacy/">Privacy information</Link>
      </p>
      <noscript>
        <p className={s.alert}>This form needs JavaScript. Please call {SITE.phone} instead.</p>
      </noscript>
    </form>
  );
}
