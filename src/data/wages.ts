import { WageBenchmark } from "@/types";

export const WAGE_BENCHMARKS: WageBenchmark[] = [
  {
    slug: "software-engineer-salary-switzerland",
    title: "Software Engineer / Tech Lead",
    sector: "tech",
    nogaCode: "NOGA 6201",
    iscoCode: "ISCO-08 2512",
    medianAnnualChf: 122500,
    monthlyBaseChf: 10208,
    p25AnnualChf: 105000,
    p75AnnualChf: 148000,
    standardHours: 41.5,
    monthsCount: 12,
    regionFocus: "Zurich / Basel / Geneva Tech Corridors",
    sourceAuthority: "FSO / BFS",
    sourceSurvey: "Swiss Earnings Structure Survey (LSE / ESS)",
    legalBasis: "NOGA Sector 62 / BFS-Stat-2024",
    referencePeriod: "BASELINE REVIEWED 2026",
    verificationDate: "3 December 2026 · cited survey unchanged",
    summary:
      "Mid to Senior Software Engineers in major Swiss technology hubs earn a median base compensation of CHF 122,500/year. 13th-month salary structures are customary in Swiss firms, while multinational tech enterprises often provide 12 equal monthly installments with performance equity.",
    detailsHtml:
      "Salaries in Swiss tech vary significantly based on company profile: International tech giants with Zurich R&D hubs offer higher base figures and RSUs, whereas domestic Swiss enterprises and cantonal administration adhere closer to GAV or cantonal wage bands.",
  },
  {
    slug: "mechanical-engineer-salary-switzerland",
    title: "Senior Precision & Mechanical Engineer",
    seoTitle: "Senior Mechanical Engineer",
    sector: "engineering",
    nogaCode: "GAV MEM",
    iscoCode: "ISCO-08 2144",
    medianAnnualChf: 108000,
    monthlyBaseChf: 8307,
    p25AnnualChf: 92000,
    p75AnnualChf: 126000,
    standardHours: 40.0,
    monthsCount: 13,
    regionFocus: "Aargau / Solothurn / St. Gallen MEM Clusters",
    sourceAuthority: "SWISSMEM",
    sourceSurvey: "Industry Agreement & FSO Enterprise Register",
    legalBasis: "CLA Swiss MEM 2023–2028 / SR 220",
    referencePeriod: "BASELINE REVIEWED 2026",
    verificationDate: "3 December 2026 · cited agreement unchanged",
    summary:
      "Governed by the Swissmem Collective Bargaining Agreement (GAV MEM), senior precision engineers earn a median annual package of CHF 108,000, standardly divided over 13 monthly distributions.",
    detailsHtml:
      "The GAV MEM sets binding minimum wage classes for entry-level technicians and experienced engineers, guaranteeing a pro-rata 13th month and defined overtime remuneration mechanisms under ArG Art. 12.",
  },
  {
    slug: "financial-analyst-salary-switzerland",
    title: "Financial Analyst & Risk Controller",
    seoTitle: "Financial Analyst",
    sector: "finance",
    nogaCode: "SBA TARIFF",
    iscoCode: "ISCO-08 2412",
    medianAnnualChf: 130000,
    monthlyBaseChf: 10833,
    p25AnnualChf: 110000,
    p75AnnualChf: 165000,
    standardHours: 42.0,
    monthsCount: 12,
    regionFocus: "Zurich / Geneva Banking & Wealth Hubs",
    sourceAuthority: "SBA / ASB",
    sourceSurvey: "Swiss Bankers Association Employment Standards & FSO",
    legalBasis: "Banking Labor Framework SBA / CO Art. 322",
    referencePeriod: "BASELINE REVIEWED 2026",
    verificationDate: "3 December 2026 · cited survey unchanged",
    summary:
      "Median fixed base compensation for financial analysts and risk controllers stands at CHF 130,000/year, complemented by discretionary variable components ranging between 8% and 22% of base pay.",
    detailsHtml:
      "Swiss Federal Supreme Court rulings distinguish between contractual 13th month salary and genuine discretionary bonuses. In banking, variable bonuses are evaluated strictly under BGer proportionality precedents.",
  },
  {
    slug: "registered-nurse-salary-switzerland",
    title: "Registered Healthcare Professional / Nurse",
    seoTitle: "Registered Nurse",
    sector: "health",
    nogaCode: "CANTONAL CCT",
    iscoCode: "ISCO-08 2221",
    medianAnnualChf: 84000,
    monthlyBaseChf: 6461,
    p25AnnualChf: 74000,
    p75AnnualChf: 96500,
    standardHours: 42.0,
    monthsCount: 13,
    regionFocus: "Vaud / Bern / Zurich Hospital Networks",
    sourceAuthority: "SBK / ASI",
    sourceSurvey: "Swiss Association of Nurses & H+ Hospital Tariff Registry",
    legalBasis: "CCT Santé 21 Vaud / Cantonal Civil Servant Scales",
    referencePeriod: "BASELINE REVIEWED 2026",
    verificationDate: "3 December 2026 · cited survey unchanged",
    summary:
      "Public hospital nurses in Switzerland earn a median base compensation of CHF 84,000/year (13-month distribution), supplemented by mandatory statutory allowances for night shifts and on-call service (+CHF 6–9/h).",
    detailsHtml:
      "Healthcare compensation is heavily regulated by cantonal collective agreements (such as CCT Santé 21 in Vaud or Cantonal salary classes in Zurich/Bern). Years of experience directly advance civil service wage grade rankings.",
  },
];

export const CANTONAL_MINIMUM_WAGES = [
  {
    cantonCode: "GE",
    cantonName: "Genève (Geneva)",
    hourlyChf: "CHF 24.59 / hour",
    monthlyEstimate: "~CHF 4,475 / month (at 42 hrs/wk)",
    legalBasis: "Loi sur l'inspection et les relations du travail (LIRT)",
    updated: "1 January 2026 indexation",
    notes:
      "Gross hourly minimum from 1 January 2026, indexed each year to the Geneva consumer price index. The canton has published CHF 24.73/hour for 2027. Narrow exceptions apply in agriculture and floriculture. Source: ge.ch, checked 3 December 2026.",
  },
  {
    cantonCode: "BS",
    cantonName: "Basel-Stadt",
    hourlyChf: "CHF 22.20 / hour",
    monthlyEstimate: "~CHF 4,040 / month (at 42 hrs/wk)",
    legalBasis: "Gesetz über den kantonalen Mindestlohn (BSG 812.100)",
    updated: "1 January 2026 indexation",
    notes:
      "Gross hourly minimum from 1 January 2026 (CHF 22.00 in 2025). Applies to work usually performed in Basel-Stadt, and does not apply in sectors covered by a generally binding collective agreement. Hourly pay adds statutory vacation pay and the 1 August supplement on top. Source: Canton Basel-Stadt FAQ, checked 3 December 2026.",
  },
  {
    cantonCode: "NE",
    cantonName: "Neuchâtel",
    hourlyChf: "CHF 21.35 / hour",
    monthlyEstimate: "~CHF 3,886 / month (at 42 hrs/wk)",
    legalBasis: "Loi sur l'emploi (LEmpl) art. 32d",
    updated: "2026 CPI indexation",
    notes:
      "2026 rate after indexation to the August consumer-price index (CHF 21.31 in 2025). Agriculture, viticulture and horticulture: CHF 18.15/hour in 2026. Vacation and public-holiday supplements sit outside the base. Source: Neuchâtel employment-service memo for 2026, checked 3 December 2026.",
  },
  {
    cantonCode: "JU",
    cantonName: "Jura",
    hourlyChf: "CHF 21.40 / hour",
    monthlyEstimate: "~CHF 3,895 / month (at 42 hrs/wk)",
    legalBasis: "Loi cantonale sur le salaire minimum",
    updated: "Unchanged through 2026",
    notes:
      "Gross hourly minimum of CHF 21.40, excluding vacation and public-holiday supplements, in force since 1 July 2024 and still the statutory rate in 2026. It does not apply where an extended collective agreement or a standard employment contract sets the wage. Source: République et Canton du Jura, checked 3 December 2026.",
  },
  {
    cantonCode: "TI",
    cantonName: "Ticino",
    hourlyChf: "CHF 20.00 – 20.50 / hour",
    monthlyEstimate: "~CHF 3,640 – 3,731 / month (at 42 hrs/wk)",
    legalBasis: "Legge sul salario minimo cantonale (LSM)",
    updated: "In force until 31 December 2026",
    notes:
      "Sectoral gross hourly band set by the State Council decree of 11 December 2025. National CPI was unchanged from November 2024 to November 2025, so the CHF 20.00–20.50 band stays through 31 December 2026. The published band from 1 January 2027 is CHF 20.50–21.00/hour. Hourly pay must also include vacation and public-holiday supplements. Source: ti.ch, checked 3 December 2026.",
  },
];

export const MINIMUM_WAGE_MILESTONES: { label: string; value: string }[] = [
  {
    label: "1 January 2026",
    value:
      "Geneva CHF 24.59/hour and Basel-Stadt CHF 22.20/hour take effect. Basel-Stadt was CHF 22.00 in 2025.",
  },
  {
    label: "2026, after the August CPI",
    value:
      "Neuchâtel: CHF 21.35/hour (CHF 21.31 in 2025). Agriculture, viticulture, and horticulture: CHF 18.15/hour.",
  },
  {
    label: "Since 1 July 2024",
    value:
      "Jura: CHF 21.40/hour, still the statutory rate through 2026. Vacation and public-holiday pay sit outside the base.",
  },
  {
    label: "Until 31 December 2026",
    value:
      "Ticino: CHF 20.00 to CHF 20.50/hour. From 1 January 2027 the published band is CHF 20.50 to CHF 21.00/hour.",
  },
  {
    label: "1 January 2027",
    value: "Geneva has published CHF 24.73/hour. Ticino's higher band starts on the same date.",
  },
];

export function getMinimumWageFaqs(): { question: string; answer: string }[] {
  const rateList = CANTONAL_MINIMUM_WAGES.map(
    (canton) => `${canton.cantonName}: ${canton.hourlyChf}`
  ).join("; ");

  return [
    {
      question: "Is there a minimum wage in Switzerland?",
      answer:
        "No. Switzerland has no federal minimum wage. A 2014 referendum rejected a proposed federal floor of CHF 22 per hour. In 2026, five cantons set a statutory gross hourly minimum: Geneva, Basel-Stadt, Neuchâtel, Jura, and Ticino. The other 21 cantons use collective employment agreements (GAV/CCT) or standard employment contracts (NAV/CTT).",
    },
    {
      question: "What are the cantonal minimum wages in 2026?",
      answer: `The statutory gross hourly floors checked on 3 December 2026 are ${rateList}. Monthly figures on this page multiply the hourly floor by 182 hours (a 42-hour week). They are an illustration, not a cantonal payroll formula. Vacation and public-holiday supplements are often paid on top of the hourly rate.`,
    },
    {
      question: "Does Zurich have a minimum wage?",
      answer:
        "No. Zurich has no cantonal statutory minimum wage. Pay is set by the contract and, where one applies, by a collective agreement (GAV/CCT) or a standard employment contract (NAV/CTT). The same is true in Bern, Zug, Vaud, and every canton other than Geneva, Basel-Stadt, Neuchâtel, Jura, and Ticino.",
    },
    {
      question: "When do the 2026 Swiss minimum wages change?",
      answer:
        "Geneva indexes its rate each 1 January and has published CHF 24.73 per hour for 2027. Basel-Stadt is CHF 22.20 from 1 January 2026 (CHF 22.00 in 2025). Neuchâtel's 2026 rate is CHF 21.35 after the August consumer-price index; agriculture, viticulture, and horticulture are CHF 18.15. Jura's CHF 21.40 rate has applied since 1 July 2024 and remains the 2026 rate. Ticino's CHF 20.00 to CHF 20.50 band runs until 31 December 2026; the published band from 1 January 2027 is CHF 20.50 to CHF 21.00 per hour.",
    },
    {
      question: "Does a Swiss work permit change the minimum wage?",
      answer:
        "No. A cantonal floor applies to work usually performed in that canton, including employees on B, L, and G permits. A non-EU B or L application is also checked against prevailing local wages. A collective agreement can set a higher floor than the statute, and it is the only floor in cantons that have no statute.",
    },
  ];
}
