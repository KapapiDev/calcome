import { describe, expect, it } from "vitest";

import { calculateCompoundByCount } from "./calculate";
import { validateCompoundByCountForm } from "./validation";

describe("calculateCompoundByCount", () => {
  it("compounds a fixed rate per round", () => {
    const result = calculateCompoundByCount("1000000", "10", 3);
    expect(result.finalBalance).toBe("1331000");
    expect(result.totalGain).toBe("331000");
    expect(result.multiplier).toBe("1.331");
    expect(result.rounds.map((r) => r.balance)).toEqual([
      "1100000",
      "1210000",
      "1331000",
    ]);
    expect(result.rounds[2].roundGain).toBe("121000");
  });

  it("keeps principal unchanged at 0%", () => {
    expect(calculateCompoundByCount("500", "0", 5).finalBalance).toBe("500");
  });
});

describe("validateCompoundByCountForm", () => {
  it("accepts comma money and decimal rate", () => {
    expect(
      validateCompoundByCountForm({
        principal: "1,000,000",
        ratePercent: "1.5",
        count: "100",
      }).data,
    ).toEqual({ principal: "1000000", ratePercent: "1.5", count: 100 });
  });

  it("rejects out-of-range values", () => {
    const { data, errors } = validateCompoundByCountForm({
      principal: "0",
      ratePercent: "101",
      count: "1001",
    });
    expect(data).toBeUndefined();
    expect(Object.keys(errors).sort()).toEqual([
      "count",
      "principal",
      "ratePercent",
    ]);
  });
});
