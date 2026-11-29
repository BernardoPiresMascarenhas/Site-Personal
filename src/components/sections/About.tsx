"use client";

import Image from "@/components/ui/Picture";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { brand, trainer } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { CtaButton } from "@/components/ui/CtaButton";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/motion";

export function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  const nameX = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["3%", "-3%"]);

  const hasCredentials = trainer.registry || trainer.credentials.length > 0;

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative overflow-clip bg-graphite py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <SectionTag index="03" label="O treinador" />
          <span className="label hidden text-steel sm:block">{trainer.role}</span>
        </div>

        {/* Nome em escala editorial, atravessando a composição */}
        <motion.div style={{ x: nameX }} className="relative z-10 mt-10 sm:mt-14 lg:mt-16">
          <RevealText
            as="h2"
            id="sobre-title"
            lines={[
              { text: trainer.firstName, className: "text-outline-ice [-webkit-text-stroke-width:1.5px] lg:[-webkit-text-stroke-width:2px]" },
              trainer.lastName,
            ]}
            className="font-display text-[clamp(3.6rem,17.5vw,14rem)] lg:pl-[8.33%]"
            lineClassName="lg:[&:nth-child(2)]:pl-[12%]"
          />
        </motion.div>

        <div className="relative mt-6 grid grid-cols-1 gap-10 sm:mt-8 sm:gap-12 lg:-mt-[clamp(4rem,7vw,8rem)] lg:grid-cols-12 lg:gap-6">
          {/* Fotografia */}
          {/* O observador fica no wrapper (sem clip-path): um elemento 100% recortado não "intersecta" */}
          <motion.div
            className="lg:col-span-5 lg:pt-0"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div
              ref={photoRef}
              className="relative aspect-[4/5] overflow-hidden bg-iron"
              variants={{
                hidden: { clipPath: "inset(100% 0 0 0)" },
                show: { clipPath: "inset(0% 0 0 0)", transition: { duration: 1.1, ease: EASE_IN_OUT } },
              }}
            >
              <motion.div className="absolute -inset-y-[10%] inset-x-0" style={{ y }}>
                <motion.div
                  className="absolute inset-0"
                  variants={{ hidden: { scale: 1.2 }, show: { scale: 1, transition: { duration: 1.6, ease: EASE_OUT_EXPO } } }}
                >
                  <Image
                    src={trainer.photo.src}
                    alt={trainer.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: trainer.photo.position }}
                  />
                </motion.div>
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
              <div className="label absolute bottom-4 left-4 flex items-center gap-2 text-ice/80">
                <span className="size-1.5 bg-volt" />
                Imagem ilustrativa
              </div>
              <div className="label absolute top-4 right-4 text-ice/70 [writing-mode:vertical-rl]">
                {trainer.firstName} {trainer.lastName} — {trainer.role}
              </div>
            </motion.div>
          </motion.div>

          {/* Texto */}
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-[clamp(6rem,11vw,12rem)]">
            <Reveal>
              <p className="text-[clamp(1.3rem,2.4vw,1.85rem)] leading-[1.3] font-medium tracking-[-0.01em] text-ice text-balance">
                {trainer.intro}
              </p>
            </Reveal>

            <ol className="mt-12 border-t border-ice/15">
              {trainer.philosophy.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.08} className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ice/15 py-6 sm:grid-cols-[4rem_1fr_1.2fr] sm:gap-x-6">
                  <span className="label pt-1 text-volt">0{i + 1}</span>
                  <h3 className="font-display text-[1.6rem] sm:text-[1.9rem]">{p.title}</h3>
                  <p className="col-start-2 mt-2 text-base leading-relaxed text-ice/80 sm:col-start-3 sm:mt-0 sm:text-[0.95rem]">{p.text}</p>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
              <CtaButton href="#metodo" variant="ghost">
                Conhecer a metodologia
              </CtaButton>
              {hasCredentials ? (
                <ul className="label space-y-1 text-steel">
                  {trainer.registry && <li>{trainer.registry}</li>}
                  {trainer.credentials.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              ) : brand.isDemo ? (
                <p className="label flex items-center gap-2 text-ice/60">
                  <span className="size-1.5 bg-volt" />
                  Perfil demonstrativo
                </p>
              ) : null}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
