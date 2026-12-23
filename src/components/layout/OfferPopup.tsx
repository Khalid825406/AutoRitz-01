"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Mail, Phone, User, X } from "lucide-react";

import { SITE_CONTACT } from "@/config/site";

/** Set after a visitor claims the offer, so it never shows again on that browser. */
const CLAIMED_KEY = "ritz-offer-50-claimed";
const DELAY_MS = 1500;

const EASE = [0.22, 1, 0.36, 1] as const;

const field =
  "h-9 w-full rounded-md border border-white/15 bg-white/[0.06] pl-8 pr-3 text-[13px] text-white outline-hidden transition placeholder:text-white/50 focus:border-[#0066B1] focus:bg-white/[0.09] focus:ring-2 focus:ring-[#0066B1]/40";
const fieldIcon = "pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-white/55";

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null; // private mode / blocked storage
  }
}

/**
 * "50% OFF" offer popup: dark card, big offer headline, name + phone (+ optional email) and one blue button.
 * Opens shortly after every page load until the visitor claims it. Sends the details to POST /api/appointments
 * (same place as the appointment form) with service "50% Off Offer".
 */
export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  // open on every page load / refresh (not on in-site navigation), but never again after a claim
  useEffect(() => {
    if (storage()?.getItem(CLAIMED_KEY)) return;
    const t = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  // Esc closes, page behind does not scroll
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const p = phone.trim();
    const m = email.trim();
    const digits = p.replace(/\D/g, "");
    if (n.length < 2) return setError("Please enter your name.");
    if (!/^\+?[0-9\s\-()]+$/.test(p) || digits.length < 8 || digits.length > 15)
      return setError("Please enter a valid phone number.");
    if (m && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) return setError("Please enter a valid email, or leave it empty.");

    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: n,
          phone: p,
          service: "50% Off Offer",
          message: ["Claimed the 50% off offer from the website popup.", m && `Email: ${m}`].filter(Boolean).join("\n"),
          source: window.location.pathname,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Something went wrong. Please try again.");
      }
      storage()?.setItem(CLAIMED_KEY, "1");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("idle");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="offer"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#05070A]/75 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="offer-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-[300px] overflow-y-auto rounded-xl border border-white/10 bg-[#0E1116] px-4 pb-4 pt-5 text-center text-white sm:max-w-[320px] sm:px-5"
          >
            {/* thin blue line on top */}
            <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-[#0066B1]" />

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close offer"
              className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={14} />
            </button>

            {state === "done" ? (
              <div className="py-4">
                <CheckCircle2 size={36} className="mx-auto text-[#0066B1]" />
                <h2 className="mt-3 font-display text-xl font-bold uppercase">Offer claimed!</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">
                  Thank you, {name.trim()}. Our team will call you shortly on <span dir="ltr">{phone.trim()}</span>.
                </p>
                <a
                  href={`tel:${SITE_CONTACT.phone}`}
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#0066B1] text-[12.5px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#004C85]"
                >
                  <Phone size={16} />
                  Call toll-free {SITE_CONTACT.phone}
                </a>
              </div>
            ) : (
              <>
                <p className="flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4B9DE0]">
                  <span aria-hidden className="h-px w-4 bg-[#4B9DE0]" />
                  Limited-time offer
                </p>

                <h2 id="offer-title" className="mt-2 font-display font-bold uppercase leading-[0.95]">
                  <span className="block text-[20px] sm:text-[22px]">Get</span>
                  <span className="block text-[48px] tracking-tight text-[#0066B1] sm:text-[54px]">50% Off</span>
                  <span className="mt-0.5 block text-[17px] sm:text-[18px]">For your car</span>
                </h2>

                <p className="mx-auto mt-2 max-w-[250px] text-[12px] leading-snug text-white/75">
                  Enter your details to claim the offer at <span className="font-semibold text-white">Ritz Auto Care</span>.
                </p>

                <form onSubmit={submit} noValidate className="mt-3.5 space-y-2 text-start">
                  <label className="relative block">
                    <span className="sr-only">Your name</span>
                    <User size={14} className={fieldIcon} />
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={80}
                      className={field}
                    />
                  </label>
                  <label className="relative block">
                    <span className="sr-only">Phone number</span>
                    <Phone size={14} className={fieldIcon} />
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="Your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      maxLength={30}
                      dir="ltr"
                      className={field}
                    />
                  </label>
                  <label className="relative block">
                    <span className="sr-only">Email (optional)</span>
                    <Mail size={14} className={fieldIcon} />
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="Your email (optional)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      maxLength={120}
                      dir="ltr"
                      className={field}
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-[11.5px] font-medium text-[#FF6B6B]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="!mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#0066B1] text-[12.5px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#004C85] disabled:opacity-70"
                  >
                    {state === "sending" && <Loader2 size={14} className="animate-spin" />}
                    {state === "sending" ? "Sending..." : "Claim my 50% off"}
                  </button>
                </form>

                <p className="mt-2.5 text-[10px] leading-snug text-white/55">
                  We&apos;ll only use your details to contact you about this offer and your car service.
                </p>
                <p className="mt-0.5 text-[9.5px] text-white/45">*Terms &amp; conditions apply.</p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
