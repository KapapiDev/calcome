// Original, hypothetical dividend examples. They are not tax or investment advice.
export const dividendGuideSlugs = ["after-tax-dividend"] as const;

const withholdingHref =
  "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=6478&cntntsId=7914";
const localTaxHref =
  "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2413&cntntsId=7701";
const thresholdHref =
  "https://call.nts.go.kr/call/qna/selectQnaInfo.do?ctgId=CTG11775&mi=1441";
const highDividendHref =
  "https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?nttSn=1349597";
const irsHref = "https://www.irs.gov/pub/irs-pdf/p4011.pdf";
const exDividendHref =
  "https://regulation.krx.co.kr/contents/RGL/03/03010401/RGL03010401.jsp";
const recordDateHref = "https://www.fsc.go.kr/no010101/83741";

export const dividendGuideSources = {
  "after-tax-dividend": [
    {
      label: "NTS Korea — Withholding on interest and dividends (Korean)",
      href: withholdingHref,
    },
    {
      label: "NTS Korea — Withholding overview and local income tax (Korean)",
      href: localTaxHref,
    },
    {
      label: "NTS Korea — Financial income Q&A (Korean)",
      href: thresholdHref,
    },
    {
      label:
        "NTS Korea — Separate taxation of high-dividend company payouts (Korean)",
      href: highDividendHref,
    },
    {
      label: "IRS — Publication 4011, dividend treaty rates",
      href: irsHref,
    },
    {
      label: "Korea Exchange — Ex-dividend measures (Korean)",
      href: exDividendHref,
    },
    {
      label: "FSC Korea — Dividend procedure reform (Korean)",
      href: recordDateHref,
    },
  ],
};

export const dividendGuideSourceNotes = {
  [withholdingHref]: {
    ko: "국세청 원천세 안내입니다. 일반 배당소득의 원천징수세율 14%와, 외국에서 낸 세금을 국내 원천징수세액에서 빼는 방식을 확인했습니다.",
    en: "NTS withholding guidance. It supports the 14% rate on ordinary dividends and the deduction of foreign tax from the Korean withholding amount.",
  },
  [localTaxHref]: {
    ko: "소득세를 원천징수할 때 그 세액의 10%를 지방소득세로 함께 걷는다는 내용을 확인했습니다. 15.4%는 14%에 1.4%를 더한 값입니다.",
    en: "Supports the local income tax collected alongside withholding at 10% of the income tax. The 15.4% figure is 14% plus 1.4%.",
  },
  [thresholdHref]: {
    ko: "국세상담센터 답변입니다. 이자와 배당을 합친 연 2,000만원 기준, 부부를 합산하지 않는 점, 국내에서 원천징수되지 않은 해외 배당의 종합과세를 확인했습니다.",
    en: "Answers from the NTS call center. They support the KRW 20 million annual threshold for interest and dividends combined, separate treatment of spouses, and global taxation of foreign dividends with no Korean withholding.",
  },
  [highDividendHref]: {
    ko: "2026년 3월 9일 국세청 보도참고자료입니다. 고배당기업 배당의 분리과세 세율, 적용 기간, 신청 방법을 확인했습니다. 3,000만원 예시는 이 세율표로 CalCome이 계산했습니다.",
    en: "An NTS release dated March 9, 2026. It supports the rates, period and application procedure for high-dividend companies. CalCome worked out the KRW 30 million example from its rate table.",
  },
  [irsHref]: {
    ko: "미국 국세청의 2026년 10월 개정 자료입니다. 미국 법인 배당에 대한 한국 거주자의 조세조약 세율 15%를 확인했습니다. 조약 적용 여부는 계좌와 서류에 따라 달라질 수 있습니다.",
    en: "An IRS publication revised in October 2026. It lists the 15% treaty rate for South Korea on dividends paid by U.S. corporations. Whether the treaty rate applies can depend on the account and paperwork.",
  },
  [exDividendHref]: {
    ko: "한국거래소의 배당락 안내입니다. 매매 체결일부터 3일째 되는 날 결제되므로 기준일 전 거래일부터 배당락이 된다는 설명을 확인했습니다.",
    en: "Korea Exchange guidance. Trades settle on the third day counting the trade date, so shares go ex-dividend one trading day before the record date.",
  },
  [recordDateHref]: {
    ko: "2024년 12월 27일 금융위원회 보도자료입니다. 결산배당과 분기배당 모두 배당액을 먼저 정한 뒤 배당기준일을 잡을 수 있다는 내용을 확인했습니다.",
    en: "An FSC release dated December 27, 2024. It supports that companies may set the record date after deciding the amount, for both year-end and quarterly dividends.",
  },
};

export const dividendGuideContent = {
  "after-tax-dividend": {
    ko: {
      title: "배당금 계산법: 세후 배당금과 월 10만원에 필요한 투자금",
      description:
        "주식 배당금에서 세금 15.4%를 뺀 금액을 계산하고, 매달 10만원을 받으려면 얼마를 투자해야 하는지 알아봅니다. 금융소득 2,000만원 기준과 미국 주식 배당, 배당기준일도 정리했습니다.",
      calculatorHref: "/ko/finance/dividend",
      calculatorLabel: "배당금 계산기 열기",
      relatedCalculators: [
        {
          href: "/ko/finance/dividend-yield",
          label: "배당수익률 계산기 열기",
        },
        {
          href: "/ko/finance/dividend-reinvestment",
          label: "배당 재투자 계산기 열기",
        },
      ],
      sections: [
        [
          "세후 배당금 계산 공식",
          "세후 배당금 = 보유 주식 수 × 주당 배당금 × (1 − 0.154)입니다. 국내 상장주식 배당에는 보통 소득세 14%와 지방소득세 1.4%를 합친 15.4%를 떼고 입금됩니다. 100주를 갖고 있고 주당 연간 배당금이 2,000원이면 세전 20만원, 세금 3만 800원, 세후 16만 9,200원입니다. 엑셀에서는 A2에 주식 수, B2에 주당 연간 배당금을 넣고 =A2*B2*(1-15.4%)를 입력하세요.",
        ],
        [
          "월 10만원을 받으려면 얼마가 필요할까요?",
          "거꾸로 계산하면 됩니다. 필요한 투자금 = 1년 목표 금액 ÷ 0.846 ÷ 배당수익률입니다. 세후 월 10만원은 1년에 120만원이고, 세전으로는 약 141만 8,440원입니다. 배당수익률이 4%라면 약 3,546만원을 투자해야 합니다. 여기서 월 10만원은 1년 치를 12로 나눈 평균입니다. 분기 배당주라면 석 달에 한 번 약 30만원이 들어옵니다. 주가가 떨어져 생기는 손실은 이 계산에 없습니다.",
        ],
        [
          "분기 배당금을 연간 배당금으로 착각하지 마세요",
          "공시에 '1주당 500원'이라고 나와도 분기 배당이면 한 번에 주는 금액입니다. 네 번 모두 500원이라면 연간 배당금은 2,000원입니다. 100주를 가진 사람이 500원을 연간 금액으로 넣으면 세후 4만 2,300원이 나와 실제의 4분의 1로 줄어듭니다. 회차마다 금액이 다르면 최근 1년 치를 모두 더하세요. 작년 배당이 올해도 그대로 나온다는 보장은 없습니다.",
        ],
        [
          "금융소득이 2,000만원을 넘으면",
          "이자와 배당을 더한 금액이 1년에 2,000만원 이하면 대체로 15.4%를 떼는 것으로 끝납니다. 넘으면 초과분을 근로소득 같은 다른 소득과 합쳐 다음 해 5월에 종합소득세를 신고합니다. 기준은 세전 금액입니다. 배당만 받았고 통장에 1,692만원이 들어왔다면 세전으로 이미 2,000만원입니다. 배당이 1,600만원이어도 예금 이자가 500만원이면 합계 2,100만원으로 기준을 넘습니다. 부부의 금융소득은 합치지 않고 각자 따로 봅니다.",
        ],
        [
          "2026년부터 고배당기업 배당은 따로 과세할 수 있습니다",
          "고배당기업에서 2026년 1월 1일 이후 받은 배당은 종합과세 대신 분리과세를 고를 수 있습니다. 소득세율은 2,000만원까지 14%, 3억원까지 20%, 50억원까지 25%, 그 위로는 30%이고 지방소득세는 별도입니다. 고배당기업에서 3,000만원을 받아 분리과세를 고르면 소득세는 280만원에 1,000만원의 20%를 더한 480만원입니다. 자동으로 적용되지 않으니 다음 해 5월 종합소득세를 신고할 때 신청서를 내야 합니다. 2029년에 받는 배당까지만 적용됩니다. 어떤 회사가 해당하는지는 한국거래소 KIND 공시에서 확인하세요.",
        ],
        [
          "미국 주식 배당금은 15%를 뺍니다",
          "한국 거주자가 받는 미국 기업 배당에는 한미 조세조약에 따라 보통 15%가 현지에서 빠집니다. 국내 세율 14%보다 높아서 국내 증권사가 소득세를 더 떼지는 않습니다. 10주를 갖고 있고 주당 연간 4달러라면 40달러에서 6달러를 뺀 34달러가 들어옵니다. 계산기 세율 칸에는 15.4가 아니라 15를 넣으세요. 해외 배당도 2,000만원 기준에 들어갑니다. 해외 증권사 계좌처럼 국내에서 원천징수를 거치지 않은 배당은 2,000만원 이하여도 종합소득세 신고 대상입니다.",
        ],
        [
          "언제까지 사야 배당을 받나요?",
          "배당기준일에 주주여야 합니다. 국내 주식은 사고 나서 2거래일 뒤에 결제되므로 늦어도 기준일 2거래일 전에는 사야 합니다. 기준일이 금요일이고 그 주에 휴장일이 없다면 수요일까지입니다. 목요일은 배당락일이라 이날 사면 배당을 받지 못합니다. 기준일이 늘 12월 말인 것도 아닙니다. 배당액을 먼저 정하고 기준일을 나중에 잡는 회사가 있으니 '현금·현물배당 결정' 공시에서 기준일을 확인하세요.",
        ],
        [
          "계산 결과와 입금액이 다를 때",
          "주당 배당금이 연간 금액인지, 세율을 맞게 넣었는지부터 보세요. 해외 주식은 환율과 환전 비용 때문에 원화 금액이 달라집니다. ISA나 연금계좌처럼 세금 계산이 다른 계좌에는 15.4%를 그대로 쓰면 안 됩니다. 이 글은 2026년 12월 28일에 확인한 자료를 바탕으로 국내에 사는 개인이 일반 계좌로 투자하는 경우를 다룹니다. 특정 종목을 권하는 글이 아닙니다.",
        ],
      ],
    },
    en: {
      title: "South Korea Dividend Tax: After-Tax Income and Target Investment",
      description:
        "Work out dividends after South Korea's 15.4% withholding, find how much to invest for KRW 100,000 a month, and check the KRW 20 million threshold, U.S. shares and record dates.",
      calculatorHref: "/en/finance/dividend",
      calculatorLabel: "Open the Dividend Calculator",
      relatedCalculators: [
        {
          href: "/en/finance/dividend-yield",
          label: "Open the Dividend Yield Calculator",
        },
        {
          href: "/en/finance/dividend-reinvestment",
          label: "Open the Dividend Reinvestment Calculator",
        },
      ],
      sections: [
        [
          "The after-tax dividend formula",
          "After-tax dividend = shares × dividend per share × (1 − 0.154). Dividends on Korean listed shares are usually paid after 15.4% withholding: 14% income tax plus 1.4% local income tax. With 100 shares and an annual dividend of KRW 2,000 per share, the gross amount is KRW 200,000, tax is KRW 30,800 and you receive KRW 169,200. In a spreadsheet, put the share count in A2 and the annual dividend per share in B2, then enter =A2*B2*(1-15.4%).",
        ],
        [
          "How much do you need for KRW 100,000 a month?",
          "Work backwards: investment = annual target ÷ 0.846 ÷ dividend yield. KRW 100,000 a month after tax is KRW 1.2 million a year, or about KRW 1,418,440 before tax. At a 4% yield that takes about KRW 35.46 million. The monthly figure is a yearly total divided by 12. A quarterly payer would send about KRW 300,000 every three months instead. Losses from a falling share price are not part of this calculation.",
        ],
        [
          "Do not enter a quarterly dividend as the annual one",
          "A notice of KRW 500 per share for a quarterly dividend covers one payment. If all four are KRW 500, the annual dividend is KRW 2,000. Someone with 100 shares who enters 500 as the annual figure gets KRW 42,300 after tax, a quarter of the real amount. If payments differ, add up the last 12 months. Last year's dividend is no guarantee of this year's.",
        ],
        [
          "When financial income passes KRW 20 million",
          "If interest and dividends total KRW 20 million or less in a year, the 15.4% withholding generally settles the tax. Above that, the excess is combined with other income such as salary and reported in a global income tax return the following May. The test uses pre-tax amounts. If dividends are your only financial income and KRW 16.92 million reached your account, you are already at KRW 20 million before tax. Dividends of KRW 16 million plus KRW 5 million of deposit interest make KRW 21 million, which is over the line. Spouses are assessed separately.",
        ],
        [
          "High-dividend companies: a separate option from 2026",
          "Dividends received from qualifying high-dividend companies on or after January 1, 2026 can be taxed separately instead of being added to other income. Income tax rates are 14% up to KRW 20 million, 20% up to KRW 300 million, 25% up to KRW 5 billion and 30% above that, with local income tax on top. On KRW 30 million, income tax is KRW 2.8 million plus 20% of KRW 10 million, or KRW 4.8 million. It is not automatic: you must file an application with your return the following May. It covers dividends received through 2029. Check the Korea Exchange's KIND disclosures to see which companies qualify.",
        ],
        [
          "Use 15% for U.S. shares",
          "Under the U.S.–Korea tax treaty, 15% is usually withheld in the United States on dividends paid to residents of South Korea. That is above Korea's 14% rate, so a Korean broker withholds no further income tax. Ten shares paying USD 4 a year give USD 40, less USD 6, or USD 34. Enter 15 in the calculator, not 15.4. Foreign dividends also count toward the KRW 20 million threshold. Dividends that skip Korean withholding, for example in an account with an overseas broker, must be reported even below the threshold.",
        ],
        [
          "When do you have to buy?",
          "You must be a shareholder on the record date. Korean share trades settle two trading days after purchase, so buy at least two trading days before it. If the record date is a Friday in a week with no market holiday, Wednesday is the last day. Thursday is the ex-dividend date, and buying then is too late. The record date is not always the end of December. Some companies decide the amount first and set the date later, so check it in the company's cash dividend disclosure.",
        ],
        [
          "If the payment does not match your result",
          "First check that you entered an annual dividend and the right tax rate. For foreign shares, the exchange rate and conversion cost change the won amount. Do not use 15.4% for accounts taxed differently, such as an ISA or a pension account. This guide uses sources checked on December 28, 2026 and covers individuals living in South Korea who invest through an ordinary account. It does not recommend any share.",
        ],
      ],
    },
  },
} as const;

export const dividendGuideComparisons = {
  "after-tax-dividend": {
    ko: {
      question: "세후 배당금을 매달 받으려면 얼마를 투자해야 할까요?",
      assumption:
        "15.4%를 떼는 일반 계좌에서 1년 배당을 12로 나눈 평균입니다. 배당수익률은 가상의 숫자이고 배당과 주가가 그대로라고 가정했습니다. 만원 단위로 반올림했습니다.",
      columns: ["배당수익률", "월 10만원", "월 30만원"],
      rows: [
        ["연 3%", "약 4,728만원", "약 1억 4,184만원"],
        ["연 4%", "약 3,546만원", "약 1억 638만원"],
        ["연 5%", "약 2,837만원", "약 8,511만원"],
      ],
      takeaway:
        "배당수익률이 높을수록 필요한 돈은 줄어들지만, 주가가 크게 떨어져서 수익률이 높아 보이는 경우도 있습니다. 배당이 줄어도 괜찮은지 함께 따져 보세요.",
    },
    en: {
      question: "How much do you need to invest for a monthly dividend?",
      assumption:
        "An ordinary account with 15.4% withheld, averaging one year of dividends over 12 months. Yields are hypothetical, and dividends and share prices are assumed not to change. Rounded to the nearest KRW 10,000.",
      columns: ["Dividend yield", "KRW 100,000 a month", "KRW 300,000 a month"],
      rows: [
        ["3% a year", "About KRW 47.28m", "About KRW 141.84m"],
        ["4% a year", "About KRW 35.46m", "About KRW 106.38m"],
        ["5% a year", "About KRW 28.37m", "About KRW 85.11m"],
      ],
      takeaway:
        "A higher yield lowers the amount you need, but a yield can also look high because the share price has fallen sharply. Consider whether you could accept a dividend cut.",
    },
  },
} as const;
