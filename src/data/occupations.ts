import type { OccupationWage } from "@/types";

/**
 * Occupation salary pages. Every franc comes from a primary text cited on the page.
 * Monthly L-GAV amounts are Article 10. Hourly L-GAV amounts are the GastroSuisse
 * 2026 sheet for a normal establishment on a 42-hour week: the base is before
 * vacation, public-holiday and 13th-month shares; "all-in" is the sheet's total.
 * Nothing here is a median, and no cell is interpolated.
 */
const CHECK = "Checked 7 December 2026";

const BFS_LSE =
  "https://www.bfs.admin.ch/bfs/de/home/statistiken/arbeit-erwerb/loehne-erwerbseinkommen-arbeitskosten.assetdetail.36195847.html";
const SALARIUM = "https://www.gate.bfs.admin.ch/salarium/public/index.html";
const LGAV_ART10 = "https://l-gav.ch/vertrag-aktuell/iii-lohn/art-10-mindestloehne";
const LGAV_ART12 = "https://l-gav.ch/vertrag-aktuell/iii-lohn/art-12-13-monatslohn";
const LGAV_HOURLY =
  "https://gastrosuisse.ch/assets/de/recht/l-gav/gastgewerbliche-loehne/gastrosuisse-merkblatt-tabelle-kalkulation-stundenloehne-l-gav-2026.pdf";
const SECO_AVE =
  "https://www.seco.admin.ch/dam/de/sd-web/h7cqLISavynZ/AVE_Bund_12_2026_DE%20(1).pdf";

const LGAV_HEADERS = [
  "Classification",
  "Monthly minimum",
  "Hourly base (42 h)",
  "All-in hourly",
  "Valid from",
  "Source",
];

const LGAV_SOURCE = "L-GAV Art. 10; GastroSuisse 2026 sheet";

function lgav(
  grade: string,
  monthly: string,
  base: string,
  allIn: string
): string[] {
  return [grade, monthly, base, allIn, "1 January 2026", LGAV_SOURCE];
}

const LGAV_NOTES = [
  "Monthly amounts are gross minima for full-time staff aged 18 or over (L-GAV Art. 10). They do not include the 13th month. The 13th month is an extra 100% of one gross month, or 8.33% when it is paid with each hour (Art. 12). A job title does not choose the level. The employer classifies the person by the qualification used in the job.",
  "Hourly base figures are the GastroSuisse 2026 calculation for a normal establishment at 42 hours a week (182 hours a month), before supplements. All-in hourly adds that sheet's vacation share (10.65%), public-holiday share (2.27%) and 13th-month share (8.33%). Seasonal businesses use 43.5 hours and small businesses 45 hours; the same sheet publishes those bases (level Ia base CHF 19.65 at 43.5 hours and CHF 19.04 at 45 hours).",
  "A written contract can cut level Ia, Ib, II or IIIa by at most 8% during an introduction period. Published 42-hour bases for that cut: Ia CHF 3,415.95 a month / CHF 18.77 an hour (up to 12 months if the person has never worked four months in an L-GAV business, otherwise up to 3 months); Ib CHF 3,627.55 / CHF 19.93; II CHF 3,744.40 / CHF 20.57 and IIIa CHF 4,165.75 / CHF 22.89, each only on a first L-GAV job and for at most 3 months. Levels IIIb and IV have no introduction cut.",
  "2027 monthly minima are already published and are not in the table: Ia CHF 3,735, Ib CHF 3,967, II CHF 4,094, IIIa CHF 4,555, IIIb CHF 4,663, IV CHF 5,325. They apply from 1 January 2027, or from the summer season for staff on a seasonal contract who started by 31 December.",
];

const LGAV_STATS = [
  "The FSO Swiss Earnings Structure Survey does not publish a median for this job title. The first results of the 2024 survey, published on 25 November 2025, put the full-time gross median for the whole economy at CHF 7,024 a month (CHF 6,788 in 2022). The lowest-paid 10% earned under CHF 4,635; the highest-paid 10% earned over CHF 12,526.",
  "The same release puts the gastronomy-sector median at CHF 4,744 a month and the accommodation-sector median at CHF 4,715. Those are industry medians, not a cook, waiter, housekeeper or kitchen-helper median. In 2024, 47.8% of gastronomy jobs and 48.7% of accommodation jobs were low-wage jobs, defined there as full-time gross pay under CHF 4,683 a month.",
  "For a median that uses age, education, region and firm size, use the official Salarium tool. This page does not read a figure out of Salarium, because a tool query is not a published statistic.",
];

const LGAV_FIGURES = [
  {
    label: "Whole economy, full-time median",
    value: "CHF 7,024 / month",
    note: "LSE 2024, all sectors. Not a minimum and not this occupation.",
  },
  {
    label: "Gastronomy sector median",
    value: "CHF 4,744 / month",
    note: "LSE 2024. Industry median, not this job title.",
  },
  {
    label: "Accommodation sector median",
    value: "CHF 4,715 / month",
    note: "LSE 2024. Industry median, not this job title.",
  },
];

const LGAV_SUPPLEMENTS =
  "Overtime is time above the agreed average week. If working time is recorded as Article 21 requires, the balance is communicated every month, and pay-out is no later than the final wage payment, overtime is paid at 100% of the gross wage or compensated with time off. If recording, the monthly balance, or that pay-out deadline is missed, overtime must be paid at 125% (Art. 15). Staff whose monthly gross without the 13th month is at least CHF 6,750 can agree overtime in writing within the statute; that threshold is the figure in the L-GAV text published by l-gav.ch (contract of 1 January 2017, 3rd edition 2024). The contract does not publish a separate Sunday percentage. Staff have two rest days a week, at least one of them a full day. Six paid public holidays a year, including 1 August, are compensated with time or, if not taken, at 1/22 of the monthly gross (Art. 16 and 18).";

const LGAV_CANTON =
  "The L-GAV is generally binding for the whole of Switzerland. Geneva's 2026 statutory floor is CHF 24.59 an hour and Neuchâtel's is CHF 21.35. This page does not declare that those statutes replace a lower L-GAV hour, because the comparison depends on whether the hour includes vacation and the 13th month. Basel-Stadt (CHF 22.20) and Jura (CHF 21.40) do not apply their statute where a generally binding agreement already sets the wage. Ticino's 2026 band is CHF 20.00 to CHF 20.50 an hour. The other 21 cantons, including Zurich, have no statutory minimum.";

const LGAV_SOURCES = [
  { label: "L-GAV Art. 10 minimum wages, including the 2026 and 2027 monthly amounts", url: LGAV_ART10 },
  { label: "L-GAV Art. 12, 13th month", url: LGAV_ART12 },
  { label: "GastroSuisse hourly calculation sheet for 2026", url: LGAV_HOURLY },
  { label: "FSO Earnings Structure Survey 2024, first results (25 November 2025)", url: BFS_LSE },
  { label: "SECO Salarium", url: SALARIUM },
];

function hospitalityFaqs(
  job: string,
  qualified: string,
  qualifiedPay: string,
  level = "IIIa"
): OccupationWage["faqs"] {
  return [
    {
      question: `What is the minimum ${job} salary in Switzerland per month in 2026?`,
      answer: `Under the hospitality L-GAV, a full-time adult at level ${level} earns at least ${qualifiedPay} a month before the 13th month. That level is the usual classification for ${qualified}. Without an apprenticeship the minimum is level Ia, CHF 3,713 a month. The job title alone does not decide the level.`,
    },
    {
      question: "Is the 13th month included in that minimum?",
      answer:
        "No. Article 12 adds a 13th month equal to 100% of one gross month. On an hourly wage the share is 8.33%, and it is also due on the vacation and public-holiday shares. It is not owed if the contract ends during the probation period.",
    },
    {
      question: "Is there a federal minimum wage for this job?",
      answer:
        "No. Switzerland has no federal minimum wage. The binding floor for this job, when the business is covered by the L-GAV, is the collective agreement. Five cantons also set a statutory hourly floor. Geneva and Neuchâtel apply that floor when it is higher than the agreement.",
    },
    {
      question: "Does a work permit change the minimum?",
      answer:
        "No. The agreement and any cantonal floor apply to the work, including staff on B, L and G permits. A non-EU B or L application is also checked against local wages. See the B permit and L permit guides.",
    },
  ];
}

const CLEANING_DE =
  "https://gav-service.ch/gav/185001/version/11/vertrag/14280";
const CLEANING_WEST = "https://www.fedlex.admin.ch/eli/fga/2025/3580/de";
const LMV = "https://www.fedlex.admin.ch/eli/fga/2026/564/de";
const LMV_TEXT =
  "https://shop.baumeister.ch/shop/document_download.php?document=LMV+2026-2031.pdf";
const ELEKTRO =
  "https://www.seco.admin.ch/dam/de/sd-web/9onbUo37FKhp/elektrobranche_verl_aend_11_12_2025_de.pdf";
const ELEKTRO_GAV =
  "https://www.eit.swiss/fileadmin/user_upload/documents/Branche/GAV/_de/Gesamtarbeitsvertrag__GAV__Elektrobranche_2026-2029__AVE_ab_01.01.2026__final.pdf";
const SECURITY = "https://gav-service.ch/gav/760001/version/11/vertrag/14250?lan=de-CH";

const NO_FEDERAL =
  "Switzerland has no federal minimum wage. A 2014 referendum rejected a proposed federal floor of CHF 22 an hour.";

export const OCCUPATION_WAGES: OccupationWage[] = [
  {
    slug: "cleaner-salary-switzerland",
    name: "Cleaner",
    germanName: "Reinigungskraft",
    frenchName: "Nettoyeur / nettoyeuse",
    agreementShort: "GAV Reinigung",
    metaTitle: "Cleaner Salary in Switzerland 2026 (Reinigungskraft) | GAV Reinigung",
    metaDescription:
      "CHF 21.40/hour is the 2026 minimum for maintenance cleaning in German-speaking Switzerland. Western Switzerland starts at CHF 20.72. No monthly floor is set. 13th month on top.",
    h1: "Cleaner Salary in Switzerland (Reinigungskraft)",
    eyebrow: "GAV Reinigung · building cleaning",
    lead: "CHF 21.40/hour maintenance I (German-speaking Switzerland)",
    intro:
      "Building-cleaning pay is set by two generally binding agreements, not by one national monthly wage. German-speaking Switzerland uses hourly minima by type of cleaning. Western Switzerland, including Geneva, uses a different hourly grid. A monthly minimum is not published in either agreement.",
    keyRules: [
      "Two agreements: German-speaking Switzerland, and western Switzerland (Vaud, Geneva, Fribourg, Neuchâtel, Valais, Jura and the Bernese Jura).",
      "The published minima are hourly and gross. A single monthly minimum is not set.",
      "A 13th month is paid on top when the employment has lasted more than three months.",
      "Level II in German-speaking Switzerland is the paritary training, not years of service on their own.",
      "Ticino and the Italian-speaking parts of Graubünden are outside the German-speaking agreement. The Ticino cantonal floor applies there.",
    ],
    scale: {
      caption:
        "2026 gross hourly minima for building cleaning. Monthly minima are not set by these agreements.",
      headers: ["Classification", "Monthly minimum", "Hourly minimum", "Valid from", "Source"],
      rows: [
        ["Maintenance I, German-speaking Switzerland", "Not set", "CHF 21.40", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Maintenance II, after paritary training", "Not set", "CHF 22.90", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Hospital cleaning I", "Not set", "CHF 21.85", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Hospital cleaning II, after paritary training", "Not set", "CHF 23.35", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Specialist cleaning I", "Not set", "CHF 23.40", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Specialist cleaning II, after paritary training", "Not set", "CHF 24.90", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Vehicle cleaning I", "Not set", "CHF 23.20", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Vehicle cleaning II, after paritary training", "Not set", "CHF 24.70", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Team leader / object leader", "Not set", "Not below level II of the same category", "1 January 2026", "GAV Reinigung Deutschschweiz"],
        ["Western Switzerland, maintenance without EGP or MRP diploma (E3)", "Not set", "CHF 20.72", "1 January 2026", "GAV Westschweiz, BBl 2025 3580"],
        ["Western Switzerland, maintenance with EGP or MRP diploma (E2)", "Not set", "CHF 21.74", "1 January 2026", "GAV Westschweiz, BBl 2025 3580"],
        ["Geneva maintenance, E2 and E3, as printed in the agreement", "Not set", "CHF 22.81", "1 January 2026", "GAV Westschweiz, BBl 2025 3580"],
        ["Western Switzerland, special or site cleaning, no qualification (N40)", "Not set", "CHF 24.59", "1 January 2026", "GAV Westschweiz, BBl 2025 3580"],
        ["Western Switzerland, special or site cleaning, EBA (N30)", "Not set", "CHF 25.58", "1 January 2026", "GAV Westschweiz, BBl 2025 3580"],
        ["Western Switzerland, special or site cleaning, EFZ under 2 years (N21)", "Not set", "CHF 27.37", "1 January 2026", "GAV Westschweiz, BBl 2025 3580"],
        ["Western Switzerland, special or site cleaning, EFZ over 2 years (N20)", "Not set", "CHF 28.80", "1 January 2026", "GAV Westschweiz, BBl 2025 3580"],
        ["Western Switzerland, special or site cleaning, team leader (TC)", "Not set", "CHF 30.13", "1 January 2026", "GAV Westschweiz, BBl 2025 3580"],
      ],
      notes: [
        "German-speaking Switzerland here means the cantons listed in the federal extension: Zurich, Bern except the Bernese Jura, Lucerne, Uri, Schwyz, Obwalden, Nidwalden, Glarus, Zug, Solothurn, Basel-Stadt, Basel-Landschaft, Schaffhausen, both Appenzells, St. Gallen, Graubünden except the Italian-speaking areas, Aargau and Thurgau. Aircraft-cabin cleaning is excluded. A facilitated extension also applies the minimum wages to cleaning firms with fewer than six employees.",
        "The weekly maximum in the German-speaking agreement is 42 hours. That agreement does not convert the hourly minimum into a monthly wage. An illustration used elsewhere on this site, 42 hours times 182 hours, would be CHF 3,894.80 a month at CHF 21.40, before the 13th month. That illustration is not the agreement's monthly wage.",
        "The German-speaking agreement recognises a building-cleaner EBA and EFZ, but the minimum table does not publish a separate rate for those diplomas. Pay follows the cleaning category and level I or II.",
        "Western Switzerland rates are gross. The 13th month and vacation pay are extra. The Federal Council decision says the Geneva and Neuchâtel rows apply only when they are higher than the cantonal floor. Geneva's 2026 statutory rate is CHF 24.59 an hour, or CHF 22.70 as a base hour when a 13th month is owed. This page does not collapse those two bases into one 'Geneva cleaner wage'.",
        "From 2028 the German-speaking maintenance I rate is already published at CHF 21.95. It is not the 2026 rate.",
      ],
    },
    absentMinimum: null,
    thirteenth:
      "Both agreements pay a 13th month of 100%, pro rata when the year is incomplete, once the employment has lasted more than three months. In the western agreement it is then due back to the start. In the German-speaking agreement it is not paid on the on-call allowance, and it can be paid monthly, twice a year, or once a year if the payslip shows it.",
    statistics: [
      "The 25 November 2025 first results of the FSO Earnings Structure Survey do not publish a cleaner median or a building-cleaning industry median. The full-time gross median for the whole economy was CHF 7,024 a month in 2024 (CHF 6,788 in 2022). A low-wage job in that release was full-time gross pay under CHF 4,683 (10.8% of jobs).",
      "Personal services, at CHF 4,496, are a different industry (hairdressing and similar). This page does not use that median as a cleaner wage. For a median by age, education and region, use Salarium. A tool query is not copied here.",
    ],
    statFigures: [
      {
        label: "Whole economy, full-time median",
        value: "CHF 7,024 / month",
        note: "LSE 2024. Not a cleaner median and not a legal minimum.",
      },
      {
        label: "Cleaner-only median",
        value: "Not in the first-results release",
        note: "Occupation-group table px-x-0304010000_205 was not re-queried into this page.",
      },
    ],
    supplements:
      "Hospital and vehicle cleaning, German-speaking Switzerland: regular night work pays a 10% time credit and a 15% wage supplement on the category minimum. Sunday or public-holiday work from 06:00 to 23:00 pays 25% on the category minimum; the night window around Sunday pays 10% time and 15% wage. Night and Sunday supplements are not added together. The wage supplement shrinks to zero once pay already includes it. Maintenance cleaning is not given those percentages in the articles consulted. Hourly maintenance staff receive a flat 1.5% public-holiday share. Hourly staff in specialist, hospital and vehicle cleaning receive 3.6%. On-call in hospital cleaning is a flat CHF 10, 20, 30 or 50 by the length of the on-call block.",
    cantonExtra:
      "Use the agreement for the place of work. The Federal Council decision says the western agreement's Geneva and Neuchâtel rates apply only when they are higher than the cantonal floor. The gav-service.ch record of that agreement states Geneva's 2026 statute as CHF 24.59 an hour, or CHF 22.70 as a base hour when a 13th month is owed, and Neuchâtel's as CHF 21.35, or CHF 19.71 as a base hour when a 13th month is owed. Basel-Stadt (CHF 22.20) and Jura (CHF 21.40) do not apply their statute where a generally binding agreement already sets the wage. Ticino is outside both cleaning agreements; its 2026 band is CHF 20.00 to CHF 20.50 an hour. Zurich is in the German-speaking agreement and has no cantonal statutory minimum.",
    faqs: [
      {
        question: "What is a cleaner salary in Switzerland per month in 2026?",
        answer:
          "Neither cleaning agreement publishes a monthly minimum. The legal figures are hourly. Maintenance cleaning starts at CHF 21.40 an hour in the German-speaking agreement and CHF 20.72 in western Switzerland (CHF 22.81 is the Geneva row printed in that agreement). The 13th month is extra after three months. A 42-hour illustration at CHF 21.40 is about CHF 3,894.80 a month before the 13th month, and that illustration is not itself a contractual monthly wage.",
      },
      {
        question: "Does a cleaner get a 13th month in Switzerland?",
        answer:
          "Yes, under both generally binding cleaning agreements, once the job has lasted more than three months. It is 100% of the monthly wage, pro rata for a partial year.",
      },
      {
        question: "Which agreement applies in Geneva or Zurich?",
        answer:
          "Zurich is in the German-speaking agreement. Geneva is in the western agreement, and Geneva's cantonal floor still has to be compared with the agreement rate. Ticino is in neither cleaning agreement; the cantonal floor of CHF 20.00 to CHF 20.50 an hour applies through 31 December 2026.",
      },
      {
        question: "Does a work permit change the cleaning minimum?",
        answer:
          "No. The agreement and any higher cantonal floor apply to the work, including B, L and G permits. A non-EU B or L application is also checked against local wages.",
      },
    ],
    relatedSlugs: [
      "hotel-worker-salary-switzerland",
      "kitchen-helper-salary-switzerland",
      "cook-salary-switzerland",
      "security-guard-salary-switzerland",
    ],
    sources: [
      { label: `German-speaking cleaning agreement, gav-service.ch (${CHECK})`, url: CLEANING_DE },
      { label: "Western Switzerland cleaning minima, Federal Council decision of 11 December 2025 (BBl 2025 3580)", url: CLEANING_WEST },
      { label: "SECO list of generally binding agreements, as at 1 December 2026", url: SECO_AVE },
      { label: "FSO Earnings Structure Survey 2024, first results", url: BFS_LSE },
      { label: "SECO Salarium", url: SALARIUM },
    ],
    authority: "GAV Reinigung",
    authorityFull: "Generally binding cleaning agreements",
    legalBasis: "GAV Reinigung Deutschschweiz; GAV Reinigungssektor Westschweiz",
    officialUrl: CLEANING_DE,
  },
  {
    slug: "cook-salary-switzerland",
    name: "Cook",
    germanName: "Koch / Köchin",
    frenchName: "Cuisinier / cuisinière",
    agreementShort: "L-GAV",
    metaTitle: "Cook Salary in Switzerland 2026 (Koch) | L-GAV",
    metaDescription:
      "CHF 4,528/month is the 2026 L-GAV minimum for a qualified cook (Koch EFZ). Without an apprenticeship the floor is CHF 3,713. The 13th month is paid on top.",
    h1: "Cook Salary in Switzerland (Koch / Köchin)",
    eyebrow: "L-GAV hospitality · kitchen",
    lead: "CHF 4,528/month for Koch EFZ (level IIIa)",
    intro:
      "Kitchen pay in hotels, restaurants and catering follows the national hospitality agreement (L-GAV). A qualified cook with a federal VET diploma (Koch/Köchin EFZ) is classified at level IIIa. A kitchen job without that diploma is a lower level. The monthly figures below are minima, not average cook salaries.",
    keyRules: [
      "The L-GAV covers businesses in Switzerland that lodge guests or serve food or drink on the premises, including delivery of ready meals.",
      "Koch/Köchin EFZ is level IIIa. Six further training days move it to IIIb. A federal professional examination (chef de cuisine and the other kitchen FA titles listed in Art. 10) is level IV.",
      "A kitchen assistant with a two-year EBA is level II. No apprenticeship is level Ia, or Ib with a Progresso certificate.",
      "The 13th month is mandatory and is not inside the monthly minimum.",
      "Normal weekly time is at most 42 hours, 43.5 in seasonal businesses and 45 in small businesses listed in the agreement.",
    ],
    scale: {
      caption: "2026 L-GAV kitchen minima. Gross, before the 13th month.",
      headers: LGAV_HEADERS,
      rows: [
        lgav("Ia · kitchen, no apprenticeship", "CHF 3,713", "CHF 20.40", "CHF 24.95"),
        lgav("Ib · Progresso certificate, kitchen", "CHF 3,943", "CHF 21.66", "CHF 26.50"),
        lgav("II · kitchen assistant EBA", "CHF 4,070", "CHF 22.36", "CHF 27.35"),
        lgav("IIIa · cook EFZ", "CHF 4,528", "CHF 24.88", "CHF 30.43"),
        lgav("IIIb · cook EFZ plus 6 training days", "CHF 4,635", "CHF 25.47", "CHF 31.16"),
        lgav("IV · kitchen federal professional examination", "CHF 5,293", "CHF 29.08", "CHF 35.58"),
      ],
      notes: LGAV_NOTES,
    },
    absentMinimum: null,
    thirteenth:
      "Article 12 gives every covered employee a 13th month of 100% of one gross month, pro rata if the year is incomplete, unless the contract ends in probation. Paid with the hourly wage, the share is 8.33%, and it is also due on vacation and public-holiday pay.",
    statistics: LGAV_STATS,
    statFigures: LGAV_FIGURES,
    supplements: LGAV_SUPPLEMENTS,
    cantonExtra: LGAV_CANTON,
    faqs: hospitalityFaqs("cook", "a cook with a federal VET diploma (EFZ)", "CHF 4,528"),
    relatedSlugs: [
      "kitchen-helper-salary-switzerland",
      "waiter-salary-switzerland",
      "hotel-worker-salary-switzerland",
      "cleaner-salary-switzerland",
    ],
    sources: LGAV_SOURCES,
    authority: "L-GAV",
    authorityFull: "Landes-Gesamtarbeitsvertrag des Gastgewerbes",
    legalBasis: "L-GAV Art. 10 and Art. 12",
    officialUrl: LGAV_ART10,
  },
  {
    slug: "waiter-salary-switzerland",
    name: "Waiter",
    germanName: "Servicemitarbeiter/in",
    frenchName: "Employé / employée de service",
    agreementShort: "L-GAV",
    metaTitle: "Waiter Salary in Switzerland 2026 (Servicemitarbeiter) | L-GAV",
    metaDescription:
      "CHF 4,528/month is the 2026 L-GAV minimum for a qualified waiter (Servicefachangestellte EFZ). Without an apprenticeship the floor is CHF 3,713. 13th month on top.",
    h1: "Waiter Salary in Switzerland (Servicemitarbeiter/in)",
    eyebrow: "L-GAV hospitality · service",
    lead: "CHF 4,528/month for Service EFZ (level IIIa)",
    intro:
      "Restaurant and bar service follows the same national hospitality agreement as kitchen work. Servicefachangestellte/r EFZ is level IIIa. Service without an apprenticeship is level Ia. The rates are minima for the qualification, not average waiter pay, and tips are not part of the minimum.",
    keyRules: [
      "The L-GAV applies to service staff in businesses that serve food or drink on the premises, across Switzerland.",
      "Servicefachangestellte/r EFZ, Restaurationsfachmann/-frau and the service column of the Art. 10 table are level IIIa.",
      "Restaurationsangestellte/r EBA is level II. No apprenticeship is Ia, or Ib with Progresso.",
      "Restaurationsleiter/in FA and Bereichsleiter/in Restauration FA are level IV.",
      "The 13th month sits on top of the monthly minimum. Tips are not a substitute for it.",
    ],
    scale: {
      caption: "2026 L-GAV service minima. Gross, before the 13th month.",
      headers: LGAV_HEADERS,
      rows: [
        lgav("Ia · service, no apprenticeship", "CHF 3,713", "CHF 20.40", "CHF 24.95"),
        lgav("Ib · Progresso certificate, service", "CHF 3,943", "CHF 21.66", "CHF 26.50"),
        lgav("II · service EBA", "CHF 4,070", "CHF 22.36", "CHF 27.35"),
        lgav("IIIa · service EFZ", "CHF 4,528", "CHF 24.88", "CHF 30.43"),
        lgav("IIIb · service EFZ plus 6 training days", "CHF 4,635", "CHF 25.47", "CHF 31.16"),
        lgav("IV · service federal professional examination", "CHF 5,293", "CHF 29.08", "CHF 35.58"),
      ],
      notes: LGAV_NOTES,
    },
    absentMinimum: null,
    thirteenth:
      "Article 12 gives covered service staff a 13th month of 100% of one gross month. The hourly share is 8.33%. It is not owed if the contract ends during probation.",
    statistics: LGAV_STATS,
    statFigures: LGAV_FIGURES,
    supplements: LGAV_SUPPLEMENTS,
    cantonExtra: LGAV_CANTON,
    faqs: hospitalityFaqs("waiter", "service staff with a federal VET diploma (EFZ)", "CHF 4,528"),
    relatedSlugs: [
      "cook-salary-switzerland",
      "hotel-worker-salary-switzerland",
      "kitchen-helper-salary-switzerland",
      "retail-salesperson-salary-switzerland",
    ],
    sources: LGAV_SOURCES,
    authority: "L-GAV",
    authorityFull: "Landes-Gesamtarbeitsvertrag des Gastgewerbes",
    legalBasis: "L-GAV Art. 10 and Art. 12",
    officialUrl: LGAV_ART10,
  },
  {
    slug: "hotel-worker-salary-switzerland",
    name: "Hotel worker",
    germanName: "Hotelleriemitarbeiter/in",
    frenchName: "Employé / employée d'hôtel",
    agreementShort: "L-GAV",
    metaTitle: "Hotel Worker Salary in Switzerland 2026 (Hotellerie) | L-GAV",
    metaDescription:
      "CHF 3,713/month is the 2026 L-GAV floor for hotel housekeeping staff with no apprenticeship. With an EFZ the floor is CHF 4,528. The 13th month is extra.",
    h1: "Hotel Worker Salary in Switzerland (Hotelleriemitarbeiter/in)",
    eyebrow: "L-GAV hospitality · housekeeping",
    lead: "CHF 3,713/month without an apprenticeship",
    intro:
      "Hotel housekeeping and floor staff are in the hospitality L-GAV, on the hotel and housekeeping column, not on the cook column. Room attendants without an apprenticeship are level Ia. A hotel restaurant cook uses the cook levels instead. The figures are minima.",
    keyRules: [
      "The L-GAV covers hotels and other businesses that lodge guests, in the whole of Switzerland.",
      "No apprenticeship is level Ia. Progresso for hotel or housekeeping is Ib.",
      "Hotellerieangestellte/r EBA and Hauswirtschaftspraktiker/in EBA are level II.",
      "Hotelfachmann/-frau, Hotelfachassistent/in EFZ and Fachmann/Fachfrau Hauswirtschaft are level IIIa. Hauswirtschaftsleiter/in FA is level IV.",
      "The 13th month is mandatory and is not inside the monthly minimum.",
    ],
    scale: {
      caption: "2026 L-GAV hotel and housekeeping minima. Gross, before the 13th month.",
      headers: LGAV_HEADERS,
      rows: [
        lgav("Ia · hotel or housekeeping, no apprenticeship", "CHF 3,713", "CHF 20.40", "CHF 24.95"),
        lgav("Ib · Progresso certificate, hotel", "CHF 3,943", "CHF 21.66", "CHF 26.50"),
        lgav("II · hotel or housekeeping EBA", "CHF 4,070", "CHF 22.36", "CHF 27.35"),
        lgav("IIIa · hotel or housekeeping EFZ", "CHF 4,528", "CHF 24.88", "CHF 30.43"),
        lgav("IIIb · EFZ plus 6 training days", "CHF 4,635", "CHF 25.47", "CHF 31.16"),
        lgav("IV · housekeeping federal professional examination", "CHF 5,293", "CHF 29.08", "CHF 35.58"),
      ],
      notes: LGAV_NOTES,
    },
    absentMinimum: null,
    thirteenth:
      "Article 12 gives covered hotel staff a 13th month of 100% of one gross month, or 8.33% on an hourly wage. It is not owed if the contract ends during probation.",
    statistics: LGAV_STATS,
    statFigures: LGAV_FIGURES,
    supplements: LGAV_SUPPLEMENTS,
    cantonExtra: LGAV_CANTON,
    faqs: hospitalityFaqs(
      "hotel housekeeping",
      "hotel or housekeeping staff with a federal VET diploma (EFZ)",
      "CHF 4,528"
    ),
    relatedSlugs: [
      "cleaner-salary-switzerland",
      "cook-salary-switzerland",
      "waiter-salary-switzerland",
      "kitchen-helper-salary-switzerland",
    ],
    sources: LGAV_SOURCES,
    authority: "L-GAV",
    authorityFull: "Landes-Gesamtarbeitsvertrag des Gastgewerbes",
    legalBasis: "L-GAV Art. 10 and Art. 12",
    officialUrl: LGAV_ART10,
  },
  {
    slug: "kitchen-helper-salary-switzerland",
    name: "Kitchen helper",
    germanName: "Küchenhilfe",
    frenchName: "Aide de cuisine",
    agreementShort: "L-GAV",
    metaTitle: "Kitchen Helper Salary in Switzerland 2026 (Küchenhilfe) | L-GAV",
    metaDescription:
      "CHF 3,713/month (CHF 20.40/hour before supplements) is the 2026 L-GAV minimum for a kitchen helper with no apprenticeship. A written introduction period can be 8% lower.",
    h1: "Kitchen Helper Salary in Switzerland (Küchenhilfe)",
    eyebrow: "L-GAV hospitality · kitchen assistant",
    lead: "CHF 3,713/month at level Ia",
    intro:
      "Kitchen helpers without a vocational qualification are level Ia of the hospitality L-GAV. A Progresso certificate moves the minimum to Ib. A two-year kitchen EBA is level II, which is a different classification. These are minima, not average pay.",
    keyRules: [
      "Level Ia is the minimum for adult kitchen staff with no apprenticeship: CHF 3,713 a month from 1 January 2026.",
      "A written introduction cut of at most 8% can lower Ia to CHF 3,415.95 for up to 12 months, or up to 3 months if the person has already worked four months in an L-GAV business.",
      "Progresso is level Ib at CHF 3,943. Kitchen EBA is level II at CHF 4,070.",
      "The 13th month is paid on top, including for staff who work only a few hours.",
      "The all-in hourly rate on the official 42-hour sheet is CHF 24.95 at level Ia, after vacation, public holidays and the 13th month.",
    ],
    scale: {
      caption: "2026 L-GAV minima that apply to kitchen helpers. Gross, before the 13th month.",
      headers: LGAV_HEADERS,
      rows: [
        lgav("Ia · no apprenticeship", "CHF 3,713", "CHF 20.40", "CHF 24.95"),
        lgav("Ib · Progresso certificate", "CHF 3,943", "CHF 21.66", "CHF 26.50"),
        lgav("II · kitchen EBA (next qualification, not Ia)", "CHF 4,070", "CHF 22.36", "CHF 27.35"),
      ],
      notes: LGAV_NOTES,
    },
    absentMinimum: null,
    thirteenth:
      "Article 12 applies to hourly kitchen helpers as well as monthly staff. The 13th month is 100% of the gross, or 8.33% when paid with each hour, and it is also due on the vacation and public-holiday shares. It is not owed if the contract ends during probation.",
    statistics: LGAV_STATS,
    statFigures: LGAV_FIGURES,
    supplements: LGAV_SUPPLEMENTS,
    cantonExtra: LGAV_CANTON,
    faqs: hospitalityFaqs(
      "kitchen helper",
      "a kitchen employee with a two-year EBA",
      "CHF 4,070",
      "II"
    ),
    relatedSlugs: [
      "cook-salary-switzerland",
      "waiter-salary-switzerland",
      "hotel-worker-salary-switzerland",
      "cleaner-salary-switzerland",
    ],
    sources: LGAV_SOURCES,
    authority: "L-GAV",
    authorityFull: "Landes-Gesamtarbeitsvertrag des Gastgewerbes",
    legalBasis: "L-GAV Art. 10 and Art. 12",
    officialUrl: LGAV_ART10,
  },
  {
    slug: "construction-worker-salary-switzerland",
    name: "Construction worker",
    germanName: "Bauarbeiter/in",
    frenchName: "Ouvrier / ouvrière du bâtiment",
    agreementShort: "LMV",
    metaTitle: "Construction Worker Salary in Switzerland 2026 (Bauarbeiter) | LMV",
    metaDescription:
      "LMV 2026 minimum for a construction worker without a trade qualification: CHF 26.95–27.75/hour, or CHF 4,747–4,885/month, by wage zone. 13th month on top.",
    h1: "Construction Worker Salary in Switzerland (Bauarbeiter/in)",
    eyebrow: "LMV Bauhauptgewerbe",
    lead: "CHF 26.95–27.75/hour for class C",
    intro:
      "Main-construction trades (Hochbau and Tiefbau) use the national building agreement, the LMV. Class C is a construction worker without specialist knowledge. Class B is a worker with specialist knowledge. The colour of the wage zone depends on the canton, and the canton list for hourly pay is not the same list as for monthly pay.",
    keyRules: [
      "The LMV is generally binding across Switzerland. The 2026 wage table is the one in the Federal Council decision of 4 March 2026 (BBl 2026 564).",
      "Class C, no specialist knowledge: CHF 26.95, CHF 27.35 or CHF 27.75 an hour, and CHF 4,747, CHF 4,813 or CHF 4,885 a month, by zone.",
      "Zurich class C is red on the hourly list (CHF 27.75) and blue on the monthly list (CHF 4,813). Do not mix the two lists.",
      "A 13th month is due from the first day (Art. 45 and 46). It is not inside the monthly minimum.",
      "Geneva and Neuchâtel use these minima only when they are higher than the cantonal floor.",
    ],
    scale: {
      caption:
        "LMV minimum wages from 1 January 2026, Article 37. Monthly and hourly figures are the paired amounts in that article. Canton-to-colour assignment is in Annex 4 and differs between the hourly schedule and the monthly schedule.",
      headers: ["Class and zone", "Monthly minimum", "Hourly minimum", "Valid from", "Source"],
      rows: [
        ["C · no specialist knowledge, red", "CHF 4,885", "CHF 27.75", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["C · no specialist knowledge, blue", "CHF 4,813", "CHF 27.35", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["C · no specialist knowledge, green", "CHF 4,747", "CHF 26.95", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["B · with specialist knowledge, red", "CHF 5,458", "CHF 31.00", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["B · with specialist knowledge, blue", "CHF 5,322", "CHF 30.25", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["B · with specialist knowledge, green", "CHF 5,184", "CHF 29.45", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["A · skilled building worker, red", "CHF 5,776", "CHF 32.80", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["A · skilled building worker, blue", "CHF 5,698", "CHF 32.40", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["A · skilled building worker, green", "CHF 5,621", "CHF 31.95", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["Q · qualified tradesperson, red", "CHF 5,988", "CHF 34.00", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["Q · qualified tradesperson, blue", "CHF 5,906", "CHF 33.55", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["Q · qualified tradesperson, green", "CHF 5,830", "CHF 33.10", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["V · foreman, red", "CHF 6,702", "CHF 38.10", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["V · foreman, blue", "CHF 6,442", "CHF 36.60", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
        ["V · foreman, green", "CHF 6,179", "CHF 35.10", "1 January 2026", "LMV Art. 37, BBl 2026 564"],
      ],
      notes: [
        "Annex 4 assigns each canton to a colour, separately for the hourly table and the monthly table. Example, class C: Zurich is hourly red (CHF 27.75) and monthly blue (CHF 4,813). Geneva is hourly red (CHF 27.75) and monthly red (CHF 4,885). The green hourly rate for class B is published as CHF 29.45; read Annex 4 for which places use it rather than assuming it matches the monthly green list.",
        "Hourly class C red covers Basel region, Fribourg, Geneva, Jura, Neuchâtel, Thurgau, Vaud, Valais and Zurich. Hourly class C blue covers Aargau, both Appenzells, Bern, Glarus, most of Graubünden, Lucerne, Nidwalden, Obwalden, Schaffhausen, Schwyz, Solothurn except Dorneck-Thierstein, St. Gallen, Ticino, Uri and Zug. Hourly class C green is the Brusio, Poschiavo and Bergell circles of Graubünden, without the municipality of Maloja. Other classes use different canton lists.",
        "Special cases under Article 41 are reserved. The table is the standard minimum, not a site allowance or a hardship supplement.",
      ],
    },
    absentMinimum: null,
    thirteenth:
      "Articles 45 and 46 of the LMV 2026 give the 13th month from the start of employment, pro rata if the calendar year is incomplete. Hourly staff who work the whole calendar year receive an extra 8.3% of the relevant wage at year end. Monthly staff receive an extra average month. No vacation pay is due on the 13th month. Withholding-tax staff can agree a monthly pay-out in writing. The payslip has to show it separately.",
    statistics: [
      "The FSO first results of 25 November 2025 put the 2024 full-time gross median in the construction sector (Baugewerbe) at CHF 6,616 a month. That is the whole construction industry, not class C and not a labourer median. The all-economy median was CHF 7,024.",
      "This page does not quote an occupation-group median. The first-results release does not isolate 'construction worker'. Use Salarium for a personal comparison. A tool query is not copied here.",
    ],
    statFigures: [
      {
        label: "Construction sector median",
        value: "CHF 6,616 / month",
        note: "LSE 2024, Baugewerbe. Not class C and not a legal minimum.",
      },
      {
        label: "Whole economy, full-time median",
        value: "CHF 7,024 / month",
        note: "LSE 2024. Not this occupation.",
      },
    ],
    supplements:
      "The 13th month is the supplement this page can cite from the LMV text (Art. 45 and 46). Site, travel and hardship allowances exist in the agreement and depend on the posting. They are not added here as a flat amount, because Annex 4's wage table does not include them. Read the allowance article that matches the site before treating an allowance as owed.",
    cantonExtra:
      "The LMV itself says the Geneva and Neuchâtel minima apply only when they are higher than the cantonal floor (Geneva CHF 24.59 an hour and Neuchâtel CHF 21.35 in 2026). The LMV class C hourly rates are higher than both of those statutory hours. Basel-Stadt (CHF 22.20) and Jura (CHF 21.40) do not apply their statute where a generally binding agreement already sets the wage. Ticino's 2026 band is CHF 20.00 to CHF 20.50 an hour. Zurich has no cantonal statutory minimum; the LMV is the floor there.",
    faqs: [
      {
        question: "What is a construction worker salary in Switzerland per month in 2026?",
        answer:
          "For class C, a worker without specialist knowledge, the LMV monthly minimum is CHF 4,747, CHF 4,813 or CHF 4,885 depending on the monthly wage zone. The hourly minimum is CHF 26.95, CHF 27.35 or CHF 27.75, and the hourly zone is not always the same canton as the monthly zone. The 13th month is extra.",
      },
      {
        question: "Does the building agreement pay a 13th month?",
        answer:
          "Yes. It is due from the first day of employment. Hourly staff who complete the calendar year receive 8.3% of the relevant wage. Monthly staff receive an extra average month. No vacation pay is calculated on that 13th month.",
      },
      {
        question: "Is there a federal minimum wage on building sites?",
        answer:
          "No. The binding floor in main construction is the LMV, which is generally binding. Five cantons also have a statute. In Geneva and Neuchâtel the statute wins if it is higher; the 2026 class C rates are above both.",
      },
      {
        question: "Does a work permit change the building minimum?",
        answer:
          "No. The LMV applies to the work, including B, L and G permits. A non-EU B or L application is also checked against local wages.",
      },
    ],
    relatedSlugs: [
      "electrician-salary-switzerland",
      "warehouse-worker-salary-switzerland",
      "truck-driver-salary-switzerland",
      "cleaner-salary-switzerland",
    ],
    sources: [
      { label: "Federal Council decision of 4 March 2026, LMV wages (BBl 2026 564)", url: LMV },
      { label: "LMV 2026–2031 text, Swiss Builders Association edition of 1 April 2026, Art. 45–46", url: LMV_TEXT },
      { label: "FSO Earnings Structure Survey 2024, first results", url: BFS_LSE },
      { label: "SECO Salarium", url: SALARIUM },
    ],
    authority: "LMV",
    authorityFull: "Landesmantelvertrag Bauhauptgewerbe",
    legalBasis: "LMV Art. 37, Art. 45 and Art. 46; BBl 2026 564",
    officialUrl: LMV,
  },
  {
    slug: "electrician-salary-switzerland",
    name: "Electrician",
    germanName: "Elektroinstallateur/in",
    frenchName: "Installateur-électricien / installatrice-électricienne",
    agreementShort: "GAV Elektro",
    metaTitle: "Electrician Salary in Switzerland 2026 (Elektroinstallateur) | GAV Elektro",
    metaDescription:
      "CHF 4,500/month is the 2026 minimum for an electrician with an EFZ, then CHF 5,000 after one year in the trade. Unqualified: CHF 4,200. Not extended to Geneva or Valais.",
    h1: "Electrician Salary in Switzerland (Elektroinstallateur/in)",
    eyebrow: "GAV Elektrobranche",
    lead: "CHF 4,500/month after the EFZ",
    intro:
      "Installation electricians are covered by the generally binding agreement of the Swiss electrical industry, except in Geneva and Valais, which are outside the federal extension. The binding figures are monthly. The hourly base is the monthly minimum divided by 174, before vacation, public-holiday and 13th-month shares.",
    keyRules: [
      "The federal extension runs to 31 December 2029 and excludes Geneva and Valais.",
      "Elektroinstallateur/in EFZ: CHF 4,500 a month after the diploma, CHF 5,000 from the 1 January after one full year of Swiss industry experience.",
      "No electrical qualification: CHF 4,200, then CHF 4,500 after two years in the industry.",
      "A 13th month of 100% is mandatory (Art. 18) and is not inside the monthly minimum.",
      "Normal annual hours in 2026 are 2,088. The hourly base uses a divisor of 174.",
    ],
    scale: {
      caption:
        "Monthly minima from 1 January 2026, Annex 5c of the electrical agreement. The hourly column is the Article 16.3 base only: monthly minimum divided by 174, rounded to the nearest rappen. It is not the payslip hourly rate.",
      headers: ["Classification", "Monthly minimum", "Hourly base (÷ 174)", "Valid from", "Source"],
      rows: [
        ["No electrical qualification, no experience", "CHF 4,200", "CHF 24.14", "1 January 2026", "GAV Elektro Annex 5c; Art. 16.3"],
        ["No electrical qualification, after 2 years", "CHF 4,500", "CHF 25.86", "1 January 2026", "GAV Elektro Annex 5c; Art. 16.3"],
        ["Installation electrician EFZ, after the diploma", "CHF 4,500", "CHF 25.86", "1 January 2026", "GAV Elektro Annex 5c; Art. 16.3"],
        ["Installation electrician EFZ, after one full year", "CHF 5,000", "CHF 28.74", "1 January 2026", "GAV Elektro Annex 5c; Art. 16.3"],
        ["Assembly electrician EFZ, after the diploma", "CHF 4,300", "CHF 24.71", "1 January 2026", "GAV Elektro Annex 5c; Art. 16.3"],
        ["Assembly electrician EFZ, after one full year", "CHF 4,700", "CHF 27.01", "1 January 2026", "GAV Elektro Annex 5c; Art. 16.3"],
        ["Team leader with the EIT.swiss certificate", "CHF 5,600", "CHF 32.18", "1 January 2026", "GAV Elektro Annex 5c; Art. 16.3"],
      ],
      notes: [
        "4,200 / 174 = 24.1379, shown as CHF 24.14. The same half-up rounding to the rappen is used for the other rows. The agreement states the division; it does not publish this rounded hourly table. Vacation, public-holiday and 13th-month shares are added on top under Annex 6. For 27 vacation days the vacation share is 11.59% of the base, and nine public holidays are 3.59%. The 13th-month share of 8.33% is then calculated on that subtotal, not on the base alone.",
        "Annex 5c also publishes building-IT and telematics EFZ minima (CHF 4,770, then CHF 5,300) and a school or foreign electrical qualification (CHF 4,300, then CHF 4,600). Those rows are in the same annex. 2027 monthly minima are published there as well and are not the 2026 rates.",
        "Neuchâtel: these minima apply only when they are higher than the cantonal floor. The monthly amounts above are higher than Neuchâtel's CHF 21.35 an hour.",
      ],
    },
    absentMinimum: null,
    thirteenth:
      "Article 18 pays a 13th month of 100% of the average monthly wage for the calendar year, by December at the latest, or when the job ends. A partial year is pro rata. It can be paid monthly by agreement. If the employee was unable to work for more than two months in total, each further full month of absence can reduce the 13th month by 1/12. Refresher military courses do not count as that absence.",
    statistics: [
      "The 25 November 2025 FSO release does not publish an electrician median. It does put the full-time median for workers with a federal VET diploma (EFZ), in every occupation together, at CHF 6,390 a month, and at CHF 6,162 for an EFZ post with no supervisory responsibility. Those figures mix every EFZ trade. They are not an electrician minimum and they are not an electrician median.",
      "The all-economy full-time median was CHF 7,024 a month. Use Salarium for a comparison by age, region and firm size. This page does not copy a Salarium query.",
    ],
    statFigures: [
      {
        label: "All EFZ qualifications, full-time median",
        value: "CHF 6,390 / month",
        note: "LSE 2024. Every EFZ occupation, not electricians alone.",
      },
      {
        label: "Whole economy, full-time median",
        value: "CHF 7,024 / month",
        note: "LSE 2024. Not this occupation.",
      },
    ],
    supplements:
      "The hourly payslip adds vacation, public holidays and the 13th month on top of the base, and Article 35 requires those shares to be shown separately in the contract and on the payslip. This page does not publish a night or Sunday percentage, because the wage annex consulted does not state one flat rate for installation work.",
    cantonExtra:
      "The federal extension excludes Geneva and Valais. In Geneva the cantonal floor is CHF 24.59 an hour from 1 January 2026. Valais has no cantonal statutory minimum, and this national agreement is not extended there. In the cantons where the agreement is extended, Neuchâtel applies its statute only if it is higher. Basel-Stadt (CHF 22.20) and Jura (CHF 21.40) do not apply their statute where a generally binding agreement already sets the wage. Ticino's 2026 band is CHF 20.00 to CHF 20.50 an hour. Zurich has no cantonal statutory minimum.",
    faqs: [
      {
        question: "What is an electrician salary in Switzerland per month in 2026?",
        answer:
          "The generally binding minimum for an installation electrician with an EFZ is CHF 4,500 a month, then CHF 5,000 a month from the 1 January after one full year in the Swiss industry. Without an electrical qualification it is CHF 4,200, then CHF 4,500 after two years. The 13th month is extra. Geneva and Valais are outside this extension.",
      },
      {
        question: "How is the hourly rate calculated?",
        answer:
          "Divide the monthly wage by 174. That base does not yet include vacation, public holidays or the 13th month. Those shares are added under Annex 6 and must be printed separately on the payslip.",
      },
      {
        question: "Is there a federal minimum wage for electricians?",
        answer:
          "No. The floor is this agreement where it is extended. There is no federal minimum wage.",
      },
      {
        question: "Does a work permit change the electrical minimum?",
        answer:
          "No. Where the agreement is extended, it applies to the work, including B, L and G permits. A non-EU B or L application is also checked against local wages.",
      },
    ],
    relatedSlugs: [
      "construction-worker-salary-switzerland",
      "security-guard-salary-switzerland",
      "warehouse-worker-salary-switzerland",
      "care-assistant-salary-switzerland",
    ],
    sources: [
      { label: "Federal Council decision of 11 December 2025, electrical agreement wages for 2026 (Annex 5c)", url: ELEKTRO },
      { label: "GAV Elektro 2026–2029, Art. 16.3 and Art. 18, EIT.swiss text", url: ELEKTRO_GAV },
      { label: "SECO list of generally binding agreements, as at 1 December 2026 (excludes GE and VS)", url: SECO_AVE },
      { label: "FSO Earnings Structure Survey 2024, first results", url: BFS_LSE },
      { label: "SECO Salarium", url: SALARIUM },
    ],
    authority: "GAV Elektro",
    authorityFull: "Gesamtarbeitsvertrag der Schweizerischen Elektrobranche",
    legalBasis: "GAV Elektro Art. 16.3, Art. 17, Art. 18 and Annex 5c",
    officialUrl: ELEKTRO,
  },
  {
    slug: "security-guard-salary-switzerland",
    name: "Security guard",
    germanName: "Sicherheitsmitarbeiter/in",
    frenchName: "Agent / agente de sécurité",
    agreementShort: "GAV Sicherheit",
    metaTitle: "Security Guard Salary in Switzerland 2026 (Sicherheitsdienst) | GAV",
    metaDescription:
      "CHF 54,270/year is the 2026 minimum for a security guard in category A at 2,000 hours. Hourly category C starts at CHF 24.15 before vacation pay, and varies by canton.",
    h1: "Security Guard Salary in Switzerland (Sicherheitsdienst)",
    eyebrow: "GAV Sicherheitsdienstleistungen",
    lead: "CHF 54,270/year category A, year 1",
    intro:
      "Private security is covered by a generally binding national agreement: guarding, access control, alarm centres, airport screening, event checks and traffic duty are in scope. Category A is a yearly schedule around 2,000 hours. Category C is hourly work up to 900 hours a year. The category A figures are annual minima, not a published monthly wage.",
    keyRules: [
      "The 2026 extension consulted on gav-service.ch runs from 1 January 2026 to 31 December 2026.",
      "Category A, year 1, at 2,000 hours: CHF 54,270 a year. The annual hours can be set between 1,801 and 2,300, and the minimum is adjusted to those hours.",
      "Category C hourly rates do not include vacation pay. Zurich starts at CHF 25.20; Basel-Stadt, Basel-Landschaft and Geneva at CHF 24.70; other cantons at CHF 24.15.",
      "Staff under 25 can be paid up to CHF 150 a month below the category A and B minima.",
      "A federal specialist certificate adds at least CHF 200 a month at 2,000 hours, or CHF 1.20 an hour.",
    ],
    scale: {
      caption:
        "2026 security minima. Category A amounts are annual at 2,000 hours. Category C amounts are hourly and exclude vacation pay. A monthly minimum is not published.",
      headers: ["Classification", "Annual minimum", "Hourly minimum", "Valid from", "Source"],
      rows: [
        ["A · year 1 · 2,000 hours", "CHF 54,270", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 2", "CHF 55,260", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 3", "CHF 56,885", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 4", "CHF 58,265", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 5", "CHF 59,410", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 6", "CHF 60,000", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 7", "CHF 60,380", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 8", "CHF 60,770", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 9", "CHF 61,170", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 10", "CHF 61,535", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 11", "CHF 61,930", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · year 12", "CHF 62,315", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["A · from year 13", "CHF 62,755", "Not a fixed hourly rate", "1 January 2026", "GAV Sicherheit"],
        ["C · Zurich · year 1", "Not set", "CHF 25.20", "1 January 2026", "GAV Sicherheit"],
        ["C · Zurich · from year 4", "Not set", "CHF 26.10", "1 January 2026", "GAV Sicherheit"],
        ["C · Basel-Stadt, Basel-Landschaft, Geneva · year 1", "Not set", "CHF 24.70", "1 January 2026", "GAV Sicherheit"],
        ["C · Basel-Stadt, Basel-Landschaft, Geneva · from year 4", "Not set", "CHF 25.50", "1 January 2026", "GAV Sicherheit"],
        ["C · other cantons · year 1", "Not set", "CHF 24.15", "1 January 2026", "GAV Sicherheit"],
        ["C · other cantons · from year 4", "Not set", "CHF 24.95", "1 January 2026", "GAV Sicherheit"],
      ],
      notes: [
        "Cash-in-transit and valuables transport use a parallel annual scale that starts at the same CHF 54,270 and is lower in later years. Category B is a separate annual scale for 1,400 hours, starting at CHF 35,560. Those rows are on gav-service.ch and are not repeated here.",
        "Category C years 2 and 3, other cantons, are CHF 24.40 and CHF 24.60. Zurich years 2 and 3 are CHF 25.45 and CHF 25.70. Basel-Stadt, Basel-Landschaft and Geneva years 2 and 3 are CHF 24.95 and CHF 25.15. All of those hourly rates exclude vacation pay.",
        "The agreement adjusts the category A annual minimum in proportion to the agreed annual hours. Dividing CHF 54,270 by 12 or by 13 is not a figure the agreement publishes, so this page does not do it.",
      ],
    },
    absentMinimum: null,
    thirteenth:
      "The minimum-wage section consulted on gav-service.ch does not state a 13th month. This page therefore does not claim that a 13th month is owed. Check the full agreement and the individual contract. Across the whole economy, the FSO reported that 75.9% of employees received a 13th month in 2024. That share is not a rule for this agreement.",
    statistics: [
      "The FSO first results of 25 November 2025 do not publish a security-guard median. The full-time gross median for the whole economy was CHF 7,024 a month in 2024.",
      "Use Salarium for a comparison by age, region and firm size. This page does not copy a Salarium query.",
    ],
    statFigures: [
      {
        label: "Whole economy, full-time median",
        value: "CHF 7,024 / month",
        note: "LSE 2024. Not a security-guard median and not a legal minimum.",
      },
      {
        label: "Security-guard median",
        value: "Not in the first-results release",
        note: "Not estimated on this page.",
      },
    ],
    supplements:
      "Category C hourly minima exclude vacation pay, so vacation has to be added. A passed federal certificate in security and guarding, or in personal and property protection, adds at least CHF 200 a month at 2,000 hours (pro rata if part-time) or at least CHF 1.20 an hour. Staff under 25 may be up to CHF 150 a month under the listed category A and B minima. This page does not state a night or Sunday percentage, because the wage table consulted does not publish one.",
    cantonExtra:
      "The agreement sets its own cantonal hourly bands for category C. Geneva's statutory floor is CHF 24.59 an hour in 2026; the agreement's Geneva category C rate starts at CHF 24.70 before vacation pay, so the comparison depends on whether vacation is in the base. Neuchâtel's floor is CHF 21.35. Basel-Stadt (CHF 22.20) and Jura (CHF 21.40) do not apply their statute where a generally binding agreement sets the wage. Ticino's 2026 band is CHF 20.00 to CHF 20.50 an hour. Zurich category C starts at CHF 25.20 before vacation pay; Zurich has no cantonal statutory minimum.",
    faqs: [
      {
        question: "What is a security guard salary in Switzerland in 2026?",
        answer:
          "Category A, the yearly schedule, starts at CHF 54,270 a year for 2,000 hours in the first year of service, rising to CHF 62,755 from the 13th year. The agreement does not publish that as a monthly wage. Short-hour category C starts at CHF 24.15 an hour in most cantons, CHF 24.70 in Basel-Stadt, Basel-Landschaft and Geneva, and CHF 25.20 in Zurich, before vacation pay.",
      },
      {
        question: "Is the 13th month included?",
        answer:
          "The minimum-wage section consulted for this page does not say a 13th month is owed. Do not assume it. The contract or the full agreement has to say so.",
      },
      {
        question: "Is there a federal minimum wage for security staff?",
        answer:
          "No. The floor is this generally binding agreement. There is no federal minimum wage.",
      },
      {
        question: "Does a work permit change the security minimum?",
        answer:
          "No. The agreement applies to the work in Switzerland, including B, L and G permits. A non-EU B or L application is also checked against local wages.",
      },
    ],
    relatedSlugs: [
      "cleaner-salary-switzerland",
      "hotel-worker-salary-switzerland",
      "electrician-salary-switzerland",
      "warehouse-worker-salary-switzerland",
    ],
    sources: [
      { label: `Security services agreement, 2026 minima, gav-service.ch (${CHECK})`, url: SECURITY },
      { label: "SECO list of generally binding agreements, as at 1 December 2026", url: SECO_AVE },
      { label: "FSO Earnings Structure Survey 2024, first results", url: BFS_LSE },
      { label: "SECO Salarium", url: SALARIUM },
    ],
    authority: "GAV Sicherheit",
    authorityFull: "GAV für den Bereich Sicherheitsdienstleistungen",
    legalBasis: "GAV Sicherheitsdienstleistungen, minima in force 1 January 2026",
    officialUrl: SECURITY,
  },
  {
    slug: "warehouse-worker-salary-switzerland",
    name: "Warehouse worker",
    germanName: "Lagermitarbeiter/in",
    frenchName: "Magasinier / magasinière",
    agreementShort: "No national GAV",
    metaTitle: "Warehouse Worker Salary in Switzerland 2026 (Lager) | No national GAV",
    metaDescription:
      "No national minimum wage for warehouse workers in 2026. The SECO list of 1 December 2026 has no generally binding logistics agreement. Five cantons set an hourly floor.",
    h1: "Warehouse Worker Salary in Switzerland (Lagermitarbeiter/in)",
    eyebrow: "No generally binding national agreement",
    lead: "No national minimum set",
    intro:
      "Warehouse and in-house logistics jobs do not have a generally binding national wage grid. The SECO list of federally extended agreements, as at 1 December 2026, does not contain a logistics or warehousing agreement. Pay is the contract, plus a cantonal floor in five cantons. This page does not fill the gap with a recommended wage.",
    keyRules: [
      "No generally binding national minimum is set for warehouse staff.",
      "A company agreement or an association recommendation can bind that firm's members. It is not the law for every warehouse.",
      "Temporary-agency placements are a different agreement, the GAV Personalverleih, which is generally binding until 31 December 2027. Its grid is qualification- and region-specific and is not copied here.",
      "Five cantons set a statutory hourly floor. The other 21, including Zurich, do not.",
      "A 13th month is not set by a national agreement for this job.",
    ],
    scale: null,
    absentMinimum:
      "A national hourly or monthly minimum for warehouse workers is not set. Do not treat a job advert, a recruiter range or an association recommendation as a statutory floor. The enforceable floors that do exist are the five cantonal statutes, and the temporary-work agreement when the worker is employed by an agency rather than by the warehouse.",
    thirteenth:
      "A 13th month is not created by a national generally binding agreement for warehouse staff. It is owed when the contract, a company agreement or a standard employment contract grants it. In 2024, 75.9% of employees in the whole economy received a 13th month (FSO). That share is not a promise for this job.",
    statistics: [
      "The FSO first results of 25 November 2025 do not publish a warehouse-worker median. Wholesale trade, at CHF 7,478 a month, is a different industry and is not used here as a warehouse wage. The all-economy full-time median was CHF 7,024 a month.",
      "Use Salarium for a comparison by age, education, region and firm size. This page does not copy a Salarium query.",
    ],
    statFigures: [
      {
        label: "National minimum for this job",
        value: "Not set",
        note: "No logistics agreement on the SECO list of 1 December 2026.",
      },
      {
        label: "Whole economy, full-time median",
        value: "CHF 7,024 / month",
        note: "LSE 2024. Not a warehouse median.",
      },
    ],
    supplements:
      "Night, Sunday and overtime premiums for warehouse work are not set by a national agreement this page can cite. The Labour Act rules on night and Sunday work still exist, and the contract can set a higher premium. No percentage is invented here.",
    cantonExtra:
      "Where no generally binding agreement sets the wage, the cantonal statute is the floor: Geneva CHF 24.59, Basel-Stadt CHF 22.20, Jura CHF 21.40, Neuchâtel CHF 21.35, and Ticino CHF 20.00 to CHF 20.50, all per hour in 2026. Zurich, Bern, Vaud and the other 16 cantons have no statutory minimum. Basel-Stadt and Jura disapply their statute only when an extended agreement already sets the wage. A warehouse outside such an agreement does not get that exception.",
    faqs: [
      {
        question: "What is a warehouse worker salary in Switzerland per month?",
        answer:
          "There is no national monthly minimum. The SECO list of generally binding agreements dated 1 December 2026 does not include a warehousing or logistics agreement. In Geneva the statutory floor is CHF 24.59 an hour. In Zurich there is no statutory floor. The FSO has not published a warehouse-only median in the 2024 first results; the all-economy median was CHF 7,024 a month.",
      },
      {
        question: "Is there a collective agreement for logistics?",
        answer:
          "Not one that the federal government has extended to the whole industry. Some firms have a company agreement, and agency staff are covered by the temporary-work agreement. Those are narrower than a national warehouse minimum.",
      },
      {
        question: "Does a forklift driver or logistics EFZ have a set minimum?",
        answer:
          "Not in a generally binding national grid. A vocational diploma does not by itself create a statutory wage. The contract sets the wage, subject to a cantonal floor where one exists.",
      },
      {
        question: "Does a work permit change this?",
        answer:
          "A permit does not create a national warehouse minimum. Cantonal floors still apply to the work, including B, L and G permits, and a non-EU B or L application is checked against local wages.",
      },
    ],
    relatedSlugs: [
      "truck-driver-salary-switzerland",
      "retail-salesperson-salary-switzerland",
      "construction-worker-salary-switzerland",
      "cleaner-salary-switzerland",
    ],
    sources: [
      { label: "SECO list of generally binding agreements, as at 1 December 2026", url: SECO_AVE },
      { label: "SECO collective agreements of the Confederation", url: "https://www.seco.admin.ch/de/gesamtarbeitsvertraege-bund" },
      { label: "FSO Earnings Structure Survey 2024, first results", url: BFS_LSE },
      { label: "SECO Salarium", url: SALARIUM },
    ],
    authority: "SECO",
    authorityFull: "No generally binding logistics agreement on the federal list",
    legalBasis: "SECO AVE list, 1 December 2026",
    officialUrl: SECO_AVE,
  },
  {
    slug: "retail-salesperson-salary-switzerland",
    name: "Retail salesperson",
    germanName: "Detailhandelsfachmann/-frau",
    frenchName: "Vendeur / vendeuse",
    agreementShort: "No national GAV",
    metaTitle: "Retail Salesperson Salary in Switzerland 2026 (Detailhandel) | No national GAV",
    metaDescription:
      "No national minimum for retail sales staff in 2026. The FSO put the 2024 retail-sector full-time median at CHF 5,214/month. Five cantons set an hourly floor.",
    h1: "Retail Salesperson Salary in Switzerland (Detailhandelsfachmann/-frau)",
    eyebrow: "No generally binding national agreement",
    lead: "No national minimum set · retail median CHF 5,214",
    intro:
      "Shops do not have one generally binding national wage grid for sales staff. The SECO list of 1 December 2026 does not contain a retail agreement extended to the whole country. Detailhandelsfachmann/-frau is the federal VET title; the shop wage is still the contract, unless a company agreement or a cantonal standard contract says otherwise. The CHF 5,214 figure below is a sector median, not a minimum.",
    keyRules: [
      "No generally binding national minimum is set for retail sales staff.",
      "The 2024 retail-sector full-time median was CHF 5,214 a month. That is not a legal wage and not a salesperson-only median.",
      "24.6% of retail jobs were low-wage jobs in 2024, meaning full-time gross pay under CHF 4,683.",
      "Five cantons set an hourly statutory floor. Zurich does not.",
      "A 13th month is common and is not automatic. It has to be in the contract or an applicable agreement.",
    ],
    scale: null,
    absentMinimum:
      "A national hourly or monthly minimum for retail salespeople is not set. Company agreements exist and bind only that company. This page does not reproduce them and does not turn the CHF 5,214 sector median into a minimum.",
    thirteenth:
      "The Code of Obligations does not add a 13th month by itself. It is owed when the contract or an applicable agreement grants it, and then it is pro rata if you leave. In 2024, 75.9% of employees in the whole economy received one (FSO). That is not a retail rule.",
    statistics: [
      "FSO Earnings Structure Survey 2024, first results published 25 November 2025: the retail-sector (Detailhandel) full-time gross median was CHF 5,214 a month. The all-economy median was CHF 7,024. The lowest-paid 10% of all jobs earned under CHF 4,635.",
      "The release does not isolate cashiers, shop assistants or Detailhandelsfachmann/-frau. Use Salarium for that kind of split. This page does not copy a Salarium query.",
    ],
    statFigures: [
      {
        label: "Retail sector, full-time median",
        value: "CHF 5,214 / month",
        note: "LSE 2024, Detailhandel. Not a legal minimum.",
      },
      {
        label: "National minimum for this job",
        value: "Not set",
        note: "No retail agreement on the SECO list of 1 December 2026.",
      },
    ],
    supplements:
      "Sunday work in shops is regulated by the Labour Act and by cantonal shop-opening rules. This page does not state a universal retail Sunday percentage, because no generally binding national retail agreement publishes one.",
    cantonExtra:
      "Geneva CHF 24.59, Basel-Stadt CHF 22.20, Jura CHF 21.40, Neuchâtel CHF 21.35, and Ticino CHF 20.00 to CHF 20.50 an hour are the 2026 statutory floors. They matter in retail precisely because there is no national extended agreement setting a higher wage. Zurich and Vaud have no statutory minimum.",
    faqs: [
      {
        question: "What is a retail salesperson salary in Switzerland per month?",
        answer:
          "There is no national minimum. The FSO retail-sector median for a full-time job was CHF 5,214 a month in 2024. Half of retail jobs paid less than that median and half paid more. It is not a starting wage and not a legal floor. Geneva's statutory floor is CHF 24.59 an hour.",
      },
      {
        question: "Does a Detailhandelsfachmann or Detailhandelsfachfrau EFZ have a set minimum?",
        answer:
          "The diploma does not create a national minimum wage. Pay is the contract, a company agreement if there is one, and the cantonal floor in the five cantons that have one.",
      },
      {
        question: "Is the 13th month included in retail pay?",
        answer:
          "Only if the contract or an applicable agreement says so. It is widespread (75.9% of employees in 2024, all industries) and it is not automatic.",
      },
      {
        question: "Does a work permit change the retail minimum?",
        answer:
          "A permit does not create a retail minimum. Cantonal floors apply to the work, including B, L and G permits, and a non-EU B or L application is checked against local wages.",
      },
    ],
    relatedSlugs: [
      "warehouse-worker-salary-switzerland",
      "waiter-salary-switzerland",
      "hotel-worker-salary-switzerland",
      "security-guard-salary-switzerland",
    ],
    sources: [
      { label: "SECO list of generally binding agreements, as at 1 December 2026", url: SECO_AVE },
      { label: "FSO Earnings Structure Survey 2024, first results (retail CHF 5,214)", url: BFS_LSE },
      { label: "SECO Salarium", url: SALARIUM },
    ],
    authority: "FSO / SECO",
    authorityFull: "Sector median plus the federal list of extended agreements",
    legalBasis: "LSE 2024 first results; SECO AVE list, 1 December 2026",
    officialUrl: BFS_LSE,
  },
  {
    slug: "truck-driver-salary-switzerland",
    name: "Truck driver",
    germanName: "Lastwagenchauffeur",
    frenchName: "Chauffeur / chauffeuse",
    agreementShort: "No national GAV",
    metaTitle: "Truck Driver Salary in Switzerland 2026 (Chauffeur) | No national GAV",
    metaDescription:
      "No generally binding national minimum for truck drivers in 2026. The ASTAG agreement binds member firms only. Five cantons set an hourly statutory floor.",
    h1: "Truck Driver Salary in Switzerland (Lastwagenchauffeur)",
    eyebrow: "No generally binding national agreement",
    lead: "No national minimum set",
    intro:
      "Professional driving does not have a generally binding national wage. Les Routiers Suisses and ASTAG have a national agreement, and it applies when the employer is an ASTAG member. SECO's list of federally extended agreements, as at 1 December 2026, does not extend it to every haulage firm. This page does not quote member-only wage grids.",
    keyRules: [
      "No generally binding national minimum is set for truck drivers.",
      "The ASTAG and Les Routiers agreement binds ASTAG member firms. It is not the wage for every employer.",
      "Cantonal sections sometimes publish their own minima for members. Those are not copied here.",
      "Five cantons set a statutory hourly floor that applies whoever the employer is.",
      "A 13th month is not set by a federally extended transport agreement.",
    ],
    scale: null,
    absentMinimum:
      "A national hourly or monthly minimum for truck drivers is not set. Member-only scales are real for those firms and are not a statutory floor for the others. No member scale is printed on this page, because it would be easy to read it as the Swiss minimum.",
    thirteenth:
      "Where the ASTAG agreement applies, its own parties describe a 13th month as one of its terms for member firms. That was not re-read as a wage figure for this page, and it is not extended to non-members by the SECO list. Outside that agreement, a 13th month depends on the contract. In 2024, 75.9% of employees in the whole economy received one (FSO).",
    statistics: [
      "The FSO first results of 25 November 2025 do not publish a truck-driver median. The all-economy full-time gross median was CHF 7,024 a month. Road haulage is not given its own median in that release.",
      "Use Salarium for a comparison by licence, age, region and firm size. This page does not copy a Salarium query.",
    ],
    statFigures: [
      {
        label: "National minimum for this job",
        value: "Not set",
        note: "No road-haulage agreement on the SECO extension list of 1 December 2026.",
      },
      {
        label: "Whole economy, full-time median",
        value: "CHF 7,024 / month",
        note: "LSE 2024. Not a driver median.",
      },
    ],
    supplements:
      "Driving-time and rest rules come from the road-transport ordinances, not from a national wage scale. This page does not convert those hours into a wage. Night and Sunday premiums are not given a national percentage here.",
    cantonExtra:
      "Geneva CHF 24.59, Basel-Stadt CHF 22.20, Jura CHF 21.40, Neuchâtel CHF 21.35, and Ticino CHF 20.00 to CHF 20.50 an hour are statutory floors in 2026 for work that is not already covered by a generally binding agreement. A non-member haulage firm is in that position. Zurich has no statutory minimum.",
    faqs: [
      {
        question: "What is a truck driver salary in Switzerland per month?",
        answer:
          "There is no national monthly minimum. The federally extended agreements listed by SECO on 1 December 2026 do not include road haulage. ASTAG member firms follow a separate agreement that is not extended to everyone. The all-economy full-time median in 2024 was CHF 7,024 a month, which is not a driver wage.",
      },
      {
        question: "Does category C or CE have its own minimum?",
        answer:
          "Not a generally binding one. The licence class does not by itself set the wage. Cantonal statutory floors still apply.",
      },
      {
        question: "Is the 13th month included for drivers?",
        answer:
          "It is part of the member agreement described by Les Routiers Suisses, and it is not a federally extended rule for every firm. Read the contract.",
      },
      {
        question: "Does a work permit change the driver minimum?",
        answer:
          "A permit does not create a national driver minimum. Cantonal floors apply to the work, including B, L and G permits, and a non-EU B or L application is checked against local wages. Cross-border G-permit drivers are included when the work is done in the canton.",
      },
    ],
    relatedSlugs: [
      "warehouse-worker-salary-switzerland",
      "construction-worker-salary-switzerland",
      "security-guard-salary-switzerland",
      "retail-salesperson-salary-switzerland",
    ],
    extraLinks: [
      {
        href: "https://www.routiers.ch/beratung/gesamtarbeitsvertraege",
        label: "Les Routiers Suisses on the haulage agreement",
        note: "Explains that the ASTAG agreement binds member firms and is not generally binding. External site.",
      },
    ],
    sources: [
      { label: "SECO list of generally binding agreements, as at 1 December 2026", url: SECO_AVE },
      { label: "Les Routiers Suisses: the haulage agreement is not generally binding", url: "https://www.routiers.ch/beratung/gesamtarbeitsvertraege" },
      { label: "FSO Earnings Structure Survey 2024, first results", url: BFS_LSE },
      { label: "SECO Salarium", url: SALARIUM },
    ],
    authority: "SECO",
    authorityFull: "No generally binding road-haulage wage on the federal list",
    legalBasis: "SECO AVE list, 1 December 2026",
    officialUrl: SECO_AVE,
  },
  {
    slug: "care-assistant-salary-switzerland",
    name: "Care assistant",
    germanName: "Fachperson Gesundheit",
    frenchName: "Assistant / assistante en soins et santé communautaire",
    agreementShort: "No national GAV",
    metaTitle: "Care Assistant Salary in Switzerland 2026 (FaGe) | No national GAV",
    metaDescription:
      "No national minimum wage is set for a care assistant (FaGe) in 2026. Pay follows the hospital, nursing-home or Spitex agreement. Five cantons set an hourly floor.",
    h1: "Care Assistant Salary in Switzerland (Fachperson Gesundheit)",
    eyebrow: "FaGe · no national wage grid",
    lead: "No national minimum set",
    intro:
      "Fachperson Gesundheit EFZ (FaGe; in French, ASSC) is a federal vocational qualification in health care. There is no single generally binding national wage for it. Hospitals, clinics, nursing homes and home-care services each use their own cantonal or institutional agreement. A figure from one canton is not the Swiss FaGe wage, so none is printed here as if it were.",
    keyRules: [
      "No generally binding national minimum is set for FaGe staff.",
      "The SECO list of 1 December 2026 does not contain a national hospital or Spitex wage agreement.",
      "A cantonal hospital agreement can set a real minimum for that canton's public hospitals. It does not travel to the next canton.",
      "FaGe is not the same qualification as a registered nurse (dipl. Pflegefachperson). The nurse benchmark on this site is a different occupation.",
      "Five cantons set a statutory hourly floor that still applies where no extended agreement sets the wage.",
    ],
    scale: null,
    absentMinimum:
      "A national monthly or hourly minimum for Fachperson Gesundheit is not set. Ask the employer which agreement applies: public hospital, private clinic, nursing home, or Spitex. If they cannot name one, the wage is the contract plus any cantonal statutory floor.",
    thirteenth:
      "A 13th month in health care is a term of the particular agreement or contract, not a national FaGe rule. Where it is granted, it is usually pro rata if you leave during the year. In 2024, 75.9% of employees in the whole economy received a 13th month (FSO). That share is not a FaGe entitlement.",
    statistics: [
      "The FSO first results of 25 November 2025 do not publish a FaGe median. The full-time median for every EFZ qualification together was CHF 6,390 a month, and CHF 6,162 in an EFZ post with no supervisory responsibility. Those mixes include trades far from health care. They are not used here as a FaGe wage.",
      "The all-economy full-time median was CHF 7,024 a month. Use Salarium, and the pay scale named in the contract, rather than a national FaGe number this survey did not publish.",
    ],
    statFigures: [
      {
        label: "National minimum for FaGe",
        value: "Not set",
        note: "No national health-care wage agreement on the SECO list of 1 December 2026.",
      },
      {
        label: "Whole economy, full-time median",
        value: "CHF 7,024 / month",
        note: "LSE 2024. Not a FaGe median.",
      },
    ],
    supplements:
      "Night, Sunday and on-call payments are standard in ward work and are written into the relevant hospital or home-care agreement. There is no single national percentage for FaGe. This page does not borrow the nursing-benchmark allowance from another page, because that figure is not a FaGe term.",
    cantonExtra:
      "Geneva CHF 24.59, Basel-Stadt CHF 22.20, Jura CHF 21.40, Neuchâtel CHF 21.35, and Ticino CHF 20.00 to CHF 20.50 an hour are 2026 statutory floors. A public-hospital agreement usually sets a higher wage and, where it is generally binding, can be the only floor. Zurich has no cantonal statutory minimum. Bern's hospitals use their own agreement; this page does not promote one canton's scale to a national FaGe wage.",
    faqs: [
      {
        question: "What is a FaGe salary in Switzerland per month in 2026?",
        answer:
          "There is no national monthly minimum for Fachperson Gesundheit. Pay is the hospital, nursing-home or Spitex scale that covers the job. The FSO did not publish a FaGe median in the 2024 first results. The all-economy full-time median was CHF 7,024 a month, which is not a care-assistant wage.",
      },
      {
        question: "Is FaGe the same as a registered nurse?",
        answer:
          "No. FaGe is a federal VET diploma (EFZ). A registered nurse is a tertiary health qualification. The registered-nurse page on this site is that other occupation and its survey benchmark is not a FaGe minimum.",
      },
      {
        question: "Which canton pays FaGe staff a statutory minimum?",
        answer:
          "Only Geneva, Basel-Stadt, Neuchâtel, Jura and Ticino have a statutory hourly floor, and an extended health-care agreement can replace or exceed it. The other cantons, including Zurich and Bern, have no statutory minimum.",
      },
      {
        question: "Does a work permit change FaGe pay?",
        answer:
          "No. The applicable agreement and any cantonal floor apply to the work, including B, L and G permits. A non-EU B or L application is checked against local wages. Health qualifications also have to be recognised for the licence to practise; recognition is separate from the wage.",
      },
    ],
    relatedSlugs: [
      "cleaner-salary-switzerland",
      "hotel-worker-salary-switzerland",
      "security-guard-salary-switzerland",
      "cook-salary-switzerland",
    ],
    extraLinks: [
      {
        href: "/wages/registered-nurse-salary-switzerland",
        label: "Registered nurse benchmark",
        note: "A different qualification. The figure on that page is not a FaGe minimum.",
      },
    ],
    sources: [
      { label: "SECO list of generally binding agreements, as at 1 December 2026", url: SECO_AVE },
      { label: "FSO Earnings Structure Survey 2024, first results", url: BFS_LSE },
      { label: "SECO Salarium", url: SALARIUM },
    ],
    authority: "SECO / FSO",
    authorityFull: "No national FaGe wage on the federal list of extended agreements",
    legalBasis: "SECO AVE list, 1 December 2026; LSE 2024 first results",
    officialUrl: SECO_AVE,
  },
];

export function getOccupationWage(slug: string): OccupationWage | undefined {
  return OCCUPATION_WAGES.find((item) => item.slug === slug);
}
