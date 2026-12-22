import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustCard } from "@/components/TrustCard";
import { ColumnTable, FactTable, RelatedGuides, type GuideLink } from "@/components/AnswerTables";
import {
  ESS,
  ESS_BRANCHES,
  ESS_BY_EDUCATION,
  ESS_BY_PERMIT,
  ESS_REGIONS,
  INDUSTRY_SALARIES,
  chf,
  versusNationalMedian,
} from "@/data/earnings-survey";
import { SITE_URL, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

const PATH = "/wages/median-salary-switzerland";
const TITLE = `Median Salary in Switzerland: ${chf(ESS.medianMonthly)} a Month (${ESS.year})`;
const DESCRIPTION = `The Swiss median gross wage is ${chf(ESS.medianMonthly)} a month for a full-time job (FSO survey ${ESS.year}). Figures by industry, region, permit type and education.`;
const growthPercent = Math.round(((ESS.medianMonthly - ESS.medianMonthly2022) / ESS.medianMonthly2022) * 1000) / 10;

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
});

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What is the average salary in Switzerland?",
    answer: `The Federal Statistical Office publishes the median, not the average. In ${ESS.year} the median gross wage for a full-time job was ${chf(ESS.medianMonthly)} a month across the private and public sectors, or ${chf(ESS.medianMonthly * 12)} for twelve months. Half of all jobs paid more and half paid less.`,
  },
  {
    question: "Does the median include the 13th month salary?",
    answer: `Yes. ${ESS.standardisation}`,
  },
  {
    question: "What counts as a low wage in Switzerland?",
    answer: `The FSO low-wage threshold for ${ESS.year} is ${chf(ESS.lowWageThreshold)} gross a month for a full-time job. ${ESS.lowWageSharePercent}% of jobs paid less than that. It is a statistical threshold, not a legal minimum wage.`,
  },
  {
    question: "Do foreign workers earn less than Swiss nationals?",
    answer: `It depends on the level of the job. In jobs without a management function, the ${ESS.year} median was ${chf(ESS_BY_PERMIT[0].noManagement)} for Swiss nationals, ${chf(ESS_BY_PERMIT[1].noManagement)} for C permit holders, ${chf(ESS_BY_PERMIT[2].noManagement)} for G permit holders and ${chf(ESS_BY_PERMIT[3].noManagement)} for B permit holders. In jobs with a high level of responsibility the order reverses: B permit holders had the highest median, at ${chf(ESS_BY_PERMIT[3].highResponsibility)}.`,
  },
];

const RELATED: GuideLink[] = [
  ...INDUSTRY_SALARIES.map((item) => ({
    href: `/wages/industry/${item.slug}`,
    label: `${item.name} salary`,
    note: `Median ${chf(item.branches[0].median)} a month in ${ESS.year}.`,
  })),
  {
    href: "/wages/minimum-wage-switzerland",
    label: "Cantonal minimum wages",
    note: "The five cantons with a statutory hourly floor in 2026.",
  },
  {
    href: "/wages/13th-month-salary-switzerland",
    label: "13th month salary",
    note: "When the extra month is owed, and how it differs from a bonus.",
  },
  {
    href: "/calculator",
    label: "Gross pay calculator",
    note: "Convert a monthly or yearly offer across 12 or 13 payments.",
  },
  {
    href: "/permits",
    label: "Swiss work permits",
    note: "B, L, G and C permits compared.",
  },
];

export default function MedianSalaryPage() {
  const pageUrl = `${SITE_URL}${PATH}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: TITLE,
        description: DESCRIPTION,
        dateModified: ESS.checkedIso,
        inLanguage: "en",
        mainEntityOfPage: pageUrl,
        isBasedOn: ESS.sourceUrl,
        author: { "@type": "Organization", name: "Labour Switzerland", url: SITE_URL },
        publisher: { "@type": "Organization", name: "Labour Switzerland", url: SITE_URL },
      },
    ],
  };

  return (
    <div className="w-full max-w-container mx-auto px-6 py-12 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Breadcrumb
        items={[
          { name: "Wages & Benchmarks", href: "/wages" },
          { name: "Median salary" },
        ]}
      />

      <div className="flex flex-col gap-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
          <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
            FSO Earnings Structure Survey {ESS.year}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
          Median salary in Switzerland: {chf(ESS.medianMonthly)} a month
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          The median gross wage for a full-time job in Switzerland was{" "}
          <strong className="text-on-surface">{chf(ESS.medianMonthly)} a month in {ESS.year}</strong>, private and public sectors together. It was {chf(ESS.medianMonthly2022)} in 2022, a rise of {growthPercent}%. The figures come from the {ESS.surveyName} of the {ESS.publisher}.
        </p>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          This is the latest published survey. The FSO released it on {ESS.published}. The survey runs every two years.
        </p>
      </div>

      <section id="figures" aria-labelledby="figures-heading" className="flex flex-col gap-3">
        <h2 id="figures-heading" className="text-2xl font-semibold text-primary">
          Swiss pay at a glance
        </h2>
        <FactTable
          caption={`Headline figures from the ${ESS.surveyName}`}
          headers={["Measure", "Published figure"]}
          rows={[
            { label: "Median gross wage, full-time", value: `${chf(ESS.medianMonthly)} a month` },
            { label: "Twelve months", value: `${chf(ESS.medianMonthly * 12)} gross` },
            { label: "Median in 2022", value: `${chf(ESS.medianMonthly2022)} a month` },
            { label: "Lowest-paid 10% of jobs", value: `Less than ${chf(ESS.bottomDecileBelow)} a month` },
            { label: "Highest-paid 10% of jobs", value: `More than ${chf(ESS.topDecileAbove)} a month` },
            { label: "Low-wage threshold", value: `${chf(ESS.lowWageThreshold)} a month, full-time. ${ESS.lowWageSharePercent}% of jobs paid less.` },
            { label: "Employees with a bonus", value: `${ESS.bonusSharePercent}%, averaging ${chf(ESS.bonusAverageAnnual)} a year` },
            { label: "Median gap between women and men", value: `${ESS.genderGapPercent}%` },
          ]}
        />
        <p className="text-xs text-on-surface-muted leading-relaxed max-w-3xl">{ESS.standardisation} All figures are gross, before social insurance deductions and tax at source.</p>
      </section>

      <TrustCard
        authority="FSO / BFS"
        authorityFull={ESS.surveyName}
        legalBasis={`FSO press release of ${ESS.published}`}
        verificationPeriod={`ESS ${ESS.year} · LATEST PUBLISHED`}
        verificationDate={`Checked ${ESS.checked}`}
        officialUrl={ESS.sourceUrl}
        sourceLabel="Federal Statistical Office"
      />

      <section id="industries" aria-labelledby="industries-heading" className="flex flex-col gap-3">
        <h2 id="industries-heading" className="text-2xl font-semibold text-primary">
          Median salary by industry
        </h2>
        <p className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
          These are the branches the FSO names in its press release, from highest to lowest.
        </p>
        <ColumnTable
          caption={`Median gross monthly wage by economic branch, ${ESS.surveyName}`}
          headers={["Branch", "Median per month", "Twelve months", "Against national median"]}
          rows={ESS_BRANCHES.map((branch) => {
            const diff = versusNationalMedian(branch.median);
            return [
              `${branch.label} (${branch.labelDe})`,
              chf(branch.median),
              chf(branch.median * 12),
              `${diff.percent}% ${diff.above ? "above" : "below"}`,
            ];
          })}
        />
      </section>

      <section id="permits" aria-labelledby="permits-heading" className="flex flex-col gap-3">
        <h2 id="permits-heading" className="text-2xl font-semibold text-primary">
          Median salary by residence permit
        </h2>
        <ColumnTable
          caption={`Median gross monthly wage by residence status, ${ESS.surveyName}`}
          headers={["Residence status", "Jobs without a management function", "Jobs with a high level of responsibility"]}
          rows={ESS_BY_PERMIT.map((row) => [row.label, chf(row.noManagement), chf(row.highResponsibility)])}
        />
        <p className="text-xs text-on-surface-muted leading-relaxed max-w-3xl">
          Permit guides:{" "}
          <Link href="/permits/b-permit-switzerland" className="text-primary font-semibold hover:underline">B permit</Link>,{" "}
          <Link href="/permits/c-permit-switzerland" className="text-primary font-semibold hover:underline">C permit</Link>,{" "}
          <Link href="/permits/g-permit-switzerland" className="text-primary font-semibold hover:underline">G permit</Link>,{" "}
          <Link href="/permits/l-permit-switzerland" className="text-primary font-semibold hover:underline">L permit</Link>. The press release gives no figure for L permit holders.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section id="regions" aria-labelledby="regions-heading" className="flex flex-col gap-3">
          <h2 id="regions-heading" className="text-2xl font-semibold text-primary">
            By region
          </h2>
          <FactTable
            caption={`Median gross monthly wage by major region, ${ESS.surveyName}`}
            headers={["Region", "Median per month"]}
            rows={ESS_REGIONS.map((region) => ({ label: region.label, value: chf(region.median) }))}
          />
          <p className="text-xs text-on-surface-muted leading-relaxed">
            The press release gives the median for these two major regions. See the{" "}
            <Link href="/cantons" className="text-primary font-semibold hover:underline">26 cantons</Link>{" "}
            for tax and migration offices.
          </p>
        </section>
        <section id="education" aria-labelledby="education-heading" className="flex flex-col gap-3">
          <h2 id="education-heading" className="text-2xl font-semibold text-primary">
            By education
          </h2>
          <FactTable
            caption={`Median gross monthly wage by highest qualification, ${ESS.surveyName}`}
            headers={["Qualification", "Median per month"]}
            rows={ESS_BY_EDUCATION.map((row) => ({ label: row.label, value: chf(row.median) }))}
          />
        </section>
      </div>

      <section id="faqs" aria-labelledby="faq-heading" className="flex flex-col gap-4">
        <h2 id="faq-heading" className="text-2xl font-semibold text-primary">
          Frequently asked questions
        </h2>
        <div className="flex flex-col gap-4">
          {FAQS.map((faq) => (
            <div
              key={faq.question}
              className="p-5 bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60 flex flex-col gap-2"
            >
              <h3 className="text-sm font-semibold text-primary">{faq.question}</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedGuides links={RELATED} />
    </div>
  );
}
