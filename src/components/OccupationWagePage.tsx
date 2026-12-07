import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustCard } from "@/components/TrustCard";
import { ColumnTable, FactTable, RelatedGuides, type GuideLink } from "@/components/AnswerTables";
import { CANTONAL_MINIMUM_WAGES } from "@/data/wages";
import { getOccupationWage } from "@/data/occupations";
import { SITE_URL, serializeJsonLd } from "@/lib/seo";
import type { OccupationWage } from "@/types";

const PERMIT_LINKS: GuideLink[] = [
  {
    href: "/permits/b-permit-switzerland",
    label: "B permit",
    note: "The wage check on admission, and withholding tax on a B permit.",
  },
  {
    href: "/permits/l-permit-switzerland",
    label: "L permit",
    note: "Short contracts. The same wage floor applies to the work.",
  },
  {
    href: "/permits/g-permit-switzerland",
    label: "G permit",
    note: "Cross-border commuters. The floor is the one for the canton of work.",
  },
  {
    href: "/wages/minimum-wage-switzerland",
    label: "Cantonal minimum wages",
    note: "2026 hourly floors in Geneva, Basel-Stadt, Neuchâtel, Jura and Ticino.",
  },
  {
    href: "/wages/13th-month-salary-switzerland",
    label: "13th month salary",
    note: "When the extra month is owed, and how it differs from a bonus.",
  },
  {
    href: "/calculator",
    label: "Gross pay calculator",
    note: "Convert an hourly or monthly figure across 12 or 13 payments.",
  },
];

function relatedLinks(occupation: OccupationWage): GuideLink[] {
  const fromOccupations: GuideLink[] = occupation.relatedSlugs.flatMap((slug) => {
    const related = getOccupationWage(slug);
    if (!related) return [];
    return [
      {
        href: `/wages/${related.slug}`,
        label: `${related.name} (${related.germanName})`,
        note: related.lead,
      },
    ];
  });

  return [...fromOccupations, ...(occupation.extraLinks ?? []), ...PERMIT_LINKS];
}

export function OccupationWagePage({ occupation }: { occupation: OccupationWage }) {
  const pageUrl = `${SITE_URL}/wages/${occupation.slug}`;
  const links = relatedLinks(occupation);
  const cantonRows = CANTONAL_MINIMUM_WAGES.map((canton) => ({
    label: canton.cantonName,
    value: `${canton.hourlyChf}. ${canton.updated}.`,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: occupation.metaTitle,
        description: occupation.metaDescription,
        inLanguage: "en",
        dateModified: "2026-12-07",
        isPartOf: SITE_URL,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        mainEntity: occupation.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="w-full max-w-container mx-auto px-6 py-12 flex flex-col gap-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <Breadcrumb
        items={[
          { name: "Wages & Benchmarks", href: "/wages" },
          { name: occupation.name, href: `/wages/${occupation.slug}` },
        ]}
      />

      <div className="flex flex-col gap-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
          <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
            {occupation.eyebrow}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
          {occupation.h1}
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">{occupation.intro}</p>
        <p className="text-xs text-on-surface-muted leading-relaxed">
          French job title: {occupation.frenchName}. Figures below were checked on 7 December 2026
          against the source named on each row. This is not a payslip and not a median salary.
        </p>
      </div>

      <section id="key-rules" aria-labelledby="key-rules-heading" className="flex flex-col gap-3">
        <h2 id="key-rules-heading" className="text-2xl font-semibold text-primary">
          Key rules
        </h2>
        <ul className="flex flex-col gap-2">
          {occupation.keyRules.map((rule) => (
            <li
              key={rule}
              className="bg-surface-container-lowest border border-outline-variant/60 rounded px-4 py-3 text-sm text-on-surface-variant leading-relaxed"
            >
              {rule}
            </li>
          ))}
        </ul>
      </section>

      <section id="wage-scale" aria-labelledby="wage-scale-heading" className="flex flex-col gap-3">
        <h2 id="wage-scale-heading" className="text-2xl font-semibold text-primary">
          Minimum wage scale
        </h2>
        {occupation.scale ? (
          <>
            <ColumnTable
              caption={occupation.scale.caption}
              headers={occupation.scale.headers}
              rows={occupation.scale.rows}
            />
            {occupation.scale.notes.map((note) => (
              <p key={note} className="text-xs text-on-surface-variant leading-relaxed">
                {note}
              </p>
            ))}
          </>
        ) : (
          <div className="bg-surface-container-low border border-outline-variant/60 rounded p-5 flex flex-col gap-3">
            <p className="text-sm font-semibold text-primary">Not set</p>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {occupation.absentMinimum}
            </p>
          </div>
        )}
      </section>

      <section id="thirteenth" aria-labelledby="thirteenth-heading" className="flex flex-col gap-3">
        <h2 id="thirteenth-heading" className="text-2xl font-semibold text-primary">
          13th month
        </h2>
        <p className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
          {occupation.thirteenth}{" "}
          <Link href="/wages/13th-month-salary-switzerland" className="text-primary font-semibold hover:underline">
            How the 13th month works
          </Link>
          .
        </p>
      </section>

      <section id="statistics" aria-labelledby="statistics-heading" className="flex flex-col gap-4">
        <h2 id="statistics-heading" className="text-2xl font-semibold text-primary">
          FSO earnings context
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {occupation.statFigures.map((figure) => (
            <div
              key={figure.label}
              className="p-5 bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60 flex flex-col gap-2"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-muted">
                {figure.label}
              </span>
              <span className="font-mono text-xl font-bold text-primary">{figure.value}</span>
              <span className="text-xs text-on-surface-variant leading-relaxed">{figure.note}</span>
            </div>
          ))}
        </div>
        {occupation.statistics.map((paragraph) => (
          <p key={paragraph} className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
            {paragraph}
          </p>
        ))}
      </section>

      <TrustCard
        authority={occupation.authority}
        authorityFull={occupation.authorityFull}
        legalBasis={occupation.legalBasis}
        verificationPeriod="CHECKED 7 DEC 2026"
        verificationDate="Checked 7 December 2026"
        officialUrl={occupation.officialUrl}
        sourceLabel="Primary source"
      />

      <section id="supplements" aria-labelledby="supplements-heading" className="flex flex-col gap-3">
        <h2 id="supplements-heading" className="text-2xl font-semibold text-primary">
          Supplements and overtime
        </h2>
        <p className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
          {occupation.supplements}
        </p>
      </section>

      <section id="cantons" aria-labelledby="cantons-heading" className="flex flex-col gap-3">
        <h2 id="cantons-heading" className="text-2xl font-semibold text-primary">
          Cantonal minimum wages
        </h2>
        <p className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
          {occupation.cantonExtra}
        </p>
        <FactTable
          caption="2026 statutory gross hourly minimum wages. Monthly illustrations on the minimum-wage page use 182 hours and are not a payroll formula."
          headers={["Canton", "2026 statutory floor"]}
          rows={cantonRows}
        />
        <p className="text-xs text-on-surface-variant">
          <Link href="/wages/minimum-wage-switzerland" className="text-primary font-semibold hover:underline">
            Full cantonal minimum-wage page
          </Link>
          . The other 21 cantons have no statutory minimum.
        </p>
      </section>

      <section id="permits" aria-labelledby="permits-heading" className="flex flex-col gap-3">
        <h2 id="permits-heading" className="text-2xl font-semibold text-primary">
          Work permits
        </h2>
        <p className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
          A B, L or G permit does not change the wage floor. The agreement, where one is extended,
          and any cantonal statute apply to work done in that canton, including employees on those
          permits. A non-EU B or L application is also checked against prevailing local wages. The{" "}
          <Link href="/permits/b-permit-switzerland" className="text-primary font-semibold hover:underline">
            B permit guide
          </Link>{" "}
          explains that check. Short contracts are the{" "}
          <Link href="/permits/l-permit-switzerland" className="text-primary font-semibold hover:underline">
            L permit
          </Link>
          . Cross-border commuters are the{" "}
          <Link href="/permits/g-permit-switzerland" className="text-primary font-semibold hover:underline">
            G permit
          </Link>
          .
        </p>
      </section>

      <section id="faqs" aria-labelledby="faq-heading" className="flex flex-col gap-4">
        <h2 id="faq-heading" className="text-2xl font-semibold text-primary">
          Frequently asked questions
        </h2>
        <div className="flex flex-col gap-4">
          {occupation.faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="p-5 bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60 flex flex-col gap-2"
            >
              <h3 className="text-sm font-semibold text-primary flex items-start gap-2">
                <span className="font-mono text-secondary text-xs">Q{index + 1}:</span>
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed pl-5">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="related" aria-labelledby="related-heading" className="flex flex-col gap-3">
        <h2 id="related-heading" className="text-2xl font-semibold text-primary">
          Related occupations
        </h2>
        <RelatedGuides links={links} />
      </section>

      <section id="sources" aria-labelledby="sources-heading" className="flex flex-col gap-3">
        <h2 id="sources-heading" className="text-2xl font-semibold text-primary">
          Sources
        </h2>
        <ul className="flex flex-col gap-2 text-sm">
          {occupation.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
