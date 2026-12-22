/** Every figure here is illustrative. It shows the format of a report and does not come from a client. */
export const SAMPLE_FINDINGS = [
  {
    area: "Room pricing",
    finding: "Underpriced rooms",
    detail: "Weekend rooms were sold at the weekday rate.",
    working: "224 room nights × ₹500 below the comparable rate",
    amount: 224 * 500,
    action: "Set separate weekend rates and review them every week.",
  },
  {
    area: "Distribution",
    finding: "OTA commission opportunity",
    detail: "Returning guests continued to book through online travel agencies (OTAs).",
    working: "20% of ₹1,79,712 monthly commission",
    amount: Math.round(312 * 3200 * 0.18 * 0.2),
    action: "Offer returning guests a simple way to book direct.",
  },
  {
    area: "Food and beverage",
    finding: "Kitchen billing discrepancies",
    detail: "Kitchen order tickets had no matching point of sale (POS) bill.",
    working: "46 tickets × ₹650 average",
    amount: 46 * 650,
    action: "Match kitchen order tickets with POS bills at the end of every shift.",
  },
  {
    area: "Billing controls",
    finding: "Unapproved cancellations",
    detail: "Bills were cancelled without a manager’s approval.",
    working: "17 bills × ₹1,250 average",
    amount: 17 * 1250,
    action: "Require a manager’s approval and a recorded reason for every cancelled bill.",
  },
  {
    area: "Procurement",
    finding: "Vendor billing discrepancies",
    detail: "Quantities billed were higher than quantities received.",
    working: "Example total for the month, without an itemised calculation",
    amount: 18400,
    action: "Approve vendor invoices only after matching them with goods received.",
  },
];

export const SAMPLE_TOTAL = SAMPLE_FINDINGS.reduce((sum, f) => sum + f.amount, 0);

export const SAMPLE_CAVEAT =
  "These amounts are potential opportunities, not confirmed losses. Findings may overlap, and each one must be investigated before any recovery is assumed.";

export const AUDIT_AREAS = [
  "Room pricing and RevPAR",
  "OTA commission and channel mix",
  "Kitchen order tickets and POS bills",
  "Vendor invoices and stores",
  "Cancelled and voided bills",
  "Petty cash and daily ledgers",
  "GST, TDS and FSSAI records",
];
