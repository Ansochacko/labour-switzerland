import { PERMITS } from "@/data/permits";
import { CANTONAL_MINIMUM_WAGES, WAGE_BENCHMARKS } from "@/data/wages";
import { ESS, INDUSTRY_SALARIES, chf as surveyChf } from "@/data/earnings-survey";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

function chf(amount: number): string {
  const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'");
  return `CHF ${formatted}`;
}

function page(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * Plain-text site summary for AI search and answer engines.
 * Rates and permit leads are read from the same data as the pages.
 */
export function buildLlmsTxt(): string {
  const b = PERMITS["b-permit-switzerland"];
  const c = PERMITS["c-permit-switzerland"];
  const l = PERMITS["l-permit-switzerland"];
  const g = PERMITS["g-permit-switzerland"];

  const wageLines = CANTONAL_MINIMUM_WAGES.map(
    (canton) => `${canton.cantonName}: ${canton.hourlyChf} (${canton.updated})`
  ).join("; ");

  const salaryLines = WAGE_BENCHMARKS.map(
    (item) =>
      `- [${item.title}](${page(`/wages/${item.slug}`)}): published median ${chf(item.medianAnnualChf)} per year, paid in ${item.monthsCount} installments, ${item.regionFocus}. Source: ${item.sourceAuthority}, ${item.sourceSurvey}.`
  ).join("\n");

  return `# ${SITE_NAME}

> Independent English-language guide to Swiss work permits (B, L, G, and C), cantonal minimum wages, salary benchmarks, and withholding tax (Quellensteuer). Not a government site, and not legal, tax, or immigration advice. Not affiliated with SEM, SECO, or any cantonal authority. Figures below are the same ones published on the linked pages and were checked on ${b.verificationDate}.

Canonical host: ${SITE_URL}

${SITE_NAME} explains residence and work authorisations under the Federal Act on Foreign Nationals and Integration (AIG / FNIA, SR 142.20), the five cantonal statutory minimum wages, and published salary benchmarks for foreign professionals, cross-border commuters, and employers.

## Work permits

- [Swiss work permits (B, L, G, C)](${page("/permits")}): Hub comparing duration, mobility, quotas, and tax at source.
- [B permit (residence)](${page(`/permits/${b.id}`)}): ${b.directAnswer?.lead ?? b.shortSummary} Legal basis: ${b.legalBasis}.
- [C permit (settlement)](${page(`/permits/${c.id}`)}): ${c.directAnswer?.lead ?? c.shortSummary} Legal basis: ${c.legalBasis}.
- [L permit (short-term)](${page(`/permits/${l.id}`)}): ${l.shortSummary} A 2026 federal quota of 4,000 applies to non-EU/EFTA nationals. Time on an L permit generally does not count toward a C permit.
- [G permit (cross-border)](${page(`/permits/${g.id}`)}): ${g.shortSummary} It does not lead to a C permit. Income tax follows the bilateral treaty for the country of residence and the canton of work.

## Cantonal minimum wages

Switzerland has no federal minimum wage. A 2014 referendum rejected a proposed federal floor of CHF 22 per hour. Five cantons set a statutory gross hourly floor. Monthly amounts on the site are an illustration at 42 hours a week (182 hours), not a cantonal payroll formula. Vacation and public-holiday supplements are often paid on top.

- [Minimum wage in Switzerland](${page("/wages/minimum-wage-switzerland")}): ${wageLines}. The other 21 cantons, including Zurich, Bern, Zug, and Vaud, have no statutory minimum. They use collective employment agreements (GAV/CCT) or standard employment contracts (NAV/CTT).
- [Wages hub](${page("/wages")}): Sector benchmarks and the five cantonal floors.
- [Median salary in Switzerland](${page("/wages/median-salary-switzerland")}): ${ESS.surveyName} of the Federal Statistical Office. Median gross wage ${surveyChf(ESS.medianMonthly)} a month for a full-time job, with figures by branch, region, residence permit and education.
${INDUSTRY_SALARIES.map((item) => `- [${item.name} salary](${page(`/wages/industry/${item.slug}`)}): median gross wage ${surveyChf(item.branches[0].median)} a month in ${ESS.year} (Federal Statistical Office).`).join("\n")}

## Salary benchmarks

Medians are published survey baselines re-checked on ${b.verificationDate}. They have not been replaced by a newer official earnings release.

${salaryLines}
- [13th month salary](${page("/wages/13th-month-salary-switzerland")}): Not automatic under the Code of Obligations (Art. 322d). It is owed when the contract, a standard employment contract, or a collective agreement grants it, and it is then paid pro rata if you leave. A bonus (Gratifikation) is discretionary unless the contract makes it binding.

## Tools and reference

- [Gross pay calculator](${page("/calculator")}): Converts hourly, monthly, and 12- versus 13-payment gross pay. It does not estimate net tax. Use the official ESTV calculator for tax.
- [26 cantons](${page("/cantons")}): Links to cantonal tax and migration offices.
- [Methodology](${page("/methodology")}): How figures are sourced and what this site does not estimate.
- [About](${page("/about")}): Who publishes Labour Switzerland.
- [Disclaimer](${page("/disclaimer")}): Independence and limits of the guides.

## Optional

- [Contact](${page("/contact")})
- [Privacy](${page("/privacy")})
`;
}
