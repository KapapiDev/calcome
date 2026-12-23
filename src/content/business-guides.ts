// Original, hypothetical business examples. They are not benchmarks or advice.
export const businessGuideSlugs = ["operating-margin-calculation"] as const;

export const businessGuideSources = {
  "operating-margin-calculation": [
    {
      label: "SEC — Beginners' Guide to Financial Statements (2014)",
      href: "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements",
    },
    {
      label:
        "Bank of Korea — 2025 corporate financial statistics (KDI summary, Korean)",
      href: "https://eiec.kdi.re.kr/policy/materialView.do?num=288345",
    },
    {
      label:
        "FSC Korea — K-IFRS 1118 income statement changes from 2027 (Korean)",
      href: "https://www.fsc.go.kr/no010101/85886",
    },
  ],
};

export const businessGuideSourceNotes = {
  [businessGuideSources["operating-margin-calculation"][0].href]: {
    ko: "미국 SEC의 투자자 교육 자료입니다. 매출총이익에서 영업비용을 뺀 값이 영업이익이고 이를 순매출로 나눈 비율이 영업이익률이라는 정의를 확인했습니다. 1,000만원 예시는 CalCome이 만든 가상 숫자입니다.",
    en: "U.S. SEC investor education supports the definitions used here: operating income is gross profit less operating expenses, and operating margin divides it by net revenue. The KRW 10 million example is CalCome's own hypothetical.",
  },
  [businessGuideSources["operating-margin-calculation"][1].href]: {
    ko: "2026년 10월 21일 발표된 한국은행 통계의 공식 요약입니다. 비금융 영리법인 전체의 매출액영업이익률 4.6%(2024년)와 5.2%(2025년)를 확인했습니다. 업종이나 규모별 기준값으로 쓰지 않습니다.",
    en: "An official summary of Bank of Korea statistics released on October 21, 2026. It supports the 4.6% (2024) and 5.2% (2025) aggregate operating margins for non-financial for-profit corporations. It is not an industry or size benchmark.",
  },
  [businessGuideSources["operating-margin-calculation"][2].href]: {
    ko: "2025년 12월 18일 금융위원회 보도자료입니다. K-IFRS 제1118호의 적용 시기와 영업손익 개념 변화, 현행 기준 영업손익의 주석 기재를 확인했습니다. 이 계산기는 회계기준에 따른 공시용 영업손익을 산출하지 않습니다.",
    en: "A Financial Services Commission release dated December 18, 2025. It supports the K-IFRS 1118 effective date, the wider operating category and the note disclosure of the current measure. Our calculator does not produce a figure for statutory reporting.",
  },
};

export const businessGuideContent = {
  "operating-margin-calculation": {
    ko: {
      title: "영업이익률 계산법: 공식과 예시, 순이익률과의 차이",
      description:
        "영업이익과 영업이익률 계산 공식을 매출 1,000만원 예시로 풀어 봅니다. 할인하면 이익률이 왜 떨어지는지, 목표 이익률에 필요한 매출은 얼마인지도 계산합니다.",
      calculatorHref: "/ko/finance/operating-profit",
      calculatorLabel: "영업이익률·영업이익 계산기 열기",
      relatedCalculators: [
        {
          href: "/ko/finance/break-even-sales",
          label: "손익분기 매출 계산기 열기",
        },
      ],
      sections: [
        [
          "영업이익률 계산 공식",
          "영업이익 = 매출액 − 매출원가 − 영업비용입니다. 영업이익률(%) = 영업이익 ÷ 매출액 × 100입니다. 한 달 매출이 1,000만원이고 매출원가가 600만원, 인건비와 임차료 같은 영업비용이 300만원이라면 영업이익은 100만원, 영업이익률은 10%입니다. 엑셀에서는 A2에 매출액, B2에 매출원가, C2에 영업비용을 넣고 =(A2-B2-C2)/A2를 입력한 뒤 셀 서식을 백분율로 바꾸면 됩니다.",
        ],
        [
          "매출총이익률, 순이익률과 무엇이 다른가요?",
          "어떤 비용까지 뺐는지가 다릅니다. 위 예시에서 매출원가만 빼면 매출총이익 400만원으로 40%입니다. 영업비용까지 빼면 영업이익률 10%가 나옵니다. 여기서 이자 20만원과 세금 10만원을 더 내고 다른 손익이 없다면 순이익은 70만원, 순이익률은 7%입니다. 본업에서 남기는 힘을 보려면 영업이익률을, 이자와 세금까지 낸 뒤 남는 돈을 보려면 순이익률을 확인하세요.",
        ],
        [
          "10% 할인하면 얼마나 더 팔아야 하나요?",
          "표의 예시는 1만원짜리를 1,000개 파는 가게입니다. 개당 원가는 6,000원이고 영업비용은 판매량과 상관없이 300만원입니다. 가격을 9,000원으로 내리면 개당 남는 돈이 4,000원에서 3,000원으로 줄어듭니다. 판매량이 30% 늘어 매출이 1,170만원이 되어도 영업이익은 90만원으로 할인 전보다 적습니다. 할인 전 영업이익 100만원을 되찾으려면 1,334개, 약 33.4%를 더 팔아야 합니다. 판매량이 늘면서 인건비나 배송비도 오른다면 필요한 수량은 더 많아집니다.",
        ],
        [
          "목표 영업이익률에 필요한 매출 구하기",
          "비용 합계가 900만원으로 정해져 있고 영업이익률 15%를 원한다면 900만원 ÷ (1 − 0.15)로 계산합니다. 필요한 매출은 약 1,058만 8,235원입니다. 비용에 1.15를 곱한 1,035만원은 영업이익률 15%가 아니라 약 13.04%입니다. 영업이익률은 비용이 아닌 매출을 기준으로 나누기 때문입니다. 매출이 늘 때 원가도 함께 늘어나는 업종이라면 손익분기 매출 계산기로 변동비와 고정비를 나눠 계산하세요.",
        ],
        [
          "영업이익률은 몇 %면 높은 편인가요?",
          "한국은행 집계에서 2025년 국내 비금융 영리법인 전체의 매출액영업이익률은 5.2%였습니다. 매출 1,000원에서 영업이익 52원을 남긴 셈입니다. 2024년 4.6%보다 0.6%포인트 올랐습니다. 다만 모든 업종과 규모를 합친 숫자라 내 사업의 합격선으로 쓰기는 어렵습니다. 같은 업종의 비슷한 규모와 비교하고, 내 사업의 지난해 같은 기간과도 견주어 보세요.",
        ],
        [
          "계산이 틀어지기 쉬운 부분",
          "매출에는 부가가치세처럼 대신 받아 납부할 돈을 넣지 않습니다. 매출과 비용은 같은 기간으로 맞춥니다. 대출이자는 영업비용이 아니므로 빼지 않고, 같은 인건비를 매출원가와 영업비용에 두 번 넣지 않습니다. 개인사업자라면 사장 본인의 인건비가 비용에 빠져 있어 법인보다 이익률이 높아 보일 수 있습니다. 비용이 매출보다 크면 영업이익률은 마이너스입니다.",
        ],
        [
          "2027년부터 상장사 영업이익을 비교할 때",
          "2027년 1월 1일 이후 시작하는 회계연도부터 K-IFRS 제1118호가 적용되면서 손익계산서의 영업손익 범위가 넓어집니다. 투자나 재무 등으로 분류되지 않는 손익이 영업손익에 들어갑니다. 같은 회사라도 2026년과 2027년 숫자를 그대로 비교하면 기준 차이가 섞일 수 있습니다. 현행 기준 영업손익은 주석에 따로 적도록 했으니 추세를 볼 때는 주석도 확인하세요. 이 글과 계산기는 매출액에서 매출원가와 영업비용을 빼는 단순한 방식을 씁니다.",
        ],
      ],
    },
    en: {
      title: "How to Calculate Operating Margin: Formula and Examples",
      description:
        "Work through operating profit and operating margin with a KRW 10 million example, see what a discount does to margin, and find the revenue a target margin needs.",
      calculatorHref: "/en/finance/operating-profit",
      calculatorLabel: "Open the Operating Profit Calculator",
      relatedCalculators: [
        {
          href: "/en/finance/break-even-sales",
          label: "Open the Break-Even Sales Calculator",
        },
      ],
      sections: [
        [
          "The operating margin formula",
          "Operating profit = revenue − cost of goods sold − operating expenses. Operating margin (%) = operating profit ÷ revenue × 100. With monthly revenue of KRW 10 million, cost of goods sold of KRW 6 million and operating expenses such as payroll and rent of KRW 3 million, operating profit is KRW 1 million and the margin is 10%. In a spreadsheet, put revenue in A2, cost of goods sold in B2 and operating expenses in C2, enter =(A2-B2-C2)/A2 and format the cell as a percentage.",
        ],
        [
          "How is it different from gross and net margin?",
          "The difference is which costs have been deducted. In the example, deducting only cost of goods sold leaves gross profit of KRW 4 million, or 40%. Deducting operating expenses as well gives the 10% operating margin. If the business then pays KRW 200,000 in interest and KRW 100,000 in tax with no other gains or losses, net profit is KRW 700,000 and net margin is 7%. Use operating margin to judge the core business and net margin to see what remains after interest and tax.",
        ],
        [
          "How many more units does a 10% discount need?",
          "The table describes a shop selling 1,000 units at KRW 10,000 each. Unit cost is KRW 6,000 and operating expenses stay at KRW 3 million regardless of volume. Cutting the price to KRW 9,000 reduces what each unit contributes from KRW 4,000 to KRW 3,000. Even if volume rises 30% and revenue reaches KRW 11.7 million, operating profit is KRW 900,000, less than before. Getting back to KRW 1 million takes 1,334 units, about 33.4% more. If payroll or delivery costs rise with volume, the required number is higher.",
        ],
        [
          "Find the revenue a target margin needs",
          "If total costs are fixed at KRW 9 million and you want a 15% operating margin, divide KRW 9 million by (1 − 0.15). The required revenue is about KRW 10,588,235. Multiplying costs by 1.15 gives KRW 10.35 million, which is a margin of about 13.04%, not 15%, because operating margin is a share of revenue rather than of cost. If costs rise with sales, separate variable and fixed costs in the Break-Even Sales Calculator.",
        ],
        [
          "What counts as a good operating margin?",
          "Bank of Korea statistics put the aggregate operating margin of South Korea's non-financial for-profit corporations at 5.2% in 2025, or KRW 52 of operating profit per KRW 1,000 of revenue. That is 0.6 percentage points above 4.6% in 2024. The figure combines every industry and size, so it is not a pass mark for one business. Compare with similar businesses in the same industry and with your own result for the same period last year.",
        ],
        [
          "Where the calculation goes wrong",
          "Exclude money you collect on behalf of others, such as value-added tax, from revenue. Match revenue and costs to the same period. Loan interest is not an operating expense, so leave it out, and do not count the same payroll under both cost of goods sold and operating expenses. A sole proprietor's own pay is often missing from costs, which can make the margin look higher than a company's. When costs exceed revenue, the margin is negative.",
        ],
        [
          "Comparing Korean listed companies from 2027",
          "K-IFRS 1118 applies to financial years beginning on or after January 1, 2027 and widens the operating category in the income statement. Items not classified elsewhere, such as in the investing or financing categories, fall into operating profit. Comparing a company's 2026 and 2027 figures directly can therefore mix in a change of definition. Companies must also report the current-basis figure in the notes, so check them when reading a trend. This guide and calculator use the simple method of deducting cost of goods sold and operating expenses from revenue.",
        ],
      ],
    },
  },
} as const;

export const businessGuideComparisons = {
  "operating-margin-calculation": {
    ko: {
      question: "매출이 늘었는데 영업이익률은 왜 떨어질까요?",
      assumption:
        "정가 1만원, 개당 원가 6,000원, 월 영업비용 300만원으로 고정한 가상의 가게입니다. 할인 전 판매량은 1,000개이고 부가가치세는 제외했습니다.",
      columns: ["조건", "매출액 · 매출원가", "영업이익 · 영업이익률"],
      rows: [
        ["정가 · 1,000개", "1,000만원 · 600만원", "100만원 · 10%"],
        ["10% 할인 · 1,000개", "900만원 · 600만원", "0원 · 0%"],
        ["10% 할인 · 1,300개", "1,170만원 · 780만원", "90만원 · 약 7.69%"],
      ],
      takeaway:
        "세 번째 조건은 매출이 170만원 늘었지만 영업이익은 10만원 줄었습니다. 할인을 정하기 전에 매출액보다 개당 남는 돈과 영업비용을 먼저 확인하세요.",
    },
    en: {
      question: "Why can operating margin fall when revenue rises?",
      assumption:
        "A hypothetical shop with a KRW 10,000 list price, KRW 6,000 unit cost and fixed monthly operating expenses of KRW 3 million. It sells 1,000 units before the discount. Value-added tax is excluded.",
      columns: [
        "Scenario",
        "Revenue · cost of goods sold",
        "Operating profit · margin",
      ],
      rows: [
        ["List price · 1,000 units", "KRW 10m · 6m", "KRW 1m · 10%"],
        ["10% off · 1,000 units", "KRW 9m · 6m", "KRW 0 · 0%"],
        ["10% off · 1,300 units", "KRW 11.7m · 7.8m", "KRW 0.9m · about 7.69%"],
      ],
      takeaway:
        "In the third scenario revenue rises by KRW 1.7 million while operating profit falls by KRW 100,000. Check what each unit contributes and your operating expenses before setting a discount.",
    },
  },
} as const;
