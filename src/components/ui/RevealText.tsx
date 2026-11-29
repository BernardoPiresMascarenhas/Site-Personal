"use client";

import { motion, type Variants } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Line = string | { text: string; className?: string };

type Props = {
  lines: Line[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  /** Delay antes da primeira linha (s). */
  delay?: number;
  stagger?: number;
  /** "inView" anima ao entrar na tela; "mount" anima no carregamento. */
  trigger?: "inView" | "mount";
  by?: "line" | "word";
  id?: string;
};

const line: Variants = {
  hidden: { y: "108%", rotate: 2 },
  show: { y: "0%", rotate: 0, transition: { duration: 1, ease: EASE_OUT_EXPO } },
};

/** Títulos revelados por linha (ou palavra) através de máscaras. */
export function RevealText({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  trigger = "inView",
  by = "line",
  id,
}: Props) {
  const Tag = motion[as];
  const triggerProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "show" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -6% 0px" } };

  return (
    <Tag
      id={id}
      className={className}
      {...triggerProps}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {lines.map((l, i) => {
        const text = typeof l === "string" ? l : l.text;
        const cls = typeof l === "string" ? undefined : l.className;
        const parts = by === "word" ? text.split(" ") : [text];
        return (
          <span key={i} className={cn("block", lineClassName)}>
            {parts.map((p, j) => (
              <span key={j} className="-mt-[0.14em] -mb-[0.06em] inline-block overflow-hidden pt-[0.14em] pb-[0.06em] align-top">
                <motion.span variants={line} className={cn("inline-block origin-bottom-left will-change-transform", cls)}>
                  {p}
                  {by === "word" && j < parts.length - 1 ? " " : ""}
                </motion.span>
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
