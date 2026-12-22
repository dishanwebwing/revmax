/** Every figure here is made up to show the format of a report. None of it comes from a client. */
export const SAMPLE_FINDINGS = [
  { area: "Room pricing", finding: "Weekend rooms sold at the weekday rate", working: "224 room nights × ₹500 below market", amount: 224 * 500 },
  { area: "OTA commission", finding: "Repeat guests still booking through OTAs", working: "20% of ₹1,79,712 commission", amount: Math.round(312 * 3200 * 0.18 * 0.2) },
  { area: "Food and beverage", finding: "Kitchen tickets with no matching POS bill", working: "46 tickets × ₹650 average", amount: 46 * 650 },
  { area: "Cancelled bills", finding: "Bills voided without manager approval", working: "17 bills × ₹1,250 average", amount: 17 * 1250 },
  { area: "Vendor billing", finding: "Billed quantity above goods received", working: "11 of 84 invoices", amount: 18400 },
];

export const SAMPLE_TOTAL = SAMPLE_FINDINGS.reduce((sum, f) => sum + f.amount, 0);

export const AUDIT_AREAS = [
  "Room pricing and RevPAR",
  "OTA commission and channel mix",
  "Kitchen tickets against POS bills",
  "Vendor invoices and stores",
  "Cancelled and voided bills",
  "Petty cash and daily ledgers",
  "GST, TDS and FSSAI compliance",
];
