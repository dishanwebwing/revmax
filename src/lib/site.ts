/** Business facts below come from the original revmaxhospitalityadvisors.com pages. Change them here and every page follows. */
export const SITE = {
  name: "RevMax Hospitality Advisors",
  /** Canonical URLs always use the production domain, including on staging. */
  url: "https://revmaxhospitalityadvisors.com",
  phone: "+91 99165 59481",
  phoneHref: "tel:+919916559481",
  contactName: "Satishh",
  contactRole: "Hospitality Advisory",
  city: "Hubballi",
  state: "Karnataka",
  regions: ["Karnataka", "Goa", "Maharashtra"],
  coverage: "Karnataka, Goa and Maharashtra",
  summary: "Hotel auditing, revenue management and cost control for independent hotels, boutique resorts and hotel groups.",
  description:
    "Hotel auditing, revenue management and cost control for independent hotels, boutique resorts and hotel groups in Karnataka, Goa and Maharashtra.",
} as const;

/**
 * Destinations named on the original website, limited to the three confirmed states.
 * Wayanad and Ooty were removed because Kerala and Tamil Nadu are not confirmed service areas.
 */
export const DESTINATIONS = [
  { state: "Karnataka", places: ["Hubballi", "Mysuru", "Coorg", "Chikkamagaluru", "Hampi", "Kabini", "Gokarna", "Mangaluru"] },
  { state: "Goa", places: ["South Goa"] },
  { state: "Maharashtra", places: ["Kolhapur"] },
];

export const CREDENTIALS = [
  { title: "Hotel operations", text: "More than 15 years in hotels, progressing to General Manager with full profit and loss responsibility." },
  { title: "Finance (B.Com)", text: "Ledger reconciliation, internal controls, petty cash verification, and GST and TDS records." },
  { title: "Marketing (MBA)", text: "Room pricing, OTA channels, advertising spend and guest acquisition costs." },
];

export type Service = {
  /** Also the element id on the homepage, the page address and the enquiry form value. */
  slug: string;
  title: string;
  text: string;
  cta: string;
  art: string;
  width: number;
  height: number;
};

export const SERVICES: Service[] = [
  {
    slug: "revenue-management",
    title: "Hotel revenue management",
    text: "Optimise room rates through demand analysis, seasonal pricing and distribution insights to improve revenue opportunities.",
    cta: "Optimise my pricing",
    art: "/art/07-growth.webp", width: 437, height: 481,
  },
  {
    slug: "hotel-auditing",
    title: "Financial and night auditing",
    text: "Reconcile daily transactions, payments and financial records to identify discrepancies and strengthen internal controls.",
    cta: "Request an audit",
    art: "/art/03-auditing.webp", width: 451, height: 525,
  },
  {
    slug: "cost-control",
    title: "Food and beverage cost control",
    text: "Monitor kitchen consumption, inventory movement and billing records to identify wastage and unexplained cost variations.",
    cta: "Review food costs",
    art: "/art/06-cost-control.webp", width: 434, height: 485,
  },
  {
    slug: "demand-forecasting",
    title: "Demand forecasting",
    text: "Analyse historical bookings, occupancy trends and seasonal demand to anticipate future room requirements.",
    cta: "Forecast demand",
    art: "/art/02-demand.webp", width: 497, height: 519,
  },
  {
    slug: "ota-management",
    title: "OTA and distribution management",
    text: "Evaluate online travel agency (OTA) performance, commission expenses and direct booking opportunities to improve distribution efficiency.",
    cta: "Review booking channels",
    art: "/art/01-room-pricing.webp", width: 479, height: 511,
  },
  {
    slug: "operational-performance",
    title: "Operational performance",
    text: "Assess front office, housekeeping, procurement and departmental procedures to identify recurring operational inefficiencies.",
    cta: "Review operations",
    art: "/art/08-room-access.webp", width: 487, height: 495,
  },
  {
    slug: "compliance-auditing",
    title: "Compliance auditing",
    text: "Review agreed operational and financial records to identify compliance gaps and areas requiring professional follow-up.",
    cta: "Discuss compliance",
    art: "/art/11-compliance.svg", width: 490, height: 630,
  },
];

export const AUDIENCES = [
  {
    slug: "independent-hotels",
    propertyType: "independent-hotel",
    title: "Independent hotels",
    text: "Bring structured pricing, auditing and cost control to your hotel while keeping your independence.",
    cta: "Explore hotel solutions",
    art: "/art/04-boutique-hotel.webp", width: 392, height: 507,
  },
  {
    slug: "boutique-resorts",
    propertyType: "boutique-resort",
    title: "Boutique resorts",
    text: "Plan room rates and operating costs around your peak and off-peak seasons.",
    cta: "Explore resort solutions",
    art: "/art/05-resort.webp", width: 457, height: 524,
  },
  {
    slug: "hotel-groups",
    propertyType: "hotel-group",
    title: "Hotel groups",
    text: "Apply consistent auditing and pricing standards across every property in your group.",
    cta: "Explore group solutions",
    art: "/art/08-room-access.webp", width: 487, height: 495,
  },
] as const;

export const servicePath = (slug: string) => `/services/${slug}/`;

/** `home` is the matching section on the homepage, used when the visitor is already there. */
export type NavLink = { label: string; href: string; home?: string };
export type NavItem = NavLink & { id: string; children?: NavLink[] };

const SERVICE_LINKS: NavLink[] = SERVICES.map((s) => ({ label: s.title, href: servicePath(s.slug), home: `#${s.slug}` }));

export const NAV: NavItem[] = [
  { id: "home", label: "Home", href: "/", home: "#home" },
  {
    id: "audiences",
    label: "Who we help",
    href: "/#who-we-help",
    children: AUDIENCES.map((a) => ({ label: a.title, href: `/#${a.slug}`, home: `#${a.slug}` })),
  },
  { id: "services", label: "Services", href: "/services/", children: [...SERVICE_LINKS, { label: "All services", href: "/services/" }] },
  { id: "about", label: "About us", href: "/about/" },
  {
    id: "resources",
    label: "Resources",
    href: "/sample-audit-report/",
    children: [
      { label: "Sample audit report", href: "/sample-audit-report/" },
      { label: "Revenue calculator", href: "/#revenue-calculator", home: "#revenue-calculator" },
      { label: "How it works", href: "/#how-it-works", home: "#how-it-works" },
      { label: "Frequently asked questions", href: "/#faq", home: "#faq" },
    ],
  },
  { id: "contact", label: "Contact", href: "/contact/" },
];

export const FOOTER_NAV: { title: string; links: NavLink[]; wide?: boolean }[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/", home: "#home" },
      { label: "About us", href: "/about/" },
      { label: "Who we help", href: "/#who-we-help", home: "#who-we-help" },
      { label: "How it works", href: "/#how-it-works", home: "#how-it-works" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Revenue calculator", href: "/#revenue-calculator", home: "#revenue-calculator" },
      { label: "Sample audit report", href: "/sample-audit-report/" },
      { label: "FAQs", href: "/#faq", home: "#faq" },
      { label: "Privacy information", href: "/privacy/" },
    ],
  },
  { title: "Services", links: SERVICE_LINKS, wide: true },
];

export const FAQS = [
  {
    q: "What is hotel revenue management?",
    a: "Hotel revenue management means setting room rates according to demand rather than keeping one fixed price. We review your booking history, rate records and sales channels, then recommend when to raise, hold or lower rates and where to sell your rooms.",
  },
  {
    q: "What does night auditing involve?",
    a: "Night auditing reconciles each day’s bills, payments, cash and room postings after the close of business. It helps you find missing entries, unapproved cancellations and payment differences while they are still easy to trace.",
  },
  {
    q: "How does financial auditing differ from night auditing?",
    a: "Night auditing checks one day at a time. Our financial auditing reviews a longer period, including ledgers, vendor invoices, petty cash and internal controls. Both are advisory services and do not replace a statutory audit or certification by a qualified professional.",
  },
  {
    q: "What is the free revenue snapshot?",
    a: "It is a free one-day review of your last 90 days of OTA booking data and your historical room rates. Our team reviews your booking and rate data to identify up to three opportunities for improvement, where supported by the available information.",
  },
  {
    q: "Am I obliged to continue after the snapshot?",
    a: "No. The snapshot is free and carries no obligation. If you would like further support, we discuss the scope with you first.",
  },
  {
    q: "What information do I need to provide?",
    a: "The enquiry form asks for your name, hotel, town or city, number of rooms and mobile number. For the snapshot itself, we ask for 90 days of OTA booking data and your room rate history.",
  },
  {
    q: "How is my information handled?",
    a: "We use the details in the enquiry form to contact you about your request. If you would like to agree confidentiality terms before sharing hotel data, please tell us when we speak.",
  },
  {
    q: "Which properties are eligible?",
    a: "Independent hotels, boutique resorts and hotel groups can apply, whether the property has under 30 rooms, 30–59 rooms, or 60 rooms and above.",
  },
  {
    q: "Which areas do you cover?",
    a: "We are based in Hubballi and work with hotels in Karnataka, Goa and Maharashtra. If your property is elsewhere, please call us to discuss availability.",
  },
  {
    q: "How long does an audit take?",
    a: "The free snapshot is a one-day review once we have your data. The timeline for a full audit depends on the number of rooms and outlets and the condition of your records. We confirm it when we agree the scope.",
  },
  {
    q: "How does the consultation process work?",
    a: "Send an enquiry or call us. We discuss your property, review the relevant data and explain our findings. You then decide whether you would like our support with the next steps.",
  },
];
