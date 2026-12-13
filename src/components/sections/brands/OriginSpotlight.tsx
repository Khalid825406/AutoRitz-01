"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { BRAND_MENU } from "@/data/pages/brand-menu";
import { GALLERY } from "@/data/pages/our-work-gallery";

const EASE = [0.22, 1, 0.36, 1] as const;

/** The two origins highlighted on the homepage, each with a real workshop photo of one of its cars. */
const SPOTLIGHT = [
  {
    nationality: "German",
    text: "Mercedes-Benz, BMW, Audi, Porsche and Volkswagen — brand-specific diagnostics, servicing and repairs.",
    points: ["Brand diagnostic tools", "Genuine & OEM parts"],
    photo: GALLERY[99], // white BMW X7 under a two-post lift
  },
  {
    nationality: "American",
    text: "Ford, Chevrolet, Cadillac, Jeep, GMC and Dodge — from big V8 engines to electrics and suspension.",
    points: ["V6 & V8 engine work", "4x4 & SUV specialists"],
    photo: GALLERY[92], // Chevrolet Camaro on a lift
  },
].map((s) => ({ ...s, group: BRAND_MENU.find((g) => g.nationality === s.nationality)! }));

/**
 * German + American spotlight under the brand marquee: two cards (side by side from tablets, stacked on phones),
 * each with a workshop photo, short text, two checks and that country's brand logos linking to the brand pages.
 * Solid colours only; no shadows on buttons.
 */
export default function OriginSpotlight() {
  return (
    <div className="site-container mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2">
      {SPOTLIGHT.map((s, i) => (
        <motion.article
          key={s.nationality}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
          className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-[border-color] duration-300 hover:border-[#0563B4]/40 sm:rounded-3xl"
        >
          {/* photo */}
          <div className="skeleton-dark relative aspect-[16/9] overflow-hidden">
            <Image
              src={s.photo.src}
              alt={s.photo.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 bg-[#0E1116]/35" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#0E1116]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white sm:left-4 sm:top-4">
              {s.group.country}
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-[#0563B4] px-3 py-1 text-[11px] font-semibold text-white sm:bottom-4 sm:right-4">
              {s.group.brands.length} brands
            </span>
          </div>

          {/* body */}
          <div className="flex flex-1 flex-col p-4 sm:p-6">
            <h3 className="text-[20px] font-bold leading-tight tracking-tight text-[#0E1116] sm:text-[24px]">
              {s.nationality} car <span className="text-[#0563B4]">specialists</span>
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{s.text}</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
              {s.points.map((p) => (
                <li key={p} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0E1116]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0563B4] text-white">
                    <Check size={10} strokeWidth={3.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            {/* brand logos */}
            <ul className="mt-4 grid grid-cols-5 gap-2 sm:mt-5 sm:grid-cols-6" aria-label={`${s.nationality} brands we service`}>
              {s.group.brands.map((b) => (
                <li key={b.slug}>
                  <Link
                    href={b.href}
                    title={b.name}
                    aria-label={b.name}
                    className="relative flex aspect-square items-center justify-center rounded-xl border border-slate-200/80 bg-white p-2 transition-colors hover:border-[#0563B4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0563B4]"
                  >
                    <span className="relative h-full w-full">
                      <Image src={b.logo} alt="" fill sizes="56px" className="object-contain" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/brands/"
              className="group/link mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold text-[#0563B4] hover:text-[#033f73]"
            >
              All {s.nationality} brands
              <ArrowUpRight size={16} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
