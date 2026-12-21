/** Small frosted pill label for dark/video sections ("Driven by results", "What they say"). */
export default function GlassPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white lg:backdrop-blur-sm sm:text-xs">
      <span className="h-1.5 w-1.5 rounded-full bg-[#4B9DE0]" />
      {children}
    </span>
  );
}
