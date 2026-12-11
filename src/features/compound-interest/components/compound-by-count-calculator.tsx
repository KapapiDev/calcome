"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { Calculator, ChartNoAxesCombined } from "lucide-react";

import {
  PrimaryResults,
  compactCalculatorSettingsClass,
  dashboardCalculatorWorkspaceClass,
} from "@/components/calculators/calculator-workspace";
import { useDisplayCurrency } from "@/components/calculators/currency-selector";
import { Button } from "@/components/ui/button";
import { formatMoneyInput } from "@/lib/input/money";

import {
  calculateCompoundByCount,
  type CompoundByCountResult,
} from "../calculate";
import { formatCompoundCurrency, formatMultiplier } from "../format";
import { getCompoundDictionary, type CompoundLocale } from "../i18n";
import { validateCompoundByCountForm } from "../validation";

type Field = "principal" | "ratePercent" | "count";

const inputClassName =
  "mt-1.5 h-10 w-full rounded-lg border bg-background px-3 pr-14 text-base tabular-nums shadow-sm outline-none transition placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 sm:text-sm";

export function CompoundByCountCalculator({
  locale = "ko",
  modeSwitch,
}: {
  locale?: CompoundLocale;
  modeSwitch?: ReactNode;
}) {
  const { currency } = useDisplayCurrency(locale);
  const dictionary = getCompoundDictionary(locale);
  const copy = dictionary.byCount;
  const { inputTitle, results: resultsTitle } = dictionary.calculator;
  const [values, setValues] = useState<Record<Field, string>>({
    principal: "",
    ratePercent: "",
    count: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [result, setResult] = useState<CompoundByCountResult | null>(null);
  const money = (value: string) =>
    formatCompoundCurrency(value, locale, currency);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateCompoundByCountForm(values, locale);
    setErrors(validation.errors);
    if (!validation.data) {
      setResult(null);
      return;
    }
    const { principal, ratePercent, count } = validation.data;
    setResult(calculateCompoundByCount(principal, ratePercent, count));
  }

  function handleReset() {
    setValues({ principal: "", ratePercent: "", count: "" });
    setErrors({});
    setResult(null);
  }

  const fields: {
    field: Field;
    label: string;
    unit: string;
    placeholder: string;
  }[] = [
    {
      field: "principal",
      label: copy.principalLabel,
      unit: currency,
      placeholder: "1,000,000",
    },
    {
      field: "ratePercent",
      label: copy.rateLabel,
      unit: "%",
      placeholder: "1",
    },
    {
      field: "count",
      label: copy.countLabel,
      unit: copy.countUnit,
      placeholder: "100",
    },
  ];

  return (
    <section aria-labelledby="by-count-title" className="space-y-8">
      <div className={dashboardCalculatorWorkspaceClass}>
        <form
          noValidate
          onSubmit={handleSubmit}
          className={`${compactCalculatorSettingsClass} min-w-0`}
        >
          <div className="mb-5">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="by-count-title"
                className="flex items-center gap-2 text-lg font-semibold"
              >
                <Calculator
                  className="size-5 text-primary"
                  aria-hidden="true"
                />
                {inputTitle}
              </h2>
              {modeSwitch}
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              {copy.description}
            </p>
          </div>
          <div className="grid gap-4">
            {fields.map(({ field, label, unit, placeholder }) => (
              <div key={field}>
                <label
                  htmlFor={`by-count-${field}`}
                  className="text-sm font-medium"
                >
                  {label} <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <input
                    id={`by-count-${field}`}
                    name={field}
                    value={values[field]}
                    placeholder={`${copy.placeholderPrefix}${placeholder}`}
                    inputMode="decimal"
                    autoComplete="off"
                    aria-invalid={Boolean(errors[field])}
                    aria-describedby={
                      errors[field] ? `by-count-${field}-error` : undefined
                    }
                    className={inputClassName}
                    onChange={(event) => {
                      const next =
                        field === "principal"
                          ? formatMoneyInput(event.target.value, values[field])
                          : event.target.value;
                      setValues((current) => ({ ...current, [field]: next }));
                    }}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center pt-1.5 text-sm text-muted-foreground">
                    {unit}
                  </span>
                </div>
                {errors[field] ? (
                  <p
                    id={`by-count-${field}-error`}
                    className="mt-1.5 text-sm text-destructive"
                  >
                    {errors[field]}
                  </p>
                ) : null}
              </div>
            ))}
            <Button type="submit" size="lg" className="h-11 w-full">
              {copy.submit}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full"
              onClick={handleReset}
            >
              {copy.reset}
            </Button>
          </div>
        </form>

        <div className="min-w-0 space-y-3">
          <section
            aria-labelledby="by-count-result-title"
            className="rounded-xl border bg-card p-4 shadow-sm"
          >
            <h2
              id="by-count-result-title"
              className="flex items-center gap-2 text-lg font-semibold"
            >
              <ChartNoAxesCombined
                className="size-5 text-primary"
                aria-hidden="true"
              />
              {resultsTitle}
            </h2>
            <PrimaryResults
              metrics={[
                {
                  label: copy.finalBalance,
                  value: money(result?.finalBalance ?? "0"),
                  featured: true,
                },
                {
                  label: copy.totalGain,
                  value: money(result?.totalGain ?? "0"),
                },
                {
                  label: copy.multiplier,
                  value: result ? formatMultiplier(result.multiplier) : "-",
                },
              ]}
            >
              {result ? (
                <details className="mt-4" open>
                  <summary className="cursor-pointer text-sm font-semibold">
                    {copy.details}
                  </summary>
                  <div className="mt-3 max-h-[480px] overflow-auto rounded-lg border">
                    <table className="w-full min-w-[560px] border-collapse text-right text-sm tabular-nums">
                      <caption className="sr-only">{copy.tableCaption}</caption>
                      <thead className="sticky top-0 bg-muted">
                        <tr>
                          {copy.tableHeadings.map((heading) => (
                            <th
                              key={heading}
                              scope="col"
                              className="whitespace-nowrap border-b px-3 py-3 font-medium"
                            >
                              {heading}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.rounds.map((row) => (
                          <tr
                            key={row.round}
                            className="border-b last:border-0"
                          >
                            <th scope="row" className="px-3 py-2 font-medium">
                              {row.round}
                              {copy.roundSuffix}
                            </th>
                            <td className="px-3 py-2">{money(row.balance)}</td>
                            <td className="px-3 py-2">
                              {money(row.roundGain)}
                            </td>
                            <td className="px-3 py-2">
                              {money(row.totalGain)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              ) : null}
            </PrimaryResults>
            <p className="mt-3 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs">
              {copy.formula}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
