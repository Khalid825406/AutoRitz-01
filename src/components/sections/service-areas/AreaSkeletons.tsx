import { MapPin } from "lucide-react";

/** Placeholder shown while the Leaflet map and its tiles load: map-like blocks, a few pins and a label. */
export function MapSkeleton() {
  return (
    <div className="skeleton relative h-full w-full overflow-hidden rounded-2xl" role="status" aria-label="Loading map">
      {/* rough "roads" and "blocks" so it reads as a map */}
      <span aria-hidden className="absolute left-[8%] top-[14%] h-[22%] w-[30%] rounded-lg bg-white/50" />
      <span aria-hidden className="absolute right-[10%] top-[10%] h-[30%] w-[26%] rounded-lg bg-white/50" />
      <span aria-hidden className="absolute bottom-[12%] left-[14%] h-[26%] w-[34%] rounded-lg bg-white/50" />
      <span aria-hidden className="absolute bottom-[18%] right-[16%] h-[20%] w-[22%] rounded-lg bg-white/50" />
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 bg-white/70" />
      <span aria-hidden className="absolute inset-y-0 left-[46%] w-2 bg-white/70" />
      {[
        "left-[24%] top-[30%]",
        "left-[60%] top-[24%]",
        "left-[38%] top-[62%]",
        "left-[72%] top-[58%]",
      ].map((pos) => (
        <MapPin key={pos} aria-hidden size={22} className={`absolute ${pos} text-[#0066B1]/40`} />
      ))}
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-slate-500 shadow-sm">
        Loading map…
      </span>
    </div>
  );
}

/** Placeholder for the 3D Dubai globe while three.js loads. */
export function GlobeSkeleton() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center" role="status" aria-label="Loading globe">
      <span aria-hidden className="skeleton-dark absolute inset-[6%] rounded-full ring-1 ring-white/10" />
      <span aria-hidden className="absolute inset-[24%] rounded-full border border-white/10" />
      <span aria-hidden className="absolute inset-x-[6%] top-1/2 h-px bg-white/10" />
      <span aria-hidden className="absolute inset-y-[6%] left-1/2 w-px bg-white/10" />
    </div>
  );
}
