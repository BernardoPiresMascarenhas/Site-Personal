"use client";

import Image from "@/components/ui/Picture";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { modalities } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Modalities() {
  return (
    <section id="modalidades" aria-labelledby="modalidades-title" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionTag index="04" label="Modalidades" />
            <RevealText
              as="h2"
              id="modalidades-title"
              lines={["Quatro frentes.", { text: "Um plano seu.", className: "text-steel" }]}
              className="font-display mt-8 text-[clamp(3rem,10vw,7.5rem)]"
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-ice/80">
              Cada modalidade parte da mesma base — avaliação, planejamento e acompanhamento — e se adapta ao que você
              quer construir.
            </p>
            <p className="label mt-4 text-steel">* Modalidades demonstrativas, a confirmar com o profissional.</p>
          </Reveal>
        </div>
      </div>

      <DesktopPanels />
      <MobileRail />
    </section>
  );
}

/* ---------- Desktop: painéis que se expandem ---------- */

function DesktopPanels() {
  const [active, setActive] = useState(0);

  return (
    <Reveal className="mx-auto mt-16 hidden max-w-[1680px] px-12 lg:block" y={60}>
      <ul className="flex h-[min(78vh,760px)] min-h-[560px] gap-2">
        {modalities.map((m, i) => {
          const isActive = i === active;
          return (
            <li
              key={m.id}
              className={cn(
                "relative overflow-hidden bg-graphite transition-[flex-grow] duration-[900ms] ease-[var(--ease-out-expo)]",
                isActive ? "grow-[3.4]" : "grow",
              )}
              style={{ flexBasis: 0 }}
              onMouseEnter={() => setActive(i)}
            >
              <button
                type="button"
                className="absolute inset-0 z-20 cursor-pointer text-left"
                aria-expanded={isActive}
                aria-controls={`mod-${m.id}`}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="sr-only">
                  {m.number} — {m.title}
                </span>
              </button>

              <Image
                src={m.image.src}
                alt={m.image.alt}
                fill
                sizes="55vw"
                className={cn(
                  "object-cover transition-[transform,filter] duration-[1200ms] ease-[var(--ease-out-expo)]",
                  isActive ? "scale-100 grayscale-0" : "scale-[1.18] grayscale",
                )}
                style={{ objectPosition: m.image.position }}
              />
              <div
                className={cn(
                  "absolute inset-0 transition-colors duration-700",
                  isActive ? "bg-gradient-to-t from-ink via-ink/30 to-ink/10" : "bg-ink/70",
                )}
              />

              {/* Número gigante */}
              <span
                aria-hidden
                className={cn(
                  "font-display absolute top-5 left-5 text-[clamp(4rem,7vw,7.5rem)] transition-colors duration-700",
                  isActive ? "text-volt" : "text-outline-ice opacity-60",
                )}
              >
                {m.number}
              </span>

              {/* Título vertical quando recolhido */}
              <span
                aria-hidden
                className={cn(
                  "font-display absolute bottom-6 left-1/2 origin-center -translate-x-1/2 text-[1.9rem] whitespace-nowrap text-ice transition-opacity duration-500 [writing-mode:vertical-rl] rotate-180",
                  isActive ? "opacity-0" : "opacity-100 delay-300",
                )}
              >
                {m.title}
              </span>

              {/* Conteúdo expandido */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    id={`mod-${m.id}`}
                    className="absolute inset-x-0 bottom-0 z-10 p-8 xl:p-10"
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } }}
                  >
                    <div className="max-w-xl">
                      <div className="-mt-[0.14em] overflow-hidden pt-[0.14em]">
                        <motion.h3
                          className="font-display text-[clamp(2.6rem,4.4vw,4.75rem)]"
                          variants={{
                            hidden: { y: "105%" },
                            show: { y: 0, transition: { duration: 0.9, ease: EASE_OUT_EXPO } },
                            exit: { y: "105%", transition: { duration: 0.25 } },
                          }}
                        >
                          {m.title}
                        </motion.h3>
                      </div>
                      <motion.p
                        className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-ice/80"
                        variants={{
                          hidden: { opacity: 0, y: 16 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
                          exit: { opacity: 0, transition: { duration: 0.15 } },
                        }}
                      >
                        {m.text}
                      </motion.p>
                      <motion.ul
                        className="mt-6 flex flex-wrap gap-2"
                        variants={{
                          hidden: { opacity: 0, y: 16 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
                          exit: { opacity: 0, transition: { duration: 0.15 } },
                        }}
                      >
                        {m.tags.map((t) => (
                          <li key={t} className="label border border-ice/25 px-3 py-2 text-ice/80">
                            {t}
                          </li>
                        ))}
                      </motion.ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Barra de ativação */}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-0 top-0 h-1 origin-left bg-volt transition-transform duration-700 ease-[var(--ease-out-expo)]",
                  isActive ? "scale-x-100" : "scale-x-0",
                )}
              />
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}

/* ---------- Mobile/tablet: trilho com snap ---------- */

function MobileRail() {
  const railRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const frame = useRef(0);

  /** Índice = card cujo início está mais próximo da borda de snap. */
  const sync = () => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = railRef.current;
      if (!el) return;
      const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      let best = 0;
      let dist = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft - pad - el.scrollLeft);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      // No fim do trilho, o último card é o ativo
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = cards.length - 1;
      setIndex(best);
    });
  };

  const goTo = (i: number) => {
    const el = railRef.current;
    const card = el?.querySelectorAll<HTMLElement>("[data-card]")[i];
    if (!el || !card) return;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    el.scrollTo({ left: card.offsetLeft - pad, behavior: "smooth" });
    setTouched(true);
  };

  return (
    <div className="mt-12 lg:hidden">
      <ul
        ref={railRef}
        onScroll={() => {
          sync();
          if (!touched) setTouched(true);
        }}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-2 sm:scroll-px-8 sm:px-8"
        aria-label="Modalidades de treinamento"
      >
        {modalities.map((m, i) => (
          <li
            key={m.id}
            data-card
            aria-label={`${m.number} de 0${modalities.length}: ${m.title}`}
            className="relative aspect-[3/4.1] w-[78vw] max-w-[400px] shrink-0 snap-start snap-always overflow-hidden bg-graphite sm:w-[44vw]"
          >
            <Image
              src={m.image.src}
              alt={m.image.alt}
              fill
              sizes="(min-width: 640px) 44vw, 78vw"
              className={cn(
                "object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)]",
                index === i ? "scale-100" : "scale-110",
              )}
              style={{ objectPosition: m.image.position }}
            />
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/5 transition-opacity duration-500",
              )}
            />
            <div className={cn("absolute inset-0 bg-ink/45 transition-opacity duration-500", index === i ? "opacity-0" : "opacity-100")} />
            <span className={cn("font-display absolute top-4 left-4 text-[4.5rem] transition-colors duration-500", index === i ? "text-volt" : "text-outline-ice")}>
              {m.number}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="font-display text-[clamp(2rem,8.6vw,2.75rem)]">{m.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ice/85">{m.text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {m.tags.map((t) => (
                  <li key={t} className="label border border-ice/30 px-2.5 py-1.5 !text-[0.6rem] text-ice/85">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li aria-hidden className="w-px shrink-0" />
      </ul>

      {/* Navegação: segmentos tocáveis + setas + dica de arrastar */}
      <div className="mt-5 flex items-center gap-3 px-5 sm:px-8">
        <div className="flex flex-1 items-center gap-1.5" role="group" aria-label="Escolher modalidade">
          {modalities.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir para ${m.title}`}
              aria-current={index === i ? "true" : undefined}
              className="group flex h-11 flex-1 items-center"
            >
              <span className="relative block h-[3px] w-full overflow-hidden bg-ice/15">
                <span
                  className={cn(
                    "absolute inset-0 origin-left bg-volt transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    index === i ? "scale-x-100" : index > i ? "scale-x-100 !bg-ice/50" : "scale-x-0",
                  )}
                />
              </span>
            </button>
          ))}
        </div>
        <span className="label w-12 text-right tabular-nums text-ice/80">
          <span className="text-volt">0{index + 1}</span>/0{modalities.length}
        </span>
        <div className="flex gap-1.5">
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => goTo(Math.min(modalities.length - 1, Math.max(0, index + dir)))}
              disabled={dir < 0 ? index === 0 : index === modalities.length - 1}
              aria-label={dir < 0 ? "Modalidade anterior" : "Próxima modalidade"}
              className="grid size-11 place-items-center rounded-full border border-ice/25 text-ice transition-colors active:bg-volt active:text-ink disabled:opacity-30"
            >
              {dir < 0 ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
            </button>
          ))}
        </div>
      </div>
      <p
        aria-hidden
        className={cn(
          "label mt-1 flex items-center gap-2 px-5 text-ice/65 transition-opacity duration-500 sm:px-8",
          touched ? "opacity-0" : "opacity-100",
        )}
      >
        <span className="inline-block animate-[nudge_1.8s_ease-in-out_infinite]">⟷</span> Arraste para ver as modalidades
      </p>
    </div>
  );
}
