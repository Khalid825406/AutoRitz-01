"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";

import BrandCategoryTabs, { ALL_BRANDS, BrandGroupHeading } from "@/components/page/BrandCategoryTabs";
import { groupsForTab, type BrandMenuItem } from "@/data/pages/brand-menu";
import OriginSpotlight from "./OriginSpotlight";

import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Compact logo tile: brand's own page if it has one, otherwise its logo on the /brands/ page. */
function BrandTile({ b }: { b: BrandMenuItem }) {
  return (
    <motion.li variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}>
      <Link
        href={b.href}
        title={b.name}
        className="group flex aspect-square w-full flex-col items-center justify-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1.5 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-[#0066B1]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1] sm:aspect-auto sm:h-[104px] sm:w-[96px] sm:gap-1.5 sm:rounded-2xl sm:p-2"
      >
        <span className="relative block h-[42%] w-[58%] sm:h-12 sm:w-12">
          <Image src={b.logo} alt="" fill sizes="48px" className="object-contain transition-transform duration-500 group-hover:scale-110" />
        </span>
        <span className="max-w-full truncate text-[10px] font-semibold text-[#0E1116] sm:text-[12px]">{b.name}</span>
      </Link>
    </motion.li>
  );
}

/**
 * Brands by home country, the same categories and headings as the /brands/ page: tabs on top, then each
 * country's logos under its own "GERMAN BRANDS 6" heading. Small groups sit side by side, so the full list
 * stays short. Every screen opens on all brands. Then the German / American car spotlight.
 */
export default function BrandsSection() {
  // opens on all brands; the tabs narrow it to one category
  const [tab, setTab] = useState<string>(ALL_BRANDS);
  const groups = groupsForTab(tab, ALL_BRANDS);

  return (
    <section
      id="brands"
      className="relative w-full scroll-mt-32 overflow-hidden bg-white section-y"
    >
      <div className="site-container relative">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={REVEAL_VIEWPORT}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0066B1] shadow-xs">
            <BadgeCheck size={14} />
            Brands we service
          </span>
          <TextReveal className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#0E1116] sm:text-4xl lg:text-5xl">
            We work on
            <span className="block text-[#0066B1]">all major brands</span>
          </TextReveal>
          <p className="mx-auto mt-5 max-w-xl text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
            Mercedes, BMW, Toyota, Nissan, Land Rover and many more, serviced at our workshop in Dubai Investment Park.
          </p>
        </motion.div>

        <BrandCategoryTabs value={tab} onChange={setTab} layoutId="home-brands-tab" className="mt-8 sm:mt-10" />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-6 sm:mt-8 sm:gap-x-10 sm:gap-y-8"
          >
            {groups.map((g) => (
              <div key={g.label} className="w-full min-w-0 sm:w-auto sm:max-w-full">
                <BrandGroupHeading label={g.label} count={g.brands.length} />
                <motion.ul
                  initial="hidden"
                  whileInView="show"
                  viewport={REVEAL_VIEWPORT}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.03 } } }}
                  // phones: a neat 4-column grid across the full width; wider screens: fixed-size tiles that wrap
                  className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap sm:gap-3"
                  aria-label={g.label}
                >
                  {g.brands.map((b) => (
                    <BrandTile key={b.slug} b={b} />
                  ))}
                </motion.ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 text-center sm:mt-10">
          <Link
            href="/brands/"
            className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0066B1] hover:text-[#004C85]"
          >
            View all brands
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* German + American spotlight */}
      <OriginSpotlight />
    </section>
  );
}
