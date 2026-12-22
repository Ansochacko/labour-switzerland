/**
 * Figures from the Federal Statistical Office (FSO / BFS) Swiss Earnings
 * Structure Survey 2024, as published in the FSO press release of
 * 25 November 2025 ("2024 lag der Medianlohn bei 7024 Franken brutto").
 *
 * Every number below is copied from that press release and was checked
 * against both the admin.ch news page and the FSO PDF. Do not add a figure
 * that is not in an FSO publication. All wages are gross monthly medians
 * standardised by the FSO to a full-time job.
 */

export const ESS = {
  surveyName: "Swiss Earnings Structure Survey (ESS) 2024",
  year: 2024,
  publisher: "Federal Statistical Office (FSO / BFS)",
  published: "25 November 2025",
  publishedIso: "2025-11-25",
  checked: "22 December 2026",
  checkedIso: "2026-12-22",
  sourceUrl: "https://www.admin.ch/de/newnsb/CzozNgBTCJOrNyvwsItyp",
  sourceUrlEn: "https://www.admin.ch/en/newnsb/CzozNgBTCJOrNyvwsItyp",
  pdfUrl: "https://dam-api.bfs.admin.ch/hub/api/dam/assets/36195847/master",
  medianMonthly: 7024,
  medianMonthly2022: 6788,
  bottomDecileBelow: 4635,
  topDecileAbove: 12526,
  lowWageThreshold: 4683,
  lowWageSharePercent: 10.8,
  bonusSharePercent: 32.6,
  bonusAverageAnnual: 11967,
  genderGapPercent: 8.4,
  standardisation:
    "The FSO converts every wage to a full-time job of 4 1/3 weeks at 40 hours and includes one twelfth of the 13th month salary.",
} as const;

/** Branch medians named in the press release, highest first. */
export const ESS_BRANCHES: { label: string; labelDe: string; median: number; slug?: string }[] = [
  { label: "Tobacco industry", labelDe: "Tabakindustrie", median: 14304 },
  { label: "Banks", labelDe: "Banken", median: 10723, slug: "banking-salary-switzerland" },
  { label: "Pharmaceutical industry", labelDe: "Pharmaindustrie", median: 10159, slug: "pharma-salary-switzerland" },
  { label: "Research and development", labelDe: "Forschung und Entwicklung", median: 9139, slug: "research-and-development-salary-switzerland" },
  { label: "Machinery industry", labelDe: "Maschinenindustrie", median: 7632, slug: "machinery-industry-salary-switzerland" },
  { label: "Wholesale trade", labelDe: "Grosshandel", median: 7478, slug: "wholesale-salary-switzerland" },
  { label: "Aviation", labelDe: "Luftfahrt", median: 7134, slug: "aviation-salary-switzerland" },
  { label: "Construction", labelDe: "Baugewerbe", median: 6616, slug: "construction-salary-switzerland" },
  { label: "Metal production and processing", labelDe: "Metallerzeugung und -bearbeitung", median: 6279, slug: "metal-industry-salary-switzerland" },
  { label: "Retail trade", labelDe: "Detailhandel", median: 5214, slug: "retail-salary-switzerland" },
  { label: "Gastronomy", labelDe: "Gastronomie", median: 4744, slug: "hospitality-salary-switzerland" },
  { label: "Accommodation", labelDe: "Beherbergung", median: 4715, slug: "hospitality-salary-switzerland" },
  { label: "Personal services", labelDe: "Persönliche Dienstleistungen", median: 4496, slug: "personal-services-salary-switzerland" },
];

export const ESS_REGIONS: { label: string; median: number }[] = [
  { label: "Zurich region", median: 7502 },
  { label: "Ticino", median: 5708 },
];

/** Median by residence status, for jobs without a management function and for jobs with a high level of responsibility. */
export const ESS_BY_PERMIT: { label: string; href?: string; noManagement: number; highResponsibility: number }[] = [
  { label: "Swiss nationals", noManagement: 6765, highResponsibility: 10989 },
  { label: "C permit (settlement)", href: "/permits/c-permit-switzerland", noManagement: 6034, highResponsibility: 11966 },
  { label: "G permit (cross-border)", href: "/permits/g-permit-switzerland", noManagement: 5950, highResponsibility: 11207 },
  { label: "B permit (residence)", href: "/permits/b-permit-switzerland", noManagement: 5421, highResponsibility: 13090 },
];

export const ESS_BY_EDUCATION: { label: string; median: number }[] = [
  { label: "University degree", median: 10533 },
  { label: "University of applied sciences degree", median: 9288 },
  { label: "Federal VET Diploma (EFZ / CFC, completed apprenticeship)", median: 6390 },
];

export interface IndustrySalary {
  slug: string;
  /** Short industry name for headings, e.g. "Hospitality". */
  name: string;
  /** Lower-case form for running text, e.g. "hospitality". */
  inText: string;
  title: string;
  description: string;
  /** One or two FSO branches that make up the page. The first is the headline figure. */
  branches: { label: string; labelDe: string; median: number; lowWageSharePercent?: number }[];
  jobs: string[];
}

export const INDUSTRY_SALARIES: IndustrySalary[] = [
  {
    slug: "hospitality-salary-switzerland",
    name: "Hospitality",
    inText: "hospitality",
    title: `Hospitality Salary in Switzerland: Median ${chf(4744)} a Month`,
    description:
      `Median gross pay in Swiss hospitality: ${chf(4744)} a month in gastronomy and ${chf(4715)} in hotels (FSO survey 2024). Low-wage share, yearly pay and permits.`,
    branches: [
      { label: "Gastronomy (restaurants, cafés, bars)", labelDe: "Gastronomie", median: 4744, lowWageSharePercent: 47.8 },
      { label: "Accommodation (hotels)", labelDe: "Beherbergung", median: 4715, lowWageSharePercent: 48.7 },
    ],
    jobs: ["Waiter", "Cook", "Kitchen assistant", "Barista", "Hotel receptionist", "Housekeeper"],
  },
  {
    slug: "retail-salary-switzerland",
    name: "Retail",
    inText: "retail",
    title: `Retail Salary in Switzerland: Median ${chf(5214)} a Month`,
    description:
      `Median gross pay in Swiss retail: ${chf(5214)} a month for a full-time job (FSO survey 2024). Low-wage share of 24.6%, yearly pay and how to read the figure.`,
    branches: [{ label: "Retail trade", labelDe: "Detailhandel", median: 5214, lowWageSharePercent: 24.6 }],
    jobs: ["Sales assistant", "Cashier", "Shelf stacker", "Store manager"],
  },
  {
    slug: "construction-salary-switzerland",
    name: "Construction",
    inText: "construction",
    title: `Construction Salary in Switzerland: Median ${chf(6616)}`,
    description:
      `Median gross pay in Swiss construction: ${chf(6616)} a month for a full-time job (FSO survey 2024). Yearly pay, the national median and how to read the figure.`,
    branches: [{ label: "Construction", labelDe: "Baugewerbe", median: 6616 }],
    jobs: ["Construction worker", "Bricklayer", "Site foreman", "Crane operator"],
  },
  {
    slug: "machinery-industry-salary-switzerland",
    name: "Machinery industry",
    inText: "the machinery industry",
    title: `Machinery Industry Salary in Switzerland: Median ${chf(7632)}`,
    description:
      `Median gross pay in the Swiss machinery industry: ${chf(7632)} a month for a full-time job (FSO survey 2024). Yearly pay and comparison with the national median.`,
    branches: [{ label: "Machinery industry", labelDe: "Maschinenindustrie", median: 7632 }],
    jobs: ["Polymechanic", "Machine operator", "Mechanical engineer", "Production technician"],
  },
  {
    slug: "pharma-salary-switzerland",
    name: "Pharma",
    inText: "the pharmaceutical industry",
    title: `Pharma Salary in Switzerland: Median ${chf(10159)} a Month`,
    description:
      `Median gross pay in the Swiss pharmaceutical industry: ${chf(10159)} a month for a full-time job (FSO survey 2024), one of the highest of any branch.`,
    branches: [{ label: "Pharmaceutical industry", labelDe: "Pharmaindustrie", median: 10159 }],
    jobs: ["Lab technician", "Process engineer", "Quality assurance specialist", "Research scientist"],
  },
  {
    slug: "banking-salary-switzerland",
    name: "Banking",
    inText: "banking",
    title: `Banking Salary in Switzerland: Median ${chf(10723)} a Month`,
    description:
      `Median gross pay at Swiss banks: ${chf(10723)} a month for a full-time job (FSO survey 2024). Only 0.6% of bank jobs are low-wage. Yearly pay and context.`,
    branches: [{ label: "Banks", labelDe: "Banken", median: 10723, lowWageSharePercent: 0.6 }],
    jobs: ["Client advisor", "Relationship manager", "Compliance officer", "Financial analyst"],
  },
  {
    slug: "research-and-development-salary-switzerland",
    name: "Research and development",
    inText: "research and development",
    title: `R&D Salary in Switzerland: Median ${chf(9139)} a Month`,
    description:
      `Median gross pay in Swiss research and development: ${chf(9139)} a month for a full-time job (FSO survey 2024), well above the national median.`,
    branches: [{ label: "Research and development", labelDe: "Forschung und Entwicklung", median: 9139 }],
    jobs: ["Research scientist", "Laboratory technician", "Research engineer", "Clinical research associate"],
  },
  {
    slug: "wholesale-salary-switzerland",
    name: "Wholesale",
    inText: "wholesale trade",
    title: `Wholesale Salary in Switzerland: Median ${chf(7478)} a Month`,
    description:
      `Median gross pay in Swiss wholesale trade: ${chf(7478)} a month for a full-time job (FSO survey 2024). Yearly pay and comparison with the national median.`,
    branches: [{ label: "Wholesale trade", labelDe: "Grosshandel", median: 7478 }],
    jobs: ["Sales representative", "Purchasing agent", "Logistics coordinator", "Key account manager"],
  },
  {
    slug: "aviation-salary-switzerland",
    name: "Aviation",
    inText: "aviation",
    title: `Aviation Salary in Switzerland: Median ${chf(7134)} a Month`,
    description:
      `Median gross pay in Swiss aviation: ${chf(7134)} a month for a full-time job (FSO survey 2024). Yearly pay and comparison with the national median.`,
    branches: [{ label: "Aviation", labelDe: "Luftfahrt", median: 7134 }],
    jobs: ["Cabin crew member", "Pilot", "Ground handling agent", "Aircraft mechanic"],
  },
  {
    slug: "metal-industry-salary-switzerland",
    name: "Metal industry",
    inText: "metal production and processing",
    title: `Metal Industry Salary in Switzerland: Median ${chf(6279)}`,
    description:
      `Median gross pay in Swiss metal production and processing: ${chf(6279)} a month for a full-time job (FSO survey 2024). Yearly pay and national comparison.`,
    branches: [{ label: "Metal production and processing", labelDe: "Metallerzeugung und -bearbeitung", median: 6279 }],
    jobs: ["Metalworker", "Welder", "Machine operator", "Foundry worker"],
  },
  {
    slug: "personal-services-salary-switzerland",
    name: "Personal services",
    inText: "personal services",
    title: `Personal Services Salary in Switzerland: Median ${chf(4496)}`,
    description:
      `Median gross pay in Swiss personal services: ${chf(4496)} a month for a full-time job (FSO survey 2024). 56.3% of these jobs are low-wage jobs.`,
    branches: [{ label: "Personal services", labelDe: "Persönliche Dienstleistungen", median: 4496, lowWageSharePercent: 56.3 }],
    jobs: ["Hairdresser", "Beautician", "Laundry worker", "Dry cleaner"],
  },
];

export function chf(amount: number): string {
  return `CHF ${amount.toLocaleString("de-CH")}`;
}

/** Difference from the national median as a signed whole-number percentage. */
export function versusNationalMedian(median: number): { percent: number; above: boolean; differenceChf: number } {
  const differenceChf = median - ESS.medianMonthly;
  return {
    percent: Math.round((Math.abs(differenceChf) / ESS.medianMonthly) * 100),
    above: differenceChf >= 0,
    differenceChf: Math.abs(differenceChf),
  };
}
