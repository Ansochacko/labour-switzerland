export interface Permit {
  id: string; // e.g., 'b-permit-switzerland'
  code: string; // 'B'
  title: string;
  officialNameDe: string;
  officialNameFr: string;
  officialNameIt: string;
  legalBasis: string; // 'Art. 33 AIG (SR 142.20)'
  statusType: string; // 'Long-Term Residence'
  validityCycle: string; // '5 yrs (EU/EFTA) / 1 yr renewable (Non-EU)'
  quotas: string; // 'EU exempt / 4,500 Federal Non-EU limit (2026)'
  familyReunification: boolean;
  familyReunificationNotes: string;
  shortSummary: string;
  fullDescription: string;
  sourceAuthority: string; // 'SEM'
  sourceAuthorityFull: string; // 'State Secretariat for Migration'
  verificationDate: string; // '3 December 2026'
  verificationPeriod: string; // '2026'
  officialSourceUrl: string;
  /** Quotable summary shown above the long guide. Present on the B and C pages. */
  directAnswer?: {
    lead: string;
    facts: { label: string; value: string }[];
    deadlines: { label: string; value: string }[];
  };
  sections: {
    legalScope: string;
    thirdCountryRules: string;
    employmentMobility: string;
    thirteenthMonth: string;
    taxQuellensteuer: string;
    novTaxFiling: string;
    renewalProtocol: string;
    cPermitPathway: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface WageBenchmark {
  slug: string;
  title: string;
  sector: string; // 'tech' | 'engineering' | 'finance' | 'health' | 'standard'
  nogaCode?: string;
  iscoCode?: string;
  medianAnnualChf: number;
  monthlyBaseChf: number;
  p25AnnualChf: number;
  p75AnnualChf: number;
  standardHours: number;
  monthsCount: 12 | 13;
  regionFocus: string;
  sourceAuthority: string;
  sourceSurvey: string;
  legalBasis: string;
  referencePeriod: string;
  verificationDate: string;
  summary: string;
  detailsHtml?: string;
}

/** Collective-agreement occupation page. Figures are copied from the cited source, not estimated. */
export interface OccupationWage {
  slug: string;
  name: string;
  germanName: string;
  frenchName: string;
  agreementShort: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  /** One line for the wages hub. */
  lead: string;
  intro: string;
  keyRules: string[];
  scale: {
    caption: string;
    headers: string[];
    rows: string[][];
    notes: string[];
  } | null;
  /** Shown when no generally binding national minimum exists. */
  absentMinimum: string | null;
  thirteenth: string;
  statistics: string[];
  statFigures: { label: string; value: string; note: string }[];
  supplements: string;
  cantonExtra: string;
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  extraLinks?: { href: string; label: string; note: string }[];
  sources: { label: string; url: string }[];
  authority: string;
  authorityFull: string;
  legalBasis: string;
  officialUrl: string;
}

export interface Canton {
  code: string; // 'ZH'
  name: string; // 'Zürich'
  nameEn: string; // 'Zurich'
  nameFr?: string;
  nameIt?: string;
  taxUrl: string;
  taxAuthority: string;
  migrationUrl: string;
  migrationAuthority: string;
  profileCategory: 'central' | 'urban' | 'romandie' | 'other';
  hasCantonalMinWage: boolean;
  minWageNote?: string;
  withholdingTaxNote: string;
}
