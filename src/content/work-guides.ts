// Original, hypothetical schedules priced at a published minimum wage. Not legal advice.
export const workGuideSlugs = [
  "part-time-pay-with-holiday-pay",
  "minimum-wage-salary-check",
] as const;

const rateHref = "https://www.minimumwage.go.kr/minWage/policy/decisionMain.do";
const simulatorHref = "https://www.moel.go.kr/miniWageMain.do";
const wageActHref =
  "https://www.law.go.kr/LSW/lsInfoP.do?lsId=000129&ancYnChk=0";
const wageDecreeHref =
  "https://www.law.go.kr/LSW/lsInfoP.do?lsId=005247&ancYnChk=0";

export const workGuideSources = {
  "part-time-pay-with-holiday-pay": [
    {
      label: "MOEL Korea — 2027 minimum wage notice (Korean)",
      href: "https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=19744",
    },
    {
      label:
        "MOEL Korea — Weekly holiday pay for varying part-time hours (Korean)",
      href: "https://www.moel.go.kr/minwon/fastcounsel/fastcounselView.do?inetDcssMngId=202207201029410171000",
    },
    {
      label:
        "MOEL Korea — Contracted hours versus extra shifts at the 15-hour line (Korean)",
      href: "https://www.moel.go.kr/minwon/fastcounsel/fastcounselView.do?inetDcssMngId=202207221016589061000",
    },
    {
      label: "MOEL Korea — Inspection of disguised 3.3% contracts (Korean)",
      href: "https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=19096",
    },
    {
      label: "NTS Korea — 3.3% withholding on business income (Korean)",
      href: "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=40349&cntntsId=238925",
    },
  ],
  "minimum-wage-salary-check": [
    {
      label: "Minimum Wage Commission Korea — Minimum wage by year (Korean)",
      href: rateHref,
    },
    {
      label: "MOEL Korea — Minimum wage simulator and input notes (Korean)",
      href: simulatorHref,
    },
    {
      label: "Korea Law Information Center — Minimum Wage Act (Korean)",
      href: wageActHref,
    },
    {
      label:
        "Korea Law Information Center — Enforcement Decree of the Minimum Wage Act (Korean)",
      href: wageDecreeHref,
    },
  ],
};

const sources = workGuideSources["part-time-pay-with-holiday-pay"];

export const workGuideSourceNotes = {
  [sources[0].href]: {
    ko: "2026년 8월 5일 고용노동부 보도자료입니다. 2027년 최저임금 시간급 10,700원과 월 209시간 기준 2,236,300원, 2026년 10,320원을 확인했습니다. 근무표별 월급은 CalCome이 계산한 가상 예시입니다.",
    en: "A Ministry of Employment and Labor release dated August 5, 2026. It supports the 2027 hourly minimum of KRW 10,700, the KRW 2,236,300 monthly figure on 209 hours, and the 2026 rate of KRW 10,320. The monthly pay examples are CalCome's own.",
  },
  [sources[1].href]: {
    ko: "고용노동부의 인터넷 상담 답변입니다. 4주 평균 주 15시간과 개근 요건, 주 40시간에 비례한 주휴시간 산정 방식을 확인했습니다. 개별 질의에 대한 답변이라 근로계약에 따라 결론이 달라질 수 있습니다.",
    en: "A ministry answer to an online inquiry. It supports the four-week average of 15 hours, the attendance condition and holiday hours in proportion to a 40-hour week. It answers one case, so a different contract can lead to a different result.",
  },
  [sources[2].href]: {
    ko: "고용노동부의 인터넷 상담 답변입니다. 실제 근무시간이 아닌 약정한 소정근로시간으로 15시간을 판단한다는 점과 5인 이상 사업장의 초과근무 1.5배를 확인했습니다. 개별 사업장의 판정을 대신하지 않습니다.",
    en: "A ministry answer to an online inquiry. It supports testing the 15-hour line on contracted rather than actual hours, and the 1.5 times rate for extra hours at workplaces with five or more employees. It does not decide any other case.",
  },
  [sources[3].href]: {
    ko: "2026년 3월 19일 고용노동부 보도자료입니다. 근로자를 사업소득자로 처리해 4대보험과 노동관계법 보호에서 빠지게 한 사례를 확인했습니다. 3.3%를 뗀 모든 계약이 위법하다는 근거는 아닙니다.",
    en: "A ministry release dated March 19, 2026 on employees treated as business-income earners and left without social insurance and labor-law protection. It does not show that every contract with 3.3% withholding is unlawful.",
  },
  [sources[4].href]: {
    ko: "국세청 안내입니다. 부가가치세가 면제되는 인적용역 등의 사업소득에 지방소득세를 포함해 3.3%를 원천징수한다는 내용을 확인했습니다. 근로소득 세율이나 아르바이트 전용 세율이 아닙니다.",
    en: "National Tax Service guidance. It supports 3.3% withholding, including local income tax, on business income such as VAT-exempt personal services. It is not a rate for wages or for part-time jobs as such.",
  },
  [rateHref]: {
    ko: "최저임금위원회의 연도별 결정현황입니다. 2027년 시급 10,700원과 월 2,236,300원, 2026년 시급 10,320원과 월 2,156,880원, 각각의 적용 기간을 확인했습니다. 월급 구성 예시는 CalCome이 만든 가상 숫자입니다.",
    en: "The commission's table of yearly decisions. It supports KRW 10,700 an hour and KRW 2,236,300 a month for 2027, KRW 10,320 and KRW 2,156,880 for 2026, and the dates each applies. The salary examples are CalCome's own hypotheticals.",
  },
  [simulatorHref]: {
    ko: "고용노동부 모의계산기의 입력 안내입니다. 2024년부터 매월 주는 상여금과 현금 복리후생비가 전부 들어간다는 점, 빼야 하는 수당과 현물, 수습 90% 조건을 확인했습니다. 고용노동부도 임금체계에 따라 결과가 정확하지 않을 수 있다고 안내합니다.",
    en: "Input notes in the labor ministry's simulator. They support counting monthly bonuses and cash benefits in full since 2024, the items to leave out, and the 90% probation conditions. The ministry says results may be inaccurate for complex pay systems.",
  },
  [wageActHref]: {
    ko: "2026년 12월 8일 시행 법률입니다. 수습 감액 조건(제5조), 매월 지급 요건과 최저임금에 못 미치는 계약의 무효(제6조), 상여금 지급 주기를 바꿀 때의 의견 청취(제6조의2)를 확인했습니다. 제6조 본문의 25%와 7%는 2024년부터 적용되지 않는 비율이라 모의계산기 안내를 따랐습니다.",
    en: "The Act as in force from December 8, 2026. It supports the probation conditions (Article 5), the monthly payment test and void contract terms (Article 6), and hearing employees before changing bonus timing (Article 6-2). The 25% and 7% exclusions still printed in Article 6 no longer apply from 2024, so this guide follows the simulator notes.",
  },
  [wageDecreeHref]: {
    ko: "2026년 12월 8일 시행 시행령입니다. 수습 근로자의 10% 감액(제3조)과 월급을 시급으로 바꿀 때 주휴시간을 더해 나누는 방식(제5조)을 확인했습니다.",
    en: "The Decree as in force from December 8, 2026. It supports the 10% probation reduction (Article 3) and dividing monthly pay by hours that include the paid weekly holiday (Article 5).",
  },
};

export const workGuideContent = {
  "part-time-pay-with-holiday-pay": {
    ko: {
      title: "알바 월급 계산법: 주휴수당 포함하면 얼마일까?",
      description:
        "2027년 최저시급 10,700원으로 주 14·15·20시간 알바 월급을 계산합니다. 주휴수당 포함 여부, 대타 근무, 3.3% 공제 때문에 금액이 달라지는 이유도 확인하세요.",
      calculatorHref: "/ko/employment/part-time-monthly-pay",
      calculatorLabel: "알바 월급 계산기 열기",
      relatedCalculators: [
        {
          href: "/ko/employment/weekly-holiday-pay",
          label: "주휴수당 계산기 열기",
        },
      ],
      sections: [
        [
          "알바 월급 계산 공식",
          "주휴수당을 뺀 월평균은 시급 × 주 근무시간 × 4.348125입니다. 4.348125는 1년 365.2425일을 7일과 12개월로 나눈 값입니다. 2027년 최저시급 10,700원으로 하루 5시간씩 주 4일 일하면 주급은 214,000원, 월평균은 약 930,499원입니다. 알바 월급 계산기는 여기까지 보여 줍니다. 주휴수당을 받는 조건이라면 아래처럼 한 번 더 계산해야 합니다.",
        ],
        [
          "주휴수당까지 넣으려면 1.2를 곱하세요",
          "주 15시간 이상 40시간 이하로 일정하게 일한다면 주휴시간을 주 근무시간 ÷ 5로 어림할 수 있습니다. 주 40시간 일하는 사람이 8시간분을 받는 것에 비례한 값입니다. 주 20시간이면 주휴시간은 4시간, 주휴수당은 42,800원입니다. 월평균은 930,499원에 1.2를 곱한 약 1,116,599원이 됩니다. 엑셀에서는 A2에 시급, B2에 주 근무시간을 넣고 =A2*B2*1.2*4.348125를 입력하세요. 주휴수당 계산기의 월 환산액은 4.345주를 써서 몇백 원 차이가 날 수 있습니다.",
        ],
        [
          "주 14시간과 15시간은 왜 차이가 클까요?",
          "주휴수당은 4주 평균 주 소정근로시간이 15시간 이상이고 그 주의 소정근로일을 개근했을 때 생깁니다. 시급 10,700원 기준으로 주 14시간의 월평균은 약 651,349원입니다. 15시간이면 주휴수당을 더해 약 837,449원입니다. 일주일에 한 시간 더 일하는데 월평균은 약 186,100원 늘어납니다. 근무표를 정하기 전에 계약서의 주 근무시간이 15시간 이상인지 먼저 보세요.",
        ],
        [
          "대타를 뛰어 15시간을 넘기면 주휴수당이 나오나요?",
          "실제로 일한 시간이 아니라 계약으로 정한 소정근로시간이 기준입니다. 고용노동부는 약정이 14시간이면 실제 근무가 평균 15시간을 넘어도 주휴일 규정이 적용되지 않는다고 답했습니다. 대신 약정 시간을 넘긴 근무는 연장근로입니다. 상시근로자 5인 이상 사업장이라면 그 시간에는 시급의 1.5배를 받아야 합니다. 매주 대타가 반복돼 사실상 근무시간이 바뀌었다면 계약서와 근무기록을 챙겨 노동관서에 문의하세요.",
        ],
        [
          "‘주휴수당 포함 시급’은 1.2로 나눠 보세요",
          "주 20시간 일하는 공고에 ‘시급 12,000원, 주휴수당 포함’이라고 적혀 있다면 12,000원 ÷ 1.2 = 10,000원이 주휴수당을 뺀 시급입니다. 2027년 최저시급 10,700원보다 낮습니다. 같은 조건에서 최저시급을 맞추려면 포함 시급이 12,840원은 돼야 합니다. 이 비교는 주휴수당이 생기는 근무 조건에서만 쓸 수 있습니다. 공고 문구만 믿지 말고 계약서에 기본 시급과 주휴수당이 따로 적혀 있는지도 확인하세요.",
        ],
        [
          "3.3%를 떼면 알바 월급은 얼마인가요?",
          "주휴수당을 포함한 1,116,599원에서 3.3%를 빼면 약 1,079,751원입니다. 다만 3.3%는 알바 세금이 아니라 인적용역 같은 사업소득에 붙는 원천징수율입니다. 고용노동부는 근로자인데도 사업소득으로 처리하고 4대보험에 가입시키지 않는 방식을 ‘가짜 3.3’이라 부르며 단속하고 있습니다. 정해진 시간에 가게 지시를 받아 일하는데 3.3%만 떼고 있다면 어떤 계약으로 신고됐는지 물어보세요. 근로자로 고용됐다면 급여명세서의 소득세와 보험료를 확인해야 합니다.",
        ],
        [
          "실제 입금액이 계산과 다를 때",
          "여기서 구한 금액은 한 해를 평균한 세전 월급입니다. 주 20시간 예시도 4주 치만 받으면 1,027,200원입니다. 달마다 근무일 수가 다르니 급여일에는 그 달의 실제 근무시간과 주휴일을 세어 비교하세요. 결근한 주에는 그날 급여와 함께 그 주의 주휴수당도 빠질 수 있습니다. 2026년 12월까지 일한 시간에는 2026년 최저시급 10,320원이 적용됩니다. 주 40시간 근무자의 2027년 월 최저임금은 정부가 209시간으로 계산한 2,236,300원입니다. 이 글의 환산식으로는 약 2,233,197원이 나오니 공식 금액을 기준으로 삼으세요.",
        ],
      ],
    },
    en: {
      title: "Part-Time Monthly Pay in Korea with Weekly Holiday Pay",
      description:
        "Work out South Korean part-time monthly pay at the 2027 minimum wage for 14, 15 and 20 hours a week, including weekly holiday pay, extra shifts and 3.3% withholding.",
      calculatorHref: "/en/employment/part-time-monthly-pay",
      calculatorLabel: "Open the Part-Time Pay Calculator",
      relatedCalculators: [
        {
          href: "/en/employment/weekly-holiday-pay",
          label: "Open the Weekly Holiday Pay Calculator",
        },
      ],
      sections: [
        [
          "The basic monthly formula",
          "Average monthly pay before weekly holiday pay = hourly wage × weekly hours × 4.348125. The last figure is a 365.2425-day year divided by 7 days and 12 months. At South Korea's 2027 minimum wage of KRW 10,700, five hours a day on four days a week gives KRW 214,000 a week and about KRW 930,499 a month. The Part-Time Pay Calculator stops there. If you qualify for weekly holiday pay, one more step is needed.",
        ],
        [
          "Multiply by 1.2 to include weekly holiday pay",
          "For a regular schedule of 15 to 40 hours a week, paid holiday hours can be estimated as weekly hours ÷ 5. This is proportional to the eight hours a 40-hour worker receives. A 20-hour week gives four holiday hours, or KRW 42,800. Average monthly pay becomes KRW 930,499 × 1.2, about KRW 1,116,599. In a spreadsheet, put the hourly wage in A2 and weekly hours in B2, then enter =A2*B2*1.2*4.348125. The Weekly Holiday Pay Calculator uses 4.345 weeks for its monthly figure, so results can differ by a few hundred won.",
        ],
        [
          "Why is the gap between 14 and 15 hours so large?",
          "Weekly holiday pay applies when contracted hours average at least 15 a week over four weeks and you work every scheduled day of that week. At KRW 10,700, a 14-hour week averages about KRW 651,349 a month. A 15-hour week with holiday pay averages about KRW 837,449. One extra hour a week adds about KRW 186,100 a month. Check the weekly hours in the contract before agreeing to a schedule.",
        ],
        [
          "Do extra shifts that pass 15 hours count?",
          "The test uses contracted hours, not hours actually worked. The labor ministry has answered that with 14 contracted hours the holiday rule does not apply even if actual work averages over 15. Hours beyond the contract are overtime instead, paid at 1.5 times the wage at workplaces with five or more regular employees. If extra shifts repeat every week and the schedule has changed in practice, take the contract and work records to a labor office.",
        ],
        [
          "Divide a 'holiday pay included' wage by 1.2",
          "Suppose a 20-hour job advertises KRW 12,000 an hour with weekly holiday pay included. KRW 12,000 ÷ 1.2 = KRW 10,000 is the wage without holiday pay, below the 2027 minimum of KRW 10,700. The included rate would need to be KRW 12,840 to match the minimum. Use this comparison only for schedules that qualify for holiday pay, and check that the contract lists the base wage and holiday pay separately.",
        ],
        [
          "What is left after 3.3% withholding?",
          "Taking 3.3% from KRW 1,116,599 leaves about KRW 1,079,751. However, 3.3% is a withholding rate for business income such as personal services, not a tax on part-time wages. The labor ministry inspects workplaces that treat employees as business-income earners and leave them without social insurance. If you work set hours under a shop's direction and only 3.3% is deducted, ask how your contract is reported. An employee should check the income tax and insurance lines on the payslip.",
        ],
        [
          "When the deposit does not match",
          "These figures are pre-tax monthly averages over a year. Four weeks of the 20-hour example come to KRW 1,027,200. Workdays vary by month, so count the actual hours and paid holidays for that month. A week with an absence can lose that day's wages and the week's holiday pay. Hours worked through December 2026 use the 2026 minimum of KRW 10,320. For a 40-hour week, the government's 2027 monthly minimum is KRW 2,236,300 on 209 hours. The formula here gives about KRW 2,233,197, so rely on the official figure.",
        ],
      ],
    },
  },
  "minimum-wage-salary-check": {
    ko: {
      title: "내 월급, 최저임금보다 적을까? 2027년 기준 확인법",
      description:
        "2027년 최저임금은 시급 10,700원, 주 40시간 월급 2,236,300원입니다. 식대·상여금·연장수당 중 무엇을 넣고 빼는지, 수습과 단시간 근무는 어떻게 비교하는지 예시로 확인하세요.",
      calculatorHref: "/ko/employment/minimum-wage",
      calculatorLabel: "최저임금 계산기 열기",
      relatedCalculators: [
        {
          href: "/ko/employment/hourly-wage",
          label: "월급을 시급으로 환산하기",
        },
        {
          href: "/ko/employment/weekly-holiday-pay",
          label: "주휴수당 계산기 열기",
        },
      ],
      sections: [
        [
          "2027년 월급 기준은 2,236,300원입니다",
          "2027년 1월 1일부터 12월 31일까지 최저임금은 시급 10,700원입니다. 주 40시간 일하고 주휴일 8시간을 유급으로 받으면 한 달을 209시간으로 보므로 월급 기준은 10,700원 × 209시간 = 2,236,300원입니다. 세금과 4대보험료를 떼기 전 금액과 비교하세요. 2026년 기준인 2,156,880원을 그대로 받고 있다면 1월 근무분부터 월 79,420원이 모자랍니다.",
        ],
        [
          "급여명세서에서 넣을 것과 뺄 것",
          "총액이 기준을 넘는다고 끝이 아닙니다. 기본급, 매달 나오는 상여금과 수당, 매달 현금으로 주는 식대·교통비는 넣습니다. 상여금과 현금 복리후생비는 2024년부터 전액 들어갑니다. 연장·휴일근로 임금과 야간 가산수당, 연차 미사용수당, 식사처럼 현물로 주는 것은 뺍니다. 출장비처럼 쓴 돈을 돌려받는 실비도 임금이 아니라서 뺍니다.",
        ],
        [
          "내 시급으로 바꾸는 계산식",
          "비교 시급 = 넣을 항목의 합계 ÷ 209입니다. 기본급 210만원에 현금 식대 20만원이면 230만원 ÷ 209 = 약 11,005원으로 10,700원을 넘습니다. 엑셀에서는 A2에 기본급, B2에 매달 받는 수당과 현금 식대를 넣고 =(A2+B2)/209를 입력하세요. 209로 나누는 방식은 주 40시간에 주휴 8시간인 경우에만 맞습니다. 회사가 주휴일 말고 토요일도 유급으로 정했다면 토요일 몫의 임금은 빼고 209로 나눕니다.",
        ],
        [
          "총액 230만원인데 최저임금에 못 미치는 경우",
          "기본급 210만원에 고정 연장수당 20만원을 받는다면 비교할 금액은 210만원뿐입니다. 시급으로는 약 10,048원이고 월 136,300원이 모자랍니다. 연장수당은 정해진 근무시간을 넘겨 일한 대가라서 기본 근무의 최저임금을 채우는 데 쓸 수 없습니다. 명세서에 ‘고정OT’나 ‘연장수당’이 있다면 그 금액부터 빼고 계산하세요.",
        ],
        [
          "상여금은 매달 받느냐가 중요합니다",
          "최저임금에는 매월 1회 이상 정기적으로 주는 임금이 들어갑니다. 연 240만원 상여금을 매달 20만원씩 받으면 기본급 210만원과 합쳐 230만원으로 비교합니다. 같은 돈을 분기마다 60만원씩 받으면 상여금은 빠지고 210만원만 남습니다. 회사가 총액은 그대로 두고 상여금을 매달 나눠 주는 방식으로 취업규칙을 바꾸려면 과반수 노동조합의 의견을, 그런 노조가 없으면 직원 과반수의 의견을 들어야 합니다.",
        ],
        [
          "수습 기간에는 90%만 줘도 되나요?",
          "조건이 모두 맞을 때만 됩니다. 1년 이상으로 기간을 정한 근로계약이고, 수습을 시작한 지 3개월 이내이며, 정부가 고시한 단순노무 직종이 아니어야 합니다. 이때 2027년 기준은 시급 9,630원, 209시간이면 2,012,670원입니다. 계약 기간이 6개월이라면 수습이라고 적혀 있어도 10,700원을 적용합니다.",
        ],
        [
          "주 40시간보다 짧게 일한다면",
          "월급제로 주 20시간 일하고 주휴 4시간을 받으면 한 달 기준시간은 24시간 × 365 ÷ 7 ÷ 12 = 약 104.3시간입니다. 2027년 월급 기준은 약 1,115,857원이 됩니다. 주 15시간 미만으로 일해 주휴일이 없다면 실제 약속한 근무시간만으로 계산합니다. 최저임금 계산기는 이 글을 확인한 12월 31일 현재 2026년 시급 10,320원을 씁니다. 2027년 금액이 필요하면 계산기에 나온 ‘총 주 유급시간’에 10,700원과 365 ÷ 7 ÷ 12를 곱하세요.",
        ],
        [
          "기준보다 적다면 이렇게 하세요",
          "근로계약서와 급여명세서, 출퇴근 기록을 먼저 모으세요. 고용노동부 최저임금 모의계산기에 항목별로 넣어 다시 확인한 뒤 회사에 계산 근거를 물어보면 됩니다. 계약서에 더 낮은 금액으로 합의했더라도 그 부분은 무효이고 최저임금을 주기로 한 것으로 봅니다. 다만 개인 사정으로 결근한 시간까지 임금을 주라는 뜻은 아닙니다. 판단이 어렵거나 회사가 바로잡지 않으면 고용노동부 상담전화 1350이나 관할 지방고용노동관서에 문의하세요.",
        ],
      ],
    },
    en: {
      title: "Is Your Korean Salary Below the 2027 Minimum Wage?",
      description:
        "South Korea's 2027 minimum wage is KRW 10,700 an hour, or KRW 2,236,300 a month for a 40-hour week. See which allowances count, which do not, and how to check your own payslip.",
      calculatorHref: "/en/employment/minimum-wage",
      calculatorLabel: "Open the Minimum Wage Calculator",
      relatedCalculators: [
        {
          href: "/en/employment/hourly-wage",
          label: "Convert a monthly salary to an hourly wage",
        },
        {
          href: "/en/employment/weekly-holiday-pay",
          label: "Open the Weekly Holiday Pay Calculator",
        },
      ],
      sections: [
        [
          "The 2027 monthly line is KRW 2,236,300",
          "From January 1 to December 31, 2027, South Korea's minimum wage is KRW 10,700 an hour. A 40-hour week with an eight-hour paid weekly holiday counts as 209 hours a month, so the monthly figure is KRW 10,700 × 209 = KRW 2,236,300. Compare it with pay before tax and insurance. Someone still paid the 2026 minimum of KRW 2,156,880 falls KRW 79,420 a month short for work from January.",
        ],
        [
          "What to count on your payslip",
          "A total above the line does not settle the question. Count base pay, bonuses and allowances paid every month, and monthly cash for meals or transport. Bonuses and cash benefits have counted in full since 2024. Leave out pay for overtime and holiday work, night premiums, payouts for unused annual leave, and benefits in kind such as meals. Reimbursed costs such as travel expenses are not wages, so leave them out too.",
        ],
        [
          "Turn your salary into an hourly figure",
          "Hourly figure = items that count ÷ 209. Base pay of KRW 2.1 million plus a KRW 200,000 cash meal allowance gives KRW 2.3 million ÷ 209, about KRW 11,005, which is above KRW 10,700. In a spreadsheet, put base pay in A2 and monthly allowances in B2, then enter =(A2+B2)/209. Dividing by 209 only fits a 40-hour week with eight paid holiday hours. If your company also treats Saturday as a paid day off, leave out the Saturday pay and still divide by 209.",
        ],
        [
          "How a KRW 2.3 million salary can fall short",
          "With base pay of KRW 2.1 million and fixed overtime pay of KRW 200,000, only the KRW 2.1 million counts. That is about KRW 10,048 an hour, or KRW 136,300 a month short. Overtime pay is for work beyond the agreed hours, so it cannot fill a gap in pay for regular hours. If your payslip shows 고정OT (fixed overtime) or 연장수당 (overtime pay), subtract it first.",
        ],
        [
          "Bonuses count only if paid every month",
          "The test covers wages paid regularly at least once a month. A yearly bonus of KRW 2.4 million paid as KRW 200,000 a month joins KRW 2.1 million of base pay for a total of KRW 2.3 million. Paid as KRW 600,000 each quarter, it drops out and only KRW 2.1 million remains. An employer that changes its work rules to spread the same bonus over each month must first hear the opinion of the majority union or, without one, of a majority of employees.",
        ],
        [
          "Can an employer pay 90% during probation?",
          "Only when every condition is met: a contract with a fixed term of at least one year, no more than three months since probation began, and a job outside the simple-labor occupations listed by the government. The 2027 line is then KRW 9,630 an hour, or KRW 2,012,670 on 209 hours. With a six-month contract, KRW 10,700 applies even if the contract mentions probation.",
        ],
        [
          "If you work fewer than 40 hours",
          "For a monthly salary covering 20 hours a week plus four paid holiday hours, the monthly basis is 24 × 365 ÷ 7 ÷ 12, about 104.3 hours. The 2027 line is about KRW 1,115,857. Below 15 hours a week, with no paid weekly holiday, use only the agreed working hours. As of December 31, when this guide was checked, the Minimum Wage Calculator uses the 2026 rate of KRW 10,320. For a 2027 amount, multiply its total weekly paid hours by KRW 10,700 and 365 ÷ 7 ÷ 12.",
        ],
        [
          "What to do if you are below the line",
          "Gather your contract, payslips and attendance records. Enter each item in the labor ministry's minimum wage simulator (in Korean), then ask your employer how the pay was calculated. A contract term below the minimum is void and is treated as an agreement to pay the minimum. This does not require pay for hours you missed for personal reasons. If the answer is unclear or nothing changes, call the ministry on 1350 or contact the local labor office.",
        ],
      ],
    },
  },
} as const;

export const workGuideComparisons = {
  "part-time-pay-with-holiday-pay": {
    ko: {
      question: "주휴수당을 넣으면 알바 월급이 얼마나 달라질까요?",
      assumption:
        "2027년 최저시급 10,700원으로 매주 같은 시간을 일하고 개근한 가상의 근무표입니다. 한 달은 4.348125주로 환산했으며 세금과 보험료를 빼기 전 금액입니다.",
      columns: ["근무 조건", "주휴수당 제외 월평균", "주휴수당 포함 월평균"],
      rows: [
        ["주 14시간 (7시간 × 2일)", "약 651,349원", "약 651,349원 (대상 아님)"],
        ["주 15시간 (5시간 × 3일)", "약 697,874원", "약 837,449원"],
        ["주 20시간 (5시간 × 4일)", "약 930,499원", "약 1,116,599원"],
      ],
      takeaway:
        "주 15시간부터는 주휴수당이 붙어 월평균이 20% 늘어납니다. 15시간은 실제 근무시간이 아니라 계약한 근무시간의 4주 평균으로 따집니다.",
    },
    en: {
      question:
        "How much does weekly holiday pay add to part-time pay in Korea?",
      assumption:
        "Hypothetical schedules at South Korea's 2027 minimum wage of KRW 10,700, with the same hours every week and full attendance. A month is 4.348125 weeks. Amounts are before tax and insurance.",
      columns: [
        "Schedule",
        "Monthly average without holiday pay",
        "Monthly average with holiday pay",
      ],
      rows: [
        [
          "14 hours a week (7 × 2 days)",
          "About KRW 651,349",
          "About KRW 651,349 (not eligible)",
        ],
        [
          "15 hours a week (5 × 3 days)",
          "About KRW 697,874",
          "About KRW 837,449",
        ],
        [
          "20 hours a week (5 × 4 days)",
          "About KRW 930,499",
          "About KRW 1,116,599",
        ],
      ],
      takeaway:
        "From 15 hours a week, holiday pay raises the monthly average by 20%. The 15-hour line is tested on contracted hours averaged over four weeks, not on hours actually worked.",
    },
  },
  "minimum-wage-salary-check": {
    ko: {
      question: "월급 총액이 230만원으로 같아도 결과가 다를까요?",
      assumption:
        "주 40시간, 주휴 8시간, 월 209시간으로 일하는 가상의 직장인 세 명입니다. 2027년 최저시급 10,700원과 비교했고 세금과 보험료를 빼기 전 금액입니다. 시급은 원 단위에서 반올림했습니다.",
      columns: ["월급 구성", "비교에 넣는 금액", "시급 환산과 결과"],
      rows: [
        [
          "기본급 210만원 + 현금 식대 20만원",
          "2,300,000원",
          "약 11,005원, 기준 이상",
        ],
        [
          "기본급 215만원 + 15만원어치 식사(현물)",
          "2,150,000원",
          "약 10,287원, 월 86,300원 부족",
        ],
        [
          "기본급 210만원 + 고정 연장수당 20만원",
          "2,100,000원",
          "약 10,048원, 월 136,300원 부족",
        ],
      ],
      takeaway:
        "총액이 아니라 구성을 봐야 합니다. 연장수당과 현물로 받는 식사를 뺀 금액이 2,236,300원보다 적으면 최저임금에 못 미칩니다.",
    },
    en: {
      question:
        "Can the same KRW 2.3 million salary pass or fail the minimum wage?",
      assumption:
        "Three hypothetical employees in South Korea working 40 hours a week with eight paid holiday hours, or 209 hours a month. Pay is compared with the 2027 minimum of KRW 10,700 before tax and insurance. Hourly figures are rounded to the nearest won.",
      columns: ["Salary mix", "Amount that counts", "Hourly figure and result"],
      rows: [
        [
          "Base KRW 2.1m + cash meal allowance KRW 200,000",
          "KRW 2,300,000",
          "About KRW 11,005, meets the minimum",
        ],
        [
          "Base KRW 2.15m + meals in kind worth KRW 150,000",
          "KRW 2,150,000",
          "About KRW 10,287, KRW 86,300 a month short",
        ],
        [
          "Base KRW 2.1m + fixed overtime pay KRW 200,000",
          "KRW 2,100,000",
          "About KRW 10,048, KRW 136,300 a month short",
        ],
      ],
      takeaway:
        "Look at the mix, not the total. If pay without overtime and in-kind meals is below KRW 2,236,300, it falls short of the minimum.",
    },
  },
} as const;
