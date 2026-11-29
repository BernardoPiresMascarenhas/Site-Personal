"use client";

import Image from "@/components/ui/Picture";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { method } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Method() {
  return (
    <section id="metodo" aria-labelledby="metodo-title" className="relative bg-ink pt-24 sm:pt-32 lg:pt-40">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionTag index="06" label="Metodologia" />
            <RevealText
              as="h2"
              id="metodo-title"
              lines={["Do diagnóstico", { text: "à evolução.", className: "text-outline-ice [-webkit-text-stroke-width:1.5px] lg:[-webkit-text-stroke-width:2px]" }]}
              className="font-display mt-8 text-[clamp(3rem,10vw,8.5rem)]"
            />
          </div>
          <Reveal className="lg:col-span-4">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-ice/80">
              Quatro etapas que se repetem e se refinam. O acompanhamento não termina na entrega do treino — é ali que
              ele começa.
            </p>
          </Reveal>
        </div>
      </div>

      <DesktopStory />
      <MobileTimeline />
    </section>
  );
}

/* ---------- Desktop: sticky storytelling ---------- */

function DesktopStory() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  // Etapa ativa derivada da posição de rolagem: independe da velocidade do scroll.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(method.length - 1, Math.max(0, Math.floor(v * method.length))));
  });

  return (
    <div className="mx-auto hidden max-w-[1680px] px-12 lg:block">
      <div className="grid grid-cols-12 gap-6">
        {/* Coluna fixa com imagem e progresso */}
        <div className="col-span-6">
          <div className="sticky top-0 flex h-[100svh] items-center py-24">
            <div className="relative flex h-full max-h-[760px] w-full gap-6">
              {/* Progresso vertical */}
              <div className="flex flex-col items-center gap-3 py-1">
                <span className="label text-volt">0{active + 1}</span>
                <div className="relative w-px flex-1 bg-ice/15">
                  <motion.div className="absolute inset-0 origin-top bg-volt" style={{ scaleY: progress }} />
                </div>
                <span className="label text-steel">0{method.length}</span>
              </div>

              <div className="relative flex-1 overflow-hidden bg-graphite">
                {method.map((s, i) => (
                  <motion.div
                    key={s.number}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      clipPath: i <= active ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)",
                    }}
                    transition={{ duration: 1, ease: EASE_IN_OUT }}
                    style={{ zIndex: i }}
                  >
                    <motion.div
                      className="absolute inset-0"
                      initial={false}
                      animate={{ scale: i === active ? 1 : 1.12 }}
                      transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
                    >
                      <Image
                        src={s.image.src}
                        alt={s.image.alt}
                        fill
                        sizes="45vw"
                        className="object-cover"
                        style={{ objectPosition: s.image.position }}
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
                  </motion.div>
                ))}

                {/* Número gigante sobreposto */}
                <div className="pointer-events-none absolute right-6 bottom-2 z-20 overflow-hidden">
                  <motion.span
                    key={active}
                    className="font-display block text-[clamp(8rem,14vw,15rem)] text-volt"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                  >
                    {method[active].number}
                  </motion.span>
                </div>
                <div className="label absolute top-5 left-5 z-20 text-ice/80">{method[active].detail}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Etapas */}
        <ol ref={listRef} className="col-span-5 col-start-8">
          {method.map((s, i) => (
            <StoryStep key={s.number} active={active === i} step={s} />
          ))}
        </ol>
      </div>
    </div>
  );
}

function StoryStep({ step, active }: { step: (typeof method)[number]; active: boolean }) {
  return (
    <li className="flex min-h-[88svh] flex-col justify-center py-16">
      <div className={cn("transition-opacity duration-500", active ? "opacity-100" : "opacity-35")}>
        <div className="flex items-center gap-4">
          <span className="label text-volt">Etapa {step.number}</span>
          <span className={cn("h-px origin-left bg-volt transition-transform duration-700 ease-[var(--ease-out-expo)] w-16", active ? "scale-x-100" : "scale-x-0")} />
        </div>
        <h3 className="font-display mt-6 text-[clamp(2.6rem,4.2vw,4.75rem)]">{step.title}</h3>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ice/80">{step.text}</p>
        <p className="label mt-8 text-steel">{step.detail}</p>
      </div>
    </li>
  );
}

/* ---------- Mobile/tablet: timeline vertical ---------- */

function MobileTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <div className="mx-auto mt-14 max-w-2xl px-5 pb-24 sm:px-8 sm:pb-32 lg:hidden">
      <ol ref={ref} className="relative">
        <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-ice/15">
          <motion.div className="absolute inset-0 origin-top bg-volt" style={{ scaleY }} />
        </div>
        {method.map((s) => (
          <li key={s.number} className="relative pb-14 pl-10 last:pb-0">
            <span aria-hidden className="absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full border border-volt bg-ink">
              <span className="size-[5px] rounded-full bg-volt" />
            </span>
            <Reveal>
              <span className="label text-volt">Etapa {s.number}</span>
              <h3 className="font-display mt-3 text-[clamp(1.9rem,9.4vw,3.5rem)]">{s.title}</h3>
              <div className="relative mt-5 aspect-[16/10] overflow-hidden bg-graphite">
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.2 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
                >
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 640px) 640px, 90vw" className="object-cover" style={{ objectPosition: s.image.position }} />
                </motion.div>
                <span className="font-display absolute right-3 bottom-1 text-[4.5rem] text-volt">{s.number}</span>
              </div>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-ice/80">{s.text}</p>
              <p className="label mt-4 text-steel">{s.detail}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
