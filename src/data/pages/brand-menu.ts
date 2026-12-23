import { BRAND_ORIGINS } from "./brand-origins";
import { BRAND_PAGES } from "./brands";

/** Group heading for each home country (e.g. China → "Chinese"). */
const NATIONALITY: Record<string, string> = {
  Germany: "German",
  "United Kingdom": "British",
  Italy: "Italian",
  France: "French",
  Sweden: "Swedish",
  "United States": "American",
  Japan: "Japanese",
  "South Korea": "Korean",
  China: "Chinese",
};

export interface BrandMenuItem {
  name: string;
  slug: string;
  logo: string;
  /** Brand's own page, or the /brands/ grid at its logo when it has no page yet. */
  href: string;
  hasPage: boolean;
}

export interface BrandMenuGroup {
  /** e.g. "Chinese brands" */
  label: string;
  /** e.g. "العلامات الصينية" */
  /** e.g. "الصينية" (tab label on the Arabic site) */
  /** e.g. "Chinese" */
  nationality: string;
  country: string;
  brands: BrandMenuItem[];
}

/**
 * Header "Brands" menu: every brand we service, grouped by its home country.
 * Brands with their own page link to it; the others open the /brands/ grid at that brand's logo.
 */
export const BRAND_MENU: BrandMenuGroup[] = BRAND_ORIGINS.map((origin) => {
  const nationality = NATIONALITY[origin.country] ?? origin.country;
  return {
    label: `${nationality} brands`,
    nationality,
    country: origin.country,
    brands: origin.brands.flatMap((name) => {
      const page = BRAND_PAGES.find((b) => b.name === name);
      if (!page) return [];
      const hasPage = !!page.detail;
      return [{ name, slug: page.slug, logo: page.logo, hasPage, href: hasPage ? `/brands/${page.slug}/` : `/brands/#brand-${page.slug}` }];
    }),
  };
});

export const BRAND_COUNT = BRAND_MENU.reduce((n, g) => n + g.brands.length, 0);

/** Supercar and luxury makes, picked from the country groups above (so each keeps its logo and link). */
const EXOTIC = ["Ferrari", "Lamborghini", "McLaren", "Rolls-Royce", "Bentley", "Aston Martin", "Maserati", "Maybach", "Porsche", "Lotus"];

/**
 * Extra "Exotic brands" category for the brand tabs. Not part of BRAND_MENU (the header menu, map and counts
 * stay by country), and left out of "All brands" so no logo shows twice.
 */
export const EXOTIC_GROUP: BrandMenuGroup = {
  label: "Exotic brands",
  nationality: "Exotic",
  country: "Supercar & luxury",
  brands: EXOTIC.flatMap((name) => BRAND_MENU.flatMap((g) => g.brands).filter((b) => b.name === name)),
};

/** Every brand tab after "All brands": German and American first, then Exotic, then the other countries. */
const FIRST = ["German", "American"];
export const BRAND_CATEGORIES: BrandMenuGroup[] = [
  ...FIRST.flatMap((n) => BRAND_MENU.filter((g) => g.nationality === n)),
  EXOTIC_GROUP,
  ...BRAND_MENU.filter((g) => !FIRST.includes(g.nationality)),
];

/** Groups to list for a tab: all countries for "All", otherwise just that category. */
export const groupsForTab = (tab: string, all: string) =>
  tab === all ? BRAND_MENU : BRAND_CATEGORIES.filter((g) => g.nationality === tab);
