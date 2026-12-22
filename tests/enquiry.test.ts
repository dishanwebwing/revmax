import assert from "node:assert/strict";
import { test } from "node:test";
import { normaliseMobile, validateEnquiry } from "../src/lib/enquiry.ts";

const valid = { fullName: "Test Person", hotelName: "Test Hotel", location: "Hubballi", roomCount: "30 - 60", mobile: "98765 43210" };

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
