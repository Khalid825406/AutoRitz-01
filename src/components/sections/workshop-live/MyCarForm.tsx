"use client";

import { useState, type FormEvent } from "react";
import { CarFront, Loader2, X } from "lucide-react";

import type { MyCarState } from "./useMyCarLive";

interface MyCarFormProps {
  state: MyCarState;
  onStart: (plate: string, phone: string) => void;
  onStop: () => void;
}

/**
 * "See your own car" card next to the camera monitor: plate number + the mobile number given at the workshop.
 * Both must match a car in the workshop, so only its owner can watch it.
 */
export default function MyCarForm({ state, onStart, onStop }: MyCarFormProps) {
  const [plate, setPlate] = useState("");
  const [phone, setPhone] = useState("");
  const loading = state.status === "loading";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!plate.trim() || !phone.trim() || loading) return;
    onStart(plate.trim(), phone.trim());
  };

  if (state.status === "tracking") {
    return (
      <div className="rounded-xl border border-[#0066B1]/50 bg-[#0066B1]/15 px-3.5 py-3 sm:px-4 sm:py-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7cc0f5]">Your car</p>
            <p className="mt-0.5 truncate font-mono text-base font-bold tracking-wider text-white">{state.plate}</p>
          </div>
          <button
            type="button"
            onClick={onStop}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-white/20 px-2.5 text-[12px] font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={14} />
            Stop
          </button>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-white/70 sm:text-[13px]">
          {state.camera
            ? `A camera sees your car now: ${state.camera.area}. The screen follows your car to the next camera.`
            : "Your car is in our workshop but not in front of a camera right now. The screen switches on by itself when a camera sees it."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3.5 sm:px-4 sm:py-4">
      <p className="flex items-center gap-2 text-[14px] font-semibold text-white">
        <CarFront size={16} className="text-[#7cc0f5]" />
        See your own car live
      </p>
      <p className="mt-1 text-[12px] leading-relaxed text-white/60 sm:text-[13px]">
        Enter your plate number and the mobile number you gave us.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <label className="block">
          <span className="sr-only">Plate number</span>
          <input
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            placeholder="Plate no. e.g. DXB A 12345"
            autoComplete="off"
            autoCapitalize="characters"
            maxLength={20}
            className="h-11 w-full rounded-lg border border-white/15 bg-[#0E1116] px-3 font-mono text-[14px] uppercase tracking-wider text-white placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-white/40 focus:border-[#0066B1] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="sr-only">Mobile number</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile e.g. 050 123 4567"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            className="h-11 w-full rounded-lg border border-white/15 bg-[#0E1116] px-3 text-[14px] text-white placeholder:text-white/40 focus:border-[#0066B1] focus:outline-none"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={loading || !plate.trim() || !phone.trim()}
        className="mt-2.5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0066B1] text-[14px] font-semibold text-white transition-colors hover:bg-[#004C85] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <CarFront size={16} />}
        {loading ? "Finding your car…" : "Show my car"}
      </button>
      {state.status === "error" && (
        <p role="alert" className="mt-2 text-[12px] leading-relaxed text-[#FF8A85] sm:text-[13px]">
          {state.message}
        </p>
      )}
    </form>
  );
}
