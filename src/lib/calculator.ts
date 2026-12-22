export const PERIODS = {
  month: { label: "Month", days: 30 },
  quarter: { label: "Quarter", days: 90 },
  year: { label: "Year", days: 365 },
} as const;

export type Period = keyof typeof PERIODS;

export type CalculatorInput = {
  rooms: number;
  /** Average daily rate in INR. */
  adr: number;
  /** Percentages are 0 to 100. */
  occupancy: number;
  /** Share of room revenue booked through OTAs. */
  otaShare: number;
  commission: number;
  /** Share of current OTA revenue that would move to direct bookings. */
  directShift: number;
  period: Period;
};

export type CalculatorResult = {
  availableNights: number;
  occupiedNights: number;
  grossRevenue: number;
  revPar: number;
  directRevenue: number;
  otaRevenue: number;
  otaCommission: number;
  otaNet: number;
  commissionSaved: number;
};

/** `slider` is the usual upper end of the slider. Larger values, up to `max`, can be typed. */
export const LIMITS = {
  rooms: { min: 1, max: 2000, slider: 300, step: 1, decimals: 0 },
  adr: { min: 100, max: 200000, slider: 25000, step: 100, decimals: 0 },
  occupancy: { min: 0, max: 100, slider: 100, step: 1, decimals: 1 },
  otaShare: { min: 0, max: 100, slider: 100, step: 1, decimals: 1 },
  commission: { min: 0, max: 50, slider: 40, step: 1, decimals: 1 },
  directShift: { min: 0, max: 100, slider: 100, step: 1, decimals: 1 },
} as const;

export type NumericField = keyof typeof LIMITS;

export const DEFAULTS: CalculatorInput = {
  rooms: 40,
  adr: 3500,
  occupancy: 65,
  otaShare: 60,
  commission: 18,
  directShift: 20,
  period: "month",
};

const entry = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 });
export const formatEntry = (value: number) => entry.format(value);

export function clampField(field: NumericField, value: number): number {
  const { min, max } = LIMITS[field];
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export type Entry = { value: number; problem?: undefined } | { value: number | null; problem: string };

/** Reads what a visitor typed. An out-of-range number comes back with the nearest allowed value and an explanation. */
export function readEntry(field: NumericField, raw: string): Entry {
  const { min, max, decimals } = LIMITS[field];
  const cleaned = raw.replace(/[\s,₹%]/g, "");
  if (cleaned === "") return { value: null, problem: `Enter a number from ${formatEntry(min)} to ${formatEntry(max)}.` };
  if (!/^\d+\.?\d*$|^\.\d+$/.test(cleaned)) return { value: null, problem: "Use numbers only." };
  const value = Number(cleaned);
  if (value < min || value > max) {
    return { value: clampField(field, value), problem: `Enter a number from ${formatEntry(min)} to ${formatEntry(max)}.` };
  }
  if ((cleaned.split(".")[1] ?? "").length > decimals) {
    return { value: null, problem: decimals === 0 ? "Enter a whole number." : "Use one decimal place at most." };
  }
  return { value };
}

export function calculate(input: CalculatorInput): CalculatorResult {
  const availableNights = input.rooms * PERIODS[input.period].days;
  const occupiedNights = availableNights * (input.occupancy / 100);
  const grossRevenue = occupiedNights * input.adr;
  const otaRevenue = grossRevenue * (input.otaShare / 100);
  const otaCommission = otaRevenue * (input.commission / 100);

  return {
    availableNights,
    occupiedNights,
    grossRevenue,
    revPar: input.adr * (input.occupancy / 100),
    directRevenue: grossRevenue - otaRevenue,
    otaRevenue,
    otaCommission,
    otaNet: otaRevenue - otaCommission,
    commissionSaved: otaCommission * (input.directShift / 100),
  };
}

/** Whole-rupee parts that always add up to the gross figure shown above them. */
export function roundedSplit(r: CalculatorResult) {
  const gross = Math.round(r.grossRevenue);
  const ota = Math.round(r.otaRevenue);
  const commission = Math.round(r.otaCommission);
  return { gross, direct: gross - ota, otaNet: ota - commission, commission };
}
