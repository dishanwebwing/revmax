/**
 * Copy for the individual service pages. It expands on capabilities stated on the original RevMax website
 * and avoids results, guarantees and certifications that have not been confirmed.
 */
export type ServicePage = {
  metaTitle: string;
  metaDescription: string;
  lead: string;
  intro: string;
  reviewTitle: string;
  review: { title: string; text: string }[];
  signsTitle: string;
  signs: string[];
  receive: string[];
  scopeTitle: string;
  scope: string;
  faqs: { q: string; a: string }[];
  related: string[];
};

export const SERVICE_PAGES: Record<string, ServicePage> = {
  "revenue-management": {
    metaTitle: "Hotel Revenue Management",
    metaDescription: "Hotel revenue management for independent hotels, resorts and groups. Review room rates, seasonal pricing and booking channels with RevMax in Hubballi.",
    lead: "Set room rates that respond to demand, season and booking channel.",
    intro: "A fixed rate is simple to manage, but it can undersell your busiest dates and leave quiet dates empty. We study how your rooms sell, then recommend a practical pricing plan that your team can maintain.",
    reviewTitle: "What we review",
    review: [
      { title: "Rate history", text: "How your average daily rate (ADR) has moved on weekdays, weekends, holidays and local event dates." },
      { title: "Occupancy and RevPAR", text: "Revenue per available room (RevPAR) combines rate and occupancy, so it shows whether a full house is also a well-priced one." },
      { title: "Booking pace", text: "How early rooms sell for each type of date, and whether peak dates fill before rates have been adjusted." },
      { title: "Channel pricing", text: "The rate offered on each booking channel and what remains after commission." },
    ],
    signsTitle: "When this service helps",
    signs: [
      "Weekend rooms sell out early at the weekday rate.",
      "Rates change only when a competitor changes theirs.",
      "Occupancy is rising, but room revenue is not keeping pace.",
    ],
    receive: [
      "A review of past rates against actual demand",
      "Recommended rates by season and day type",
      "Guidance on when to raise, hold or lower rates",
    ],
    scopeTitle: "Revenue management and demand forecasting",
    scope: "Demand forecasting estimates how many rooms you are likely to need on future dates. Revenue management uses that estimate to decide the price and the channel. You can request either service or combine them.",
    faqs: [
      { q: "Will you change our rates directly?", a: "We recommend rates and explain the reasoning. How changes are approved and applied is agreed with you before work begins." },
      { q: "What data do you need?", a: "We normally begin with 90 days of OTA booking data and your historical room rates." },
    ],
    related: ["demand-forecasting", "ota-management"],
  },
  "hotel-auditing": {
    metaTitle: "Financial and Night Auditing for Hotels",
    metaDescription: "Financial and night auditing for hotels: reconcile bills, payments, ledgers and vendor invoices, find discrepancies and strengthen internal controls.",
    lead: "Know that the day’s bills, payments and records agree with each other.",
    intro: "Small differences between bills, cash and ledgers are easy to miss and difficult to trace later. We reconcile the records your hotel already produces and show you where controls need attention.",
    reviewTitle: "What we reconcile",
    review: [
      { title: "Daily transactions", text: "Room postings, restaurant bills and other charges compared with the payments received." },
      { title: "Cancelled and voided bills", text: "Each cancellation traced to a recorded reason and an approval." },
      { title: "Vendor invoices", text: "Quantities and rates billed compared with goods received and agreed prices." },
      { title: "Petty cash and ledgers", text: "Cash movements checked against vouchers, and balances checked against the ledger." },
    ],
    signsTitle: "When this service helps",
    signs: [
      "Daily reports take hours to understand or do not agree with the bank.",
      "Bills are cancelled without a clear approval process.",
      "One person records, approves and reconciles the same transactions.",
    ],
    receive: [
      "A list of discrepancies with the supporting records",
      "The calculation behind each estimated amount, where records allow",
      "Recommended controls and the person responsible for each",
    ],
    scopeTitle: "Financial auditing and operational reviews",
    scope: "Financial auditing tests whether transactions and records are accurate. An operational review examines how departments work. Our audits are advisory and do not replace a statutory audit or certification by a chartered accountant.",
    faqs: [
      { q: "Do you replace our accountant?", a: "No. We work with the records that your accounts team maintains and share findings they can act on." },
      { q: "Can I see an example of a report?", a: "Yes. The sample audit report on this website shows the format, using illustrative figures." },
    ],
    related: ["cost-control", "operational-performance"],
  },
  "cost-control": {
    metaTitle: "Hotel Food and Beverage Cost Control",
    metaDescription: "Food and beverage cost control for hotels and resorts. Compare kitchen orders, POS bills and stock movement to find wastage and unexplained variations.",
    lead: "Follow food and beverage costs from the store to the final bill.",
    intro: "Food costs can rise without a change in the menu or the number of guests. We compare what was purchased, issued, prepared and billed to find where the figures stop agreeing.",
    reviewTitle: "What we compare",
    review: [
      { title: "Kitchen orders and bills", text: "Kitchen order tickets matched with point of sale (POS) bills to find items that were prepared but not billed." },
      { title: "Raw material usage", text: "Actual consumption compared with the quantity expected for the dishes sold." },
      { title: "Purchases and receipts", text: "Vendor quantities, weights and rates compared with what reached the store." },
      { title: "Wastage records", text: "How wastage is recorded, approved and explained in each outlet." },
    ],
    signsTitle: "When this service helps",
    signs: [
      "Food cost percentage changes from month to month without a clear reason.",
      "Kitchen order tickets and POS bills are not compared every day.",
      "Stock is counted, but differences are not investigated.",
    ],
    receive: [
      "A comparison of expected and actual consumption",
      "Unmatched kitchen orders and purchase differences",
      "Practical checks for kitchen, store and billing teams",
    ],
    scopeTitle: "Cost control and inventory management",
    scope: "Inventory management keeps the right quantity in stock. Cost control asks whether the stock used can be explained by the food and beverages sold. We review stock records as evidence, but we do not run your store.",
    faqs: [
      { q: "Do you review bars and banquets as well?", a: "The outlets to be reviewed are agreed with you at the start and can include restaurants, bars and banquets where records are available." },
      { q: "Will this disrupt kitchen service?", a: "Much of the review uses tickets, bills and stock records. Any on-site checks are planned with your team." },
    ],
    related: ["hotel-auditing", "operational-performance"],
  },
  "demand-forecasting": {
    metaTitle: "Hotel Demand Forecasting",
    metaDescription: "Hotel demand forecasting based on booking history, occupancy trends and seasons, so you can plan rates, staffing and purchasing with more confidence.",
    lead: "Use your own booking history to prepare for the dates ahead.",
    intro: "Your past bookings show which dates fill early, which stay quiet and how each season behaves. We organise that history into a forward view that supports pricing, staffing and purchasing decisions.",
    reviewTitle: "What we analyse",
    review: [
      { title: "Historical bookings", text: "Arrivals, room nights and cancellations across comparable periods." },
      { title: "Occupancy trends", text: "Patterns by weekday, weekend, month and room type, where your records show them." },
      { title: "Seasonal demand", text: "Festivals, school holidays, weddings and local travel seasons that affect your destination." },
      { title: "Booking lead time", text: "How far in advance guests book for busy and quiet dates." },
    ],
    signsTitle: "When this service helps",
    signs: [
      "Busy dates arrive before rates or staffing have been planned.",
      "Decisions rely on memory of the previous season.",
      "Booking data exists but is spread across several reports.",
    ],
    receive: [
      "A calendar of expected high, medium and low demand dates",
      "The booking patterns and assumptions behind it",
      "Dates that deserve an early pricing decision",
    ],
    scopeTitle: "A forecast is an estimate",
    scope: "Forecasts improve planning but cannot predict every change in weather, events or travel. We state the assumptions we use, so you can judge the forecast and update it as new bookings arrive.",
    faqs: [
      { q: "How much history do you need?", a: "A full year or more helps to show seasonal patterns. If you have less, we explain what the available data can and cannot support." },
      { q: "Does forecasting include setting rates?", a: "No. Forecasting estimates demand. Rate recommendations are part of hotel revenue management, and the two services work well together." },
    ],
    related: ["revenue-management", "ota-management"],
  },
  "ota-management": {
    metaTitle: "OTA and Hotel Distribution Management",
    metaDescription: "Review online travel agency (OTA) performance, commission costs and direct booking opportunities with RevMax hotel distribution management.",
    lead: "Understand what each booking channel brings in and what it costs.",
    intro: "Online travel agencies (OTAs) such as MakeMyTrip and Booking.com help guests find your hotel. The aim is not to leave them, but to know what each channel costs and make direct booking an easy choice.",
    reviewTitle: "What we evaluate",
    review: [
      { title: "Channel mix", text: "The share of bookings and room revenue that comes from each OTA and from direct enquiries." },
      { title: "Commission expenses", text: "What you pay each channel after promotions, compared with the bookings it brings." },
      { title: "Direct booking journey", text: "The steps a guest takes to book with you directly, and where they may give up." },
      { title: "Advertising spend", text: "The cost of winning a guest through online advertising compared with OTA commission." },
    ],
    signsTitle: "When this service helps",
    signs: [
      "Most bookings depend on one or two OTAs.",
      "Returning guests still book through a commission channel.",
      "Commission is recorded as a total rather than by channel.",
    ],
    receive: [
      "A comparison of channels by revenue and cost",
      "Points where direct booking can be made simpler",
      "Actions ranked by effort and likely value",
    ],
    scopeTitle: "Direct bookings also have a cost",
    scope: "Moving bookings away from OTAs reduces commission, but direct bookings can involve advertising, payment and staff costs. We consider both sides before recommending a change.",
    faqs: [
      { q: "Should we stop using OTAs?", a: "Usually not. OTAs can bring guests who would not otherwise find you. We look for a balance that suits your property and season." },
      { q: "Can I estimate our commission cost now?", a: "Yes. The revenue calculator on this website estimates commission from your room count, rate, occupancy and OTA share." },
    ],
    related: ["revenue-management", "demand-forecasting"],
  },
  "operational-performance": {
    metaTitle: "Hotel Operational Performance Review",
    metaDescription: "A practical review of front office, housekeeping, procurement and departmental procedures to identify recurring inefficiencies in your hotel.",
    lead: "See how daily routines affect your costs, your team and your guests.",
    intro: "Our founder has managed front office, food and beverage (F&B), housekeeping and procurement. We review each department with that experience in mind and look for problems that repeat, not isolated mistakes.",
    reviewTitle: "Departments we review",
    review: [
      { title: "Front office", text: "Check-in and check-out steps, billing accuracy, cash handling and shift handovers." },
      { title: "Housekeeping", text: "Room readiness, linen and supply usage, and communication with the front desk." },
      { title: "Procurement and stores", text: "How items are requested, approved, received and issued." },
      { title: "Food and beverage", text: "Order flow between service, kitchen and billing." },
    ],
    signsTitle: "When this service helps",
    signs: [
      "The same problems return after they have been corrected.",
      "Procedures depend on who is on shift.",
      "Departments keep separate records of the same activity.",
    ],
    receive: [
      "Findings for each department in order of priority",
      "Suggested changes to procedures and approvals",
      "Points for managers to follow up",
    ],
    scopeTitle: "Operational reviews and financial audits",
    scope: "An operational review looks at how work is done. A financial audit tests whether the resulting records are accurate. If our review suggests a financial discrepancy, we recommend a separate audit.",
    faqs: [
      { q: "Do you evaluate individual employees?", a: "The review focuses on procedures and controls. Its purpose is to make good practice easier to follow on every shift." },
      { q: "Can we review only one department?", a: "Yes. You can begin with the department that concerns you most." },
    ],
    related: ["hotel-auditing", "cost-control"],
  },
  "compliance-auditing": {
    metaTitle: "Hotel Compliance Auditing",
    metaDescription: "A review of agreed hotel records, including GST, TDS and FSSAI documents, to identify gaps that need professional follow-up.",
    lead: "Find gaps in your records before they become urgent.",
    intro: "Hotels maintain tax, food safety and operating records in several departments. We review the records agreed with you and list what appears to be missing, inconsistent or due for attention.",
    reviewTitle: "Records we can review",
    review: [
      { title: "GST records", text: "Whether the rates applied on bills and the supporting records are consistent." },
      { title: "TDS records", text: "Whether deductions on relevant payments have been recorded and supported." },
      { title: "Food safety documents", text: "Food Safety and Standards Authority of India (FSSAI) licence details and related kitchen records." },
      { title: "Local taxes and registers", text: "Local tax records and operating registers included in the agreed scope." },
    ],
    signsTitle: "When this service helps",
    signs: [
      "Documents are held by different people and departments.",
      "Renewal dates are tracked informally.",
      "You want an organised review before speaking to your tax adviser.",
    ],
    receive: [
      "A checklist of the records reviewed",
      "Gaps and inconsistencies, listed by priority",
      "Matters to raise with a qualified professional",
    ],
    scopeTitle: "Advice, not certification",
    scope: "This is an advisory review. It is not a statutory audit, legal opinion or certificate of compliance, and it cannot guarantee the outcome of an inspection. Tax and legal matters should be confirmed by a qualified professional.",
    faqs: [
      { q: "Will you file our returns or renew licences?", a: "No. Filing and renewals remain with you and your appointed professionals. We identify the points that need their attention." },
      { q: "Can we choose which records are reviewed?", a: "Yes. The records and period are agreed with you before the review begins." },
    ],
    related: ["hotel-auditing", "operational-performance"],
  },
};
