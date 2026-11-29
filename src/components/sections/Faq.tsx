"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { faq } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { CtaButton } from "@/components/ui/CtaButton";
import { useContact } from "@/components/providers/ContactProvider";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const { requestContact } = useContact();
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="on-light relative bg-ice py-24 text-ink sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionTag index="11" label="Perguntas frequentes" tone="light" />
            <RevealText
              as="h2"
              id="faq-title"
              lines={["Antes do", "primeiro treino."]}
              className="font-display mt-8 text-[clamp(2.75rem,8vw,6rem)]"
            />
            <Reveal className="mt-8 hidden lg:block">
              <p className="max-w-xs text-ink/75">Ficou alguma dúvida? Ela pode ser respondida no primeiro contato.</p>
              <div className="mt-6">
                <CtaButton variant="ghost-ink" onClick={() => requestContact()}>
                  Falar com o treinador
                </CtaButton>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-ink/15">
            {faq.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${baseId}-q-${i}`;
              const panelId = `${baseId}-a-${i}`;
              return (
                <li key={item.q} className="border-b border-ink/15">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex min-h-16 w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-7"
                    >
                      <span className={cn("label w-8 shrink-0 transition-colors", isOpen ? "text-ink" : "text-ink/55")}>
                        0{i + 1}
                      </span>
                      <span className="flex-1 text-[clamp(1.15rem,2.2vw,1.6rem)] leading-snug font-semibold tracking-[-0.015em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">
                        {item.q}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 sm:size-11",
                          isOpen ? "border-ink bg-ink text-volt" : "border-ink/20 group-hover:border-ink",
                        )}
                      >
                        <span className="absolute h-[1.5px] w-3.5 bg-current" />
                        <span
                          className={cn(
                            "absolute h-3.5 w-[1.5px] bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
                            isOpen && "rotate-90 scale-y-0",
                          )}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pr-2 pb-7 pl-12 text-[1.0625rem] leading-relaxed text-ink/80 sm:pr-14 sm:pl-14">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          <div className="mt-10 lg:hidden">
            <CtaButton variant="ghost-ink" onClick={() => requestContact()}>
              Falar com o treinador
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
