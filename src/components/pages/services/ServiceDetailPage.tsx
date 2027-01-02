"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { ArrowUpRight, Camera, Check, ChevronRight, Home, MessageCircle, Phone } from "lucide-react";

import PageShell from "@/components/layout/PageShell";
import AppointmentSection from "@/components/page/AppointmentSection";
import FaqSection from "@/components/page/FaqSection";
import HowItWorksSection from "@/components/page/HowItWorksSection";
import PageHero from "@/components/page/PageHero";
import TrustedBrandsSection from "@/components/page/TrustedBrandsSection";
import WhyChooseSection from "@/components/page/WhyChooseSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE_CONTACT, waLink } from "@/config/site";
import { QUALITY_IMAGES, WHY_US } from "@/data/pages/common";
import type { ServiceDetail } from "@/data/pages/services";
import { DEFAULT_SERVICE_ICON, SERVICE_ICONS } from "./serviceIcons";

import TextReveal from "@/components/motion/TextReveal";
import RevealImage from "@/components/motion/RevealImage";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const heroStagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

interface ServiceDetailPageProps {
  slug: string;
  title: string;
  detail: ServiceDetail;
}

/** Template for every /service/<slug>/ page (structure taken from the original service pages). */
export default function ServiceDetailPage({ slug, title, detail }: ServiceDetailPageProps) {
  const Icon = SERVICE_ICONS[slug] ?? DEFAULT_SERVICE_ICON;
  const { process, features, faqs } = detail;

  return (
    <PageShell>
      {/* ================= HERO =================
          With detail.heroImage: full-width photo hero like Roadside Support (photo behind one solid dark layer, no
          gradient, text on top on every screen size). Without it: the plain dark PageHero. */}
      {detail.heroImage ? (
        <section className="relative isolate flex min-h-[480px] w-full items-start overflow-hidden bg-[#0E1116] sm:min-h-[500px] lg:aspect-[5/2] lg:max-h-[640px] lg:min-h-0 lg:items-center">
          <div className="absolute inset-0 -z-20">
            <Image
              src={detail.heroImage.src}
              alt={detail.heroImage.alt}
              fill
              priority
              sizes="100vw"
              style={
                {
                  "--focus-m": detail.heroImage.mobileFocus ?? "center",
                  "--focus-d": detail.heroImage.desktopFocus ?? "center",
                } as React.CSSProperties
              }
              className="object-cover object-[var(--focus-m)] lg:object-[var(--focus-d)]"
            />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[#0E1116]/50 lg:bg-[#0E1116]/55" />
          <div className="site-container pt-8 sm:pt-12 lg:py-0">
            <motion.div variants={heroStagger} initial="hidden" animate="show" className="flex max-w-2xl flex-col items-start text-left lg:mx-auto lg:max-w-3xl lg:items-center lg:text-center">
              <motion.nav variants={fadeUp} aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/70 lg:justify-center">
                  <li>
                    <Link href="/" className="inline-flex items-center gap-1 py-1.5 transition-colors hover:text-white">
                      <Home size={13} />
                      Home
                    </Link>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ChevronRight size={13} className="text-white/35 rtl:-scale-x-100" />
                    <Link href="/service/" className="py-1.5 transition-colors hover:text-white">
                      Services
                    </Link>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ChevronRight size={13} className="text-white/35 rtl:-scale-x-100" />
                    <span aria-current="page" className="font-medium text-white">
                      {title}
                    </span>
                  </li>
                </ol>
              </motion.nav>

              <motion.span
                variants={fadeUp}
                className="mt-3 hidden w-fit items-center gap-2 rounded-full border border-[#4B9DE0]/40 bg-[#4B9DE0]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7cc0f5] sm:mt-5 sm:inline-flex"
              >
                <Icon size={13} />
                Our services
              </motion.span>

              <motion.h1 variants={fadeUp} className="mt-3 text-[30px] font-bold leading-[1.1] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[56px]">
                {title}
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 sm:mt-4 sm:text-lg">
                Get a Free Pick up &amp; Drop off, Car Wash &amp; 360 Degree Inspection
              </motion.p>
            </motion.div>
          </div>
        </section>
      ) : (
      <PageHero
        breadcrumbs={[{ label: "Services", href: "/service/" }, { label: title }]}
        eyebrow="Our services"
        title={title}
        description="Get a Free Pick up & Drop off, Car Wash & 360 Degree Inspection"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={waLink(SITE_CONTACT.whatsapp, `Hi Ritz Auto Care, I'd like to book: ${title}.`)}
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
      )}

      {/* ================= PROCESS ================= */}
      <section className="w-full bg-white section-y">
        <div className="site-container">
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={REVEAL_VIEWPORT}>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0066B1] text-white shadow-[0_10px_20px_-8px_rgba(23,102,174,0.6)]">
                <Icon size={26} />
              </span>
              <TextReveal className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#0E1116] sm:text-4xl">{process.title}</TextReveal>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-600">{process.intro}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-[0_30px_60px_-28px_rgba(14,17,22,0.45)]"
            >
              <RevealImage src={process.image} alt={process.title} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </motion.div>
          </div>

          <motion.ol
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
            className="mt-10 sm:mt-14 grid gap-5 md:grid-cols-3"
          >
            {process.steps.map((st, i) => (
              <motion.li
                key={st.title}
                variants={fadeUp}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(14,17,22,0.3)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#151A22]">
                  {st.image ? (
                    <RevealImage
                      src={st.image}
                      alt={st.title}
                      fill
                      sizes="(min-width: 768px) 30vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-white/30">
                      <Check size={64} strokeWidth={1.4} />
                    </span>
                  )}
                  <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0E1116] shadow-md">
                    {i + 1}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#0E1116]">{st.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{st.text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="w-full bg-[#F7FAFD] section-y">
        <div className="site-container grid gap-8 sm:gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_30px_60px_-28px_rgba(14,17,22,0.45)]"
          >
            <RevealImage src={features.image} alt={features.title} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
          </motion.div>

          <div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={REVEAL_VIEWPORT}>
              <SectionHeading align="left" eyebrow="What you get" icon={Check} title={features.title} description={features.intro} />
            </motion.div>
            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={REVEAL_VIEWPORT}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
              className="mt-8 grid gap-3 sm:grid-cols-2"
            >
              {features.items.map((f) => (
                <motion.li key={f.title} variants={fadeUp} className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0066B1] text-white">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-[#0E1116]">{f.title}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-slate-600">{f.text}</span>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
            <a
              href="https://www.instagram.com/ritzautocare/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-[#0E1116] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0066B1]"
            >
              <Camera size={16} />
              Check Our Instagram Portfolio
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      <HowItWorksSection />
      <WhyChooseSection items={WHY_US} images={QUALITY_IMAGES} />
      <TrustedBrandsSection />
      <FaqSection items={faqs} />
      <AppointmentSection defaultService={detail.appointmentService} />
    </PageShell>
  );
}
