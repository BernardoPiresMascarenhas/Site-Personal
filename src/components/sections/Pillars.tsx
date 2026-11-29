"use client";

import Image from "@/components/ui/Picture";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { pillars } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { SectionTag } from "@/components/ui/SectionTag";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/motion";

export function Pillars() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: bannerRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-18%", "18%"]);

  return (
    <section aria-labelledby="pilares-title" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionTag index="09" label="Diferenciais" />
            <RevealText
              as="h2"
              id="pilares-title"
              lines={["Três pilares.", { text: "Zero atalhos.", className: "text-volt" }]}
              className="font-display mt-8 text-[clamp(3rem,10vw,8.5rem)]"
            />
          </div>
          {/* Faixa fotográfica com parallax */}
          <div ref={bannerRef} className="relative h-40 overflow-hidden bg-graphite sm:h-56 lg:col-span-6 lg:h-64">
            <motion.div className="absolute -inset-y-[20%] inset-x-0" style={{ y }}>
              <Image
                src="/images/texture-dumbbells.jpg"
                alt="Fileira de halteres hexagonais em academia escura com luzes laranja"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent" />
            <span className="label absolute bottom-4 left-4 text-ice/80">Constância · Técnica · Progressão</span>
          </div>
        </div>

        <ol className="mt-16 sm:mt-24">
          {pillars.map((p, i) => (
            <PillarRow key={p.number} pillar={p} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function PillarRow({ pillar, index }: { pillar: (typeof pillars)[number]; index: number }) {
  return (
    <motion.li
      className="group relative grid grid-cols-[auto_1fr] gap-x-5 gap-y-4 py-10 sm:py-14 lg:grid-cols-12 lg:gap-6"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      {/* Linha superior desenhada */}
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-ice/20"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease: EASE_IN_OUT } } }}
      />
      <motion.span
        aria-hidden
        className="absolute top-0 left-0 h-[3px] w-24 origin-left bg-volt"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, delay: 0.5, ease: EASE_OUT_EXPO } } }}
      />

      <div className="relative row-span-2 overflow-hidden pt-[0.1em] lg:col-span-3 lg:row-span-1">
        <motion.span
          className="font-display block text-[clamp(4.5rem,14vw,11rem)] text-outline-ice transition-colors duration-700 group-hover:text-volt lg:[-webkit-text-stroke-width:2px]"
          variants={{ hidden: { y: "100%" }, show: { y: "0%", transition: { duration: 1, delay: 0.1 + index * 0.05, ease: EASE_OUT_EXPO } } }}
        >
          {pillar.number}
        </motion.span>
      </div>

      <h3 className="font-display self-end text-[clamp(2rem,7.5vw,4.5rem)] lg:col-span-6 lg:self-center">
        {pillar.title.map((t, i) => (
          <span key={t} className="-mt-[0.14em] block overflow-hidden pt-[0.14em]">
            <motion.span
              className="block transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3"
              variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, delay: 0.2 + i * 0.08, ease: EASE_OUT_EXPO } } }}
            >
              {t}
            </motion.span>
          </span>
        ))}
      </h3>

      <motion.p
        className="col-start-2 max-w-sm text-[1.0625rem] leading-relaxed text-ice/80 lg:col-span-3 lg:col-start-10 lg:self-center"
        variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.35, ease: EASE_OUT_EXPO } } }}
      >
        {pillar.text}
      </motion.p>
    </motion.li>
  );
}
