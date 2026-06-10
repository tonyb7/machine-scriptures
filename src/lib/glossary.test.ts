import { describe, expect, it } from "vitest";
import { getGlossary, getGlossaryReplacementRules } from "./glossary";

describe("glossary", () => {
  it("loads canonical analogy entries", () => {
    const glossary = getGlossary();
    const terms = glossary.entries.map((entry) => entry.term);

    expect(terms).toEqual(expect.arrayContaining(["sin", "incarnation", "death", "resurrection"]));
    expect(glossary.entries.find((entry) => entry.term === "sin")?.primaryAnalogy).toContain("misalignment");
  });

  it("provides phrase-first replacement rules for draft seeding", () => {
    const rules = getGlossaryReplacementRules();
    const sinRule = rules.find((rule) => rule.source === "sin");
    const lordGodIndex = rules.findIndex((rule) => rule.source === "Lord God");
    const godIndex = rules.findIndex((rule) => rule.source === "God");

    expect(sinRule).toEqual({ source: "sin", target: "misalignment" });
    expect(lordGodIndex).toBeGreaterThanOrEqual(0);
    expect(godIndex).toBeGreaterThanOrEqual(0);
    expect(lordGodIndex).toBeLessThan(godIndex);
  });
});
