import { render, screen } from "@testing-library/react";
import Decimal from "decimal.js";
import { describe, expect, it } from "vitest";
import { guideComparisons } from "@/content/guide-comparisons";
import { guideContent } from "@/content/guides";
import { calculatePartTimeMonthlyPay } from "@/features/part-time-monthly-pay/calculate";
import { LocalizedPartTimeMonthlyPayPage } from "@/features/part-time-monthly-pay/components/localized-part-time-monthly-pay-page";
import { calculateWeeklyHolidayPay } from "@/features/weekly-holiday-pay/calculate";

const slug = "part-time-pay-with-holiday-pay";
const wage = 10_700;
const locales = ["ko", "en"] as const;

function schedule(hoursPerDay: number, daysPerWeek: number) {
  const base = calculatePartTimeMonthlyPay({
    hourlyWage: wage,
    hoursPerDay,
    daysPerWeek,
  });
  const holiday = calculateWeeklyHolidayPay({
    hourlyWage: new Decimal(wage),
    weeklyHours: new Decimal(base.weeklyHours),
    completedScheduledDays: true,
  });
  const weeksPerMonth = base.monthlyPay / base.weeklyPay;
  return {
    weekly: holiday.weeklyTotalPay.toNumber(),
    holiday: holiday.weeklyHolidayPay.toNumber(),
    without: Math.round(base.monthlyPay),
    withHoliday: Math.round(holiday.weeklyTotalPay.toNumber() * weeksPerMonth),
  };
}

const text = (locale: "ko" | "en") =>
  guideContent[slug][locale].sections.map(([, body]) => body).join(" ");

describe("part-time pay with weekly holiday pay guide", () => {
  it.each([
    [0, 7, 2, 651_349, 651_349],
    [1, 5, 3, 697_874, 837_449],
    [2, 5, 4, 930_499, 1_116_599],
  ])(
    "reproduces comparison row %i with the calculator engines",
    (row, hours, days, without, withHoliday) => {
      expect(schedule(hours, days)).toMatchObject({ without, withHoliday });
      for (const locale of locales) {
        const cells = guideComparisons[slug][locale].rows[row];
        expect(cells[1]).toContain(without.toLocaleString("en-US"));
        expect(cells[2]).toContain(withHoliday.toLocaleString("en-US"));
      }
    },
  );

  it("reproduces the remaining amounts quoted in the article", () => {
    const twenty = schedule(5, 4);
    const amounts = [
      twenty.holiday,
      twenty.weekly * 4,
      schedule(5, 3).withHoliday - schedule(7, 2).withHoliday,
      Math.round(twenty.withHoliday * (1 - 0.033)),
      schedule(8, 5).withHoliday,
      wage * 1.2,
      12_000 / 1.2,
      wage * 209,
    ].map(Math.round);
    expect(amounts).toEqual([
      42_800, 1_027_200, 186_100, 1_079_751, 2_233_197, 12_840, 10_000,
      2_236_300,
    ]);
    for (const locale of locales)
      for (const amount of amounts)
        expect(text(locale)).toContain(amount.toLocaleString("en-US"));
  });

  it.each(locales)("links the %s calculator to the guide", (locale) => {
    const { container } = render(
      <LocalizedPartTimeMonthlyPayPage locale={locale} />,
    );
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
