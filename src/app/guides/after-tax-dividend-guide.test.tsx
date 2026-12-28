import { render, screen } from "@testing-library/react";
import Decimal from "decimal.js";
import { describe, expect, it } from "vitest";
import { guideComparisons } from "@/content/guide-comparisons";
import { guideContent } from "@/content/guides";
import { calculateDividend } from "@/features/dividend/calculate";
import { LocalizedDividendPage } from "@/features/dividend/components/localized-dividend-page";
import { calculateDividendYieldRate } from "@/features/dividend-yield-rate/calculate";

const slug = "after-tax-dividend";
const pay = (shares: number, perShare: number, rate = 15.4) =>
  calculateDividend({
    shares: new Decimal(shares),
    annualDividendPerShare: new Decimal(perShare),
    paymentsPerYear: new Decimal(4),
    withholdingTaxRate: new Decimal(rate),
  });
const section = (locale: "ko" | "en", index: number) =>
  guideContent[slug][locale].sections[index][1];

describe("after-tax dividend guide", () => {
  it("reproduces the 100-share example and the quarterly entry mistake", () => {
    const annual = pay(100, 2_000);
    expect(annual.grossAnnualDividend.toNumber()).toBe(200_000);
    expect(annual.estimatedTax.toNumber()).toBe(30_800);
    expect(annual.netAnnualDividend.toNumber()).toBe(169_200);
    expect(section("ko", 0)).toContain("16만 9,200원");
    expect(section("en", 0)).toContain("KRW 169,200");

    expect(pay(100, 500).netAnnualDividend.toNumber()).toBe(42_300);
    expect(section("ko", 2)).toContain("4만 2,300원");
    expect(section("en", 2)).toContain("KRW 42,300");
  });

  it.each([
    [3, 100_000, 47_280_000, "4,728만원", "47.28m", 1],
    [4, 100_000, 35_460_000, "3,546만원", "35.46m", 1],
    [5, 100_000, 28_370_000, "2,837만원", "28.37m", 1],
    [3, 300_000, 141_840_000, "1억 4,184만원", "141.84m", 2],
    [4, 300_000, 106_380_000, "1억 638만원", "106.38m", 2],
    [5, 300_000, 85_110_000, "8,511만원", "85.11m", 2],
  ])(
    "at %d%% yield, KRW %i a month needs KRW %i",
    (yieldRate, monthly, investment, ko, en, column) => {
      const needed = new Decimal(monthly * 12).div(0.846).div(yieldRate / 100);
      expect(needed.div(10_000).round().mul(10_000).toNumber()).toBe(
        investment,
      );
      const income = calculateDividendYieldRate({
        sharePrice: new Decimal(100),
        annualDividendPerShare: new Decimal(yieldRate),
        investmentAmount: needed,
      });
      const net = pay(1, income.estimatedAnnualDividend.toNumber());
      expect(net.netMonthlyAverage.toNumber()).toBeCloseTo(monthly, 4);
      for (const [locale, text] of [
        ["ko", ko],
        ["en", en],
      ] as const) {
        const row = guideComparisons[slug][locale].rows.find(([label]) =>
          label.includes(`${yieldRate}%`),
        );
        expect(row?.[column]).toContain(text);
      }
    },
  );

  it("reproduces the pre-tax threshold, U.S. and gross target examples", () => {
    expect(pay(1, 20_000_000).netAnnualDividend.toNumber()).toBe(16_920_000);
    expect(pay(10, 4, 15).netAnnualDividend.toNumber()).toBe(34);
    expect(new Decimal(1_200_000).div(0.846).round().toNumber()).toBe(
      1_418_440,
    );
  });

  it.each(["ko", "en"] as const)(
    "links the %s calculator to the guide",
    (locale) => {
      const { container } = render(<LocalizedDividendPage locale={locale} />);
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
