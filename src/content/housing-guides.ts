// Original, hypothetical lease examples. They are not legal advice.
export const housingGuideSlugs = ["rent-conversion-rate-cap"] as const;

const actHref = "https://www.law.go.kr/LSW/lsInfoP.do?lsId=001248&ancYnChk=0";
const decreeHref =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A3%BC%ED%83%9D%EC%9E%84%EB%8C%80%EC%B0%A8%EB%B3%B4%ED%98%B8%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const baseRateHref =
  "https://www.bok.or.kr/portal/singl/baseRate/list.do?dataSeCd=01&menuNo=200643";
const guidebookHref =
  "https://www.gg.go.kr/uploads/CONTENTS/site/gg/%EC%A3%BC%ED%83%9D%EC%9E%84%EB%8C%80%EC%B0%A8%EB%B3%B4%ED%98%B8%EB%B2%95+%ED%95%B4%EC%84%A4%EC%A7%91(%EA%B5%AD%ED%86%A0%EA%B5%90%ED%86%B5%EB%B6%80-%EB%B2%95%EB%AC%B4%EB%B6%80).pdf";
const mediationHref =
  "https://adrhome.reb.or.kr/adrhome/reb/transfer/transferCalculatorForm.do?Key=10404000000002022101900";
const marketHref = "https://www.reb.or.kr/r-one/portal/stat/easyStatPage.do";

export const housingGuideSources = {
  "rent-conversion-rate-cap": [
    {
      label: "Korea Law Information Center — Housing Lease Protection Act",
      href: actHref,
    },
    {
      label:
        "Korea Law Information Center — Enforcement Decree of the Housing Lease Protection Act",
      href: decreeHref,
    },
    { label: "Bank of Korea — Base Rate history", href: baseRateHref },
    {
      label:
        "MOLIT and MOJ — Housing Lease Protection Act guidebook (August 2020, Korean PDF)",
      href: guidebookHref,
    },
    {
      label:
        "REB and LH lease mediation committee — Housing rent conversion calculator",
      href: mediationHref,
    },
    {
      label:
        "Korea Real Estate Board R-ONE — Regional rent conversion rates, all housing",
      href: marketHref,
    },
  ],
};

export const housingGuideSourceNotes = {
  [actHref]: {
    ko: "2026년 1월 2일 시행 법률입니다. 갱신 조건(제6조의3), 5% 증액 한도(제7조), 월차임 전환 상한(제7조의2), 초과 지급분 반환청구(제10조의2)를 확인했습니다.",
    en: "The Act as in force from January 2, 2026. It supports the renewal terms (Article 6-3), 5% increase limit (Article 7), conversion cap (Article 7-2) and refund claim (Article 10-2).",
  },
  [decreeHref]: {
    ko: "2026년 7월 1일 시행 시행령입니다. 제9조에서 연 10%와 기준금리에 더하는 연 2%를 확인했습니다.",
    en: "The Decree as in force from July 1, 2026. Article 9 sets the 10% ceiling and the 2 percentage points added to the base rate.",
  },
  [baseRateHref]: {
    ko: "한국은행이 공시한 변경일별 기준금리입니다. 2026년 7월 16일 2.75%, 8월 27일 3.00%, 11월 26일 3.25%를 확인했습니다.",
    en: "The Bank of Korea's own table of base rate changes. It supports 2.75% from July 16, 3.00% from August 27 and 3.25% from November 26, 2026.",
  },
  [guidebookHref]: {
    ko: "갱신할 때 월세 전환에는 임차인 동의가 필요하다는 설명과 5% 제한의 적용 범위를 확인했습니다. 2020년 8월 자료라 책에 적힌 '기준금리+3.5%'는 쓰지 않고 현행 시행령의 2%를 적용했습니다.",
    en: "Supports the need for tenant consent when a renewal converts jeonse to rent, and the scope of the 5% limit. It dates from August 2020, so its 'base rate + 3.5%' is outdated; this guide uses the 2 points in the current Decree.",
  },
  [mediationHref]: {
    ko: "환산보증금과 임대료 인상률 계산식을 확인했습니다. 이 페이지는 민간임대주택법 제44조에 따른 계산이며 결과는 참고용이라고 안내합니다. 예시 금액은 CalCome이 만든 가상 숫자입니다.",
    en: "Supports the converted-deposit and increase-rate formulas. The page says it follows Article 44 of the Special Act on Private Rental Housing and that results are for reference. The example amounts are CalCome's own hypotheticals.",
  },
  [marketHref]: {
    ko: "'지역별 전월세 전환율_종합주택' 표에서 2026년 10월 전국 6.8%, 수도권 6.4%, 지방 7.5%, 서울 5.6%를 확인했습니다. 지역 평균이며 개별 주택의 적정 월세를 뜻하지 않습니다.",
    en: "The regional table for all housing shows 6.8% nationwide, 6.4% in the capital area, 7.5% elsewhere and 5.6% in Seoul for October 2026. These are regional averages, not a fair rent for a particular home.",
  },
};

export const housingGuideContent = {
  "rent-conversion-rate-cap": {
    ko: {
      title: "전월세 전환율 법정 상한: 전세를 월세로 바꿀 때 최대 얼마?",
      description:
        "2026년 12월 기준 주택 전월세 전환율 상한은 연 5.25%입니다. 보증금 1억원을 월세로 바꾸는 예시로 최대 월세, 5% 인상과 겹칠 때의 계산, 상한을 넘었을 때 할 일을 정리했습니다.",
      calculatorHref: "/ko/finance/rent-conversion-rate",
      calculatorLabel: "전월세 전환율 계산기 열기",
      relatedCalculators: [
        {
          href: "/ko/finance/jeonse-monthly-rent-conversion",
          label: "전세 월세 전환 계산기로 월세 구하기",
        },
        {
          href: "/ko/finance/jeonse-vs-rent",
          label: "전세·월세 비용 비교하기",
        },
      ],
      sections: [
        [
          "지금 법정 상한은 연 5.25%입니다",
          "주택임대차보호법은 보증금을 월세로 바꿀 때 쓸 수 있는 비율에 상한을 둡니다. 연 10%와 '한국은행 기준금리 + 2%포인트' 중 낮은 쪽입니다. 2026년 11월 26일부터 기준금리가 3.25%이므로 이 글을 확인한 12월 24일 기준 상한은 5.25%입니다. 기준금리가 8%를 넘지 않는 한 10%가 적용될 일은 없습니다.",
        ],
        [
          "최대 월세 계산하는 법",
          "최대 월세 = 월세로 돌리는 보증금 × 상한 ÷ 12입니다. 전세 3억원을 보증금 2억원으로 낮추면 1억원이 월세로 바뀝니다. 1억원 × 5.25% ÷ 12 = 43만 7,500원입니다. 나누는 기준은 전세금 3억원이 아니라 줄어든 1억원입니다. 엑셀에서는 A2에 전세금, B2에 새 보증금, C2에 5.25%를 넣고 =(A2-B2)*C2/12를 입력하세요.",
        ],
        [
          "집주인이 월세 50만원을 제안했다면?",
          "같은 조건에서 월세 50만원이면 1년에 600만원이고 전환율은 6%입니다. 상한보다 월 6만 2,500원, 1년이면 75만원이 많습니다. 법에는 상한을 넘겨 낸 월세를 돌려달라고 청구할 수 있다는 조항이 있습니다. 계약서에 서명하기 전이라면 계산 결과를 보여 주고 금액을 조정하는 편이 간단합니다.",
        ],
        [
          "계약을 갱신할 때 집주인 마음대로 월세로 바꿀 수 있나요?",
          "세입자가 계약갱신요구권을 쓰면 이전과 같은 조건으로 다시 계약한 것으로 봅니다. 국토교통부와 법무부의 해설집도 세입자 동의 없이 전세를 월세로 바꾸기는 어렵다고 설명합니다. 동의해서 바꾸더라도 법정 상한은 그대로 적용됩니다. 월세 전환을 받아들일지 먼저 정하고, 받아들인다면 상한 안에서 금액을 협의하세요.",
        ],
        [
          "5% 인상과 월세 전환을 같이 하면?",
          "갱신요구권을 쓴 계약의 임대료 인상 한도는 5%이고, 지역 조례로 더 낮을 수 있습니다. 5%는 한도일 뿐 자동으로 오르는 금액이 아닙니다. 전세 3억원을 5% 올리기로 합의했다면 3억 1,500만원입니다. 보증금을 2억원으로 두면 남은 1억 1,500만원을 월세로 바꿉니다. 1억 1,500만원 × 5.25% ÷ 12 = 50만 3,125원입니다. 임대차분쟁조정위원회 계산기처럼 월세를 보증금으로 환산해 더해도 3억 1,500만원, 인상률 5%로 맞아떨어집니다.",
        ],
        [
          "시중 전환율이 상한보다 높은데 무엇을 봐야 하나요?",
          "한국부동산원 통계에서 2026년 10월 주택 전월세 전환율은 전국 6.8%, 서울 5.6%였습니다. 지역별 평균 통계라 법정 상한과는 쓰임이 다릅니다. 살던 집의 보증금을 월세로 돌릴 때는 5.25%로 확인하고, 시중 전환율은 주변 매물의 월세가 비싼 편인지 견줄 때 참고하세요. 처음 들어가는 집의 계약에도 상한이 적용되는지는 이번에 확인한 공식 자료에 나와 있지 않습니다. 이 경우에는 임대차분쟁조정위원회에 문의하세요.",
        ],
        [
          "월세로 바꾸는 게 나에게 유리할까요?",
          "돌려받는 보증금으로 줄일 수 있는 비용과 비교하면 됩니다. 연 4%로 빌린 전세대출 1억원을 갚는다고 가정하면 이자가 월 약 33만 3,333원 줄어듭니다. 새로 내는 월세가 43만 7,500원이면 매달 약 10만 4,167원을 더 쓰는 셈입니다. 대출이 없다면 1억원을 맡겨 받을 수 있는 이자와 비교하세요. 관리비, 중도상환수수료, 세금은 이 계산에 넣지 않았습니다.",
        ],
        [
          "계약 전에 확인할 것",
          "기준금리가 바뀌면 상한도 바뀝니다. 2026년에만 7월 16일 4.75%, 8월 27일 5.00%, 11월 26일 5.25%로 올랐습니다. 월세 전환에 합의하는 날 한국은행 기준금리를 다시 확인하세요. 계약서에는 줄어든 보증금과 월세를 함께 적고, 보증금 차액을 언제 돌려받는지도 남겨 두세요. 이 글은 주택만 다루며 상가 계약에는 적용하지 않습니다.",
        ],
      ],
    },
    en: {
      title: "South Korea's Rent Conversion Cap: Jeonse to Monthly Rent",
      description:
        "As of December 2026 the cap for converting a housing deposit into monthly rent in South Korea is 5.25% a year. See the maximum rent, how it combines with a 5% increase and what to do above the cap.",
      calculatorHref: "/en/finance/rent-conversion-rate",
      calculatorLabel: "Open the Rent Conversion Rate Calculator",
      relatedCalculators: [
        {
          href: "/en/finance/jeonse-monthly-rent-conversion",
          label: "Convert a jeonse deposit to monthly rent",
        },
        {
          href: "/en/finance/jeonse-vs-rent",
          label: "Compare jeonse and monthly rent costs",
        },
      ],
      sections: [
        [
          "The current cap is 5.25% a year",
          "South Korea's Housing Lease Protection Act limits the rate used to turn a deposit into monthly rent. The cap is the lower of 10% a year and the Bank of Korea base rate plus 2 percentage points. The base rate has been 3.25% since November 26, 2026, so the cap was 5.25% when this guide was checked on December 24. The 10% figure only matters if the base rate goes above 8%.",
        ],
        [
          "How to work out the maximum rent",
          "Maximum monthly rent = deposit being converted × cap ÷ 12. Lowering a KRW 300 million jeonse deposit to KRW 200 million converts KRW 100 million. KRW 100 million × 5.25% ÷ 12 = KRW 437,500. The base is the KRW 100 million reduction, not the full jeonse deposit. In a spreadsheet, put the jeonse deposit in A2, the new deposit in B2 and 5.25% in C2, then enter =(A2-B2)*C2/12.",
        ],
        [
          "What if the landlord asks for KRW 500,000?",
          "On the same terms, KRW 500,000 a month is KRW 6 million a year, a 6% conversion rate. That is KRW 62,500 a month, or KRW 750,000 a year, above the cap. The Act lets a tenant claim back rent paid above it. Before signing, it is simpler to show the calculation and agree on a lower amount.",
        ],
        [
          "Can a landlord switch to monthly rent at renewal?",
          "When a tenant uses the statutory renewal right, the lease is treated as renewed on the same terms. The government guidebook says converting jeonse to monthly rent is therefore difficult without the tenant's consent. If the tenant agrees, the cap still applies. Decide first whether you accept the change, then negotiate an amount within the cap.",
        ],
        [
          "What if a 5% increase happens at the same time?",
          "Under the renewal right, an increase is limited to 5%, and a local ordinance can set a lower limit. It is a ceiling, not an automatic rise. If both sides agree to raise a KRW 300 million jeonse by 5%, the total is KRW 315 million. Keeping a KRW 200 million deposit leaves KRW 115 million to convert: KRW 115 million × 5.25% ÷ 12 = KRW 503,125. Converting that rent back into a deposit, as the lease mediation committee's calculator does, returns KRW 315 million and a 5% increase.",
        ],
        [
          "Market rates are higher than the cap: which one to use?",
          "Korea Real Estate Board data put the average conversion rate for housing at 6.8% nationwide and 5.6% in Seoul in October 2026. Those are regional averages and serve a different purpose from the legal cap. Use 5.25% when converting the deposit on a home you already rent, and the market average to judge whether nearby listings look expensive. The official material checked for this guide does not say whether the cap covers a first lease on a new home, so ask a lease mediation committee in that case.",
        ],
        [
          "Is switching to monthly rent worth it?",
          "Compare the rent with what the returned deposit saves you. If you repay KRW 100 million of a jeonse loan at an assumed 4% a year, interest falls by about KRW 333,333 a month. With new rent of KRW 437,500, you spend about KRW 104,167 more each month. Without a loan, compare the rent with the interest you could earn on KRW 100 million. Maintenance fees, prepayment charges and tax are left out.",
        ],
        [
          "Check before you sign",
          "The cap moves with the base rate. In 2026 alone it rose to 4.75% on July 16, 5.00% on August 27 and 5.25% on November 26. Check the Bank of Korea base rate again on the day you agree to convert. Write both the reduced deposit and the rent into the contract, along with the date the deposit difference will be returned. This guide covers housing only, not commercial leases.",
        ],
      ],
    },
  },
} as const;

export const housingGuideComparisons = {
  "rent-conversion-rate-cap": {
    ko: {
      question: "보증금 1억원을 월세로 바꾸면 전환율마다 얼마가 될까요?",
      assumption:
        "전세 3억원을 보증금 2억원과 월세로 바꾸는 가상 예시입니다. 법정 상한은 2026년 12월 24일, 시중 평균은 한국부동산원 2026년 10월 주택 통계 기준이며 원 단위에서 반올림했습니다.",
      columns: ["전환율", "월세", "1년 합계"],
      rows: [
        ["법정 상한 5.25%", "437,500원", "525만원"],
        ["서울 평균 5.6%", "466,667원", "560만원"],
        ["전국 평균 6.8%", "566,667원", "680만원"],
      ],
      takeaway:
        "전국 평균으로 계산하면 법정 상한보다 1년에 155만원이 많습니다. 살던 집의 보증금을 월세로 바꿀 때는 시중 평균이 아니라 법정 상한으로 먼저 확인하세요.",
    },
    en: {
      question: "What rent does KRW 100 million convert to at each rate?",
      assumption:
        "A hypothetical KRW 300 million jeonse changed to a KRW 200 million deposit plus rent. The legal cap is as of December 24, 2026; market averages are Korea Real Estate Board housing data for October 2026. Rounded to the nearest won.",
      columns: ["Conversion rate", "Monthly rent", "One-year total"],
      rows: [
        ["Legal cap 5.25%", "KRW 437,500", "KRW 5.25m"],
        ["Seoul average 5.6%", "KRW 466,667", "KRW 5.6m"],
        ["National average 6.8%", "KRW 566,667", "KRW 6.8m"],
      ],
      takeaway:
        "The national average costs KRW 1.55 million a year more than the legal cap. When converting the deposit on a home you already rent, check the cap first rather than the market average.",
    },
  },
} as const;
