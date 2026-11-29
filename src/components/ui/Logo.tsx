import { cn } from "@/lib/cn";

/** Símbolo: um vértice ascendente — pico, superação, direção. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-7", className)} fill="none">
      <path d="M3 27 16 5l13 22h-6.2L16 15.2 9.2 27H3Z" fill="currentColor" />
      <path d="M16 19.6 19.4 27h-6.8L16 19.6Z" className="fill-volt" />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-wide text-[0.95rem] !tracking-[0.2em]">VÉRTICE</span>
        {!compact && (
          <span className="label mt-1 !text-[0.5rem] !tracking-[0.32em] whitespace-nowrap opacity-60 max-[379px]:hidden">
            Performance Training
          </span>
        )}
      </span>
    </span>
  );
}
