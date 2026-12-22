"use client";

import { ChevronDown, RotateCcw } from "lucide-react";
import { useEffect, useId, useState, type CSSProperties } from "react";
import { EnquiryLink } from "@/components/EnquiryLink";
import { Arrow } from "@/components/ui/Arrow";
import { calculate, DEFAULTS, formatEntry, LIMITS, PERIODS, readEntry, roundedSplit, type NumericField, type Period } from "@/lib/calculator";
import { formatINR, formatNumber } from "@/lib/format";
import s from "./Calculator.module.css";

const FIELDS: { name: NumericField; label: string; hint: string; prefix?: string; suffix?: string }[] = [
  { name: "rooms", label: "Number of rooms", hint: "Rooms available for sale each night." },
  { name: "adr", label: "Average daily rate (ADR)", hint: "Average price of each room sold, before commission.", prefix: "₹" },
  { name: "occupancy", label: "Occupancy", hint: "Percentage of available rooms sold.", suffix: "%" },
  { name: "otaShare", label: "OTA share of room revenue", hint: "Revenue booked through online travel agencies.", suffix: "%" },
  { name: "commission", label: "Average OTA commission", hint: "Percentage retained by OTAs from each booking.", suffix: "%" },
  { name: "directShift", label: "Share of OTA revenue shifting to direct bookings", hint: "The change you would like to test.", suffix: "%" },
];

/** Large totals shrink to fit their card instead of overflowing it. */
const fit = (text: string) => ({ "--len": text.length }) as CSSProperties;

type FieldProps = (typeof FIELDS)[number] & { value: number; onChange: (value: number) => void };

function Field({ name, label, hint, prefix = "", suffix = "", value, onChange }: FieldProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const { min, max, step, slider } = LIMITS[name];
  const show = (n: number) => `${prefix}${formatEntry(n)}${suffix}`;
  // A typed value can be larger than the usual slider range, so the slider grows to meet it.
  const top = Math.max(slider, value);

  const commit = () => {
    if (draft === null) return;
    const entry = readEntry(name, draft);
    if (entry.problem !== undefined) {
      if (entry.value === null) setNote(`${entry.problem} We kept ${show(value)}.`);
      else {
        onChange(entry.value);
        setNote(`Values from ${show(min)} to ${show(max)} are supported. We used ${show(entry.value)}.`);
      }
    }
    setDraft(null);
  };

  return (
    <div className={s.field}>
      <div className={s.fieldTop}>
        <div>
          <label htmlFor={id}>{label}</label>
          <p id={`${id}-hint`} className={s.hint}>
            {hint}
            <span className="sr-only"> From {show(min)} to {show(max)}.</span>
          </p>
        </div>
        <div className={s.value}>
          {prefix && <span aria-hidden="true">{prefix}</span>}
          <input
            id={id}
            type="text"
            inputMode={LIMITS[name].decimals ? "decimal" : "numeric"}
            autoComplete="off"
            maxLength={12}
            style={{ "--w": `${(draft ?? formatEntry(value)).length + 0.4}ch` } as CSSProperties}
            aria-describedby={`${id}-hint ${id}-note`}
            aria-invalid={draft !== null && note ? true : undefined}
            value={draft ?? formatEntry(value)}
            onFocus={(e) => {
              setNote("");
              e.currentTarget.select();
            }}
            onMouseDown={(e) => {
              // The first click selects the whole number, as a tab does. Later clicks place the caret normally.
              if (document.activeElement === e.currentTarget) return;
              e.preventDefault();
              e.currentTarget.focus();
            }}
            onChange={(e) => {
              setDraft(e.target.value);
              const entry = readEntry(name, e.target.value);
              setNote(entry.problem ?? "");
              if (entry.problem === undefined) onChange(entry.value);
            }}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          />
          {suffix && <span aria-hidden="true">{suffix}</span>}
        </div>
      </div>
      <p id={`${id}-note`} className={s.fieldNote} role="status">{note}</p>
      <input
        type="range"
        className={s.range}
        aria-label={`${label} slider`}
        aria-valuetext={show(value)}
        min={min}
        max={top}
        step={step}
        value={value}
        style={{ "--fill": `${((value - min) / (top - min)) * 100}%` } as CSSProperties}
        onChange={(e) => {
          setNote("");
          onChange(Number(e.target.value));
        }}
      />
    </div>
  );
}

/** Tells screen readers the new totals once, after the visitor pauses. */
function Announcement({ text }: { text: string }) {
  const [spoken, setSpoken] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setSpoken((prev) => (prev === "" ? " " : text)), 900);
    return () => clearTimeout(timer);
  }, [text]);
  return <p className="sr-only" role="status">{spoken}</p>;
}

export function Calculator() {
  const [input, setInput] = useState(DEFAULTS);
  const [resets, setResets] = useState(0);
  const r = calculate(input);
  const parts = roundedSplit(r);
  const period = PERIODS[input.period];
  const share = (value: number) => (parts.gross > 0 ? (value / parts.gross) * 100 : 0);
  const gross = formatINR(parts.gross);
  const saved = formatINR(r.commissionSaved);

  const split = [
    { label: "Direct bookings", value: parts.direct, color: "#c1ff3e" },
    { label: "OTA revenue after commission", value: parts.otaNet, color: "#82ad28" },
    { label: "OTA commission", value: parts.commission, color: "#dde3e3" },
  ];

  return (
    <section id="revenue-calculator" className={`section on-dark ${s.calc}`} data-hides-bar>
      <div className="wrap">
        <div className={s.head}>
          <h2 className="h-section" data-reveal>
            What do OTA bookings
            <br className="hidden sm:block" /> really cost you?
          </h2>
          <p className="muted" data-reveal>
            Begin with these example figures, then adjust them to match your hotel. Your figures stay in your browser.
          </p>
        </div>

        <div className={s.grid}>
          <form onSubmit={(e) => e.preventDefault()} aria-label="Hotel figures">
            <div className={s.topRow}>
              <fieldset className={s.segment}>
                <legend className="sr-only">Calculation period</legend>
                {(Object.keys(PERIODS) as Period[]).map((key) => (
                  <label key={key}>
                    <input type="radio" name="period" value={key} checked={input.period === key} onChange={() => setInput({ ...input, period: key })} />
                    <span>{PERIODS[key].label}</span>
                  </label>
                ))}
              </fieldset>
              <button
                type="button"
                className={s.reset}
                onClick={() => {
                  setInput(DEFAULTS);
                  setResets(resets + 1);
                }}
              >
                <RotateCcw size={18} aria-hidden="true" /> Reset
              </button>
            </div>
            {FIELDS.map((field) => (
              <Field
                key={`${field.name}-${resets}`}
                {...field}
                value={input[field.name]}
                onChange={(value) => setInput((prev) => ({ ...prev, [field.name]: value }))}
              />
            ))}
          </form>

          <div className={s.out}>
            <Announcement text={`Gross room revenue ${gross} over ${period.days} days. Estimated commission savings ${saved}.`} />
            <div className={s.fit}>
              <h3 className="text-[1.0625rem] font-semibold">Gross room revenue over {period.days} days</h3>
              <strong className={s.big} style={fit(gross)} data-testid="gross">{gross}</strong>
            </div>

            <div className={s.bar} aria-hidden="true">
              {split.map((part) => part.value > 0 && <span key={part.label} style={{ flexGrow: part.value, background: part.color }} />)}
            </div>
            <dl className={s.key}>
              {split.map((part) => (
                <div key={part.label}>
                  <dt><i style={{ background: part.color }} aria-hidden="true" />{part.label}</dt>
                  <dd data-testid={part.label === "OTA commission" ? "commission" : undefined}>
                    <span className={s.pct}>{share(part.value).toFixed(1)}%</span>
                    {formatINR(part.value)}
                  </dd>
                </div>
              ))}
            </dl>

            <dl className={s.facts}>
              <div>
                <dt>Occupied room nights</dt>
                <dd data-testid="nights">{formatNumber(r.occupiedNights)}</dd>
              </div>
              <div>
                <dt>RevPAR (revenue per available room)</dt>
                <dd data-testid="revpar">{formatINR(r.revPar)}</dd>
              </div>
            </dl>

            <div className={s.saving}>
              <div className={s.fit}>
                <h3 className="text-[1.0625rem] font-semibold">Estimated commission savings</h3>
                <strong style={fit(saved)} data-testid="saved">{saved}</strong>
              </div>
              <p>
                If {formatEntry(input.directShift)}% of your OTA revenue moved to direct bookings. This estimate is not guaranteed profit.
              </p>
              <details className={s.basis}>
                <summary>How we calculate this <ChevronDown size={20} aria-hidden="true" /></summary>
                <ul>
                  <li>A month is 30 days, a quarter is 90 days and a year is 365 days.</li>
                  <li>Average room rates remain unchanged.</li>
                  <li>The cost of attracting direct bookings is not included.</li>
                  <li>Occupied room nights are rooms × days × occupancy. Multiplying them by ADR gives gross room revenue.</li>
                  <li>Savings are OTA commission × the share moving to direct bookings.</li>
                </ul>
              </details>
              <EnquiryLink service="ota-management" className="btn btn-dark">
                Review booking channels <Arrow />
              </EnquiryLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
