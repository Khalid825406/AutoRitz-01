"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { Car, Check, MessageCircle, Phone } from "lucide-react";

import PageShell from "@/components/layout/PageShell";
import AppointmentSection from "@/components/page/AppointmentSection";
import FaqSection from "@/components/page/FaqSection";
import HowItWorksSection from "@/components/page/HowItWorksSection";
import PageHero from "@/components/page/PageHero";
import ServiceAreasList from "@/components/page/ServiceAreasList";
import WhyChooseSection from "@/components/page/WhyChooseSection";
import { SITE_CONTACT, waLink } from "@/config/site";
import { QUALITY_IMAGES, WHY_US } from "@/data/pages/common";
import type { LandingPage as LandingPageData, LandingSection } from "@/data/pages/landing-pages";

import RevealImage from "@/components/motion/RevealImage";
import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";

const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

/** A main (level 2) section with the level 3 sections that follow it. */
interface Group {
  main: LandingSection;
  subs: LandingSection[];
}

function groupSections(sections: LandingSection[]): Group[] {
  const groups: Group[] = [];
  for (const s of sections) {
    if (s.level === 3 && groups.length) groups[groups.length - 1].subs.push(s);
    else groups.push({ main: s, subs: [] });
  }
  return groups;
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((p) => (
        <p key={p} className="mt-4 text-[15px] leading-relaxed text-slate-600">
          {p}
        </p>
      ))}
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-[#0E1116]">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF4FC] text-[#0066B1]">
            <Check size={12} strokeWidth={3} />
          </span>
          {b}
        </li>
      ))}
    </ul>
  );
}

function SectionBlock({ group, index }: { group: Group; index: number }) {
  const { main, subs } = group;
  // a sub-section's photo is shown beside the section when the section has none of its own
  const image = main.image ?? subs.find((s) => s.image)?.image;
  const flip = index % 2 === 1;
  const text = (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={REVEAL_VIEWPORT} className="min-w-0">
      {main.heading && (
        <TextReveal as="h2" className="text-3xl font-bold leading-[1.1] tracking-tight text-[#0E1116] sm:text-4xl">
          {main.heading}
        </TextReveal>
      )}
      <Paragraphs items={main.paragraphs} />
      <Bullets items={main.bullets} />
    </motion.div>
  );

  return (
    <section className={`w-full section-y ${index % 2 === 0 ? "bg-white" : "bg-[#F7FAFD]"}`}>
      <div className="site-container">
        {image ? (
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className={flip ? "lg:order-2" : undefined}>{text}</div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.8, ease: EASE }}
              className={`relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 ${flip ? "lg:order-1" : ""}`}
            >
              <RevealImage src={image.src} alt={image.alt || main.heading} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </motion.div>
          </div>
        ) : (
          <div className="max-w-4xl">{text}</div>
        )}

        {subs.length > 0 && (
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {subs.map((s) => (
              <motion.li
                key={s.heading}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={REVEAL_VIEWPORT}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7"
              >
                <h3 className="text-lg font-semibold text-[#0E1116]">{s.heading}</h3>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
                <Bullets items={s.bullets} />
              </motion.li>
            ))}
          </ul>
        )}

        {main.cards.length > 0 && (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {main.cards.map((c) => (
              <motion.li
                key={c.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={REVEAL_VIEWPORT}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white"
              >
                {c.image && (
                  <div className="relative aspect-[16/10] bg-slate-100">
                    <Image src={c.image.src} alt={c.image.alt || c.title} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-[16px] font-semibold text-[#0E1116]">{c.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{c.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/** Template for the original site's top-level landing pages (/<slug>/), e.g. /bmw-repair-in-dip/. */
export default function LandingPage({ page, brand }: { page: LandingPageData; brand?: string }) {
  const groups = groupSections(page.sections);
  const [lead, ...moreIntro] = page.intro;

  return (
    <PageShell>
      <PageHero
        breadcrumbs={[{ label: page.h1 }]}
        eyebrow={page.eyebrow || "Ritz Auto Care Dubai"}
        title={page.h1}
        description={lead}
        aside={
          page.heroImage ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={page.heroImage.src} alt={page.heroImage.alt || page.h1} fill priority sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </div>
          ) : undefined
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={waLink(SITE_CONTACT.whatsapp, `Hi Ritz Auto Care, I'd like to book: ${page.h1}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0E1116] transition-colors hover:bg-[#D9DEE5]"
          >
            <MessageCircle size={16} />
            Book on WhatsApp
          </a>
          <a
            href={`tel:${SITE_CONTACT.phone}`}
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone size={16} />
            Toll-Free {SITE_CONTACT.phone}
          </a>
        </div>
      </PageHero>

      {moreIntro.length > 0 && (
        <section className="w-full bg-white pt-12 sm:pt-16">
          <div className="site-container max-w-4xl">
            <Paragraphs items={moreIntro} />
          </div>
        </section>
      )}

      {groups.map((g, i) => (
        <SectionBlock key={`${g.main.heading}-${i}`} group={g} index={i} />
      ))}

      {page.models.length > 0 && (
        <section className="w-full bg-white section-y">
          <div className="site-container">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={REVEAL_VIEWPORT}
              className="rounded-3xl border border-slate-200/80 bg-[#F7FAFD] p-6 sm:p-8"
            >
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#0E1116]">
                <Car size={20} className="text-[#0066B1]" />
                {brand ? `${brand} models we service` : "Models we service"}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {page.models.map((m) => (
                  <li key={m} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#0E1116]">
                    {m}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>
      )}

      {page.gallery.length > 0 && (
        <section className="w-full bg-[#F7FAFD] section-y">
          <div className="site-container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.gallery.map((g) => (
              <div key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      <HowItWorksSection />
      <WhyChooseSection items={WHY_US} images={QUALITY_IMAGES} />
      {page.faqs.length > 0 && <FaqSection items={page.faqs} />}
      <AppointmentSection defaultBrand={brand} />
      <ServiceAreasList />
    </PageShell>
  );
}
