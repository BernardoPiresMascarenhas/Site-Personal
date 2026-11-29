import { cn } from "@/lib/cn";

/** Marcador editorial de seção: índice + título + régua. */
export function SectionTag({
  index,
  label,
  tone = "dark",
  className,
}: {
  index: string;
  label: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "label flex items-center gap-3",
        tone === "dark" ? "text-steel" : "text-ink/65",
        className,
      )}
    >
      <span className={tone === "dark" ? "text-volt" : "text-ink"}>({index})</span>
      <span aria-hidden className={cn("h-px w-10", tone === "dark" ? "bg-ice/25" : "bg-ink/25")} />
      <span>{label}</span>
    </div>
  );
}
