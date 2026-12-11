import type { Metadata } from "next";
import FeaturePage from "@/components/principles/FeaturePage";
import { BHAVANA as f } from "@/lib/principles/bhavana-angadi";

const url = `https://app.stated.in/principles/${f.slug}`;
const title = `${f.name} — ${f.headline}`;
const image = `https://app.stated.in${f.portrait}`;

export const metadata: Metadata = {
  title: `${title} | Stated Principles`,
  description: f.description,
  alternates: { canonical: url },
  robots: { index: f.approved, follow: f.approved },
  openGraph: { title, description: f.description, url, siteName: "Stated", type: "article", images: [{ url: image, width: 800, height: 800, alt: f.portraitAlt }] },
  twitter: { card: "summary_large_image", title, description: f.description, images: [image] },
};

export default function Page() {
  return <FeaturePage f={f} />;
}
