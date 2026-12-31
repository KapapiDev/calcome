import { render, screen } from "@testing-library/react";
import Decimal from "decimal.js";
import { describe, expect, it } from "vitest";
import { guideComparisons } from "@/content/guide-comparisons";
import { guideContent } from "@/content/guides";
import { calculateHourlyWage } from "@/features/hourly-wage/calculate";
import {
  calculateMinimumWage,
  OFFICIAL_MONTHLY_HOURS_2026,
  OFFICIAL_MONTHLY_MINIMUM_2026,
} from "@/features/minimum-wage/calculate";
import { LocalizedMinimumWagePage } from "@/features/minimum-wage/components/localized-minimum-wage-page";

const slug = "minimum-wage-salary-check";
const wage = 10_700;
const hours = OFFICIAL_MONTHLY_HOURS_2026.toNumber();
const line = wage * hours;
const locales = ["ko", "en"] as const;
const won = (value: number) => Math.round(value).toLocaleString("en-US");
const text = (locale: "ko" | "en") =>
  guideContent[slug][locale].sections.map(([, body]) => body).join(" ");

describe("minimum wage salary check guide", () => {
  it.each([
    [0, 2_300_000, 0],
    [1, 2_150_000, 86_300],
    [2, 2_100_000, 136_300],
  ])("reproduces comparison row %i", (row, counted, shortfall) => {
    expect(Math.max(0, line - counted)).toBe(shortfall);
    // The hourly wage engine divides by 208.57 hours instead of the official 209.
    const { hourlyWage } = calculateHourlyWage({
      payUnit: "monthly",
      payAmount: new Decimal(counted),
      dailyHours: new Decimal(8),
      weeklyHours: new Decimal(40),
      includePaidHoliday: true,
    });
    expect(hourlyWage.gte(wage)).toBe(shortfall === 0);
    for (const locale of locales) {
      const cells = guideComparisons[slug][locale].rows[row];
      expect(cells[1]).toContain(won(counted));
      expect(cells[2]).toContain(won(counted / hours));
      if (shortfall) expect(cells[2]).toContain(won(shortfall));
    }
  });

  it("reproduces the remaining amounts quoted in the article", () => {
    const partTime = calculateMinimumWage({
      weeklyHours: new Decimal(20),
      includesPaidWeeklyHoliday: true,
    });
    const monthlyHours = partTime.monthlyMinimum.div(partTime.hourlyMinimum);
    expect(monthlyHours.toFixed(1)).toBe("104.3");
    const amounts = [
      line,
      OFFICIAL_MONTHLY_MINIMUM_2026.toNumber(),
      line - OFFICIAL_MONTHLY_MINIMUM_2026.toNumber(),
      wage * 0.9,
      wage * 0.9 * hours,
      monthlyHours.mul(wage).toNumber(),
      // Fails when the calculator moves to 2027: update the guide's rate note.
      partTime.hourlyMinimum.toNumber(),
    ].map(won);
    expect(amounts).toEqual([
      "2,236,300",
      "2,156,880",
      "79,420",
      "9,630",
      "2,012,670",
      "1,115,857",
      "10,320",
    ]);
    for (const locale of locales)
      for (const amount of amounts) expect(text(locale)).toContain(amount);
  });

  it.each(locales)("links the %s calculator to the guide", (locale) => {
    const { container } = render(<LocalizedMinimumWagePage locale={locale} />);
    expect(
      screen.getByRole("table", {
        name: guideComparisons[slug][locale].question,
      }),
    ).toBeVisible();
    expect(
      container.querySelector(`a[href^="/${locale}/guides/${slug}"]`),
    ).not.toBeNull();
  });
});
