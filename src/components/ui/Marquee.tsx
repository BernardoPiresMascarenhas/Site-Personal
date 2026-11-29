"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Faixa contínua de palavras. A inclinação reage à velocidade do scroll,
 * dando sensação de impulso — desativada com prefers-reduced-motion.
 */
export function Marquee({
  items,
  className,
  tone = "volt",
  duration = 38,
  reverse = false,
}: {
  items: string[];
  className?: string;
  tone?: "volt" | "ink";
  duration?: number;
  reverse?: boolean;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 40, stiffness: 300 });
  const skew = useTransform(smooth, [-2500, 0, 2500], [reduce ? 0 : 7, 0, reduce ? 0 : -7], { clamp: true });

  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display px-5 text-[clamp(2.2rem,6vw,4.75rem)] leading-none sm:px-8">{t}</span>
          <svg viewBox="0 0 20 20" className="size-4 shrink-0 sm:size-5" aria-hidden>
            <path d="M10 0 20 20H0Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden
      className={cn(
        "relative overflow-hidden py-4 sm:py-6",
        tone === "volt" ? "bg-volt text-ink" : "bg-ink text-ice",
        className,
      )}
    >
      <motion.div style={{ skewX: skew }} className="flex w-max">
        <div
          className="animate-marquee flex w-max"
          style={{ ["--marquee-duration" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
        >
          {row}
          {row}
        </div>
      </motion.div>
    </div>
  );
}
