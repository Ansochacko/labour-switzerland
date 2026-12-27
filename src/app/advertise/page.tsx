import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Advertise",
  description:
    "Sponsor placements on Labour Switzerland: labelled slots on the pay calculator and permit guides. Editorial content on permits, tax and wages stays independent.",
  path: "/advertise",
});

const PLACEMENTS = [
  {
    name: "Gross pay calculator",
    where: "/calculator",
    detail:
      "Sits at the top of the page with the contractual wage converter used to compare 12- and 13-month Swiss pay structures.",
  },
  {
    name: "Permit guides",
    where: "/permits",
    detail:
      "Sits at the top of the B, L, G, and C permit explainers covering validity, mobility, and withholding tax.",
  },
];

const SISTER_GUIDES = [
  { href: "https://laboureurope.com", label: "Labour Europe" },
  { href: "https://labourfinland.com", label: "Labour Finland" },
  { href: "https://labouraustralia.com", label: "Labour Australia" },
];

export default function AdvertisePage() {
  return (
    <div className="w-full max-w-container mx-auto px-6 py-12 flex flex-col gap-10">
      <Breadcrumb items={[{ name: "Advertise", href: "/advertise" }]} />

      <div className="flex flex-col gap-3 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
          <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
            Sponsorship
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
          Advertise on Labour Switzerland
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          Labour Switzerland explains Swiss residence permits, withholding tax, and wage baselines for people comparing a move or a cross-border contract. Sponsorship is optional, labelled, and kept separate from those explanations.
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PLACEMENTS.map((placement) => (
          <article
            key={placement.name}
            className="bg-surface-container-lowest p-6 rounded shadow-sm border border-outline-variant/60 flex flex-col gap-3"
          >
            <h2 className="text-base font-semibold text-primary">{placement.name}</h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {placement.detail}
            </p>
            <Link href={placement.where} className="font-mono text-xs text-primary font-semibold hover:underline">
              {placement.where}
            </Link>
          </article>
        ))}
      </section>

      <section className="bg-surface-container-low p-6 rounded border border-outline-variant/60 flex flex-col gap-4 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
        <h2 className="text-base font-semibold text-primary">How a slot behaves</h2>
        <p>
          Until a sponsor is configured, the slot shows an advertisement for Acrior, a business with the same owner as this site, and two open spots marked “Your ad here”. Each open spot costs $80 for 1 month. When a sponsor is set, the slot shows a visible <strong className="text-on-surface">Sponsor</strong> label and the link uses <span className="font-mono">rel=&quot;sponsored&quot;</span>.
        </p>
        <p>
          Sponsored placements do not change permit rules, quota figures, cantonal minimum wages, or salary baselines. Copy that could be read as an endorsement by SEM, SECO, ESTV, or a canton is not accepted.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-semibold text-primary">Enquire</h2>
        <p className="text-sm text-on-surface-variant leading-relaxed max-w-3xl">
          Write to the editorial desk with the placement you want, the destination URL, and a short description. Corrections to published figures still go through the same desk and are checked against the official source.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="mailto:editorial@labourswitzerland.com"
            className="inline-flex px-4 py-2 bg-primary text-white text-xs font-mono rounded font-semibold hover:bg-primary-container"
          >
            editorial@labourswitzerland.com
          </a>
          <Link href="/contact" className="text-xs font-mono text-primary font-semibold hover:underline">
            Contact page
          </Link>
          <Link href="/disclaimer" className="text-xs font-mono text-primary font-semibold hover:underline">
            Independence disclaimer
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-3 border-t border-outline-variant/60 pt-8">
        <h2 className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold">
          Sister guides
        </h2>
        <ul className="flex flex-col gap-2 text-sm">
          {SISTER_GUIDES.map((site) => (
            <li key={site.href}>
              <a
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {site.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
