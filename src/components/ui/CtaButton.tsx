"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "volt" | "ink" | "ice" | "ghost" | "ghost-ink";

const styles: Record<Variant, string> = {
  volt: "bg-volt text-ink",
  ink: "bg-ink text-ice",
  ice: "bg-ice text-ink",
  ghost: "border border-ice/30 text-ice hover:border-ice",
  "ghost-ink": "border border-ink/25 text-ink hover:border-ink",
};

const fills: Record<Variant, string> = {
  volt: "bg-ice",
  ink: "bg-volt",
  ice: "bg-volt",
  ghost: "bg-ice",
  "ghost-ink": "bg-ink",
};

const hoverText: Record<Variant, string> = {
  volt: "group-hover:text-ink",
  ink: "group-hover:text-ink",
  ice: "group-hover:text-ink",
  ghost: "group-hover:text-ink",
  "ghost-ink": "group-hover:text-ice",
};

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: "md" | "lg";
  magnetic?: boolean;
  icon?: boolean;
  ariaLabel?: string;
};

/**
 * Botão principal: preenchimento com wipe no hover e atração magnética
 * moderada (somente em ponteiros finos e sem prefers-reduced-motion).
 */
export function CtaButton({
  children,
  variant = "volt",
  href,
  onClick,
  className,
  size = "md",
  magnetic = true,
  icon = true,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (!magnetic || reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100",
          fills[variant],
        )}
      />
      <span className={cn("relative z-10 flex items-center gap-3 transition-colors duration-300", hoverText[variant])}>
        <span className="label !text-[0.68rem] !tracking-[0.12em] whitespace-nowrap min-[380px]:!text-[0.72rem] min-[380px]:!tracking-[0.16em] sm:!text-[0.75rem]">{children}</span>
        {icon && (
          <span className="relative grid size-4 place-items-center overflow-hidden">
            <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-4 group-hover:-translate-y-4" />
            <ArrowUpRight className="absolute size-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        )}
      </span>
    </>
  );

  const cls = cn(
    "group relative inline-flex items-center justify-center overflow-hidden select-none",
    size === "lg" ? "h-14 px-5 min-[380px]:px-7 sm:h-16 sm:px-9" : "h-12 px-5 min-[380px]:px-6",
    styles[variant],
    className,
  );

  return (
    <motion.span style={{ x: sx, y: sy }} className="inline-flex" onPointerMove={onMove} onPointerLeave={reset}>
      {href ? (
        <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={cls} aria-label={ariaLabel}>
          {inner}
        </a>
      ) : (
        <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </motion.span>
  );
}
