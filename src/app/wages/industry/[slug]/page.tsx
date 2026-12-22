import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustCard } from "@/components/TrustCard";
import { ColumnTable, FactTable, RelatedGuides, type GuideLink } from "@/components/AnswerTables";
import {
  ESS,
  ESS_BY_PERMIT,
  INDUSTRY_SALARIES,
  chf,
  versusNationalMedian,
  type IndustrySalary,
} from "@/data/earnings-survey";
import { SITE_URL, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRY_SALARIES.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const industry = INDUSTRY_SALARIES.find((item) => item.slug === params.slug);
  if (!industry) return {};
  return buildPageMetadata({
    title: industry.title,
    description: industry.description,
    path: `/wages/industry/${industry.slug}`,
    type: "article",
  });
}

function comparisonSentence(median: number): string {
  const diff = versusNationalMedian(median);
  return `${chf(diff.differenceChf)} (${diff.percent}%) ${diff.above ? "above" : "below"} the national median of ${chf(ESS.medianMonthly)}`;
}

function faqs(industry: IndustrySalary): { question: string; answer: string }[] {
  const main = industry.branches[0];
  const lowWage = industry.branches.filter((branch) => branch.lowWageSharePercent !== undefined);
  return [
    {
      question: `What is the median salary in ${industry.inText} in Switzerland?`,
      answer: `${industry.branches
        .map((branch) => `${branch.label}: ${chf(branch.median)} gross a month`)
        .join(". ")}. These are full-time medians from the ${ESS.surveyName} of the ${ESS.publisher}, published on ${ESS.published}. Half of the jobs pay more and half pay less.`,
    },
    {
      question: `How does ${industry.inText} pay compare with the Swiss median?`,
      answer: `The ${main.label.toLowerCase()} median of ${chf(main.median)} a month is ${comparisonSentence(main.median)}.`,
    },
    {
      question: "Does the figure include the 13th month salary?",
      answer: `Yes. ${ESS.standardisation} Twelve times the monthly figure therefore gives a yearly gross amount of ${chf(main.median * 12)}.`,
    },
    ...(lowWage.length
      ? [
          {
            question: `How many ${industry.inText} jobs are low-wage jobs?`,
            answer: `${lowWage
              .map((branch) => `${branch.lowWageSharePercent}% of jobs in ${branch.label.toLowerCase()}`)
              .join(" and ")} paid less than the FSO low-wage threshold of ${chf(ESS.lowWageThreshold)} a month for a full-time job in ${ESS.year}. Across the whole economy the share was ${ESS.lowWageSharePercent}%.`,
          },
        ]
      : []),
  ];
}

export default function IndustrySalaryPage({ params }: Props) {
  const industry = INDUSTRY_SALARIES.find((item) => item.slug === params.slug);
  if (!industry) notFound();

  const main = industry.branches[0];
  const pageUrl = `${SITE_URL}/wages/industry/${industry.slug}`;
  const pageFaqs = faqs(industry);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        mainEntity: pageFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: industry.title,
        description: industry.description,
        dateModified: ESS.checkedIso,
        inLanguage: "en",
        mainEntityOfPage: pageUrl,
        isBasedOn: ESS.sourceUrl,
        author: { "@type": "Organization", name: "Labour Switzerland", url: SITE_URL },
        publisher: { "@type": "Organization", name: "Labour Switzerland", url: SITE_URL },
      },
    ],
  };

  const related: GuideLink[] = [
    ...INDUSTRY_SALARIES.filter((item) => item.slug !== industry.slug).map((item) => ({
      href: `/wages/industry/${item.slug}`,
      label: `${item.name} salary`,
      note: `Median ${chf(item.branches[0].median)} a month in ${ESS.year}.`,
    })),
    {
      href: "/wages/median-salary-switzerland",
      label: "Median salary in Switzerland",
      note: `${chf(ESS.medianMonthly)} a month, with figures by branch, region, permit and education.`,
    },
    {
      href: "/wages/minimum-wage-switzerland",
      label: "Cantonal minimum wages",
      note: "The five cantons with a statutory hourly floor in 2026.",
    },
    {
      href: "/calculator",
      label: "Gross pay calculator",
      note: "Convert a monthly or yearly offer across 12 or 13 payments.",
    },
  ];

  return (
    <div className="w-full max-w-container mx-auto px-6 py-12 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Breadcrumb
        items={[
          { name: "Wages & Benchmarks", href: "/wages" },
          { name: `${industry.name} salary` },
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
          {industry.name} salary in Switzerland
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          The median gross wage in {industry.branches.length > 1 ? `Swiss ${main.label.toLowerCase()}` : `Swiss ${industry.inText}`} was{" "}
          <strong className="text-on-surface">{chf(main.median)} a month</strong> for a full-time job in {ESS.year}, according to the {ESS.publisher}. That is {comparisonSentence(main.median)}.
          {industry.branches.slice(1).map((branch) => ` In ${branch.label.toLowerCase()} the median was ${chf(branch.median)}.`)}
        </p>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          This is the latest published survey. The FSO released it on {ESS.published}. Jobs in this branch include {industry.jobs.join(", ").toLowerCase()}. The figure covers every role and level of seniority in the branch, so one job can sit well above or below it.
        </p>
      </div>

      <section id="figures" aria-labelledby="figures-heading" className="flex flex-col gap-3">
        <h2 id="figures-heading" className="text-2xl font-semibold text-primary">
          {industry.name} pay at a glance
        </h2>
        <ColumnTable
          caption={`Median gross monthly wage in Swiss ${industry.inText}, ${ESS.surveyName}`}
          headers={["FSO branch", "Median per month", "Twelve months", "Against national median"]}
          rows={industry.branches.map((branch) => {
            const diff = versusNationalMedian(branch.median);
            return [
              `${branch.label} (${branch.labelDe})`,
              chf(branch.median),
              chf(branch.median * 12),
              `${diff.percent}% ${diff.above ? "above" : "below"}`,
            ];
          })}
        />
        <FactTable
          caption={`Context figures for ${industry.inText} pay in Switzerland`}
          headers={["Measure", "Published figure"]}
          rows={[
            { label: "National median, all branches", value: `${chf(ESS.medianMonthly)} a month (${chf(ESS.medianMonthly2022)} in 2022)` },
            ...industry.branches
              .filter((branch) => branch.lowWageSharePercent !== undefined)
              .map((branch) => ({
                label: `Low-wage jobs, ${branch.label.toLowerCase()}`,
                value: `${branch.lowWageSharePercent}% of jobs paid less than ${chf(ESS.lowWageThreshold)} a month`,
              })),
            { label: "Low-wage jobs, whole economy", value: `${ESS.lowWageSharePercent}% (threshold ${chf(ESS.lowWageThreshold)} a month, full-time)` },
            { label: "Lowest-paid 10% of all jobs", value: `Less than ${chf(ESS.bottomDecileBelow)} a month` },
            { label: "Highest-paid 10% of all jobs", value: `More than ${chf(ESS.topDecileAbove)} a month` },
            { label: "Survey", value: `${ESS.surveyName}, ${ESS.publisher}` },
            { label: "Published", value: ESS.published },
          ]}
        />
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

      <section aria-labelledby="reading-heading" className="flex flex-col gap-3 max-w-3xl">
        <h2 id="reading-heading" className="text-2xl font-semibold text-primary">
          How to read the figure
        </h2>
        <ul className="list-disc list-inside text-sm text-on-surface-variant leading-relaxed flex flex-col gap-2">
          <li>It is a median. Half of the jobs in the branch pay more and half pay less. It is not a minimum wage and not an offer.</li>
          <li>{ESS.standardisation}</li>
          <li>
            It is gross pay, before social insurance deductions and before tax at source. Use the{" "}
            <Link href="/calculator" className="text-primary font-semibold hover:underline">
              gross pay calculator
            </Link>{" "}
            to model 12 or 13 payments.
          </li>
          <li>
            Switzerland has no national minimum wage. Five cantons set a statutory hourly floor. See{" "}
            <Link href="/wages/minimum-wage-switzerland" className="text-primary font-semibold hover:underline">
              cantonal minimum wages
            </Link>
            .
          </li>
        </ul>
      </section>

      <section aria-labelledby="permit-heading" className="flex flex-col gap-3">
        <h2 id="permit-heading" className="text-2xl font-semibold text-primary">
          Median pay by residence status, all branches
        </h2>
        <p className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
          The FSO does not publish this split for a single branch in its press release. Across the whole economy, the {ESS.year} medians were:
        </p>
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
          <Link href="/permits/l-permit-switzerland" className="text-primary font-semibold hover:underline">L permit</Link>.
        </p>
      </section>

      <section id="faqs" aria-labelledby="faq-heading" className="flex flex-col gap-4">
        <h2 id="faq-heading" className="text-2xl font-semibold text-primary">
          Frequently asked questions
        </h2>
        <div className="flex flex-col gap-4">
          {pageFaqs.map((faq) => (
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

      <RelatedGuides links={related} />
    </div>
  );
}
