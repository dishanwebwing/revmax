export const ROOM_COUNTS = ["Under 30", "30 - 60", "60+"] as const;

export type EnquiryFields = {
  fullName: string;
  hotelName: string;
  location: string;
  roomCount: string;
  mobile: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryFields, string>>;

export const EMPTY_ENQUIRY: EnquiryFields = { fullName: "", hotelName: "", location: "", roomCount: "", mobile: "" };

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
  const data: EnquiryFields = {
    fullName: text(raw.fullName),
    hotelName: text(raw.hotelName),
    location: text(raw.location),
    roomCount: text(raw.roomCount),
    mobile: normaliseMobile(mobile) ?? mobile,
  };
  const errors: EnquiryErrors = {};

  if (data.fullName.length < 2) errors.fullName = "Enter your full name.";
  else if (data.fullName.length > 100) errors.fullName = "Use 100 characters or fewer.";
  if (data.hotelName.length < 2) errors.hotelName = "Enter your hotel's name.";
  else if (data.hotelName.length > 140) errors.hotelName = "Use 140 characters or fewer.";
  if (data.location.length < 2) errors.location = "Enter the town or city.";
  else if (data.location.length > 100) errors.location = "Use 100 characters or fewer.";
  if (!(ROOM_COUNTS as readonly string[]).includes(data.roomCount)) errors.roomCount = "Choose a room count.";
  if (!normaliseMobile(mobile)) errors.mobile = "Enter a valid mobile number, for example 98765 43210.";

  return { data, errors };
}
