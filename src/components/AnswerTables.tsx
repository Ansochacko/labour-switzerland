import Link from "next/link";
import { B_VS_C_ROWS } from "@/data/permits";

export type FactRow = {
  label: string;
  value: string;
};

export type GuideLink = {
  href: string;
  label: string;
  note: string;
};

export function FactTable({
  caption,
  headers = ["Question", "Direct answer"],
  rows,
}: {
  caption: string;
  headers?: [string, string];
  rows: FactRow[];
}) {
  return (
    <div className="overflow-x-auto bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60">
      <table className="w-full text-left border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-surface-container-low font-mono text-xs text-on-surface-variant uppercase tracking-wider border-b border-surface-container">
            <th scope="col" className="py-3 px-4 font-semibold w-[34%]">
              {headers[0]}
            </th>
            <th scope="col" className="py-3 px-4 font-semibold">
              {headers[1]}
            </th>
          </tr>
        </thead>
        <tbody className="text-xs divide-y divide-surface-container">
          {rows.map((row) => (
            <tr key={row.label} className="align-top">
              <th scope="row" className="py-3 px-4 font-semibold text-primary text-left">
                {row.label}
              </th>
              <td className="py-3 px-4 text-on-surface-variant leading-relaxed">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ColumnTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60">
      <table className="w-full text-left border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-surface-container-low font-mono text-xs text-on-surface-variant uppercase tracking-wider border-b border-surface-container">
            {headers.map((header) => (
              <th key={header} scope="col" className="py-3 px-4 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-xs divide-y divide-surface-container">
          {rows.map((row) => (
            <tr key={row[0]} className="align-top">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={`${row[0]}-${index}`}
                    scope="row"
                    className="py-3 px-4 font-semibold text-primary text-left"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={`${row[0]}-${index}`}
                    className="py-3 px-4 text-on-surface-variant leading-relaxed"
                  >
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BvCTable({ emphasize }: { emphasize: "b" | "c" }) {
  const headerClass = (column: "b" | "c") =>
    emphasize === column ? "bg-primary text-white font-semibold" : "";

  return (
    <div className="overflow-x-auto bg-surface-container-lowest rounded shadow-sm border border-outline-variant/60">
      <table className="w-full text-left border-collapse">
        <caption className="sr-only">
          Eligibility, quota, work rights, and tax compared for the Swiss B and C permits
        </caption>
        <thead>
          <tr className="bg-surface-container-low font-mono text-xs text-on-surface-variant uppercase tracking-wider border-b border-surface-container">
            <th scope="col" className="py-3.5 px-4 font-semibold">
              Topic
            </th>
            <th scope="col" className={`py-3.5 px-4 ${headerClass("b")}`}>
              {emphasize === "b" ? (
                "B permit"
              ) : (
                <Link href="/permits/b-permit-switzerland" className="hover:underline">
                  B permit
                </Link>
              )}
            </th>
            <th scope="col" className={`py-3.5 px-4 ${headerClass("c")}`}>
              {emphasize === "c" ? (
                "C permit"
              ) : (
                <Link href="/permits/c-permit-switzerland" className="hover:underline">
                  C permit
                </Link>
              )}
            </th>
          </tr>
        </thead>
        <tbody className="text-xs divide-y divide-surface-container">
          {B_VS_C_ROWS.map((row) => (
            <tr key={row.feature} className="align-top">
              <th scope="row" className="py-3 px-4 font-semibold text-primary text-left font-sans">
                {row.feature}
              </th>
              <td
                className={`py-3 px-4 leading-relaxed ${
                  emphasize === "b"
                    ? "bg-surface-container-low/50 font-semibold text-primary"
                    : "text-on-surface-variant"
                }`}
              >
                {row.b}
              </td>
              <td
                className={`py-3 px-4 leading-relaxed ${
                  emphasize === "c"
                    ? "bg-surface-container-low/50 font-semibold text-primary"
                    : "text-on-surface-variant"
                }`}
              >
                {row.c}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RelatedGuides({ links }: { links: GuideLink[] }) {
  return (
    <nav aria-label="Related guides" className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold text-primary">Related guides</h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex h-full flex-col gap-0.5 rounded border border-outline-variant/60 bg-surface-container-lowest p-3 hover:bg-surface-container transition-colors"
            >
              <span className="text-xs font-semibold text-primary">{link.label}</span>
              <span className="text-[11px] text-on-surface-variant leading-relaxed">
                {link.note}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
