"use client";

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  type Variants,
} from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  House,
  MapPin,
  Phone,
  Search,
  Wrench,
  X,
} from "lucide-react";
import { CONTACT, OPEN_DAYS } from "@/config/site";
import { POPULAR_AREAS, REGIONS, SERVICE_AREAS } from "@/data/service-areas";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import AreaDirectory from "./AreaDirectory";
import AreaSearchResults from "./AreaSearchResults";
import { GlobeSkeleton, MapSkeleton } from "./AreaSkeletons";

import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import CountUp from "@/components/motion/CountUp";
import { useNearIdle } from "@/components/motion/useNearIdle";
import { useScrollRefresh } from "@/components/motion/useScrollRefresh";

gsap.registerPlugin(ScrollTrigger);

// Browser-only widgets (Leaflet needs window; the globe needs WebGL).
const AreasMap = dynamic(() => import("./AreasMap"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

const DubaiGlobe = dynamic(() => import("./DubaiGlobe"), { ssr: false, loading: () => <GlobeSkeleton /> });

/* ---------------------------------------------------------
   DATA — edit regions / areas to match what you really cover
--------------------------------------------------------- */

const ALL = "All areas";
const TABS = [ALL, ...REGIONS];
const POPULAR = POPULAR_AREAS;

const PHONE = CONTACT.phone;
const EASE = [0.22, 1, 0.36, 1] as const;

const heroV: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const heroItemV: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1]";

/* ---------------------------------------------------------
   COMPONENT
--------------------------------------------------------- */

interface ServiceAreasProps {
  onBook?: (service?: string) => void;
}

/**
 * Service areas: search, map and area list. Tied to the scroll with GSAP (scrolling back plays it backwards):
 * a car drives the route from workshop to home under the search panel, the numbers and filters move in, the
 * globe slides in and the map opens like a radar circle. Only the map's frame is animated, never the map.
 */
export default function ServiceAreas({ onBook }: ServiceAreasProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    // reduced motion: the car simply waits at the customer's door
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(q("[data-route-car]"), { left: "100%", xPercent: -100 });
      gsap.set(q("[data-route-home]"), { backgroundColor: "#0066B1" });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // tied to the route itself (it sits at the very bottom of the panel): the car sets off as the route comes
      // into view and reaches the house when the route is a third of the way down the screen
      const route = q("[data-route]")[0];
      gsap
        .timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: { trigger: route, start: "top bottom", end: "top 35%", scrub: 0.5 } })
        .fromTo(q("[data-route-fill]"), { scaleX: 0 }, { scaleX: 1 }, 0)
        .fromTo(q("[data-route-car]"), { left: "0%", xPercent: 0 }, { left: "100%", xPercent: -100 }, 0)
        .fromTo(q("[data-route-home]"), { scale: 1, backgroundColor: "rgba(255,255,255,0.1)" }, { scale: 1.1, backgroundColor: "#0066B1", duration: 0.1, ease: "back.out(3)" }, 0.9);

      const stats = q("[data-stats]")[0];
      gsap
        .timeline({ scrollTrigger: { trigger: stats, start: "top 98%", end: "top 66%", scrub: 0.4 } })
        .fromTo(q("[data-stats-card]"), { y: 70, scale: 0.82, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: "power1.out" }, 0)
        .fromTo(q("[data-stat-icon]"), { rotation: -180, scale: 0 }, { rotation: 0, scale: 1, duration: 0.4, stagger: 0.1, ease: "back.out(1.7)" }, 0.3);

      const filters = q("[data-filters]")[0];
      gsap.fromTo(
        q("[data-filters] > *"),
        { x: (i) => (i ? 70 : -70), opacity: 0 },
        { x: 0, opacity: 1, ease: "power1.out", scrollTrigger: { trigger: filters, start: "top 98%", end: "top 74%", scrub: 0.4 } },
      );

      const maps = q("[data-maps]")[0];
      gsap
        .timeline({ scrollTrigger: { trigger: maps, start: "top 94%", end: "top 40%", scrub: 0.5 } })
        .fromTo(q("[data-globe]"), { x: -110, opacity: 0.1 }, { x: 0, opacity: 1, duration: 0.6, ease: "power1.out" }, 0);
    });

    // clipping the whole map on every frame is too heavy for phones
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const map = q("#areas-map")[0];
      gsap.fromTo(
        map,
        { clipPath: "circle(14% at 50% 45%)" },
        { clipPath: "circle(95% at 50% 45%)", ease: "power1.in", scrollTrigger: { trigger: map, start: "top 88%", end: "top 30%", scrub: 0.5 } },
      );
    });

    return () => mm.revert();
  }, []);

  useScrollRefresh(root);

  const mapBox = useRef<HTMLDivElement>(null);
  const mapNear = useNearIdle(mapBox, "800px");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<string>(ALL);
  const [selected, setSelected] = useState<string | null>(null);

  const [globeOk, setGlobeOk] = useState(true);
  const hideGlobe = useCallback(() => setGlobeOk(false), []);

  const list = useMemo(() => {
    const base = tab === ALL ? SERVICE_AREAS : SERVICE_AREAS.filter((a) => a.region === tab);
    const q = query.trim().toLowerCase();
    return q ? base.filter((a) => a.name.toLowerCase().includes(q)) : base;
  }, [tab, query]);

  const toggleArea = (area: string) =>
    setSelected((cur) => (cur === area ? null : area));

  /** Picking a search result: select it and bring the map into view. */
  const pickFromSearch = (area: string) => {
    setSelected(area);
    document.getElementById("areas-map")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value) setTab(ALL); // search always looks through every region
  };

  const stats = [
    {
      icon: MapPin,
      value: `${Math.floor(SERVICE_AREAS.length / 10) * 10}+`,
      label: "Areas covered",
    },
    { icon: BadgeCheck, value: "Free", label: "Vehicle inspection" },
    { icon: CalendarDays, value: `${OPEN_DAYS} days`, label: "Open every week" },
  ];

  return (
      <section
        ref={root}
        id="areas"
        className="w-full overflow-x-clip scroll-mt-32 bg-white section-y"
      >
        <div className="site-container">
          {/* ================= HERO PANEL ================= */}
          <div data-panel className="relative overflow-hidden rounded-3xl bg-[#0E1116] px-6 pb-24 pt-12 sm:px-12 sm:pt-14 lg:px-16 lg:pb-28 lg:pt-16">
            {/* the Ritz Auto Care building and recovery truck (phone number on the sign blurred),
                dimmed with a solid dark layer so the heading and search stay clear */}
            <Image
              src="/images/home/ritz-building.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 90vw, 100vw"
              className="pointer-events-none object-cover object-[50%_45%]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0E1116]/80" />

            <motion.div
              variants={heroV}
              initial="hidden"
              whileInView="show"
              viewport={REVEAL_VIEWPORT}
              className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16"
            >
              {/* heading */}
              <div>
                <motion.span
                  variants={heroItemV}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-semibold text-white"
                >
                  <MapPin size={14} />
                  Service areas
                </motion.span>

                <TextReveal className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px]">
                  Wherever you are in Dubai, we come to you.
                </TextReveal>

                <motion.p
                  variants={heroItemV}
                  className="mt-4 max-w-[500px] text-[15px] leading-relaxed text-white/75"
                >
                  Professional car repair, maintenance and roadside assistance across Dubai. Search your area to check coverage and book in a minute.
                </motion.p>
              </div>

              {/* search + popular */}
              <motion.div variants={heroItemV}>
                <label htmlFor="area-search" className="sr-only">
                  Search your area
                </label>
                <div className="flex h-14 items-center gap-3 rounded-xl bg-white px-4 shadow-[0_12px_30px_rgba(0,0,0,0.18)] ring-2 ring-transparent transition focus-within:ring-[#3FA9F5]">
                  <Search size={20} className="shrink-0 text-[#0066B1]" />
                  <input
                    id="area-search"
                    type="text"
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Search your area, e.g. Business Bay"
                    autoComplete="off"
                    className="w-full min-w-0 bg-transparent text-[15px] text-[#0E1116] outline-hidden placeholder:text-slate-400"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 ${focusRing}`}
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                {/* Live results while typing, otherwise popular areas */}
                <AnimatePresence mode="wait" initial={false}>
                  {query.trim() ? (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <AreaSearchResults
                        query={query}
                        results={list}
                        selected={selected}
                        onSelect={pickFromSearch}
                        phone={PHONE}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="popular"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="mt-5"
                    >
                    <p className="text-[13px] font-medium text-white/60">
                      Popular areas
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {POPULAR.map((area) => {
                        const active = selected === area;
                        return (
                          <motion.button
                            key={area}
                            type="button"
                            onClick={() => toggleArea(area)}
                            aria-pressed={active}
                            whileTap={{ scale: 0.95 }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                              active
                                ? "bg-white text-[#0E1116]"
                                : "bg-white/10 text-white hover:bg-white/20"
                            }`}
                          >
                            {active && <Check size={13} />}
                            {area}
                          </motion.button>
                        );
                      })}
                    </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>

            {/* route from the workshop to the customer, in the free strip above the numbers */}
            <div data-route aria-hidden dir="ltr" className="absolute inset-x-6 bottom-[4.25rem] flex items-center gap-2 text-white sm:inset-x-12 lg:inset-x-16 lg:bottom-[4.75rem]">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/80 sm:text-[12px]">
                <Wrench size={13} />
                Workshop
              </span>
              <div className="relative h-0 flex-1 border-t-2 border-dashed border-white/25">
                <span data-route-fill className="absolute inset-x-0 -top-[2px] h-[2px] origin-left bg-[#4B9DE0]" />
                {/* a real car photo drives the route, its front bumper level with the end of the blue line (GSAP moves it:
                    left 0 → 100% and back by its own width); the picture has 16.3% empty space under the wheels */}
                <span data-route-car className="absolute bottom-0 left-0 block aspect-[800/282] w-14 sm:w-[72px]">
                  <Image
                    src="/images/roadside/convertible-still.webp"
                    alt=""
                    width={800}
                    height={282}
                    sizes="72px"
                    className="relative top-[16.3%] block h-auto w-full"
                  />
                </span>
              </div>
              <span data-route-home className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white sm:text-[12px]">
                <House size={13} />
                You
              </span>
            </div>
          </div>

          {/* ================= STATS STRIP (overlaps panel) ================= */}
          <div data-stats className="relative z-10 mx-3 -mt-12 sm:mx-10 lg:mx-20">
            <ul
              data-stats-card
              className="grid grid-cols-3 divide-x divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(14,17,22,0.12)]"
            >
              {stats.map(({ icon: Icon, value, label }) => (
                <li key={label} className="flex flex-col items-center gap-2 px-2 py-4 text-center sm:flex-row sm:gap-4 sm:px-6 sm:py-5 sm:text-start">
                  <span data-stat-icon className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0066B1] text-white sm:h-12 sm:w-12">
                    <Icon size={19} />
                  </span>
                  <span className="leading-tight">
                    <span className="block font-display text-[20px] font-bold tracking-tight text-[#0E1116] sm:text-2xl">
                      <CountUp value={value} />
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-tight text-slate-500 sm:text-[14px] sm:text-slate-600">
                      {label}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= REGION TABS ================= */}
          <div data-filters className="mt-10 sm:mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter areas by region"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {TABS.map((name) => {
                const active = tab === name && !query;
                const count =
                  name === ALL ? SERVICE_AREAS.length : SERVICE_AREAS.filter((a) => a.region === name).length;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setTab(name);
                      setQuery("");
                    }}
                    aria-pressed={active}
                    className={`relative shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-[14px] font-medium transition-colors ${focusRing} ${
                      active
                        ? "border-transparent text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-[#0066B1] hover:text-[#0066B1]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="area-region-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-[#0066B1]"
                      />
                    )}
                    <span className="relative z-10">
                      {name === ALL ? ALL : name}
                      <span
                        className={`ms-2 text-[12px] ${
                          active ? "text-white/80" : "text-slate-400"
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p
              className="shrink-0 text-[13px] text-slate-500"
              aria-live="polite"
            >
              {`Showing ${list.length} of ${SERVICE_AREAS.length} areas`}
            </p>
          </div>

          {/* ================= GLOBE + MAP ================= */}
          <div
            data-maps
            className={`mt-6 grid gap-6 ${globeOk ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : ""}`}
          >
            {globeOk && (
              <div data-globe className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#0E1116] p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
                    backgroundSize: "22px 22px",
                  }}
                />
                <ErrorBoundary name="DubaiGlobe" fallback={null}>
                  <DubaiGlobe onUnavailable={hideGlobe} />
                </ErrorBoundary>
              </div>
            )}

            <div ref={mapBox} id="areas-map" className="relative h-[420px] scroll-mt-32 overflow-hidden rounded-2xl border border-slate-200 shadow-[0_20px_50px_rgba(14,17,22,0.10)] sm:h-[520px]">
              {list.length > 0 ? (
                <>
                  {/* Leaflet + its map tiles load only when the visitor scrolls near the map */}
                  {mapNear ? <AreasMap areas={list} selected={selected} onSelect={toggleArea} /> : <MapSkeleton />}
                  {/* touch screens: one finger scrolls the page, so explain how to move the map */}
                  <p className="pointer-events-none absolute bottom-7 left-1/2 z-[500] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0E1116]/85 px-3 py-1.5 text-[11px] font-medium text-white [@media(hover:hover)]:hidden">
                    Use two fingers to move the map
                  </p>
                </>
              ) : (
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center">
                    <p className="text-[15px] font-semibold text-[#0E1116]">
                      No area matches “{query}”
                    </p>
                    <p className="mt-1 text-[14px] text-slate-600">
                      We may still reach you. Call us and we will confirm availability for your location.
                    </p>
                    <a
                      href={`tel:${PHONE}`}
                      className={`mt-4 inline-flex h-11 items-center gap-2 rounded-md bg-[#0066B1] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#004C85] ${focusRing}`}
                    >
                      <Phone size={16} />
                      Call <span dir="ltr">{PHONE}</span>
                    </a>
                  </div>
              )}
            </div>
          </div>

          {/* ================= AREAS BY REGION (click = zoom map) ================= */}
          <AreaDirectory
            areas={list}
            selected={selected}
            onSelect={toggleArea}
            searching={!!query.trim()}
            onBook={onBook}
          />

          {/* ================= FLOATING BOOKING BAR ================= */}
          {/* z above the floating WhatsApp/Call buttons (9990), below the header (9999) and popups */}
          <div className="pointer-events-none sticky bottom-4 z-[9995] mt-6 flex justify-center">
            <AnimatePresence>
              {selected && (
                <motion.div
                  key="booking-bar"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 24, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="pointer-events-auto flex w-full max-w-[720px] flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 pl-5 shadow-[0_20px_50px_rgba(14,17,22,0.22)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF4FC] text-[#0066B1]">
                      <Check size={20} />
                    </span>
                    <p className="text-[14px] leading-snug text-slate-600">
                      <span className="block font-semibold text-[#0E1116]">
                        We serve {selected}
                      </span>
                      Book a technician to your location.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onBook?.(`Service in ${selected}`)}
                      className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#0066B1] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#004C85] sm:flex-none ${focusRing}`}
                    >
                      Book now
                      <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Clear selected area"
                      className={`flex h-11 w-11 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 ${focusRing}`}
                    >
                      <X size={18} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
  );
}
