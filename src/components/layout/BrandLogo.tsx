/**
 * Ritz Auto Care logo: the full artwork (gear + shield + car emblem with the chrome "RITZ AUTO / CARE LLC"
 * wordmark) as one transparent image — public/images/logo-full.webp (900×274, made from
 * public/images/logo-full-original.png). The artwork reads on white and on charcoal, so `tone` no longer changes
 * anything; it is kept so existing callers don't need edits.
 */
export default function BrandLogo({
  size = "md",
  stackOnPhone = false,
  className = "",
}: {
  /** Header use: a little smaller on narrow phones (< 400 px), where the header is tight. */
  stackOnPhone?: boolean;
  size?: "sm" | "md" | "lg";
  /** "light" = on white backgrounds; "dark" = on charcoal (footer, menus). The artwork suits both. */
  tone?: "light" | "dark";
  className?: string;
}) {
  const h = {
    sm: "h-10",
    md: "h-12 sm:h-[58px]",
    lg: "h-16 sm:h-[72px]",
  }[size];

  return (
    // eslint-disable-next-line @next/next/no-img-element -- small, pre-optimised transparent webp
    <img
      src="/images/logo-full.webp"
      alt="Ritz Auto Care LLC"
      width={900}
      height={274}
      draggable={false}
      className={`notranslate w-auto shrink-0 select-none ${h} ${stackOnPhone ? "max-[399px]:h-10 max-[359px]:h-9" : ""} ${className}`}
    />
  );
}
