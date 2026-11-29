"use client";

import Image from "@/components/ui/Picture";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { goals } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { SectionTag } from "@/components/ui/SectionTag";
import { CtaButton } from "@/components/ui/CtaButton";
import { useContact } from "@/components/providers/ContactProvider";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function GoalSelector() {
  const [active, setActive] = useState(0);
  const goal = goals[active];
  const { requestContact } = useContact();
  const [order, setOrder] = useState<number[]>(() => goals.map((_, i) => i).filter((i) => i !== 0).concat(0));
  const [settled, setSettled] = useState(0);
  const activeRef = useRef(0);
  const chipsRef = useRef<HTMLDivElement>(null);
  const desktopRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /** Navegação por setas (padrão WAI-ARIA radiogroup). */
  const onKeyDown = (e: React.KeyboardEvent, refs: React.RefObject<(HTMLButtonElement | null)[]>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % goals.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + goals.length) % goals.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = goals.length - 1;
    select(next);
    refs.current?.[next]?.focus({ preventScroll: true });
  };

  /** Seleciona e mantém o chip ativo visível no trilho móvel (sem rolar a página). */
  const select = (i: number) => {
    activeRef.current = i;
    setActive(i);
    setOrder((o) => [...o.filter((x) => x !== i), i]);
    const rail = chipsRef.current;
    const chip = mobileRefs.current[i];
    if (rail && chip && rail.offsetParent) {
      const target = chip.offsetLeft - (rail.clientWidth - chip.offsetWidth) / 2;
      rail.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
    }
  };

  return (
    <section
      id="objetivos"
      aria-labelledby="objetivos-title"
      className="on-light relative overflow-clip bg-bone py-24 text-ink sm:py-32 lg:py-40"
    >
      <div aria-hidden className="grid-lines-ink pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Coluna de seleção */}
          <div className="lg:col-span-5 lg:flex lg:flex-col">
            <SectionTag index="05" label="Personalização" tone="light" />
            <RevealText
              as="h2"
              id="objetivos-title"
              lines={["Qual é o seu", "objetivo?"]}
              className="font-display mt-8 text-[clamp(3rem,10vw,7rem)]"
            />
            <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-ink/80">
              Selecione o que mais combina com você e veja como o acompanhamento se organiza a partir disso.
            </p>

            {/* Desktop: lista vertical */}
            <div
              role="radiogroup"
              aria-label="Selecione seu objetivo"
              className="mt-10 hidden border-t border-ink/15 lg:block"
              onKeyDown={(e) => onKeyDown(e, desktopRefs)}
            >
              {goals.map((g, i) => {
                const checked = i === active;
                return (
                  <button
                    key={g.id}
                    ref={(el) => {
                      desktopRefs.current[i] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    tabIndex={checked ? 0 : -1}
                    onClick={() => select(i)}
                    className="group relative flex w-full items-center gap-5 overflow-hidden border-b border-ink/15 py-5 text-left"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-0 origin-left bg-ink transition-transform duration-700 ease-[var(--ease-out-expo)]",
                        checked ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                    <span className={cn("label relative pl-4 transition-colors duration-500", checked ? "text-volt" : "text-ink/60")}>
                      0{i + 1}
                    </span>
                    <span
                      className={cn(
                        "font-display relative flex-1 text-[clamp(1.6rem,2.3vw,2.4rem)] transition-[color,transform] duration-500 ease-[var(--ease-out-expo)]",
                        checked ? "translate-x-2 text-ice" : "text-ink/80 group-hover:translate-x-2 group-hover:text-ink",
                      )}
                    >
                      {g.label}
                    </span>
                    <ArrowRight
                      aria-hidden
                      className={cn(
                        "relative mr-4 size-5 transition-all duration-500",
                        checked ? "text-volt opacity-100" : "-translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <p className="label mt-auto hidden pt-10 leading-relaxed !tracking-[0.12em] text-ink/60 lg:block">
              Demonstração de personalização. Não substitui avaliação individual e não representa prescrição de
              treino ou garantia de resultado.
            </p>
          </div>

          {/* Mobile: segmentos com rolagem horizontal */}
          <div className="relative -mx-5 sm:-mx-8 lg:hidden">
            <div
              ref={chipsRef}
              role="radiogroup"
              aria-label="Selecione seu objetivo"
              className="no-scrollbar flex gap-2 overflow-x-auto scroll-px-5 px-5 sm:scroll-px-8 sm:px-8"
              onKeyDown={(e) => onKeyDown(e, mobileRefs)}
            >
              {goals.map((g, i) => {
                const checked = i === active;
                return (
                  <button
                    key={g.id}
                    ref={(el) => {
                      mobileRefs.current[i] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    tabIndex={checked ? 0 : -1}
                    onClick={() => select(i)}
                    className={cn(
                      "flex min-h-12 shrink-0 items-center gap-2.5 border px-4 py-3 transition-colors duration-300",
                      checked ? "border-ink bg-ink text-ice" : "border-ink/25 bg-ice/60 text-ink active:bg-ink/10",
                    )}
                  >
                    <span className={cn("label", checked ? "text-volt" : "text-ink/60")}>0{i + 1}</span>
                    <span className="text-[0.95rem] font-semibold whitespace-nowrap">{g.short}</span>
                  </button>
                );
              })}
              <span aria-hidden className="w-2 shrink-0" />
            </div>
            {/* Indica que há mais opções à direita */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-bone to-transparent" />
          </div>

          {/* Painel visual */}
          <div className="lg:col-span-7">
            <div data-goal-panel className="relative bg-ink text-ice">
              <div className="relative aspect-[4/5] overflow-hidden bg-graphite sm:aspect-[16/11] lg:aspect-auto lg:h-[min(58svh,600px)] lg:min-h-[400px]">
                {/*
                  Pilha de imagens sempre montada (carregam juntas, de forma lazy, quando a seção se aproxima).
                  A ordem de camadas segue a ordem de seleção: a nova imagem é revelada POR CIMA da anterior,
                  que permanece visível — nunca há área vazia, mesmo com trocas rápidas.
                */}
                {/* Base estática: última imagem totalmente revelada. Garante que nunca haja área vazia. */}
                {goals.map((g, i) => (
                  <div
                    key={`base-${g.id}`}
                    aria-hidden
                    className={cn("absolute inset-0 z-0", settled === i ? "opacity-100" : "opacity-0")}
                  >
                    <Image
                      src={g.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: g.image.position }}
                    />
                  </div>
                ))}
                {goals.map((g, i) => {
                  const isActive = i === active;
                  return (
                    <motion.div
                      key={g.id}
                      aria-hidden={!isActive}
                      className="absolute inset-0"
                      style={{ zIndex: order.indexOf(i) + 1 }}
                      initial={false}
                      animate={{ clipPath: isActive ? ["inset(0 0 0 100%)", "inset(0 0 0 0%)"] : "inset(0 0 0 0%)" }}
                      transition={{ duration: 0.85, ease: EASE_IN_OUT }}
                      onAnimationComplete={() => {
                        if (i === activeRef.current) setSettled(i);
                      }}
                    >
                      <motion.div
                        className="absolute inset-0"
                        initial={false}
                        animate={{ scale: isActive ? [1.14, 1] : 1, x: isActive ? ["6%", "0%"] : "0%" }}
                        transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
                      >
                        <Image
                          src={g.image.src}
                          alt={isActive ? g.image.alt : ""}
                          fill
                          sizes="(min-width: 1024px) 55vw, 100vw"
                          className="object-cover"
                          style={{ objectPosition: g.image.position }}
                        />
                      </motion.div>
                    </motion.div>
                  );
                })}
                <div className="pointer-events-none absolute inset-0 z-[10] bg-gradient-to-t from-ink via-ink/25 to-ink/20" />

                {/* Indicador de etapa */}
                <div className="label absolute top-5 right-5 left-5 z-[11] flex items-center justify-between text-ice/85">
                  <span>Objetivo selecionado</span>
                  <span className="tabular-nums">
                    <span className="text-volt">0{active + 1}</span> / 0{goals.length}
                  </span>
                </div>

                {/* Título dinâmico — todos no mesmo espaço; troca imediata, sem espera */}
                <div className="absolute inset-x-0 bottom-0 z-[11] grid p-5 sm:p-8 lg:p-10">
                  {goals.map((g, gi) => {
                    const isActive = gi === active;
                    return (
                      <h3
                        key={g.id}
                        aria-hidden={!isActive}
                        className="font-display [grid-area:1/1] self-end text-[clamp(2.75rem,10vw,6.5rem)] lg:text-[clamp(3rem,5.6vw,6.5rem)]"
                      >
                        {g.title.map((line, i) => (
                          <span key={line} className="-mt-[0.14em] block overflow-hidden pt-[0.14em] pb-[0.04em]">
                            <motion.span
                              className={cn("block", i === 1 && "text-volt")}
                              initial={false}
                              animate={{ y: isActive ? "0%" : "110%" }}
                              transition={
                                isActive
                                  ? { duration: 0.75, delay: 0.12 + i * 0.07, ease: EASE_OUT_EXPO }
                                  : { duration: 0.35, ease: EASE_IN_OUT }
                              }
                            >
                              {line}
                            </motion.span>
                          </span>
                        ))}
                      </h3>
                    );
                  })}
                </div>
              </div>

              {/* Anúncio para leitores de tela */}
              <p className="sr-only" aria-live="polite">
                {goal.label}: {goal.title.join(" ")}
              </p>

              {/* Descrição + CTA — empilhados para manter a altura estável */}
              <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:p-10 2xl:grid-cols-[1.3fr_1fr]">
                <div className="grid">
                  {goals.map((g, gi) => {
                    const isActive = gi === active;
                    return (
                      <motion.div
                        key={g.id}
                        aria-hidden={!isActive}
                        className={cn("[grid-area:1/1]", !isActive && "pointer-events-none")}
                        initial={false}
                        animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
                        transition={{ duration: isActive ? 0.45 : 0.2, delay: isActive ? 0.1 : 0, ease: EASE_OUT_EXPO }}
                      >
                        <p className="text-[1.0625rem] leading-relaxed text-ice/85">{g.text}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {g.focus.map((f) => (
                            <li key={f} className="label border border-ice/25 px-3 py-2 text-ice/85">
                              {f}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="flex flex-col justify-end gap-3">
                  <CtaButton onClick={() => requestContact(goal.label)} className="w-full" size="lg" ariaLabel={goal.cta}>
                    <span className="inline-grid">
                      {goals.map((g, gi) => (
                        <motion.span
                          key={g.id}
                          aria-hidden
                          className="[grid-area:1/1]"
                          initial={false}
                          animate={{ opacity: gi === active ? 1 : 0, y: gi === active ? 0 : 6 }}
                          transition={{ duration: 0.25 }}
                        >
                          {g.cta}
                        </motion.span>
                      ))}
                    </span>
                  </CtaButton>
                </div>
              </div>
            </div>

            <p className="label mt-6 leading-relaxed !tracking-[0.12em] text-ink/60 lg:hidden">
              Demonstração de personalização. Não substitui avaliação individual e não representa prescrição de treino
              ou garantia de resultado.
            </p>
          </div>
        </div>

        {/* Encerramento da seção */}
        <div className="mt-16 flex flex-col items-start gap-6 border-t border-ink/15 pt-10 sm:mt-24 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-ink/80">Não encontrou exatamente o seu objetivo? A avaliação inicial existe para isso.</p>
          <CtaButton variant="ink" size="lg" onClick={() => requestContact()}>
            Quero treinar com você
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
