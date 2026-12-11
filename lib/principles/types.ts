export type Seg = string | { b: string } | { i: string };
export type Para = string | Seg[];

export type Principle = {
  number: string;
  topic: string;
  title: string;
  question: string;
  quote: Para[];
  whatThisMeans: string;
  whyItMatters: string;
  reflect: string;
};

export type Takeaway = { title: string; body: string };

export type Feature = {
  slug: string;
  /** Set to true only after the featured person has reviewed and approved the page. While false the page is noindexed and hidden from listings. */
  approved: boolean;
  name: string;
  shortName: string;
  headline: string;
  roleLine: string;
  portrait: string;
  portraitAlt: string;
  issue: string;
  date: string;
  readTime: number;
  tags: string[];
  heroQuote: string;
  description: string;
  about: string[];
  facts: { label: string; value: string }[];
  principles: Principle[];
  pullQuotes: { afterIndex: number; text: string; cite: string }[];
  takeaways: Takeaway[];
  closingQuote: { text: string; cite: string };
};
