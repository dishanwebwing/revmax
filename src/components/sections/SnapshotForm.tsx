"use client";

import { ChevronDown, CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { EMPTY_ENQUIRY, ROOM_COUNTS, validateEnquiry, type EnquiryErrors, type EnquiryFields } from "@/lib/enquiry";
import { SITE } from "@/lib/site";
import s from "./Snapshot.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

const INPUTS: { name: keyof EnquiryFields; label: string; autoComplete: string; type?: string; full?: boolean; inputMode?: "tel" }[] = [
  { name: "fullName", label: "Full name", autoComplete: "name", full: true },
  { name: "hotelName", label: "Hotel name", autoComplete: "organization" },
  { name: "location", label: "Town or city", autoComplete: "address-level2" },
];

export function SnapshotForm() {
  const [values, setValues] = useState<EnquiryFields>(EMPTY_ENQUIRY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const busy = useRef(false);
  /** Kept across retries so the server can recognise a repeat of the same enquiry. */
  const submissionId = useRef<string | null>(null);

  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  const set = (name: keyof EnquiryFields, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    submissionId.current = null;
  };

  const showErrors = (next: EnquiryErrors) => {
    setErrors(next);
    const order: (keyof EnquiryFields)[] = ["fullName", "hotelName", "location", "roomCount", "mobile"];
    const first = order.find((name) => next[name]);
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

  if (status === "sent") {
    return (
      <div className={`${s.form} ${s.done}`} ref={done} tabIndex={-1} role="status">
        <CircleCheck size={52} strokeWidth={1.5} className="text-lime" aria-hidden="true" />
        <h3 className="h-sub">Your request has been sent.</h3>
        <p className="muted">
          We will contact you on {values.mobile} about {values.hotelName}. If you would rather talk now, call{" "}
          <a className="whitespace-nowrap text-white underline underline-offset-4" href={SITE.phoneHref}>{SITE.phone}</a>.
        </p>
      </div>
    );
  }

  const describe = (name: keyof EnquiryFields) => ({
    name,
    id: `enquiry-${name}`,
    value: values[name],
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
  });
  const error = (name: keyof EnquiryFields) =>
    errors[name] && <p id={`enquiry-${name}-error`} className={s.error}>{errors[name]}</p>;

  return (
    <form ref={form} className={s.form} onSubmit={submit} noValidate aria-labelledby="enquiry-title">
      <h3 id="enquiry-title" className="h-sub">Apply for your free snapshot</h3>
      <div className={s.fields}>
        {INPUTS.map((input) => (
          <div key={input.name} className={`${s.field} ${input.full ? s.full : ""}`}>
            <label htmlFor={`enquiry-${input.name}`}>{input.label}</label>
            <input {...describe(input.name)} type="text" autoComplete={input.autoComplete} onChange={(e) => set(input.name, e.target.value)} />
            {error(input.name)}
          </div>
        ))}
        <div className={s.field}>
          <label htmlFor="enquiry-roomCount">Room count</label>
          <div className={s.selectWrap}>
            <select {...describe("roomCount")} onChange={(e) => set("roomCount", e.target.value)}>
              <option value="">Select</option>
              {ROOM_COUNTS.map((count) => <option key={count}>{count}</option>)}
            </select>
            <ChevronDown size={22} aria-hidden="true" />
          </div>
          {error("roomCount")}
        </div>
        <div className={s.field}>
          <label htmlFor="enquiry-mobile">Mobile or WhatsApp</label>
          <input {...describe("mobile")} type="tel" inputMode="tel" autoComplete="tel" onChange={(e) => set("mobile", e.target.value)} />
          {error("mobile")}
        </div>
      </div>
      <div className={s.trap} aria-hidden="true">
        <label>Website<input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {status === "failed" && (
        <div className={s.alert} role="alert">
          We could not send your request, so we have not received it. Your answers are still here. Try again, or call{" "}
          <a href={SITE.phoneHref}>{SITE.phone}</a>.
        </div>
      )}

      <button type="submit" className={`btn btn-lime ${s.submit}`} disabled={status === "sending"}>
        {status === "sending" ? "Sending" : status === "failed" ? "Try again" : "Get free revenue snapshot"}
        {status === "sending" ? <LoaderCircle size={20} className={s.spin} aria-hidden="true" /> : <Arrow />}
      </button>
      <p className={s.note}>We use these details to contact you about your snapshot.</p>
    </form>
  );
}
