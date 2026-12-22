/** Shared by the form and the API route, so both apply exactly the same rules. */
export const ROOM_COUNTS = ["Under 30", "30–59", "60 and above"] as const;

/** Options used before the ranges were corrected. Kept so that a page left open in a browser can still submit. */
const EARLIER_ROOM_COUNTS: Record<string, string> = { "30 - 60": "30–59", "60+": "60 and above" };

export const ENQUIRY_SERVICES = [
  { value: "free-revenue-snapshot", label: "Free Revenue Snapshot", heading: "Apply for your free revenue snapshot" },
  { value: "revenue-management", label: "Hotel Revenue Management", heading: "Optimise your room pricing" },
  { value: "hotel-auditing", label: "Financial and Night Auditing", heading: "Request a hotel audit" },
  { value: "cost-control", label: "Food and Beverage Cost Control", heading: "Review your food costs" },
  { value: "demand-forecasting", label: "Demand Forecasting", heading: "Forecast your room demand" },
  { value: "ota-management", label: "OTA and Distribution Management", heading: "Review your booking channels" },
  { value: "operational-performance", label: "Operational Performance", heading: "Review your hotel operations" },
  { value: "compliance-auditing", label: "Compliance Review", heading: "Discuss a compliance review" },
  { value: "general-consultation", label: "General Consultation", heading: "Request a consultation" },
] as const;

export type EnquiryService = (typeof ENQUIRY_SERVICES)[number]["value"];
export const DEFAULT_SERVICE: EnquiryService = "free-revenue-snapshot";

export const PROPERTY_TYPES = [
  { value: "independent-hotel", label: "Independent hotel", heading: "Discuss your independent hotel" },
  { value: "boutique-resort", label: "Boutique resort", heading: "Discuss your boutique resort" },
  { value: "hotel-group", label: "Hotel group", heading: "Discuss your hotel group" },
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number]["value"];

export type EnquiryFields = {
  fullName: string;
  hotelName: string;
  location: string;
  roomCount: string;
  mobile: string;
  service: string;
  /** Optional. An empty string means that the visitor did not say. */
  propertyType: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryFields, string>>;

export const EMPTY_ENQUIRY: EnquiryFields = {
  fullName: "", hotelName: "", location: "", roomCount: "", mobile: "", service: DEFAULT_SERVICE, propertyType: "",
};

export const findService = (value: unknown) => ENQUIRY_SERVICES.find((s) => s.value === value);
export const findPropertyType = (value: unknown) => PROPERTY_TYPES.find((p) => p.value === value);

/** The form heading follows the chosen service. A general enquiry is described by the property type when there is one. */
export function enquiryHeading(service: string, propertyType: string): string {
  if (service === "general-consultation") {
    const property = findPropertyType(propertyType);
    if (property) return property.heading;
  }
  return (findService(service) ?? ENQUIRY_SERVICES[0]).heading;
}

const text = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");

/** Returns a +91 number for Indian mobiles, a +number for other countries, or null. */
export function normaliseMobile(raw: string): string | null {
  const value = raw.trim();
  if (!/^\+?[\d\s().-]+$/.test(value)) return null;
  const digits = value.replace(/\D/g, "");
  const indian = digits.replace(/^(?:0091|91|0)(?=\d{10}$)/, "");
  if (/^[6-9]\d{9}$/.test(indian)) return `+91${indian}`;
  if (value.startsWith("+") && !digits.startsWith("91") && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

export function validateEnquiry(raw: Partial<Record<keyof EnquiryFields, unknown>>): {
  data: EnquiryFields;
  errors: EnquiryErrors;
} {
  const mobile = text(raw.mobile);
  const roomCount = text(raw.roomCount);
  const data: EnquiryFields = {
    fullName: text(raw.fullName),
    hotelName: text(raw.hotelName),
    location: text(raw.location),
    roomCount: EARLIER_ROOM_COUNTS[roomCount] ?? roomCount,
    mobile: normaliseMobile(mobile) ?? mobile,
    // Requests from before this field existed were always snapshot applications.
    service: raw.service === undefined ? DEFAULT_SERVICE : text(raw.service),
    propertyType: findPropertyType(raw.propertyType)?.value ?? "",
  };
  const errors: EnquiryErrors = {};

  if (data.fullName.length < 2) errors.fullName = "Enter your full name.";
  else if (data.fullName.length > 100) errors.fullName = "Use 100 characters or fewer.";
  if (data.hotelName.length < 2) errors.hotelName = "Enter the name of your hotel.";
  else if (data.hotelName.length > 140) errors.hotelName = "Use 140 characters or fewer.";
  if (data.location.length < 2) errors.location = "Enter the town or city.";
  else if (data.location.length > 100) errors.location = "Use 100 characters or fewer.";
  if (!(ROOM_COUNTS as readonly string[]).includes(data.roomCount)) errors.roomCount = "Select the number of rooms.";
  if (!findService(data.service)) errors.service = "Select a service.";
  if (!normaliseMobile(mobile)) errors.mobile = "Enter a valid mobile number, such as 98765 43210.";

  return { data, errors };
}
