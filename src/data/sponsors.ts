export type SponsorPlacement = "calculator" | "permit";

export interface Sponsor {
  name: string;
  href: string;
  description: string;
}

/**
 * Set a placement to a sponsor object to show a labelled slot.
 * `null` shows the house ad and two open spots instead.
 */
export const SPONSOR_SLOTS: Record<SponsorPlacement, Sponsor | null> = {
  calculator: null,
  permit: null,
};
