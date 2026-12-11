import { BHAVANA } from "./bhavana-angadi";

export type PrincipleCard = {
  slug: string; name: string; role: string; photo: string; tagline: string; date: string; principleCount: number;
};

// Latest published features, newest first. Used on the homepage and Explore.
// Unapproved features never appear here.
const base: PrincipleCard[] = [
  { slug: "justice-subodh-shah", name: "Justice Subodh G. Shah", role: "Former Judge, High Court of Gujarat", photo: "/subodh-shah-portrait.jpg", tagline: "Justice must be both principled and effective.", date: "November 2026", principleCount: 12 },
  { slug: "abhijit-sen", name: "Abhijit Sen", role: "Former CFO, Citi India Subcontinent", photo: "/abhijit-portrait.jpg", tagline: "Uphold, without any compromise, ethical values and principles.", date: "October 2026", principleCount: 25 },
  { slug: "angelos-tsavdaris", name: "Angelos Tsavdaris", role: "President, Hellenic-Indian Chamber of Commerce and Economy", photo: "/tsavdaris-portrait.jpg", tagline: "Honour people’s trust through actions for which you are prepared to take responsibility.", date: "October 2026", principleCount: 13 },
  { slug: "dr-sahdev-singh", name: "Dr. Sahdev Singh", role: "Deputy Secretary, Government of India", photo: "/sahdev-portrait.jpg", tagline: "A public position is a responsibility, not a privilege.", date: "October 2026", principleCount: 17 },
];

export const LATEST_PRINCIPLES: PrincipleCard[] = [
  ...(BHAVANA.approved
    ? [{ slug: BHAVANA.slug, name: BHAVANA.name, role: BHAVANA.roleLine.split(" · ")[0], photo: BHAVANA.portrait, tagline: BHAVANA.heroQuote, date: BHAVANA.date, principleCount: BHAVANA.principles.length }]
    : []),
  ...base,
];
