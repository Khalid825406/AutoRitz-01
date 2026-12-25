/**
 * Which logo the whole site shows (header, mobile menu, footer …). Set to false after the holidays to go back to
 * the normal logo — nothing else needs to change.
 */
const CHRISTMAS_LOGO = true;

/**
 * - Normal: gear + shield + car emblem with the "RITZ AUTO / CARE LLC" wordmark — public/images/logo-full.webp
 *   (900×274, made from public/images/logo-full-original.png).
 * - Christmas: the same logo with a Santa hat — public/images/logo-christmas.webp (900×300, made from
 *   public/images/logo-christmas-original.png).
 * Both are transparent and read on white and on charcoal.
 */
const LOGO = CHRISTMAS_LOGO
  ? { src: "/images/logo-christmas.webp", width: 900, height: 300 }
  : { src: "/images/logo-full.webp", width: 900, height: 274 };

/**
 * Ritz Auto Care logo as one transparent image. `tone` no longer changes anything (the artwork suits both
 * backgrounds); it is kept so existing callers don't need edits.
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
      src={LOGO.src}
      alt="Ritz Auto Care LLC"
      width={LOGO.width}
      height={LOGO.height}
      draggable={false}
      className={`notranslate w-auto shrink-0 select-none ${h} ${stackOnPhone ? "max-[399px]:h-10 max-[359px]:h-9" : ""} ${className}`}
    />
  );
}
