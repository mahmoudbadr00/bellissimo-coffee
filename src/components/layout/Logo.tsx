import { cn } from "@/lib/utils";

/**
 * Wordmark. The café's own logo is a script "Bellissimo" over "COFFEE";
 * we echo that structure in Fraunces italic rather than imitating the script.
 */
export function Logo({
  className,
  compact = false,
  tone = "auto",
}: {
  className?: string;
  compact?: boolean;
  tone?: "auto" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex flex-col leading-none select-none",
        tone === "light" ? "text-cream" : "text-ink",
        className,
      )}
      dir="ltr"
    >
      <span
        className={cn(
          "font-latin italic tracking-[-0.02em]",
          compact ? "text-[1.55rem]" : "text-[1.9rem]",
        )}
        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 60' }}
      >
        Bellissimo
      </span>
      <span
        className={cn(
          "font-latin-body mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.42em]",
          compact ? "text-[0.5rem]" : "",
          tone === "light" ? "text-cream/70" : "text-muted",
        )}
      >
        Coffee
      </span>
    </span>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10", className)} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M20 27h20a6 6 0 0 1 0 12h-1.5a9 9 0 0 1-17 0H20z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M24 22c0-2 2-2 2-4M30 22c0-2 2-2 2-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M18 44h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
