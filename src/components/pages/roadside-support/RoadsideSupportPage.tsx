"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import {
  ArrowUpRight,
  BatteryCharging,
  ChevronRight,
  CircleDot,
  Clock3,
  Fuel,
  Home,
  KeyRound,
  MapPinned,
  Mountain,
  Truck,
  type LucideIcon,
} from "lucide-react";

import PageShell from "@/components/layout/PageShell";
import AppointmentSection from "@/components/page/AppointmentSection";
import FaqSection from "@/components/page/FaqSection";
import WhyChooseSection from "@/components/page/WhyChooseSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE_CONTACT, waLink } from "@/config/site";
import { QUALITY_IMAGES } from "@/data/pages/common";
import { FAQS, HIGHLIGHTS, ROADSIDE_SERVICES, WHY_US } from "@/data/pages/roadside-support";

import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const heroStagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

const HIGHLIGHT_ICONS: LucideIcon[] = [Truck, MapPinned, Clock3];
const SERVICE_ICONS: Record<(typeof ROADSIDE_SERVICES)[number], LucideIcon> = {
  "Car Towing": Truck,
  "Jump Start": BatteryCharging,
  "Fuel Delivery": Fuel,
  "Tyre Change": CircleDot,
  "Car Lockout": KeyRound,
  "Off-Road Recovery": Mountain,
};

/** Photo + one-line description for each "Expert Roadside Assistance" card (photos already on the site). */
const SERVICE_CARDS: Record<(typeof ROADSIDE_SERVICES)[number], { image: string; focus: string; text: string }> = {
  "Car Towing": {
    image: "/images/pages/landing/car-recovery-tow-truck.webp",
    focus: "50% 55%",
    text: "Flatbed towing to our workshop or any address in Dubai.",
  },
  "Jump Start": {
    image: "/images/roadside/workshop/jump-start-booster.webp",
    focus: "40% 50%",
    text: "Flat battery? We bring a booster and get your engine running.",
  },
  "Fuel Delivery": {
    image: "/images/roadside/workshop/fuel-delivery-can.webp",
    focus: "50% 50%",
    text: "Ran out of fuel? We bring enough to get you to the next station.",
  },
  "Tyre Change": {
    image: "/images/roadside/workshop/flat-tyre.webp",
    focus: "50% 70%",
    text: "Flat or punctured tyre swapped for your spare on the spot.",
  },
  "Car Lockout": {
    image: "/images/pages/landing/car-key-handover.webp",
    focus: "50% 45%",
    text: "Keys locked inside? We help you get back into your car.",
  },
  "Off-Road Recovery": {
    image: "/images/pages/landing/bmw-recovery-service-dubai.webp",
    focus: "50% 50%",
    text: "Stuck or broken down off the main road? We recover your car.",
  },
};

export default function RoadsideSupportPage() {
  return (
    <PageShell>
      {/* ================= HERO =================
          Full-width banner: the photo (tow truck + workshop) covers the whole width under one solid dark layer
          (no gradient). The text is centred over the open sky between the car (left) and the truck (right),
          so it never sits on top of the busy parts of the photo. From lg up the banner is a wide strip (13:5, at most
          640px tall); only empty sky is trimmed from the top and a little road from the bottom, so the car, tools, truck and
          sign stay in full. Below lg the text stays on top of the photo too; a phone is too narrow to show the whole wide photo behind it,
          so the photo is pushed to its right side (tow truck + "Ritz Auto Care LLC" sign) and the text sits top-left in a
          narrow column, clear of the sign (top right) and the truck (bottom). */}
      <section className="relative isolate flex min-h-[440px] w-full items-start sm:min-h-[500px] overflow-hidden bg-[#0E1116] lg:aspect-[13/5] lg:max-h-[640px] lg:min-h-0 lg:items-center">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/pages/roadside-support/hero-bg.webp"
            alt="Ritz Auto Care roadside support truck outside the workshop in Dubai Investment Park"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[97%_center] sm:object-[95%_center] lg:object-[50%_80%]"
          />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#0E1116]/50 lg:bg-[#0E1116]/55" />
        <div className="site-container pt-8 sm:pt-12 lg:py-0">
            <motion.div variants={heroStagger} initial="hidden" animate="show" className="flex max-w-[62%] flex-col items-start text-left sm:max-w-[55%] lg:mx-auto lg:max-w-2xl lg:items-center lg:text-center">
              <motion.nav variants={fadeUp} aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center justify-start gap-1.5 lg:justify-center text-[13px] text-white/70">
                  <li>
                    <Link href="/" className="inline-flex items-center gap-1 py-1.5 transition-colors hover:text-white">
                      <Home size={13} />
                      Home
                    </Link>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ChevronRight size={13} className="text-white/35 rtl:-scale-x-100" />
                    <span aria-current="page" className="font-medium text-white">
                      Roadside Support
                    </span>
                  </li>
                </ol>
              </motion.nav>

              <motion.span
                variants={fadeUp}
                className="mt-3 hidden w-fit items-center sm:mt-5 sm:inline-flex gap-2 rounded-full border border-[#4B9DE0]/40 bg-[#4B9DE0]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7cc0f5]"
              >
                <Truck size={13} />
                Roadside assistance in Dubai
              </motion.span>

              <motion.h1 variants={fadeUp} className="mt-3 text-[30px] font-bold leading-[1.1] sm:mt-5 tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Roadside Support
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-3 max-w-lg text-sm sm:mt-4 leading-relaxed text-white/90 sm:text-lg">
                Towing, jump start, fuel delivery, tyre change, car lockout and off-road recovery, anywhere in Dubai.
              </motion.p>

            </motion.div>
        </div>
      </section>

      {/* highlights: a clean white strip under the banner */}
      <section className="w-full bg-white pt-6 sm:pt-8">
        <div className="site-container">
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            variants={heroStagger}
            className="mt-4 grid gap-4 sm:mt-6 md:grid-cols-3"
          >
            {HIGHLIGHTS.map((h, i) => {
              const Icon = HIGHLIGHT_ICONS[i];
              return (
                <motion.li key={h.title} variants={fadeUp} className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#0066B1]">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[16px] font-semibold text-[#0E1116]">{h.title}</h2>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{h.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>

      {/* ================= EXPERT ROADSIDE ASSISTANCE ================= */}
      <section className="w-full bg-white section-y">
        <div className="site-container">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={REVEAL_VIEWPORT}>
            <SectionHeading
              eyebrow="What we offer"
              icon={Truck}
              title="Expert Roadside"
              highlight="Assistance."
              description="Pick a service and book it instantly on WhatsApp."
            />
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="mt-10 sm:mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {ROADSIDE_SERVICES.map((name, i) => {
              const Icon = SERVICE_ICONS[name];
              const card = SERVICE_CARDS[name];
              return (
                <motion.li
                  key={name}
                  variants={fadeUp}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-[#0066B1]/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={card.image}
                      alt={`${name} by Ritz Auto Care in Dubai`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      style={{ objectPosition: card.focus }}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#0E1116]/75 px-3 py-1 text-xs font-semibold tabular-nums text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="relative flex flex-1 flex-col px-6 pb-6 pt-9">
                    <span className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-[#0066B1] text-white">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <h3 className="text-xl font-semibold text-[#0E1116]">{name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{card.text}</p>
                    <a
                      href={waLink(SITE_CONTACT.whatsapp, `Hi Ritz Auto Care, I need ${name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-semibold text-[#0066B1] transition-colors hover:text-[#004C85]"
                    >
                      Book on WhatsApp
                      <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>

      <WhyChooseSection
        items={WHY_US}
        images={QUALITY_IMAGES}
      />

      <FaqSection items={FAQS} />

      <AppointmentSection />
    </PageShell>
  );
}
