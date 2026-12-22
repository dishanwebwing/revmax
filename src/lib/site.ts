/** Business facts below come from the live revmaxhospitalityadvisors.com pages. */
export const SITE = {
  name: "RevMax Hospitality Advisors",
  url: "https://revmaxhospitalityadvisors.com",
  phone: "+91 99165 59481",
  phoneHref: "tel:+919916559481",
  contactName: "Satishh",
  base: "Hubballi, Karnataka",
  regions: ["Karnataka", "Goa", "Maharashtra"],
  description:
    "Hotel auditing, revenue management and cost control for independent hotels, boutique resorts and regional hotel groups across Karnataka, Goa and Maharashtra.",
} as const;

export const PLACES = [
  "Hubballi", "Mysuru", "Coorg", "Chikmagalur", "Hampi", "Kabini",
  "Gokarna", "Mangaluru", "South Goa", "Kolhapur", "Wayanad", "Ooty",
];

export type Service = {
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
    text: "Room rates that move with demand, so busy weekends stop selling out at weekday prices.",
    cta: "Fix my pricing",
    art: "/art/07-growth.webp", width: 437, height: 481,
  },
  {
    slug: "hotel-auditing",
    title: "Financial and night auditing",
    text: "We reconcile last night’s bills, cash and postings, then turn them into decisions for today.",
    cta: "Audit my books",
    art: "/art/03-auditing.webp", width: 451, height: 525,
  },
  {
    slug: "cost-control",
    title: "Food and beverage cost control",
    text: "Kitchen tickets, POS bills and store stock checked against each other to find what went missing.",
    cta: "Check my costs",
    art: "/art/06-cost-control.webp", width: 434, height: 485,
  },
  {
    slug: "demand-forecasting",
    title: "Demand forecasting",
    text: "Your booking history and rate logs, read forward to show which dates deserve a higher rate.",
    cta: "Plan my demand",
    art: "/art/02-demand.webp", width: 497, height: 519,
  },
  {
    slug: "ota-management",
    title: "OTA and distribution management",
    text: "A healthier channel mix, with fewer bookings handing commission to MMT and Booking.com.",
    cta: "Cut my commission",
    art: "/art/01-room-pricing.webp", width: 479, height: 511,
  },
  {
    slug: "operational-performance",
    title: "Operational performance",
    text: "Front office, F&B, housekeeping and procurement reviewed by people who have run them.",
    cta: "Review my operations",
    art: "/art/08-room-access.webp", width: 487, height: 495,
  },
  {
    slug: "compliance-auditing",
    title: "Compliance auditing",
    text: "GST slabs, TDS, local tax rules and FSSAI standards checked before an inspector checks them.",
    cta: "Check my compliance",
    art: "/art/11-compliance.svg", width: 490, height: 630,
  },
];

export const AUDIENCES = [
  {
    slug: "independent-hotels",
    title: "Independent hotels",
    text: "The financial discipline of a large chain, without having to join one.",
    cta: "For my hotel",
    art: "/art/04-boutique-hotel.webp", width: 392, height: 507,
  },
  {
    slug: "boutique-resorts",
    title: "Boutique resorts",
    text: "Rates and costs planned around your seasons, so peak months carry the quiet ones.",
    cta: "For my resort",
    art: "/art/05-resort.webp", width: 457, height: 524,
  },
  {
    slug: "hotel-groups",
    title: "Hotel groups",
    text: "One way of auditing and pricing across every property in a growing regional group.",
    cta: "For my group",
    art: "/art/08-room-access.webp", width: 487, height: 495,
  },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "#home" },
  {
    label: "Who We Help",
    href: "#who-we-help",
    children: AUDIENCES.map((a) => ({ label: a.title, href: `#${a.slug}` })),
  },
  {
    label: "Services",
    href: "#services",
    children: SERVICES.map((s) => ({ label: s.title, href: `#${s.slug}` })),
  },
  { label: "About Us", href: "#about" },
  {
    label: "Resources",
    href: "#sample-report",
    children: [
      { label: "Sample audit report", href: "#sample-report" },
      { label: "Revenue calculator", href: "#revenue-calculator" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Common questions", href: "#faq" },
    ],
  },
  { label: "Contact", href: "#contact" },
];

export const FAQS = [
  {
    q: "What does hotel revenue management involve?",
    a: "Setting room rates by demand instead of leaving one price in place. We look at your past bookings, rate logs and sales channels, then recommend when to raise, hold or lower rates and where to sell.",
  },
  {
    q: "What do you check in a hotel audit?",
    a: "Room pricing, kitchen tickets against POS bills, vendor invoices, cancelled bills, petty cash, stores, OTA commissions, and compliance with GST, TDS and FSSAI requirements.",
  },
  {
    q: "What is the free 1-day revenue snapshot?",
    a: "A free review of your last 90 days of OTA distribution data and your historical rate logs. Our senior team shows you three places where your hotel is losing revenue. There is no obligation to continue.",
  },
  {
    q: "What information will I need to share?",
    a: "To apply, just your name, hotel, location, room count and mobile number. For the review itself we ask for 90 days of OTA data and your rate history.",
  },
  {
    q: "What happens to the details I send?",
    a: "The details in the form are used to contact you about your snapshot. If you want to agree confidentiality terms before you share hotel data, tell us when we speak.",
  },
  {
    q: "Which hotels do you work with?",
    a: "Independent hotels, boutique resorts and regional hotel groups. You can apply whether you have fewer than 30 rooms or more than 60.",
  },
  {
    q: "Which areas do you cover?",
    a: "We are based in Hubballi and serve hotels across Karnataka, Goa and Maharashtra. If you are nearby but outside those states, call us and ask.",
  },
  {
    q: "How long does a full audit take?",
    a: "The free snapshot is a one-day review. A full audit depends on your room count, outlets and the state of your records, so ask for a timeline along with your quote.",
  },
  {
    q: "How does the consultation work?",
    a: "Apply for the snapshot or call us. We learn about your property, review your data, and walk you through what we found. You then decide whether you want help putting the changes in place.",
  },
];
