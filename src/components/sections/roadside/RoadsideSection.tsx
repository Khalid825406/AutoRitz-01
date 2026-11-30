"use client";

import { motion, type Variants } from "motion/react";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  ThumbsUp,
  Truck,
  Wrench,
} from "lucide-react";

import SafeImage from "@/components/ui/SafeImage";
import { CONTACT, whatsappLink } from "@/config/site";

import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
interface RoadsideSectionProps {
  onBook: (service?: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const HIGHLIGHTS = [
  { icon: ShieldCheck, label: "Professional Support" },
  { icon: Wrench, label: "Expert Assistance" },
  { icon: ThumbsUp, label: "Reliable Solutions" },
  { icon: MapPin, label: "All Across Dubai" },
];

export default function RoadsideSection({ onBook }: RoadsideSectionProps) {
  const wa = whatsappLink();

  return (
      <section id="support" className="w-full scroll-mt-32 bg-[#F7FAFD] section-y">
        <div className="site-container">
          {/* ================= BANNER ================= */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            className="relative isolate overflow-hidden rounded-3xl bg-[#07090C] shadow-[0_30px_60px_-20px_rgba(14,17,22,0.5)]"
          >
            {/* background photo (optional) + overlays */}
            <SafeImage
              src="/images/roadside/hero.webp"
              alt=""
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="-z-20 object-cover opacity-40"
              fallback={null}
            />
            <div className="absolute inset-0 -z-10 bg-[#0E1116]/85" />

            <div className="grid gap-6 p-5 sm:gap-10 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:p-14">
              {/* left */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#4B9DE0]/40 bg-[#0563B4]/20 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7cc0f5] sm:px-3.5 sm:text-[11px] sm:tracking-[0.18em]">
                  <Truck size={14} />
                  Roadside assistance
                </span>
                <TextReveal className="mt-4 text-[28px] font-bold leading-[1.1] tracking-tight text-white sm:mt-6 sm:text-4xl lg:text-5xl">
                  Reliable Help,
                  <span className="block text-[#4B9DE0]">Wherever You Are.</span>
                </TextReveal>
                <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-[#D9DEE5]/85 sm:mt-5 sm:text-[14px]">
                  Unexpected vehicle trouble can happen anytime. Get professional roadside assistance for battery failures, flat tyres, fuel emergencies and more, so you can get back on the road with confidence.
                </p>

                <ul className="mt-5 grid max-w-xl grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3">
                  {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-[12.5px] font-semibold leading-snug text-white sm:flex-row sm:items-center sm:gap-3 sm:px-4 sm:py-3.5 sm:text-sm"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0563B4] text-white">
                        <Icon size={17} />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* right — help card */}
              <div className="self-center rounded-2xl border border-white/15 bg-white/[0.06] p-5 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4B9DE0]">
                  Always ready to assist
                </p>
                <h3 className="mt-2 text-[22px] font-bold leading-tight text-white sm:mt-3 sm:text-3xl">
                  Need help <span className="block text-[#4B9DE0]">right now?</span>
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#D9DEE5]/80">
                  Your journey matters to us. Reach our team directly and get roadside support when unexpected situations arise.
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:mt-7">
                  <a
                    href={`tel:${CONTACT.phone}`}
                    className="group inline-flex h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#0563B4] text-sm font-semibold text-white transition-colors hover:bg-[#033f73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Phone size={16} />
                    Get Roadside Help
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  {wa ? (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-white/25 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <MessageCircle size={16} />
                      WhatsApp Us
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onBook("Roadside Support")}
                      className="inline-flex h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-white/25 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <MessageCircle size={16} />
                      Request a Callback
                    </button>
                  )}
                </div>

                <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-[#D9DEE5]/70">
                  <ShieldCheck size={14} className="text-[#4B9DE0]" />
                  Dedicated support for your roadside needs
                </p>
              </div>
            </div>
          </motion.div>

          {/* the four service cards live on /roadside-support/ — homepage keeps just the banner */}
          <div className="mt-4 flex justify-end">
            <a
              href="/roadside-support/"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0563B4] hover:text-[#033f73]"
            >
              Battery, jump start, flat tyre &amp; fuel delivery
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>
  );
}
