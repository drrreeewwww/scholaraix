import { describe, expect, it } from "vitest";
import { getPackage, purchaseTerms } from "@/lib/packages";
describe("Scholar X advertised package rules", () => {
  it("keeps Sparx Maths at £5", () => {
    expect(getPackage("sparx-maths")?.price).toBe(5);
  });
  it("keeps Sparx Science at £5", () => {
    expect(getPackage("sparx-science")?.price).toBe(5);
  });
  it("keeps Seneca at £5", () => {
    expect(getPackage("seneca")?.price).toBe(5);
  });
  it("keeps Double Sparx at £8", () => {
    expect(getPackage("double-sparx")?.price).toBe(8);
  });
  it("keeps Full Lifetime at £12", () => {
    expect(getPackage("full-lifetime")?.price).toBe(12);
  });
  it("includes both Sparx platforms in Double Sparx", () => {
    expect(getPackage("double-sparx")?.platforms).toEqual(["Sparx Maths", "Sparx Science"]);
  });
  it("includes all three platforms in Full Lifetime", () => {
    expect(getPackage("full-lifetime")?.platforms).toEqual([
      "Sparx Maths",
      "Sparx Science",
      "Seneca",
    ]);
  });
  it("provides lifetime access", () => {
    expect(purchaseTerms.access).toBe("Lifetime");
  });
  it("uses one-time payment", () => {
    expect(purchaseTerms.payment).toBe("One-time");
  });
  it("has no recurring subscription", () => {
    expect(purchaseTerms.recurring).toBe(false);
  });
  it("does not substitute an unknown package", () => {
    expect(getPackage("unknown")).toBeUndefined();
  });
});
