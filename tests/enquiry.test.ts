import assert from "node:assert/strict";
import { test } from "node:test";
import { ENQUIRY_SERVICES, enquiryHeading, normaliseMobile, ROOM_COUNTS, validateEnquiry } from "../src/lib/enquiry.ts";

const valid = { fullName: "Test Person", hotelName: "Test Hotel", location: "Hubballi", roomCount: "30–59", mobile: "98765 43210", service: "hotel-auditing", propertyType: "boutique-resort" };

test("accepts a complete enquiry and normalises it", () => {
  const { data, errors } = validateEnquiry({ ...valid, fullName: "  Test   Person " });
  assert.deepEqual(errors, {});
  assert.equal(data.fullName, "Test Person");
  assert.equal(data.mobile, "+919876543210");
});

test("reports every missing field", () => {
  assert.deepEqual(Object.keys(validateEnquiry({}).errors).sort(), ["fullName", "hotelName", "location", "mobile", "roomCount"]);
});

test("mobile formats", () => {
  for (const ok of ["9876543210", "09876543210", "+91 98765-43210", "0091 9876543210", "919876543210"])
    assert.equal(normaliseMobile(ok), "+919876543210", ok);
  assert.equal(normaliseMobile("+44 7700 900123"), "+447700900123");
  for (const bad of ["12345", "1234567890", "98765abc10", "", "+91 12345 67890"]) assert.equal(normaliseMobile(bad), null, bad);
});

test("rejects unknown room counts and non-strings", () => {
  const { errors } = validateEnquiry({ ...valid, roomCount: "9000", fullName: { a: 1 } });
  assert.ok(errors.roomCount && errors.fullName);
});

test("room ranges do not overlap and earlier values still work", () => {
  assert.deepEqual([...ROOM_COUNTS], ["Under 30", "30–59", "60 and above"]);
  assert.equal(validateEnquiry({ ...valid, roomCount: "30 - 60" }).data.roomCount, "30–59");
  assert.equal(validateEnquiry({ ...valid, roomCount: "60+" }).data.roomCount, "60 and above");
});

test("every service is accepted, and older requests without one count as snapshots", () => {
  for (const s of ENQUIRY_SERVICES) assert.deepEqual(validateEnquiry({ ...valid, service: s.value }).errors, {});
  const result = validateEnquiry({ ...valid, service: undefined, propertyType: undefined });
  assert.deepEqual(result.errors, {});
  assert.equal(result.data.service, "free-revenue-snapshot");
  assert.ok(validateEnquiry({ ...valid, service: "something-else" }).errors.service);
  assert.ok(validateEnquiry({ ...valid, service: "" }).errors.service);
});

test("property type is optional and limited to known values", () => {
  assert.equal(validateEnquiry(valid).data.propertyType, "boutique-resort");
  assert.equal(validateEnquiry({ ...valid, propertyType: "castle" }).data.propertyType, "");
});

test("form heading follows the request", () => {
  assert.equal(enquiryHeading("hotel-auditing", "hotel-group"), "Request a hotel audit");
  assert.equal(enquiryHeading("general-consultation", "hotel-group"), "Discuss your hotel group");
  assert.equal(enquiryHeading("general-consultation", ""), "Request a consultation");
});
