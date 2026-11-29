"use client";

import Image from "@/components/ui/Picture";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { finalCta } from "@/data/site";
import { CtaButton } from "@/components/ui/CtaButton";
import { Reveal } from "@/components/ui/Reveal";
import { useContact } from "@/components/providers/ContactProvider";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { requestContact } = useContact();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.3, 1]);
  const inset = useTransform(scrollYProgress, [0, 0.85], reduce ? ["0%", "0%"] : ["6%", "0%"]);
  const clip = useTransform(inset, (v) => `inset(${v} ${v} 0 ${v})`);
  const leftX = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-3%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["3%", "0%"]);

  const [l1, l2] = finalCta.headline;

  return (
    <section ref={ref} id="agendar" aria-labelledby="cta-title" className="relative bg-ice">
      <motion.div style={{ clipPath: clip }} className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
        <motion.div className="absolute inset-0 -z-10" style={{ scale }}>
          <Image src={finalCta.image.src} alt={finalCta.image.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: finalCta.image.position }} />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/40" />
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 -z-10" />

        <div className="mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-between px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="label flex items-center justify-between text-ice/80">
            <span className="flex items-center gap-2">
              <span className="animate-pulse-dot size-1.5 rounded-full bg-volt" /> (12) Próximo passo
            </span>
            <span className="hidden sm:inline">Avaliação inicial</span>
          </div>

          <h2 id="cta-title" className="font-display my-14 text-[clamp(3.4rem,12.5vw,15rem)] !leading-[0.84]" aria-label={`${l1} ${l2}`}>
            <motion.span aria-hidden style={{ x: leftX }} className="block">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
              >
                {l1}
              </motion.span>
            </motion.span>
            <motion.span aria-hidden style={{ x: rightX }} className="block text-right">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.1, ease: EASE_OUT_EXPO }}
              >
                {l2.replace(".", "")}
                <span className="text-volt">.</span>
              </motion.span>
            </motion.span>
          </h2>

          <Reveal className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-ice/80 sm:text-lg lg:col-span-5">{finalCta.text}</p>
            <div className="lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end">
              <CtaButton size="lg" onClick={() => requestContact()} className="w-full sm:w-auto">
                {finalCta.cta}
              </CtaButton>
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
