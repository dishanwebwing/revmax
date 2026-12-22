"use client";

import { RotateCcw } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { calculate, clampField, DEFAULTS, LIMITS, PERIODS, type NumericField, type Period } from "@/lib/calculator";
import { formatINR, formatNumber } from "@/lib/format";
import s from "./Calculator.module.css";

const FIELDS: { name: NumericField; label: string; hint: string; prefix?: string; suffix?: string }[] = [
  { name: "rooms", label: "Number of rooms", hint: "Rooms you can sell on a normal night." },
  { name: "adr", label: "Average daily room rate", hint: "Average price of a sold room, before commission.", prefix: "₹" },
  { name: "occupancy", label: "Occupancy", hint: "Share of available rooms that you sell.", suffix: "%" },
  { name: "otaShare", label: "OTA bookings", hint: "Share of room revenue that comes through OTAs.", suffix: "%" },
  { name: "commission", label: "Average OTA commission", hint: "What OTAs keep from each booking.", suffix: "%" },
  { name: "directShift", label: "Shift to direct booking", hint: "Share of your OTA bookings that would book direct instead.", suffix: "%" },
];

type FieldProps = (typeof FIELDS)[number] & { value: number; onChange: (value: number) => void };

function Field({ name, label, hint, prefix, suffix, value, onChange }: FieldProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const { min, max, step } = LIMITS[name];
  return (
    <div className={s.field}>
      <div className={s.fieldTop}>
        <div>
          <label htmlFor={id}>{label}</label>
          <p id={`${id}-hint`} className={s.hint}>{hint}</p>
        </div>
        <div className={s.value}>
          {prefix && <span aria-hidden="true">{prefix}</span>}
          <input
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            style={{ "--w": `${(draft ?? formatNumber(value)).length + 0.4}ch` } as CSSProperties}
            aria-describedby={`${id}-hint`}
            value={draft ?? formatNumber(value)}
            onFocus={(e) => {
              setDraft(String(value));
              const input = e.currentTarget;
              requestAnimationFrame(() => input.select());
            }}
            onChange={(e) => {
              const digits = e.target.value.replace(/[^\d]/g, "").slice(0, 6);
              setDraft(digits);
              const next = Number(digits);
              if (digits !== "" && next >= min && next <= max) onChange(next);
            }}
            onBlur={() => {
              if (draft) onChange(clampField(name, Number(draft)));
              setDraft(null);
            }}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          />
          {suffix && <span aria-hidden="true">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        className={s.range}
        aria-label={`${label} slider`}
        aria-valuetext={`${prefix ?? ""}${formatNumber(value)}${suffix ?? ""}`}
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export function Calculator() {
  const [input, setInput] = useState(DEFAULTS);
  const r = calculate(input);
  const period = PERIODS[input.period];
  const share = (value: number) => (r.grossRevenue > 0 ? (value / r.grossRevenue) * 100 : 0);

  const split = [
    { label: "Direct bookings", value: r.directRevenue, color: "#c1ff3e" },
    { label: "OTA, after commission", value: r.otaNet, color: "#82ad28" },
    { label: "OTA commission", value: r.otaCommission, color: "#dde3e3" },
  ];

  return (
    <section id="revenue-calculator" className={`section on-dark ${s.calc}`}>
      <div className="wrap">
        <div className={s.head}>
          <h2 className="h-section" data-reveal>
            What do OTA bookings
            <br className="hidden sm:block" /> really cost you?
          </h2>
          <p className="muted" data-reveal>
            Start with these example figures and change them to match your hotel. Nothing you enter leaves this page.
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
              <button type="button" className={s.reset} onClick={() => setInput(DEFAULTS)}>
                <RotateCcw size={18} aria-hidden="true" /> Reset
              </button>
            </div>
            {FIELDS.map((field) => (
              <Field key={field.name} {...field} value={input[field.name]} onChange={(value) => setInput((prev) => ({ ...prev, [field.name]: value }))} />
            ))}
          </form>

          <div className={s.out}>
            <h3 className="text-[1.0625rem] font-semibold">Gross room revenue over {period.days} days</h3>
            <output className={s.big} data-testid="gross">{formatINR(r.grossRevenue)}</output>

            <div className={s.bar} aria-hidden="true">
              {split.map((part) => part.value > 0 && <span key={part.label} style={{ flexGrow: part.value, background: part.color }} />)}
            </div>
            <dl className={s.key}>
              {split.map((part) => (
                <div key={part.label}>
                  <i style={{ background: part.color }} aria-hidden="true" />
                  <dt>{part.label}</dt>
                  <dd>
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
                <dt>Revenue per available room</dt>
                <dd data-testid="revpar">{formatINR(r.revPar)}</dd>
              </div>
            </dl>

            <div className={s.saving}>
              <h3 className="text-[1.0625rem] font-semibold">Estimated commission saved</h3>
              <strong data-testid="saved">{formatINR(r.commissionSaved)}</strong>
              <p>
                If {input.directShift}% of your OTA bookings came direct at the same rate. This is an estimate and does not include the
                cost of winning those bookings, so it is not a promised profit.
              </p>
              <a href="#snapshot" className="btn btn-dark">
                Get free revenue snapshot <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
