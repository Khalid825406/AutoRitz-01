import type { NextConfig } from "next";

/** Brands that the original site had both at /<slug>/ and at /brands/<slug>/. */
const ORIGINAL_BRAND_URLS = [
  "audi", "bentley", "bmw", "cadillac", "changan", "chevrolet", "chrysler", "dodge", "ferrari", "fiat", "ford", "genesis",
  "gmc", "honda", "hyundai", "infiniti", "jaguar", "jeep", "kia", "lamborghini", "land-rover", "lexus", "lincoln",
  "maserati", "mazda", "mg", "mitsubishi", "nissan", "peugeot", "porsche", "renault", "rolls-royce", "subaru", "suzuki",
  "toyota", "volkswagen", "volvo",
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Same URLs as the original site (ritzautocare.ae uses trailing slashes, e.g. /service/jump-start/)
  trailingSlash: true,
  transpilePackages: ["three"],
  serverExternalPackages: ["mongodb"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      // Linked from the original footer but 404 on ritzautocare.ae — send visitors to the gallery instead.
      { source: "/our-works-portfolio/", destination: "/our-work-gallery/", permanent: true },
      // The old /ar/ pages are gone (Arabic now comes from Google Translate) — keep saved links working.
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/:path*", destination: "/:path*", permanent: true },
      // The original's top-level brand URLs (/audi/, /toyota/ …) duplicate its /brands/<slug>/ pages — send them there.
      ...ORIGINAL_BRAND_URLS.map((slug) => ({ source: `/${slug}/`, destination: `/brands/${slug}/`, permanent: true })),
      { source: "/mercedes-benz/", destination: "/brands/mercedes/", permanent: true },
      // Duplicates / unfinished pages listed in the original sitemap.
      { source: "/mclaren-repair/", destination: "/brands/mclaren/", permanent: true },
      { source: "/audi-repair-dubai/", destination: "/brands/audi/", permanent: true },
      { source: "/volswagen-ac-repair-dubai/", destination: "/volkswagen-ac-repair-dubai/", permanent: true },
      { source: "/car-electrical-repair-in-dip/", destination: "/electrical-repair-in-dip/", permanent: true },
      { source: "/design-here/", destination: "/", permanent: true },
      { source: "/home-demo/", destination: "/", permanent: true },
      { source: "/porsche-design/", destination: "/", permanent: true },
      { source: "/leading-auto-body/", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
