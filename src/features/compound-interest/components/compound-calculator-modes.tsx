"use client";

import { useState } from "react";

import { getCompoundDictionary, type CompoundLocale } from "../i18n";
import { CompoundByCountCalculator } from "./compound-by-count-calculator";
import { CompoundInterestCalculator } from "./compound-interest-calculator";

type Mode = "period" | "count";

export function CompoundCalculatorModes({
  locale = "ko",
}: {
  locale?: CompoundLocale;
}) {
  const copy = getCompoundDictionary(locale).byCount;
  const [mode, setMode] = useState<Mode>("period");

  const modeSwitch = (
    <div
      role="group"
      aria-label={copy.modeLabel}
      className="inline-flex shrink-0 rounded-lg border bg-muted p-0.5 text-sm"
    >
      {(
        [
          ["period", copy.modePeriod],
          ["count", copy.modeCount],
        ] as const
      ).map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={mode === value}
          onClick={() => setMode(value)}
          className="rounded-md px-3 py-1 font-medium text-muted-foreground transition aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {label}
        </button>
      ))}
    </div>
  );

  // Both stay mounted so inputs survive switching modes.
  return (
    <>
      <div hidden={mode !== "period"}>
        <CompoundInterestCalculator locale={locale} modeSwitch={modeSwitch} />
      </div>
      <div hidden={mode !== "count"}>
        <CompoundByCountCalculator locale={locale} modeSwitch={modeSwitch} />
      </div>
    </>
  );
}
