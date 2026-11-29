"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { manifesto } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { EASE_IN_OUT } from "@/lib/motion";

export function Manifesto() {
  const wordRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wordRef, offset: ["start 85%", "end 35%"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const barX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const pct = useTransform(scrollYProgress, (v) => `${Math.round(v * 100).toString().padStart(3, "0")}`);

  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-title"
      className="on-light relative overflow-clip bg-ice py-24 text-ink sm:py-32 lg:py-44"
    >
      <div aria-hidden className="grid-lines-ink pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <SectionTag index="02" label="Manifesto" tone="light" />
          <span className="label hidden text-ink/60 sm:block">Disciplina · Método · Constância</span>
        </div>

        <h2 id="manifesto-title" className="sr-only">
          {manifesto.lead.join(" ")} É {manifesto.highlight}
        </h2>

        <div aria-hidden className="mt-12 sm:mt-16">
          <RevealText
            as="p"
            lines={[manifesto.lead[0]]}
            className="font-display text-[clamp(3.2rem,17vw,15rem)]"
          />
          <motion.p
            className="font-display text-[clamp(3.2rem,17vw,15rem)] lg:pl-[8vw]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -6% 0px" }}
          >
            <span className="-mt-[0.14em] inline-block overflow-hidden pt-[0.14em] pb-[0.06em] align-top">
              <motion.span
                className="inline-block text-ink/30"
                variants={{ hidden: { y: "108%" }, show: { y: "0%", transition: { duration: 1, delay: 0.08, ease: [0.16, 1, 0.3, 1] } } }}
              >
                {manifesto.lead[1].split(" ").slice(0, -1).join(" ")}&nbsp;
                <span className="relative inline-block">
                  {manifesto.lead[1].split(" ").slice(-1)[0]}
                  {/* Traço sobre "sorte" */}
                  <motion.span
                    className="absolute top-[46%] -left-[0.04em] -right-[0.04em] block h-[0.075em] origin-left bg-ink"
                    variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1, delay: 0.75, ease: EASE_IN_OUT } } }}
                  />
                </span>
              </motion.span>
            </span>
          </motion.p>

          <div className="mt-4 flex flex-row items-end gap-[0.2em] text-[clamp(3.2rem,17vw,15rem)] sm:mt-8 lg:gap-10">
            <span className="font-display shrink-0 text-[clamp(3.2rem,17vw,15rem)]">É</span>
            <div ref={wordRef} className="relative min-w-0">
              <span className="text-outline-ink font-display block text-[clamp(3.2rem,17vw,15rem)] [-webkit-text-stroke-width:1.5px] sm:[-webkit-text-stroke-width:2px]">
                {manifesto.highlight}
              </span>
              <motion.span
                className="font-display absolute inset-0 block text-[clamp(3.2rem,17vw,15rem)]"
                style={{ clipPath: reduce ? "none" : clip }}
              >
                <span className="relative">
                  {manifesto.highlight.replace(".", "")}
                  <span className="text-volt-deep">.</span>
                </span>
              </motion.span>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div aria-hidden className="flex items-center gap-4">
              <div className="relative h-[3px] flex-1 overflow-hidden bg-ink/10">
                <motion.div
                  className="absolute inset-y-0 -left-full w-full bg-ink"
                  style={{ x: reduce ? "100%" : barX }}
                />
              </div>
              <motion.span className="label tabular-nums text-ink/60">{pct}</motion.span>
            </div>
            <p className="label mt-3 text-ink/60">Construção progressiva</p>
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <p className="text-[clamp(1.35rem,3.2vw,2.25rem)] leading-[1.2] font-medium tracking-[-0.01em] text-balance">
              {manifesto.support}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
