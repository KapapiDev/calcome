import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { guideComparisons } from "@/content/guide-comparisons";
import {
  guideCheckedOn,
  guideContent,
  guidePublishedOn,
  guideSlugs,
} from "@/content/guides";
import { calculateOperatingProfit } from "@/features/operating-profit/calculate";
import { LocalizedOperatingProfitPage } from "@/features/operating-profit/components/localized-operating-profit-page";

const slug = "operating-margin-calculation";
const shop = (price: number, units: number) =>
  calculateOperatingProfit({
    revenue: price * units,
    costOfGoodsSold: 6000 * units,
    operatingExpenses: 3_000_000,
  });

describe("operating margin guide", () => {
  it.each([
    [10_000, 1000, 1_000_000, 10],
    [9_000, 1000, 0, 0],
    [9_000, 1300, 900_000, 7.69],
  ])(
    "reproduces the %i won x %i units scenario",
    (price, units, profit, margin) => {
      const result = shop(price, units);
      expect(result.operatingProfit).toBe(profit);
      expect(result.operatingMargin * 100).toBeCloseTo(margin, 2);
    },
  );

  it("needs 1,334 discounted units to recover the original profit", () => {
    expect(shop(9_000, 1334).operatingProfit).toBeGreaterThanOrEqual(1_000_000);
    expect(shop(9_000, 1333).operatingProfit).toBeLessThan(1_000_000);
    for (const locale of ["ko", "en"] as const)
      expect(guideContent[slug][locale].sections[2][1]).toContain("1,334");
  });

  it("reproduces the target-margin example and the cost-markup mistake", () => {
    const margin = (revenue: number) =>
      calculateOperatingProfit({
        revenue,
        costOfGoodsSold: 6_000_000,
        operatingExpenses: 3_000_000,
      }).operatingMargin * 100;
    expect(Math.round(9_000_000 / 0.85)).toBe(10_588_235);
    expect(margin(10_588_235)).toBeCloseTo(15, 4);
    expect(margin(10_350_000)).toBeCloseTo(13.04, 2);
  });

  it("never dates a check before publication and keeps older review dates", () => {
    for (const guide of guideSlugs)
      expect(guideCheckedOn(guide) >= guidePublishedOn[guide]).toBe(true);
    expect(guideCheckedOn(slug)).toBe("2026-12-23");
    expect(guideCheckedOn("cagr-vs-average-return")).toBe("2026-11-02");
  });

  it.each(["ko", "en"] as const)(
    "links the %s calculator to the guide",
    (locale) => {
      const { container } = render(
        <LocalizedOperatingProfitPage locale={locale} />,
      );
      expect(
        screen.getByRole("table", {
          name: guideComparisons[slug][locale].question,
        }),
      ).toBeVisible();
      expect(
        container.querySelector(`a[href^="/${locale}/guides/${slug}"]`),
      ).not.toBeNull();
    },
  );
});
