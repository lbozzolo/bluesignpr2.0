import { cn } from "@/lib/utils";

/**
 * The Blue Sign PR mark on a frosted-glass plate: translucent, rounded,
 * light enough that the navy/silver artwork always stays readable.
 */
export function LogoBadge({
  className,
  imgClassName,
}: {
  className?: string;
  imgClassName?: string;
}) {
  return (
    <span className={cn("glass-chip glass-shine inline-flex items-center", className)}>
      <img
        src="/bluesignpr-logo.webp"
        alt="Blue Sign PR"
        loading="lazy"
        className={cn("w-auto object-contain", imgClassName)}
      />
    </span>
  );
}
