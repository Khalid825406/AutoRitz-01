import type { Metadata } from "next";
import { notFound } from "next/navigation";

import LandingPage from "@/components/pages/landing/LandingPage";
import { BRAND_PAGES } from "@/data/pages/brands";
import { LANDING_PAGES, getLandingPage } from "@/data/pages/landing-pages";

type Params = { slug: string };

/** Only the original site's landing pages exist here; any other /<slug>/ is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return LANDING_PAGES.map((p) => ({ slug: p.slug }));
}

/** Brand for the appointment form and the models list, read from the page's URL. */
function brandOf(slug: string, h1: string): string | undefined {
  const s = slug.replace(/-/g, " ");
  if (/range rover/.test(s)) return "Land Rover";
  if (/^vw |volkswagen/.test(s)) return "Volkswagen";
  if (/mercedes/.test(s)) return "Mercedes";
  const hit = BRAND_PAGES.find((b) => s.startsWith(b.slug.replace(/-/g, " ")));
  if (hit) return hit.name;
  // brands without a /brands/ page (BYD, Skoda, …): the name as written in the heading
  const m = h1.match(/^(.+?) Repair & Service Center/);
  return m?.[1];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getLandingPage(slug);
  if (!p) return {};
  return {
    title: `${p.metaTitle} - Ritz Auto Care Car Garage Dubai, UAE`,
    description: p.metaDescription,
    alternates: { canonical: `/${p.slug}/` },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getLandingPage(slug);
  if (!p) notFound();
  return <LandingPage page={p} brand={brandOf(p.slug, p.h1)} />;
}
