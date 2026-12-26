import { render, screen } from "@testing-library/react";
import Decimal from "decimal.js";
import { describe, expect, it } from "vitest";
import { guideComparisons } from "@/content/guide-comparisons";
import { guideContent } from "@/content/guides";
import { calculateJeonseMonthlyRentConversion } from "@/features/jeonse-monthly-rent-conversion/calculate";
import { calculateRentConversionRate } from "@/features/rent-conversion-rate/calculate";
import { LocalizedRentConversionRatePage } from "@/features/rent-conversion-rate/components/localized-rent-conversion-rate-page";

const slug = "rent-conversion-rate-cap";
const rent = (rate: number, jeonse = 300_000_000) =>
  calculateJeonseMonthlyRentConversion({
    jeonseDeposit: new Decimal(jeonse),
    monthlyDeposit: new Decimal(200_000_000),
    annualRate: new Decimal(rate),
  });
const sections = (locale: "ko" | "en") =>
  guideContent[slug][locale].sections.map(([, body]) => body).join("\n");

describe("rent conversion cap guide", () => {
  it.each([
    [5.25, "437,500", 5_250_000],
    [5.6, "466,667", 5_600_000],
    [6.8, "566,667", 6_800_000],
  ])("reproduces the %d%% comparison row", (rate, monthly, annual) => {
    const result = rent(rate);
    expect(Math.round(result.monthlyRent.toNumber()).toLocaleString("en")).toBe(
      monthly,
    );
    expect(result.annualRent.toNumber()).toBe(annual);
    for (const locale of ["ko", "en"] as const) {
      const row = guideComparisons[slug][locale].rows.find(([label]) =>
        label.includes(`${rate}%`),
      );
      expect(row?.[1]).toContain(monthly);
    }
  });

  it("reproduces the KRW 500,000 offer above the cap", () => {
    const offer = calculateRentConversionRate({
      jeonseDeposit: new Decimal(300_000_000),
      monthlyDeposit: new Decimal(200_000_000),
      monthlyRent: new Decimal(500_000),
    });
    expect(offer.conversionRate.toNumber()).toBe(6);
    const excess = new Decimal(500_000).minus(rent(5.25).monthlyRent);
    expect(excess.toNumber()).toBe(62_500);
    expect(excess.mul(12).toNumber()).toBe(750_000);
  });

  it("reproduces a 5% increase combined with conversion", () => {
    const { monthlyRent } = rent(5.25, 315_000_000);
    expect(monthlyRent.toNumber()).toBe(503_125);
    expect(monthlyRent.mul(12).div(0.0525).plus(200_000_000).toNumber()).toBe(
      300_000_000 * 1.05,
    );
    expect(sections("ko")).toContain("50만 3,125원");
    expect(sections("en")).toContain("KRW 503,125");
  });

  it("reproduces the loan interest comparison", () => {
    const interest = rent(4).monthlyRent;
    expect(interest.toFixed(0)).toBe("333333");
    expect(rent(5.25).monthlyRent.minus(interest).toFixed(0)).toBe("104167");
  });

  it.each(["ko", "en"] as const)(
    "links the %s calculator to the guide",
    (locale) => {
      const { container } = render(
        <LocalizedRentConversionRatePage locale={locale} />,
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
