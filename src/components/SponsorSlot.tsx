import { HouseAds } from "@/components/HouseAds";
import { SPONSOR_SLOTS, type SponsorPlacement } from "@/data/sponsors";

interface SponsorSlotProps {
  placement: SponsorPlacement;
}

export function SponsorSlot({ placement }: SponsorSlotProps) {
  const sponsor = SPONSOR_SLOTS[placement];

  if (!sponsor?.name || !sponsor.href) {
    return <HouseAds />;
  }

  return (
    <aside
      aria-label="Sponsor"
      data-sponsor-slot={placement}
      className="my-6 rounded border border-outline-variant/80 bg-surface-container-lowest p-4 shadow-sm"
    >
      <p className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted font-semibold">
        Sponsor
      </p>
      <a
        href={sponsor.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="mt-1 inline-block text-sm font-semibold text-primary hover:underline"
      >
        {sponsor.name}
      </a>
      {sponsor.description ? (
        <p className="mt-1 text-xs text-on-surface-variant leading-relaxed">
          {sponsor.description}
        </p>
      ) : null}
    </aside>
  );
}
