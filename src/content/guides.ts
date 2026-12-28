import {
  costGuideSlugs,
  costGuideSources,
  costGuideContent,
} from "./cost-comparison-guides";
import {
  housingGuideSlugs,
  housingGuideSources,
  housingGuideContent,
} from "./housing-guides";
import {
  dividendGuideSlugs,
  dividendGuideSources,
  dividendGuideContent,
} from "./dividend-guides";
import {
  businessGuideSlugs,
  businessGuideSources,
  businessGuideContent,
} from "./business-guides";
import {
  workGuideSlugs,
  workGuideSources,
  workGuideContent,
} from "./work-guides";
export type GuideLocale = "ko" | "en";

export const guideSlugs = [
  ...workGuideSlugs,
  ...businessGuideSlugs,
  ...costGuideSlugs,
  ...housingGuideSlugs,
  ...dividendGuideSlugs,
  "cagr-vs-average-return",
  "annualize-growth-correctly",
  "ytm-vs-current-yield",
  "bond-price-and-yield",
  "currency-conversion-rate-check",
  "net-salary-vs-withholding",
] as const;

export type GuideSlug = (typeof guideSlugs)[number];

export const guideReviewedOn = "2026-11-02";

export const guidePublishedOn: Record<GuideSlug, string> = {
  "part-time-pay-with-holiday-pay": "2026-12-23",
  "operating-margin-calculation": "2026-12-23",
  "loan-term-total-interest": "2026-11-02",
  "refinancing-break-even": "2026-11-02",
  "investment-fees-compound": "2026-11-02",
  "cagr-vs-average-return": "2026-10-30",
  "annualize-growth-correctly": "2026-10-30",
  "ytm-vs-current-yield": "2026-10-30",
  "bond-price-and-yield": "2026-10-30",
  "currency-conversion-rate-check": "2026-10-30",
  "net-salary-vs-withholding": "2026-11-02",
  "rent-conversion-rate-cap": "2026-12-24",
  "after-tax-dividend": "2026-12-28",
};

// A guide published after the last fleet-wide review was checked on publication.
export function guideCheckedOn(slug: GuideSlug): string {
  const published = guidePublishedOn[slug];
  return published > guideReviewedOn ? published : guideReviewedOn;
}

const returnSource = {
  label: "FINRA — Returns, Explained",
  href: "https://syndication.finra.org/content/how-are-your-investments-doing-returns-explained",
};

export const guideSources: Record<
  GuideSlug,
  readonly { label: string; href: string }[]
> = {
  ...workGuideSources,
  ...businessGuideSources,
  ...costGuideSources,
  ...housingGuideSources,
  ...dividendGuideSources,
  "net-salary-vs-withholding": [
    {
      label: "NTS — Monthly earned-income withholding and tax-table example",
      href: "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7862&mi=6583",
    },
    {
      label: "NTS — Annual earned-income tax credits",
      href: "https://g.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7875&mi=6596",
    },
  ],
  "cagr-vs-average-return": [returnSource],
  "annualize-growth-correctly": [returnSource],
  "ytm-vs-current-yield": [
    {
      label: "Fidelity — Bond & CD prices, rates, and yields",
      href: "https://www.fidelity.com/learning-center/investment-products/fixed-income-bonds/bond-prices-rates-yields",
    },
  ],
  "bond-price-and-yield": [
    {
      label: "SEC Investor.gov — Interest Rate Risk",
      href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-86",
    },
  ],
  "currency-conversion-rate-check": [
    {
      label: "ECB — Euro foreign exchange reference rates",
      href: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html",
    },
    {
      label: "CFPB — Sending money to another country",
      href: "https://www.consumerfinance.gov/consumer-tools/sending-money/",
    },
  ],
};

type GuideCopy = {
  title: string;
  description: string;
  calculatorHref: string;
  calculatorLabel: string;
  relatedCalculators?: readonly { href: string; label: string }[];
  sections: readonly (readonly [string, string])[];
};

export const guideContent: Record<GuideSlug, Record<GuideLocale, GuideCopy>> = {
  ...workGuideContent,
  ...businessGuideContent,
  ...costGuideContent,
  ...housingGuideContent,
  ...dividendGuideContent,
  "net-salary-vs-withholding": {
    ko: {
      title: "실수령액 추정과 근로소득 간이세액표는 왜 다를까?",
      description:
        "같은 월급이라도 실수령액 계산기의 간편 소득세 추정과 간이세액표 원천징수액이 다른 이유, 가족 수 입력과 비교 방법을 설명합니다.",
      calculatorHref: "/ko/finance/earned-income-withholding-tax",
      calculatorLabel: "근로소득 원천징수세액 계산기 열기",
      relatedCalculators: [
        { href: "/ko/employment/net-salary", label: "실수령액 계산기 열기" },
      ],
      sections: [
        [
          "어떤 질문에 답하는 계산인가요?",
          "실수령액 계산기는 급여에서 보험료와 간편 추정 세금을 뺀 예산용 금액을 보여 줍니다. 근로소득 원천징수세액 계산기는 월 과세급여와 공제대상 가족 수를 간이세액표에 적용해 소득세와 지방소득세를 구합니다. 원천징수액은 최종 연간 세금이나 환급액과 같지 않으며, 원천징수세액 계산기만으로 전체 실수령액을 구할 수 없습니다.",
        ],
        [
          "같은 사람을 입력하려면 가족 수부터 맞추세요",
          "CalCome 실수령액 계산기의 부양가족 수는 본인을 제외하고, 원천징수세액 계산기의 공제대상 가족 수는 본인을 포함합니다. 본인만 있고 자녀가 없는 예시는 각각 0명과 1명입니다. 같은 숫자를 복사하면 같은 사람을 비교하는 것이 아닐 수 있습니다. 실제 공제대상 가족과 자녀의 요건은 별도로 확인하세요.",
        ],
        [
          "월 350만원의 세금 항목만 비교한 예시",
          "월 급여 3,500,000원, 상여 0원, 월 비과세 0원, 본인 외 공제대상 가족과 자녀 0명으로 둡니다. 세금 계산 방식만 보기 위해 실수령액 계산기의 국민연금·건강보험·장기요양·고용보험을 모두 끕니다. 이는 비교를 위한 가상 조건이며 보험 가입자가 임의로 납부를 면제받을 수 있다는 뜻이 아닙니다. 이때 간편 소득세는 201,208원, 지방소득세는 20,120원입니다. 간이세액표 방식의 100% 원천징수는 각각 127,220원과 12,720원입니다. 표에는 이 세금 항목만 비교하며 실제 실수령액은 제시하지 않습니다.",
        ],
        [
          "간편 추정값은 어떻게 나왔나요?",
          "현재 실수령액 모델은 연환산 과세급여 42,000,000원에서 근로소득공제 11,550,000원과 본인 공제 1,500,000원을 뺀 28,950,000원에 누진세율을 적용합니다. 이 급여의 근로소득세액공제 한도는 740,000−(42,000,000−33,000,000)×0.008=668,000원입니다. 산출세액 3,082,500원에서 668,000원을 빼고 12로 나눈 뒤 원 미만을 버려 201,208원이 됩니다. 모델은 급여별 공제 한도와 근로소득공제 2,000만원 상한을 반영하지만 다른 연말정산 공제·감면이나 월 간이세액표의 가정 전체를 재현하지 않습니다. 따라서 이 예시를 최종 연말정산 세금이나 법정 월 원천징수액으로 해석하지 마세요.",
        ],
        [
          "80%와 120%는 세율이 아닙니다",
          "국세청 안내의 3,500천원 이상 3,520천원 미만·공제대상 가족 1명 행은 소득세 127,220원입니다. 원천징수 비율은 이 표 세액에 적용하는 비율입니다. 이 계산기는 소득세와 지방소득세의 10원 미만을 버립니다. 비율을 낮춘다고 최종 연간 세금이 그만큼 줄어드는 것은 아니며, 실제 적용은 회사에 제출한 선택과 급여 지급 조건을 확인해야 합니다.",
        ],
        [
          "급여명세서와 대조할 때",
          "총급여와 월 과세급여, 상여 지급 시점, 가족 수의 본인 포함 여부, 원천징수 비율을 먼저 맞추세요. 세금 항목끼리 비교한 다음 실제 보험료와 그 밖의 공제를 따로 대조하세요. 이 예시는 자녀가 없으므로 자녀 공제액의 적용일을 검증하는 사례가 아닙니다. 국세청 월 원천징수 안내는 표의 구조·가족 수·비율·해당 행을 확인하는 근거이며, 그 페이지의 모든 요율이 최신이라는 보증은 아닙니다.",
        ],
      ],
    },
    en: {
      title: "South Korea Take-Home Estimates vs. Monthly Withholding",
      description:
        "Why a simplified take-home salary tax estimate differs from the monthly withholding table, with matched family inputs and a tax-only comparison.",
      calculatorHref: "/en/finance/earned-income-withholding-tax",
      calculatorLabel: "Open the Earned Income Withholding Tax Calculator",
      relatedCalculators: [
        {
          href: "/en/employment/net-salary",
          label: "Open the Net Salary Calculator",
        },
      ],
      sections: [
        [
          "Which question does each calculator answer?",
          "The Net Salary Calculator estimates a budgeting amount after insurance and simplified taxes. The Earned Income Withholding Tax Calculator applies the monthly table to taxable salary and qualifying family count, then calculates income tax and local income tax. Withholding is not the final annual liability or refund. The withholding calculator alone does not calculate complete take-home pay.",
        ],
        [
          "Match the person before comparing the numbers",
          "CalCome's Net Salary Calculator excludes you from its dependent count; the withholding calculator includes you in its qualifying family count. An employee with no other qualifying family members and no children enters zero in the former and one in the latter. Copying the same count can compare different people. Verify actual family and child eligibility separately.",
        ],
        [
          "A tax-only example at KRW 3.5 million per month",
          "Use monthly salary KRW 3,500,000, zero bonus, zero monthly non-taxable pay, no other qualifying family members and no children. Turn off pension, health, long-term care and employment insurance in Net Salary solely to isolate the tax methods. This artificial comparison does not imply that an insured employee can choose not to pay contributions. The simplified income tax is KRW 201,208 and local income tax KRW 20,120. The table-based result at 100% is KRW 127,220 and KRW 12,720. Compare these tax components only; no actual take-home pay is presented here.",
        ],
        [
          "Reproducing the simplified estimate",
          "The current Net Salary model annualizes taxable pay to KRW 42,000,000, subtracts an earned-income deduction of KRW 11,550,000 and a personal deduction of KRW 1,500,000, then applies progressive rates to KRW 28,950,000. The wage-dependent credit cap is 740,000−(42,000,000−33,000,000)×0.008 = KRW 668,000. Subtracting this from calculated tax of KRW 3,082,500, dividing by 12 and truncating to whole won gives KRW 201,208. The model includes wage-dependent credit limits and the KRW 20 million earned-income deduction ceiling, but does not reproduce all year-end deductions, reliefs or monthly-table assumptions. This is not a final year-end liability or statutory monthly withholding amount.",
        ],
        [
          "80% and 120% are withholding choices, not tax rates",
          "The NTS example row for taxable monthly pay from KRW 3,500,000 up to but excluding KRW 3,520,000 and one qualifying family member gives income tax of KRW 127,220. The selected percentage scales that table amount. This calculator truncates income tax and local income tax to KRW 10. Selecting less withholding does not reduce final annual tax by that percentage. Check the choice submitted to the employer and the actual payment conditions.",
        ],
        [
          "Comparing with a payslip",
          "First align gross versus taxable pay, bonus timing, whether the employee is included in the family count, and the withholding percentage. Compare tax with tax, then reconcile actual insurance and other deductions separately. This child-free example does not verify any child-credit effective date. The monthly NTS reference supports the table structure, family count, percentages and cited salary row; it is not a guarantee that every rate shown on that page is current.",
        ],
      ],
    },
  },
  "cagr-vs-average-return": {
    ko: {
      title: "CAGR과 평균 수익률은 왜 다를까?",
      description:
        "복리 성장률인 CAGR과 연도별 수익률의 산술평균이 서로 다른 이유를 예시로 설명합니다.",
      calculatorHref: "/ko/finance/cagr",
      calculatorLabel: "CAGR 계산기 열기",
      sections: [
        [
          "핵심 차이",
          "CAGR은 시작값과 종료값을 하나의 일정한 복리 성장률로 연결합니다. 반면 산술평균은 각 기간 수익률을 더해 기간 수로 나눕니다. 변동성이 있으면 두 값은 달라질 수 있습니다.",
        ],
        [
          "간단한 예시",
          "추가 입출금 없이 100이 첫해 50% 올라 150이 된 뒤 다음 해 정확히 3분의 1(약 33.33%) 내려 100으로 돌아왔다고 가정합니다. 2년 CAGR은 (100 ÷ 100)^(1 ÷ 2) − 1 = 0%이지만, 연도별 수익률의 산술평균은 약 8.33%입니다.",
        ],
        [
          "계산기에 입력하기",
          "시작값 100, 종료값 121, 기간 2년을 입력하면 CAGR은 10%, 누적 성장률은 21%입니다. 같은 통화와 평가 기준의 두 값을 쓰고, 수수료·배당을 포함했는지 일관되게 처리하세요. 이 숫자는 설명용 가정이며 실제 상품 성과가 아닙니다.",
        ],
        [
          "언제 쓰나",
          "서로 다른 기간의 시작값과 종료값 성장을 비교할 때 CAGR이 유용합니다. 중간 입출금이 있었다면 두 시점만 보는 CAGR 대신 현금흐름을 반영하는 수익률 지표가 필요합니다.",
        ],
      ],
    },
    en: {
      title: "CAGR vs. Average Return: Why They Differ",
      description:
        "Understand why compound annual growth rate can differ from the arithmetic average of periodic returns.",
      calculatorHref: "/en/finance/cagr",
      calculatorLabel: "Open the CAGR Calculator",
      sections: [
        [
          "The core difference",
          "CAGR connects a beginning and ending value with one constant compounded annual rate. An arithmetic average simply adds periodic returns and divides by the number of periods.",
        ],
        [
          "A simple example",
          "Assume no deposits or withdrawals. A balance of 100 rises 50% to 150, then falls exactly one third (about 33.33%) back to 100. Its two-year CAGR is (100 ÷ 100)^(1 ÷ 2) − 1 = 0%, while the arithmetic average of the annual returns is about 8.33%.",
        ],
        [
          "Enter it in the calculator",
          "Enter a beginning value of 100, an ending value of 121, and 2 years: CAGR is 10% and cumulative growth is 21%. Use the same currency and valuation basis at both endpoints, treating fees and distributions consistently. These are illustrative assumptions, not product performance.",
        ],
        [
          "When CAGR is useful",
          "Use CAGR to compare beginning-to-ending growth across different horizons. If contributions or withdrawals occurred, use a cash-flow-aware return measure instead of relying on two endpoints.",
        ],
      ],
    },
  },
  "annualize-growth-correctly": {
    ko: {
      title: "짧은 기간 성장률을 연환산할 때 주의할 점",
      description:
        "월간·분기 성장률을 연간 수치로 바꿀 때 단순 곱셈이 왜 오해를 만들 수 있는지 설명합니다.",
      calculatorHref: "/ko/finance/cagr",
      calculatorLabel: "CAGR 계산기에서 기간 비교하기",
      sections: [
        [
          "연환산은 단순 곱셈이 아니다",
          "복리 기준 연환산은 기간 수익률이 반복된다고 가정해 거듭제곱으로 환산합니다. 한 달 수익률에 12를 곱하는 방식은 복리 효과를 반영하지 않습니다.",
        ],
        [
          "공식과 수치 예시",
          "한 달 성장률이 2%라면 복리 연환산은 (1 + 0.02)^12 − 1 = 약 26.82%입니다. 단순히 2% × 12 = 24%로 계산한 값과 다릅니다. 분기 성장률은 같은 방식에서 지수 4를 사용합니다. 이는 한 달 또는 한 분기의 성장이 같은 비율로 반복된다는 가정입니다.",
        ],
        [
          "CAGR 계산기에서 확인하기",
          "시작값 100, 종료값 102, 기간 단위 ‘개월’, 기간 1을 입력하면 연환산 CAGR 약 26.82%와 실제 누적 성장률 2%를 비교할 수 있습니다. 이미 연환산된 금리를 다시 연환산하지 말고, 단순 연율로 표시된 상품 금리와도 구분하세요.",
        ],
        [
          "짧은 표본의 함정",
          "한두 달의 큰 움직임을 1년으로 연환산하면 매우 큰 숫자가 나올 수 있습니다. 이는 같은 속도가 1년 내내 지속된다는 뜻이 아니라 비교를 위한 수학적 환산입니다.",
        ],
        [
          "해석 방법",
          "연환산 수치와 함께 실제 관측 기간, 총 변화율, 시작값과 종료값을 같이 보세요. 짧은 기간일수록 지속 가능성에 대한 판단을 별도로 해야 합니다.",
        ],
      ],
    },
    en: {
      title: "How to Annualize Short-Term Growth Without Misreading It",
      description:
        "Learn why monthly or quarterly growth should not be annualized by simple multiplication.",
      calculatorHref: "/en/finance/cagr",
      calculatorLabel: "Compare periods with the CAGR Calculator",
      sections: [
        [
          "Annualization is not simple multiplication",
          "Compound annualization assumes the period return repeats and compounds. Multiplying a one-month return by 12 ignores that compounding effect.",
        ],
        [
          "Formula and worked example",
          "For a one-month gain of 2%, compound annualization is (1 + 0.02)^12 − 1, or about 26.82%. Multiplying 2% by 12 instead gives 24%. For a quarterly return use an exponent of 4. This comparison assumes the same proportional gain repeats each period.",
        ],
        [
          "Check it in the CAGR calculator",
          "Enter 100 as the beginning value, 102 as the ending value, and 1 month as the period. Compare the annualized CAGR of about 26.82% with the observed total gain of 2%. Do not annualize an already annualized rate again, or confuse this compound measure with a quoted simple annual rate.",
        ],
        [
          "The short-sample trap",
          "Annualizing an unusually strong month can produce a dramatic number. It is a mathematical comparison, not a claim that the same pace will continue for a full year.",
        ],
        [
          "How to interpret it",
          "Read the annualized figure together with the observed period, total change, beginning value, and ending value. The shorter the period, the more cautious the sustainability interpretation should be.",
        ],
      ],
    },
  },
  "ytm-vs-current-yield": {
    ko: {
      title: "채권 YTM과 현재수익률의 차이",
      description:
        "만기수익률(YTM)과 현재수익률이 무엇을 포함하고 무엇을 놓치는지 비교합니다.",
      calculatorHref: "/ko/finance/bond-yield-to-maturity",
      calculatorLabel: "채권 만기수익률 계산기 열기",
      sections: [
        [
          "현재수익률",
          "현재수익률은 연간 쿠폰 이자를 현재 시장가격으로 나눈 단순 비율입니다. 빠르게 이자 현금흐름을 비교하기 좋지만 만기 때의 액면 상환 차이는 포함하지 않습니다.",
        ],
        [
          "만기수익률",
          "YTM은 쿠폰과 만기 액면상환액을 모두 현재 가격과 일치시키는 할인율을 찾습니다. 따라서 액면가보다 싸거나 비싸게 산 효과까지 반영합니다.",
        ],
        [
          "1년 만기 채권 예시",
          "액면가 1,000, 가격 950, 연 쿠폰금리 5%, 만기 1년, 연 1회 지급을 가정합니다. 연 이자는 50이므로 현재수익률은 50 ÷ 950 = 약 5.26%입니다. 1년 뒤 이자 50과 원금 1,000을 받는 YTM은 1,050 ÷ 950 − 1 = 약 10.53%입니다. 계산기에 이 다섯 입력값을 그대로 넣어 비교할 수 있습니다.",
        ],
        [
          "예시의 가정",
          "쿠폰 지급일 직후 매수하고, 약속한 현금흐름이 전액 지급되며, 세금·비용·발생이자는 없다고 가정한 예시입니다. 여러 번 받는 쿠폰을 YTM으로 재투자하지 못하거나 중도 매도하면 실제 복리 수익률은 달라집니다. 계산기는 지급주기에 따른 명목 연율 YTM을 표시합니다.",
        ],
        [
          "같이 봐야 하는 이유",
          "두 지표의 차이가 크다면 현재 가격과 액면가의 차이가 중요한 단서일 수 있습니다. 실제 거래에는 발생이자, 세금, 거래비용, 콜옵션, 신용위험 같은 추가 조건도 확인해야 합니다.",
        ],
      ],
    },
    en: {
      title: "Yield to Maturity vs. Current Yield",
      description:
        "Compare what bond YTM and current yield include, and why the two measures can diverge.",
      calculatorHref: "/en/finance/bond-yield-to-maturity",
      calculatorLabel: "Open the Bond YTM Calculator",
      sections: [
        [
          "Current yield",
          "Current yield divides annual coupon income by the bond's current market price. It is useful for a quick income comparison but ignores the gain or loss between market price and face value at maturity.",
        ],
        [
          "Yield to maturity",
          "YTM finds the discount rate that makes all coupon payments plus the face-value repayment equal the current price. It therefore captures the effect of buying above or below face value.",
        ],
        [
          "A one-year worked example",
          "Assume face value 1,000, price 950, annual coupon rate 5%, one year to maturity, and one annual payment. Coupon income is 50, so current yield is 50 ÷ 950, about 5.26%. Receiving 50 plus 1,000 after one year gives YTM of 1,050 ÷ 950 − 1, about 10.53%. Enter those five inputs in the calculator to compare them.",
        ],
        [
          "Assumptions behind the example",
          "Purchase is immediately after a coupon date, every promised payment is made, and taxes, costs, and accrued interest are excluded. With multiple coupons, realized compound returns can differ if reinvestment rates change or you sell early. The calculator quotes nominal annual YTM for the selected payment frequency.",
        ],
        [
          "Why compare both",
          "A wide gap can signal that the price-to-face-value difference matters. Real bonds may also involve accrued interest, taxes, transaction costs, call features, and credit risk.",
        ],
      ],
    },
  },
  "bond-price-and-yield": {
    ko: {
      title: "채권 가격이 오르면 수익률은 왜 내려갈까?",
      description:
        "고정된 쿠폰 현금흐름과 시장가격 사이의 관계로 채권 가격과 수익률의 반대 움직임을 설명합니다.",
      calculatorHref: "/ko/finance/bond-yield-to-maturity",
      calculatorLabel: "가격을 바꿔 YTM 비교하기",
      sections: [
        [
          "쿠폰은 그대로인데 가격은 변한다",
          "고정금리 채권은 약속된 쿠폰이 정해져 있습니다. 같은 쿠폰을 받는 채권의 시장가격이 올라가면 새 매수자가 지불하는 가격 대비 현금흐름의 매력은 낮아집니다.",
        ],
        [
          "할인채와 프리미엄채",
          "액면가보다 낮게 사면 만기 액면상환에서 추가 이익이 생길 수 있고, 액면가보다 높게 사면 반대 효과가 생깁니다. YTM은 이 가격 차이와 쿠폰을 함께 반영합니다.",
        ],
        [
          "가격만 바꾸는 예시",
          "액면가 1,000, 연 쿠폰금리 5%, 만기 1년, 연 1회 지급을 고정하면 마지막 현금흐름은 1,050입니다. 가격이 950이면 YTM은 약 10.53%, 1,000이면 5%, 1,050이면 0%입니다. 약속한 현금흐름이 같을 때 더 비싸게 살수록 수익률이 낮아지는 관계를 직접 확인할 수 있습니다.",
        ],
        [
          "적용 범위",
          "위 숫자는 세금·비용·발생이자·부도를 제외한 설명용 고정금리 채권 예시입니다. 변동금리·콜옵션 채권이나 채권 펀드에는 이 단순 예시를 그대로 적용할 수 없습니다. 장기 채권의 가격 변화는 만기뿐 아니라 현금흐름 구조에도 영향을 받습니다.",
        ],
        [
          "비교할 때 고정할 것",
          "가격 효과를 비교하려면 액면가, 쿠폰금리, 만기, 지급주기를 같게 두고 시장가격만 바꿔 보세요. 그러면 가격과 YTM의 관계를 분리해 볼 수 있습니다.",
        ],
      ],
    },
    en: {
      title: "Why Bond Yields Fall When Bond Prices Rise",
      description:
        "See how fixed coupon cash flows create the inverse relationship between bond price and yield.",
      calculatorHref: "/en/finance/bond-yield-to-maturity",
      calculatorLabel: "Change price and compare YTM",
      sections: [
        [
          "The coupon stays fixed while price moves",
          "A fixed-rate bond promises a defined coupon. If the market price rises while those cash flows stay the same, a new buyer pays more for the same promised payments.",
        ],
        [
          "Discount and premium bonds",
          "Buying below face value can add a gain when face value is repaid at maturity; buying above face value creates the opposite effect. YTM combines that price difference with coupon cash flows.",
        ],
        [
          "Change only the price",
          "Fix face value at 1,000, annual coupon at 5%, maturity at one year, and frequency at one payment per year. The final cash flow is 1,050. At price 950, YTM is about 10.53%; at 1,000 it is 5%; at 1,050 it is 0%. Paying more for the same promised cash flow lowers the yield.",
        ],
        [
          "Where the example applies",
          "These are illustrative fixed-rate bond inputs excluding taxes, costs, accrued interest, and default. Floating-rate or callable bonds and bond funds cannot be reduced to this example. Longer-term price sensitivity depends on the timing and structure of cash flows as well as maturity.",
        ],
        [
          "Hold other inputs constant",
          "To isolate the price effect, keep face value, coupon rate, maturity, and payment frequency unchanged and vary only market price. The resulting YTM comparison makes the inverse relationship easier to see.",
        ],
      ],
    },
  },
  "currency-conversion-rate-check": {
    ko: {
      title: "환율 변환 전에 꼭 확인할 4가지",
      description:
        "기준통화·상대통화·환율 방향·수수료를 구분해 환율 계산 실수를 줄이는 방법입니다.",
      calculatorHref: "/ko/finance/currency-conversion",
      calculatorLabel: "환율 변환 계산기 열기",
      sections: [
        [
          "기준통화와 상대통화",
          "설명용 환율 1 USD = 1,350 KRW의 역환율은 1 KRW = 1 ÷ 1,350 USD, 약 0.00074074 USD입니다. 역환율을 너무 일찍 반올림하면 왕복 계산에 차이가 생깁니다. 현재 시장 환율을 뜻하는 예시는 아닙니다.",
        ],
        [
          "곱할지 나눌지",
          "입력한 환율의 방향에 따라 변환은 곱셈 또는 나눗셈이 됩니다. 역환율을 함께 확인하면 방향을 뒤집는 실수를 발견하기 쉽습니다.",
        ],
        [
          "숫자로 확인하기",
          "1 USD = 1,350 KRW를 입력하면 100 USD × 1,350 = 135,000 KRW입니다. 반대로 135,000 KRW ÷ 1,350 = 100 USD입니다. 먼저 보내는 통화와 받는 통화를 정한 뒤 계산기의 환율 표시 방향을 확인하세요. 예시는 수수료와 스프레드가 없다는 가정입니다.",
        ],
        [
          "시장 환율과 실제 체결 환율",
          "검색에서 보는 기준 환율과 카드사·은행·환전소의 실제 적용 환율은 다를 수 있습니다. 스프레드와 수수료가 포함되면 최종 금액이 달라집니다.",
        ],
        [
          "시점 기록",
          "환율은 계속 변합니다. 비교나 기록 목적이라면 사용한 환율과 확인 시점을 함께 남겨야 나중에 결과를 재현할 수 있습니다.",
        ],
      ],
    },
    en: {
      title: "4 Checks to Make Before Converting Currency",
      description:
        "Avoid common exchange-rate mistakes by checking quote direction, inverse rates, fees, and timing.",
      calculatorHref: "/en/finance/currency-conversion",
      calculatorLabel: "Open the Currency Converter",
      sections: [
        [
          "Base and quote currency",
          "A quote such as 1,350 KRW per USD and its inverse express the same relationship in opposite directions. First identify how many units of the quote currency equal one unit of the base currency.",
        ],
        [
          "Multiply or divide",
          "Whether you multiply or divide depends on the direction of the rate you entered. Checking the inverse rate is a useful way to catch a reversed quote.",
        ],
        [
          "A worked conversion",
          "At an illustrative rate of 1 USD = 1,350 KRW, multiply 100 USD by 1,350 to get 135,000 KRW; divide 135,000 KRW by 1,350 to get 100 USD. The inverse is 1 ÷ 1,350, approximately 0.00074074 USD per KRW. Keep full precision until the final result. These are hypothetical figures excluding fees and spreads, not a live quote.",
        ],
        [
          "Reference rate vs. executable rate",
          "A reference market rate can differ from the rate offered by a bank, card issuer, broker, or exchange service. Spreads and fees can change the final amount.",
        ],
        [
          "Record the time",
          "Exchange rates move continuously. For comparisons you may need to reproduce later, record both the rate used and when it was observed.",
        ],
      ],
    },
  },
};

export function getGuide(locale: GuideLocale, slug: string) {
  if (!guideSlugs.includes(slug as GuideSlug)) return null;
  return guideContent[slug as GuideSlug][locale];
}
