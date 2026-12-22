import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustCard } from "@/components/TrustCard";
import {
  WAGE_BENCHMARKS,
  CANTONAL_MINIMUM_WAGES,
  MINIMUM_WAGE_MILESTONES,
  getMinimumWageFaqs,
} from "@/data/wages";
import { ColumnTable, FactTable, RelatedGuides, type GuideLink } from "@/components/AnswerTables";
import { ArrowRight, Clock } from "lucide-react";
import type { WageBenchmark } from "@/types";
import { CONTENT_UPDATED, SITE_URL, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

const MINIMUM_WAGE_RELATED: GuideLink[] = [
  {
    href: "/permits/b-permit-switzerland",
    label: "B permit",
    note: "Residence rules, the 4,500 non-EU quota, and the wage check on admission.",
  },
  {
    href: "/permits/c-permit-switzerland",
    label: "C permit",
    note: "Settlement permit. Ordinary tax, with no withholding at source.",
  },
  {
    href: "/permits/g-permit-switzerland",
    label: "G permit",
    note: "Cross-border commuters. The cantonal floor still applies to work done in that canton.",
  },
  {
    href: "/permits/l-permit-switzerland",
    label: "L permit",
    note: "Short contracts under 12 months, with a separate 4,000 non-EU quota.",
  },
  {
    href: "/wages/13th-month-salary-switzerland",
    label: "13th month salary",
    note: "When the extra month is owed, and how it differs from a bonus.",
  },
  {
    href: "/calculator",
    label: "Gross pay calculator",
    note: "Convert an hourly floor or an annual offer across 12 or 13 payments.",
  },
  {
    href: "/cantons",
    label: "26 cantons",
    note: "Tax and migration offices, including the 21 cantons with no statutory minimum.",
  },
  {
    href: "/wages",
    label: "Salary benchmarks",
    note: "Published medians for tech, engineering, finance, and nursing.",
  },
  {
    href: "/wages/median-salary-switzerland",
    label: "Median salary in Switzerland",
    note: "The national median by industry, region, permit and education.",
  },
];

function minimumWageDescription(): string {
  const rates = CANTONAL_MINIMUM_WAGES.map((canton) => {
    const name =
      canton.cantonCode === "GE"
        ? "Geneva"
        : canton.cantonCode === "BS"
          ? "Basel-Stadt"
          : canton.cantonCode === "NE"
            ? "Neuchâtel"
            : canton.cantonCode === "JU"
              ? "Jura"
              : "Ticino";
    const hourly = canton.hourlyChf.replace(/^CHF\s+/, "").replace(" / hour", "");
    return `${name} ${hourly}`;
  }).join(", ");

  return `Switzerland has no federal minimum wage. 2026 cantonal hourly floors in CHF: ${rates}.`;
}

function chf(amount: number): string {
  return `CHF ${amount.toLocaleString("de-CH")}`;
}

function benchmarkDescription(benchmark: WageBenchmark): string {
  const role = benchmark.seoTitle ?? benchmark.title;
  return `${role} salary in Switzerland: median ${chf(benchmark.medianAnnualChf)} a year, middle band ${chf(benchmark.p25AnnualChf)} to ${benchmark.p75AnnualChf.toLocaleString("de-CH")}. Source survey named and checked for 2026.`;
}

function benchmarkRelated(current: WageBenchmark): GuideLink[] {
  const others = WAGE_BENCHMARKS.filter((item) => item.slug !== current.slug).map((item) => ({
    href: `/wages/${item.slug}`,
    label: `${item.seoTitle ?? item.title} salary`,
    note: `Published median of ${chf(item.medianAnnualChf)} a year. ${item.regionFocus}.`,
  }));

  return [
    ...others,
    {
      href: "/wages/minimum-wage-switzerland",
      label: "Cantonal minimum wages",
      note: "2026 hourly floors in Geneva, Basel-Stadt, Neuchâtel, Jura, and Ticino.",
    },
    {
      href: "/wages/13th-month-salary-switzerland",
      label: "13th month salary",
      note: "When the extra month is owed, and how it differs from a bonus.",
    },
    {
      href: "/calculator",
      label: "Gross pay calculator",
      note: "Convert an annual offer across 12 or 13 payments and weekly hours.",
    },
    {
      href: "/permits/b-permit-switzerland",
      label: "B permit",
      note: "Residence rules and the wage check on a non-EU admission.",
    },
    {
      href: "/wages/median-salary-switzerland",
      label: "Median salary in Switzerland",
      note: "The national median by industry, region, permit and education.",
    },
    {
      href: "/wages",
      label: "All salary benchmarks",
      note: "Published medians by sector, with the source survey for each.",
    },
  ];
}

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const benchmarkSlugs = WAGE_BENCHMARKS.map((b) => ({ slug: b.slug }));
  return [
    ...benchmarkSlugs,
    { slug: "minimum-wage-switzerland" },
    { slug: "13th-month-salary-switzerland" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (params.slug === "minimum-wage-switzerland") {
    return buildPageMetadata({
      title: "Minimum Wage in Switzerland by Canton (2026 Rates)",
      description: minimumWageDescription(),
      path: "/wages/minimum-wage-switzerland",
      type: "article",
    });
  }

  if (params.slug === "13th-month-salary-switzerland") {
    return buildPageMetadata({
      title: "13th Month Salary in Switzerland Explained",
      description:
        "How the 13th month salary (13. Monatslohn / 13e salaire) works under Swiss employment law (CO Art. 322d): pro-rata rules, tax at source and contract customs.",
      path: "/wages/13th-month-salary-switzerland",
      type: "article",
    });
  }

  const benchmark = WAGE_BENCHMARKS.find((b) => b.slug === params.slug);
  if (!benchmark) {
    return buildPageMetadata({
      title: "Wage Data Under Review",
      description: "Sourced statistical wage survey pending editorial verification.",
      path: `/wages/${params.slug}`,
    });
  }

  return buildPageMetadata({
    title: `${benchmark.seoTitle ?? benchmark.title} Salary in Switzerland (2026)`,
    description: benchmarkDescription(benchmark),
    path: `/wages/${benchmark.slug}`,
    type: "article",
  });
}

export default function WageDetailPage({ params }: Props) {
  // SPECIAL PAGE 1: Minimum Wage in Switzerland
  if (params.slug === "minimum-wage-switzerland") {
    const minimumWageFaqs = getMinimumWageFaqs();
    const pageUrl = `${SITE_URL}/wages/minimum-wage-switzerland`;
    const minimumWageJsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          url: pageUrl,
          mainEntity: minimumWageFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
        {
          "@type": "Article",
          "@id": `${pageUrl}#article`,
          headline: "Minimum Wage in Switzerland by Canton (2026 Rates)",
          description: minimumWageDescription(),
          dateModified: CONTENT_UPDATED,
          inLanguage: "en",
          mainEntityOfPage: pageUrl,
          isBasedOn: "https://www.seco.admin.ch",
          author: {
            "@type": "Organization",
            name: "Labour Switzerland",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Organization",
            name: "Labour Switzerland",
            url: SITE_URL,
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Wages & Benchmarks", item: `${SITE_URL}/wages` },
            { "@type": "ListItem", position: 3, name: "Minimum Wage Switzerland", item: pageUrl },
          ],
        },
      ],
    };

    return (
      <div className="w-full max-w-container mx-auto px-6 py-12 flex flex-col gap-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(minimumWageJsonLd) }}
        />
        <Breadcrumb
          jsonLd={false}
          items={[
            { name: "Wages & Benchmarks", href: "/wages" },
            { name: "Minimum Wage Switzerland" },
          ]}
        />

        <div className="flex flex-col gap-4 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
            <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
              Federal Law &amp; Cantonal Regulations
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
            Minimum Wage in Switzerland by Canton (2026)
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            There is <strong className="text-on-surface">no nationwide federal minimum wage in Switzerland</strong>. In a 2014 national referendum, Swiss voters rejected a proposed federal minimum of CHF 22/hour. In 2026, five cantons set a statutory gross hourly floor. The other 21, including Zurich, use collective employment agreements (GAV/CCT) or standard employment contracts.
          </p>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Hourly rates below were checked on 3 December 2026 against the publishing canton. They are gross statutory floors. Vacation and public-holiday supplements are often paid on top of hourly rates. Monthly figures are a 42-hour-week illustration (182 hours), not a cantonal payroll formula.
          </p>
        </div>

        <section id="rates" aria-labelledby="rates-heading" className="flex flex-col gap-3">
          <h2 id="rates-heading" className="text-2xl font-semibold text-primary">
            2026 statutory hourly minimum wages
          </h2>
          <ColumnTable
            caption="2026 statutory gross hourly minimum wages in Geneva, Basel-Stadt, Neuchâtel, Jura, and Ticino"
            headers={["Canton", "2026 hourly floor", "Monthly illustration (42-hour week)", "Status"]}
            rows={[
              ...CANTONAL_MINIMUM_WAGES.map((canton) => [
                `${canton.cantonName} (${canton.cantonCode})`,
                canton.hourlyChf,
                canton.monthlyEstimate,
                canton.updated,
              ]),
              [
                "Other 21 cantons",
                "No statutory minimum",
                "Set by contract or collective agreement",
                "Includes Zurich, Bern, Zug, and Vaud",
              ],
            ]}
          />
        </section>

        <section id="deadlines" aria-labelledby="deadlines-heading" className="flex flex-col gap-3">
          <h2 id="deadlines-heading" className="text-2xl font-semibold text-primary">
            Key dates
          </h2>
          <FactTable
            caption="When the 2026 Swiss cantonal minimum wages apply and what is already published for 2027"
            headers={["When", "What changes"]}
            rows={MINIMUM_WAGE_MILESTONES}
          />
        </section>

        {/* Trust Card */}
        <TrustCard
          authority="FSO / SECO"
          authorityFull="State Secretariat for Economic Affairs"
          legalBasis="Federal Constitution Art. 110 / Cantonal Labor Legislation"
          verificationPeriod="VERIFIED 2026"
          verificationDate="Checked 3 December 2026"
          officialUrl="https://www.seco.admin.ch"
          sourceLabel="Federal & Cantonal Labor Inspection"
        />

        {/* 5 Cantons with Minimum Wage */}
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold text-primary">
            The 5 Cantons with Cantonal Minimum Wages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CANTONAL_MINIMUM_WAGES.map((c) => (
              <div
                key={c.cantonCode}
                className="bg-surface-container-lowest p-6 rounded shadow-sm border border-outline-variant/60 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-surface-container">
                    <span className="font-mono text-base font-bold text-primary">
                      {c.cantonName} ({c.cantonCode})
                    </span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-secondary-container text-secondary font-semibold">
                      {c.updated}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-4">
                    <span className="font-mono text-2xl font-bold text-primary">
                      {c.hourlyChf}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-on-surface-variant block mt-1">
                    {c.monthlyEstimate}
                  </span>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-3">
                    {c.notes}
                  </p>
                </div>
                <div className="pt-3 border-t border-surface-container font-mono text-[11px] text-on-surface-muted">
                  Legal Basis: {c.legalBasis}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="faqs" aria-labelledby="faq-heading" className="flex flex-col gap-4">
          <h2 id="faq-heading" className="text-2xl font-semibold text-primary">
            Frequently asked questions
          </h2>
          <div className="flex flex-col gap-4">
            {minimumWageFaqs.map((faq, idx) => (
              <div
                key={faq.question}
                className="p-5 bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60 flex flex-col gap-2"
              >
                <h3 className="text-sm font-semibold text-primary flex items-start gap-2">
                  <span className="font-mono text-secondary text-xs">Q{idx + 1}:</span>
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed pl-5">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <RelatedGuides links={MINIMUM_WAGE_RELATED} />

        {/* Collective Bargaining Accords (GAV / CCT) */}
        <section className="bg-surface-container-low p-6 rounded border border-outline-variant/60 flex flex-col gap-4">
          <h3 className="text-lg font-semibold text-primary">
            What Protects Workers in the Other 21 Cantons?
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            In cantons without a statutory minimum wage (such as Zurich, Bern, Zug, or Vaud), remuneration is regulated by <strong className="text-on-surface">Collective Bargaining Agreements (GAV / CCT)</strong> agreed between trade unions (e.g. Unia, Syna) and employer associations, or Cantonal Standard Employment Contracts (NAV / CTT) for vulnerable industries like domestic work and retail. A non-EU B or L permit application is also checked against prevailing local wages. The{" "}
            <Link href="/permits/b-permit-switzerland" className="text-primary font-semibold hover:underline">
              B permit guide
            </Link>{" "}
            explains that check.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/calculator"
              className="px-5 py-2.5 bg-primary text-white font-mono text-xs uppercase tracking-wider rounded font-semibold hover:bg-primary-container"
            >
              Open Gross Pay Calculator →
            </Link>
            <Link
              href="/cantons"
              className="px-5 py-2.5 bg-surface-container-lowest text-primary border border-outline-variant rounded font-mono text-xs uppercase tracking-wider font-semibold hover:bg-surface-container"
            >
              Explore 26 Cantons Directory →
            </Link>
          </div>
        </section>
      </div>
    );
  }

  // SPECIAL PAGE 2: 13th Month Salary Custom & Legal Rule
  if (params.slug === "13th-month-salary-switzerland") {
    return (
      <div className="w-full max-w-container mx-auto px-6 py-12 flex flex-col gap-10">
        <Breadcrumb
          items={[
            { name: "Wages & Benchmarks", href: "/wages" },
            { name: "13th Month Salary Switzerland" },
          ]}
        />

        <div className="flex flex-col gap-4 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
            <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
              Swiss Labor Code &amp; Practices
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
            The 13th Month Salary in Switzerland Explained
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            In Switzerland, annual compensation is traditionally disbursed across 13 monthly payments rather than 12. Understanding whether your offer includes a 13th month is vital for evaluating real monthly take-home pay and tax at source.
          </p>
        </div>

        {/* Trust Card */}
        <TrustCard
          authority="SECO / CO"
          authorityFull="Swiss Code of Obligations (Obligationenrecht)"
          legalBasis="Art. 322d CO (SR 220)"
          verificationPeriod="VERIFIED 2026"
          verificationDate="Reviewed 3 December 2026 · Editorial Team"
          officialUrl="https://www.fedlex.admin.ch/eli/cc/27/317_321_377/en"
          sourceLabel="Federal Gazette SR 220"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          <div className="bg-surface-container-lowest p-6 rounded shadow-sm border border-outline-variant/60 flex flex-col gap-3">
            <h2 className="text-base font-semibold text-primary">Is It Mandatory by Law?</h2>
            <p>
              Under Swiss law (CO Art. 322d), a 13th-month salary is <strong className="text-on-surface">not automatically mandatory</strong> unless explicitly stipulated in your individual employment contract, a Cantonal Standard Contract (NAV), or an applicable Collective Bargaining Agreement (GAV).
            </p>
            <p>
              However, it is customary across more than 80% of Swiss companies, with the extra payment traditionally disbursed in November or December.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded shadow-sm border border-outline-variant/60 flex flex-col gap-3">
            <h2 className="text-base font-semibold text-primary">13th Month vs. Bonus (Gratifikation)</h2>
            <p>
              A 13th month salary is <strong className="text-on-surface">firm compensation</strong>. If you leave the company partway through the year, it must be paid out on a strict pro-rata temporis basis.
            </p>
            <p>
              By contrast, a bonus (<em>Gratifikation</em> under Art. 322d CO) is discretionary and dependent on company performance and employer discretion, unless specified otherwise by binding written clauses.
            </p>
          </div>
        </div>

        <div className="p-6 bg-surface-container-low rounded border border-outline-variant/60 flex flex-col gap-3">
          <h3 className="text-base font-semibold text-primary">How Withholding Tax (Quellensteuer) Affects the 13th Month</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            For foreign workers holding B, L, or G permits, December is often a surprise: Because withholding tax tariffs are calculated on monthly earnings, a double salary in December (regular month + 13th month) pushes your gross earnings into a higher monthly tax progression bracket for that specific payroll cycle. Cantons adjust this during annual reconciliation.
          </p>
          <div className="pt-2">
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-mono text-xs uppercase tracking-wider rounded font-semibold hover:bg-primary-container"
            >
              <span>Model 12 vs 13 payments in calculator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <RelatedGuides
          links={[
            {
              href: "/permits/b-permit-switzerland",
              label: "B permit",
              note: "Withholding tax applies on a B permit, including a 13th month paid in December.",
            },
            {
              href: "/permits/c-permit-switzerland",
              label: "C permit",
              note: "Settlement replaces tax at source with an ordinary tax return.",
            },
            {
              href: "/wages/minimum-wage-switzerland",
              label: "Cantonal minimum wages",
              note: "2026 hourly floors. A 13th month is separate from those statutory rates.",
            },
            {
              href: "/permits/g-permit-switzerland",
              label: "G permit",
              note: "Cross-border commuters. December withholding depends on the bilateral treaty.",
            },
          ]}
        />
      </div>
    );
  }

  // OCCUPATION BENCHMARK
  const benchmark = WAGE_BENCHMARKS.find((b) => b.slug === params.slug);

  if (!benchmark) {
    return (
      <div className="w-full max-w-container mx-auto px-6 py-16 flex flex-col gap-8">
        <Breadcrumb
          items={[
            { name: "Wages & Benchmarks", href: "/wages" },
            { name: "Under Review" },
          ]}
        />
        <div className="p-8 bg-surface-container-low rounded border border-dashed border-outline-variant flex flex-col sm:flex-row items-start gap-6">
          <Clock className="w-8 h-8 text-outline shrink-0 mt-1" />
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-semibold text-on-surface">
              Wage Benchmark Under Review
            </h1>
            <p className="text-xs text-on-surface-variant max-w-2xl leading-relaxed">
              In accordance with our strict data accuracy rules, we never invent salary figures or pull unsubstantiated self-reported survey data. Official FSO / BFS Earnings Survey data for this role is pending validation.
            </p>
            <div className="pt-2 flex gap-4 font-mono text-xs">
              <Link
                href="/wages"
                className="px-4 py-2 bg-primary text-white rounded font-semibold hover:bg-primary-container"
              >
                View Verified Benchmarks →
              </Link>
              <Link
                href="/methodology"
                className="px-4 py-2 bg-surface-container-lowest text-primary border border-outline-variant rounded font-semibold"
              >
                Verification Methodology
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const benchmarkUrl = `${SITE_URL}/wages/${benchmark.slug}`;
  const benchmarkJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${benchmarkUrl}#article`,
    headline: `${benchmark.seoTitle ?? benchmark.title} Salary in Switzerland (2026)`,
    description: benchmarkDescription(benchmark),
    dateModified: CONTENT_UPDATED,
    inLanguage: "en",
    mainEntityOfPage: benchmarkUrl,
    author: {
      "@type": "Organization",
      name: "Labour Switzerland",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Labour Switzerland",
      url: SITE_URL,
    },
  };

  return (
    <div className="w-full max-w-container mx-auto px-6 py-12 flex flex-col gap-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(benchmarkJsonLd) }}
      />
      <Breadcrumb
        items={[
          { name: "Wages & Benchmarks", href: "/wages" },
          { name: benchmark.title },
        ]}
      />

      <div className="flex flex-col gap-3 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-surface-container-high rounded font-mono text-xs text-on-surface-variant font-semibold">
            {benchmark.nogaCode}
          </span>
          <span className="font-mono text-xs text-on-surface-variant">
            {benchmark.regionFocus}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
          {benchmark.title} Salary in Switzerland
        </h1>

        <p className="text-base text-on-surface-variant leading-relaxed">
          {benchmark.summary}
        </p>
        <p className="text-xs text-on-surface-muted leading-relaxed">
          The median is the latest published baseline from the source named below. It was re-checked for this 2026 guide on 3 December 2026 and has not been replaced by a newer official earnings release.
        </p>
      </div>

      {/* Main Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60 flex flex-col justify-between">
          <span className="font-mono text-xs text-on-surface-muted uppercase tracking-wider">
            Median Annual Base
          </span>
          <div className="my-2">
            <span className="font-mono text-3xl font-bold text-primary">
              CHF {benchmark.medianAnnualChf.toLocaleString("de-CH")}
            </span>
            <span className="font-mono text-xs text-on-surface-variant block mt-0.5">
              per calendar year
            </span>
          </div>
          <span className="text-[11px] text-on-surface-variant font-mono">
            Standard: {benchmark.standardHours} hrs/wk
          </span>
        </div>

        <div className="p-6 bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60 flex flex-col justify-between">
          <span className="font-mono text-xs text-on-surface-muted uppercase tracking-wider">
            Monthly Equivalent
          </span>
          <div className="my-2">
            <span className="font-mono text-3xl font-bold text-secondary">
              CHF {benchmark.monthlyBaseChf.toLocaleString("de-CH")}
            </span>
            <span className="font-mono text-xs text-on-surface-variant block mt-0.5">
              {benchmark.monthsCount}-month distribution
            </span>
          </div>
          <span className="text-[11px] text-on-surface-variant font-mono">
            {benchmark.monthsCount === 13 ? "13th month custom standard" : "12 equal installments"}
          </span>
        </div>

        <div className="p-6 bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60 flex flex-col justify-between">
          <span className="font-mono text-xs text-on-surface-muted uppercase tracking-wider">
            Interquartile Spread (P25 - P75)
          </span>
          <div className="my-2">
            <span className="font-mono text-xl font-bold text-on-surface">
              CHF {benchmark.p25AnnualChf.toLocaleString("de-CH")} – {benchmark.p75AnnualChf.toLocaleString("de-CH")}
            </span>
            <span className="font-mono text-xs text-on-surface-variant block mt-0.5">
              50% core market band
            </span>
          </div>
          <span className="text-[11px] text-on-surface-variant font-mono">
            Excludes executive profit-shares
          </span>
        </div>
      </div>

      {/* Signature Trust Card */}
      <TrustCard
        authority={benchmark.sourceAuthority}
        authorityFull={benchmark.sourceSurvey}
        legalBasis={benchmark.legalBasis}
        verificationPeriod={benchmark.referencePeriod}
        verificationDate={benchmark.verificationDate}
        officialUrl="https://www.gate.bfs.admin.ch/salarium/public/index.html"
        sourceLabel="Published Survey Data"
      />

      <section id="figures" aria-labelledby="figures-heading" className="flex flex-col gap-3">
        <h2 id="figures-heading" className="text-2xl font-semibold text-primary">
          {benchmark.seoTitle ?? benchmark.title} pay in Switzerland at a glance
        </h2>
        <FactTable
          caption={`Published salary figures for ${benchmark.title} in Switzerland`}
          headers={["Measure", "Published figure"]}
          rows={[
            { label: "Median annual base salary", value: `${chf(benchmark.medianAnnualChf)} gross per year` },
            {
              label: `Monthly equivalent (${benchmark.monthsCount} payments)`,
              value: `${chf(benchmark.monthlyBaseChf)} gross per month`,
            },
            { label: "Lower quartile (P25)", value: `${chf(benchmark.p25AnnualChf)} per year` },
            { label: "Upper quartile (P75)", value: `${chf(benchmark.p75AnnualChf)} per year` },
            { label: "Standard working week", value: `${benchmark.standardHours} hours` },
            { label: "Region focus", value: benchmark.regionFocus },
            {
              label: "Classification",
              value: [benchmark.nogaCode, benchmark.iscoCode].filter(Boolean).join(" · "),
            },
            { label: "Source", value: `${benchmark.sourceSurvey} (${benchmark.sourceAuthority})` },
            { label: "Last checked", value: benchmark.verificationDate },
          ]}
        />
        {benchmark.detailsHtml ? (
          <p className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
            {benchmark.detailsHtml}
          </p>
        ) : null}
        <p className="text-xs text-on-surface-muted leading-relaxed max-w-3xl">
          Figures are gross base salary and exclude executive profit shares. Half of the published salaries sit between the lower and upper quartile. Whether pay is spread over 12 or 13 payments is set by the contract, so compare offers on the annual figure. See the{" "}
          <Link href="/wages/13th-month-salary-switzerland" className="text-primary font-semibold hover:underline">
            13th month salary guide
          </Link>{" "}
          and the{" "}
          <Link href="/wages/minimum-wage-switzerland" className="text-primary font-semibold hover:underline">
            cantonal minimum wages
          </Link>
          .
        </p>
      </section>

      {/* Details & Calculator Callout */}
      <div className="p-6 bg-surface-container-low rounded border border-outline-variant/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="text-base font-semibold text-primary">
            Convert this wage to hourly and monthly net estimates
          </h2>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Use our Gross Pay Calculator to convert this benchmark against different weekly hours (40 to 42.5 hrs/week) and review expected standard deductions (AHV, ALV, BVG, and Quellensteuer).
          </p>
        </div>
        <Link
          href="/calculator"
          className="shrink-0 px-5 py-3 bg-primary text-white font-mono text-xs uppercase tracking-wider rounded font-semibold hover:bg-primary-container shadow-sm"
        >
          Open Gross Calculator →
        </Link>
      </div>

      <RelatedGuides links={benchmarkRelated(benchmark)} />
    </div>
  );
}
