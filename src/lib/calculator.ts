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
  /** Share of current OTA bookings that would move to direct. */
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

export const LIMITS = {
  rooms: { min: 1, max: 300, step: 1 },
  adr: { min: 500, max: 25000, step: 100 },
  occupancy: { min: 0, max: 100, step: 1 },
  otaShare: { min: 0, max: 100, step: 1 },
  commission: { min: 0, max: 40, step: 1 },
  directShift: { min: 0, max: 100, step: 1 },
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

export function clampField(field: NumericField, value: number): number {
  const { min, max } = LIMITS[field];
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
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
    revPar: availableNights > 0 ? grossRevenue / availableNights : 0,
    directRevenue: grossRevenue - otaRevenue,
    otaRevenue,
    otaCommission,
    otaNet: otaRevenue - otaCommission,
    commissionSaved: otaCommission * (input.directShift / 100),
  };
}
