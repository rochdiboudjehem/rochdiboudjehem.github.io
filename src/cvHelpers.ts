import { cvData } from "./cvData";

/** Parses "2003-2024" / "2025-Present" into numeric [start, end] (Present = +Infinity). */
function parsePeriod(period: string): [number, number] {
  const [start, end = start] = period.split(/\s*[-–]\s*/);
  const year = (s: string) => (/present/i.test(s) ? Infinity : parseInt(s, 10) || 0);
  return [year(start), year(end)];
}

/** Sorts by end date desc (Present first), then start date desc. Stable for ties. */
export function sortByPeriodDesc<T extends { period: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    const [sa, ea] = parsePeriod(a.period);
    const [sb, eb] = parsePeriod(b.period);
    if (ea !== eb) return ea === Infinity ? -1 : eb === Infinity ? 1 : eb - ea;
    return sb - sa;
  });
}

export const doiUrl = (doi: string) => `https://doi.org/${doi}`;

/** Decodes contacts.gmailObfuscated (base64 of the reversed address). Browser-only, call on user action. */
export function revealGmail(): string {
  return [...atob(cvData.contacts.gmailObfuscated)].reverse().join("");
}

/** schema.org JSON-LD (Person + ScholarlyArticle list) built from cvData. */
export function buildJsonLd() {
  const { personal, contacts, profileLinks, academicAccounts, social, publications } = cvData;
  const siteUrl = "https://rochdiboudjehem.github.io/";
  const personId = `${siteUrl}#person`;

  const sameAs = [
    ...profileLinks.map((l) => l.url),
    ...Object.values(academicAccounts),
    social.linkedin,
    social.github,
  ].filter((u, i, all): u is string => !!u && all.indexOf(u) === i);

  const person = {
    "@type": "Person",
    "@id": personId,
    name: personal.name.replace(/^Dr\.\s*/, ""),
    honorificPrefix: "Dr.",
    jobTitle: personal.position,
    url: siteUrl,
    image: `${siteUrl}images/profile.jpg`,
    email: `mailto:${contacts.email}`,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "University of 8 Mai 1945 Guelma",
      department: { "@type": "Organization", name: personal.department },
      address: { "@type": "PostalAddress", addressLocality: "Guelma", addressCountry: "DZ" },
    },
    sameAs,
  };

  const articles = publications
    .flatMap((group) => group.items)
    .filter((p) => p.doi)
    .map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      name: p.title,
      author: [...p.authors.matchAll(/([A-Z][^,&]+?),\s*((?:[A-Z]\.\s?)+)/g)].map(([, last, initials]) =>
        last === "Boudjehem" ? { "@id": personId } : { "@type": "Person", name: `${initials.trim()} ${last.trim()}` }
      ),
      datePublished: p.year,
      isPartOf: { "@type": "Periodical", name: p.journal },
      ...(p.volume ? { volumeNumber: p.volume } : {}),
      ...(p.issue ? { issueNumber: p.issue } : {}),
      ...(p.pages ? { pagination: p.pages } : {}),
      identifier: { "@type": "PropertyValue", propertyID: "DOI", value: p.doi },
      url: doiUrl(p.doi!),
      sameAs: doiUrl(p.doi!),
    }));

  return { "@context": "https://schema.org", "@graph": [person, ...articles] };
}
