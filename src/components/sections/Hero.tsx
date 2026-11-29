"use client";

import Image from "@/components/ui/Picture";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { hero } from "@/data/site";
import { CtaButton } from "@/components/ui/CtaButton";
import { useContact } from "@/components/providers/ContactProvider";
import { EASE_OUT_EXPO, EASE_IN_OUT } from "@/lib/motion";

const T = {
  image: 0,
  headline: 0.2,
  graphics: 0.6,
  sub: 0.85,
  ctas: 1,
  cue: 1.35,
};

const lineVariants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 1.05, delay: T.headline + i * 0.1, ease: EASE_OUT_EXPO },
  }),
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { requestContact } = useContact();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const headY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-35%"]);
  const outlineX = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [l1, l2, l3] = hero.headline;
  // Com movimento reduzido, o conteúdo aparece imediatamente.
  const t = reduce ? { image: 0, headline: 0, graphics: 0, sub: 0, ctas: 0, cue: 0 } : T;

  return (
    <section
      ref={ref}
      id="topo"
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-clip bg-ink"
    >
      {/* Fotografia */}
      <motion.div
        aria-hidden={false}
        className="absolute inset-0 -z-10"
        initial={{ clipPath: "inset(14% 8% 14% 8%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.5, ease: EASE_IN_OUT, delay: t.image }}
      >
        <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.28, opacity: 0.35 }}
            animate={{ scale: 1.04, opacity: 1 }}
            transition={{ duration: 2.6, ease: EASE_OUT_EXPO, delay: t.image + 0.1 }}
          >
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              fetchPriority="high"
              // Em telas verticais a foto (3:2) é renderizada pela altura: ~1,5× a altura da tela.
              sizes="(orientation: portrait) 150vh, 100vw"
              className="object-cover object-[54%_72%] max-lg:brightness-[1.35] max-lg:contrast-[1.08] sm:object-[50%_70%]"
            />
          </motion.div>
        </motion.div>
        {/* Vinhetas para leitura */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_52%_52%,transparent_0%,transparent_38%,rgba(11,13,12,0.7)_100%)] lg:bg-[radial-gradient(ellipse_at_50%_62%,transparent_0%,rgba(11,13,12,0.25)_45%,rgba(11,13,12,0.85)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ink via-ink/75 to-transparent lg:h-[55%] lg:via-ink/70" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/75 to-transparent lg:h-40 lg:from-ink/80" />
      </motion.div>

      {/* Grade vertical */}
      <motion.div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: t.graphics }}
      />

      <div className="relative mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-5 pt-24 pb-6 sm:px-8 sm:pt-28 lg:px-12 lg:pb-8">
        {/* Metadados superiores */}
        <motion.div
          className="label flex items-center justify-between text-ice/60"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: t.graphics, ease: EASE_OUT_EXPO }}
        >
          <span className="flex items-center gap-2">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-volt" />
            {hero.eyebrow}
          </span>
          <span className="hidden sm:inline">Treinamento individualizado</span>
          <span className="hidden md:inline">Presencial · Online</span>
        </motion.div>

        {/* Headline */}
        <motion.div style={{ y: headY, opacity: fade }} className="mt-6 sm:mt-6 lg:mt-4">
          <h1
            id="hero-title"
            aria-label={hero.headline.join(" ")}
            className="font-display text-[clamp(4.4rem,23vw,9rem)] !leading-[0.8] text-ice sm:text-[min(17vw,22svh)] [@media(orientation:landscape)_and_(max-height:520px)]:text-[min(13vw,24svh)] lg:text-[min(14.5vw,26svh,18rem)]"
          >
            {/* Linha 1 — no desktop, "SUPERE" e "SEUS" dividem a mesma linha, ladeando o atleta */}
            <span aria-hidden className="-mt-[0.12em] block overflow-hidden pt-[0.12em] pb-[0.04em]">
              <motion.span className="flex items-end justify-between" custom={0} variants={lineVariants} initial="hidden" animate="show">
                <span>{l1}</span>
                <motion.span
                  style={{ x: outlineX }}
                  className="text-outline-ice hidden [-webkit-text-stroke-width:2px] lg:inline-block [@media(orientation:landscape)_and_(max-height:520px)]:inline-block"
                >
                  {l2}
                </motion.span>
              </motion.span>
            </span>
            <span aria-hidden className="-mt-[0.12em] block overflow-hidden pt-[0.12em] pb-[0.04em] lg:hidden [@media(orientation:landscape)_and_(max-height:520px)]:hidden">
              <motion.span className="flex justify-end" custom={1} variants={lineVariants} initial="hidden" animate="show">
                <motion.span style={{ x: outlineX }} className="text-outline-ice inline-block [-webkit-text-stroke-width:1.5px]">
                  {l2}
                </motion.span>
              </motion.span>
            </span>
            <span aria-hidden className="-mt-[0.12em] block overflow-hidden pt-[0.12em] pb-[0.04em]">
              <motion.span className="block" custom={2} variants={lineVariants} initial="hidden" animate="show">
                {l3.replace(".", "")}
                <span className="text-volt">.</span>
              </motion.span>
            </span>
          </h1>
        </motion.div>

        <div className="flex-1" />

        {/* Base: subheadline, CTAs, metadados */}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:mt-4 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6 xl:col-span-5">
            <motion.div
              aria-hidden
              className="mb-5 h-px w-full origin-left bg-ice/20"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: t.graphics, ease: EASE_IN_OUT }}
            />
            <motion.p
              className="max-w-[34ch] text-base leading-relaxed text-ice/85 sm:text-lg"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: t.sub, ease: EASE_OUT_EXPO }}
            >
              {hero.subheadline}
            </motion.p>
            <motion.div
              className="mt-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: t.ctas, ease: EASE_OUT_EXPO }}
            >
              <CtaButton size="lg" onClick={() => requestContact()} className="w-full sm:w-auto">
                {hero.primaryCta}
              </CtaButton>
              <a
                href={hero.secondaryCta.href}
                className="group inline-flex h-14 items-center justify-center gap-3 px-2 text-ice sm:h-16"
              >
                <span className="link-underline text-[0.95rem] font-medium">{hero.secondaryCta.label}</span>
                <span aria-hidden className="grid size-8 place-items-center rounded-full border border-ice/30 transition-colors group-hover:border-volt group-hover:bg-volt group-hover:text-ink">
                  ↓
                </span>
              </a>
            </motion.div>
          </div>

          <div className="hidden lg:col-span-6 lg:col-start-7 lg:flex lg:items-end lg:justify-end xl:col-span-5 xl:col-start-8">
            <motion.ul
              className="grid w-full max-w-md grid-cols-2 gap-x-6"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: t.graphics + 0.2 } } }}
            >
              {hero.disciplines.map((d, i) => (
                <motion.li
                  key={d}
                  className="flex items-baseline gap-3 border-t border-ice/20 py-2.5"
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } } }}
                >
                  <span className="label text-volt">0{i + 1}</span>
                  <span className="label !tracking-[0.12em] text-ice/80">{d}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>

        {/* Régua de progresso + indicador de scroll */}
        <motion.div
          className="mt-8 flex items-center gap-4 lg:mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: t.cue }}
        >
          <a href="#manifesto" className="label flex shrink-0 items-center gap-3 text-ice/60 hover:text-ice">
            <span className="relative block h-8 w-px overflow-hidden bg-ice/20">
              <span className="animate-scroll-cue absolute inset-0 bg-volt" />
            </span>
            Role
          </a>
          <Ruler />
          <span className="label shrink-0 text-ice/40">01 / 10</span>
        </motion.div>
      </div>
    </section>
  );
}

function Ruler() {
  return (
    <motion.svg
      aria-hidden
      className="h-3 flex-1 text-ice/25"
      preserveAspectRatio="none"
      viewBox="0 0 400 12"
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      animate={{ clipPath: "inset(0 0% 0 0)" }}
      transition={{ duration: 1.6, delay: T.cue - 0.2, ease: EASE_IN_OUT }}
    >
      {Array.from({ length: 81 }).map((_, i) => (
        <line
          key={i}
          x1={i * 5}
          x2={i * 5}
          y1={i % 10 === 0 ? 0 : 6}
          y2={12}
          stroke="currentColor"
          strokeWidth={i % 10 === 0 ? 1 : 0.6}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </motion.svg>
  );
}
