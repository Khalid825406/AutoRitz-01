
"use client";

import Image from "next/image";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

import { Facebook, Instagram, TikTok, Youtube } from "@/components/icons/social";
import { SITE_CONTACT, SOCIAL_LINKS, waLink } from "@/config/site";

import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
/** Quick links — every entry is a page that exists (same set as the original footer). */
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us/" },
  { name: "Our Services", href: "/service/" },
  { name: "Brands", href: "/brands/" },
  { name: "Service Areas", href: "/service-areas/" },
  { name: "Our Work", href: "/our-work-gallery/" },
  { name: "Customer Reviews", href: "/customer-reviews/" },
  { name: "Blog", href: "/blog/" },
  { name: "Careers", href: "/careers/" },
  { name: "Contact Us", href: "/contact-us/" },
];

const services = [
  { name: "Roadside Support", href: "/roadside-support/" },
  { name: "Car Battery Change", href: "/service/car-battery-replacement/" },
  { name: "Buy Car Batteries", href: "/buy-car-batteries/" },
  { name: "Buy Car Tires", href: "/buy-car-tires/" },
  { name: "Service Contract", href: "/service-contract/" },
  { name: "Free Vehicle Inspection", href: "/complimentary-vehicle-inspection/" },
  { name: "Auto Spare Parts", href: "/service/auto-spare-parts-trading/" },
];

const SOCIAL_ICONS = { Facebook, Instagram, TikTok, YouTube: Youtube } as const;

/** Workshop photos from /our-work-gallery/ shown in the footer gallery. */
const FOOTER_GALLERY = ["work-01", "work-05", "work-09", "work-13", "work-15", "work-26", "work-42", "work-85", "work-88", "work-97", "work-112", "work-144"].map((n) => `/images/pages/our-work-gallery/${n}.webp`);

/** Google map of the workshop (same place as the Contact page; no API key needed). */
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(SITE_CONTACT.mapQuery)}&output=embed`;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0A0C10] text-white">

      {/* Background Effects */}

      {/* Top CTA */}
      <motion.div className="site-container relative pt-16 lg:pt-20" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={REVEAL_VIEWPORT} transition={{ duration: 0.7 }}>
        <div className="relative overflow-hidden rounded-2xl border border-[#8C95A1]/30 bg-[#151A22] p-7 sm:p-10 lg:p-12">

          <div className="pointer-events-none absolute -right-10 -top-28 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-20 h-56 w-56 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#70B7F4]">
                <span className="h-2 w-2 rounded-full bg-[#70B7F4]" />
                Your Car Deserves The Best
              </span>

              <TextReveal className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Ready to Give Your Car
                <span className="block text-[#70B7F4]">
                  The Care It Deserves?
                </span>
              </TextReveal>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[#BCC3CC]">
                Experience professional automotive care with quality service, expert attention and reliable results.
              </p>
            </div>

            <Link
              href="/contact-us/"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#0066B1] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#004C85]"
            >
              Book An Appointment
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Main Footer */}
      <motion.div className="site-container relative pb-12 pt-16 lg:pt-20" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={REVEAL_VIEWPORT} transition={{ duration: 0.7 }}>

        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-y-12 border-b border-white/10 pb-14 sm:gap-x-10 lg:grid-cols-[1.25fr_0.8fr_1fr_1.15fr_1.1fr] lg:gap-8 xl:gap-10">

          {/* BRAND */}
          <div className="col-span-2 lg:col-span-1">

            <Link href="/" className="inline-flex items-center">
              <BrandLogo size="lg" tone="dark" />
            </Link>

            <p className="mt-6 max-w-sm text-[13px] leading-7 text-[#A3ABB6]">
              Ritz Auto Care LLC is committed to delivering dependable automotive solutions with professional service and attention to every detail.
            </p>

            {/* small map of the workshop */}
            <div className="relative mt-6 h-[150px] max-w-sm overflow-hidden rounded-lg bg-white/5 ring-1 ring-white/10">
              <iframe
                title="Ritz Auto Care workshop on Google Maps"
                src={MAP_SRC}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={SITE_CONTACT.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-white px-2.5 py-1.5 text-[12px] font-semibold text-[#0066B1] transition-colors hover:bg-[#EAF4FC]"
              >
                Maps
                <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => {
                const Icon = SOCIAL_ICONS[s.name];
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#9EB5CA] transition-all duration-300 hover:border-[#0066B1] hover:bg-[#0066B1] hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="min-w-0">
            <h3 className="mb-5 text-xs sm:mb-7 font-bold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>

            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 py-1.5 text-[13px] text-[#A3ABB6] transition-colors hover:text-[#70B7F4]"
                  >
                    <ChevronRight
                      size={13}
                      className="shrink-0 text-[#0066B1] transition-transform group-hover:translate-x-1"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div className="min-w-0">
            <h3 className="mb-5 text-xs sm:mb-7 font-bold uppercase tracking-[0.16em] text-white">
              Our Services
            </h3>

            <ul className="space-y-1.5">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="group flex items-center gap-2 py-1.5 text-[13px] text-[#A3ABB6] transition-colors hover:text-[#70B7F4]"
                  >
                    <ChevronRight
                      size={13}
                      className="shrink-0 text-[#0066B1] transition-transform group-hover:translate-x-1"
                    />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066B1]/15 text-[#70B7F4]">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#70B7F4]">
                    Our Location
                  </p>
                  <a
                    href={SITE_CONTACT.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] leading-6 text-[#A3ABB6] transition-colors hover:text-white"
                  >
                    {SITE_CONTACT.address}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066B1]/15 text-[#70B7F4]">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#70B7F4]">
                    Phone Number
                  </p>
                  <a
                    href={`tel:${SITE_CONTACT.phone}`}
                    className="text-[13px] text-[#A3ABB6] transition-colors hover:text-white"
                  >
                    Toll Free <span dir="ltr">{SITE_CONTACT.phone}</span>
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066B1]/15 text-[#70B7F4]">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#70B7F4]">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${SITE_CONTACT.email}`}
                    className="text-[13px] text-[#A3ABB6] transition-colors hover:text-white"
                  >
                    {SITE_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066B1]/15 text-[#70B7F4]">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#70B7F4]">
                    WhatsApp
                  </p>
                  <a
                    href={waLink(SITE_CONTACT.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-[#A3ABB6] transition-colors hover:text-white"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* GALLERY */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white sm:mb-7">Gallery</h3>
            <ul className="grid max-w-sm grid-cols-4 gap-1.5">
              {FOOTER_GALLERY.map((src, i) => (
                <li key={src}>
                  <Link
                    href="/our-work-gallery/"
                    aria-label={`Workshop photo ${i + 1}, open the gallery`}
                    className="group relative block aspect-square overflow-hidden rounded-md bg-white/5 ring-1 ring-white/10 transition-colors hover:ring-[#70B7F4]"
                  >
                    <Image src={src} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/our-work-gallery/" className="group mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-[#70B7F4] transition-colors hover:text-white">
              View all photos
              <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] text-[#8C95A1]">
            © {new Date().getFullYear()} Ritz Auto Care LLC. All Rights Reserved.
          </p>

          <div className="flex items-center gap-5 text-[11px] text-[#8C95A1]">
            <Link href="/contact-us/" className="transition-colors hover:text-white">
              Contact Us
            </Link>
            <Link href="/careers/" className="transition-colors hover:text-white">
              Careers
            </Link>
          </div>
        </div>

      </motion.div>
    </footer>
  );
}
