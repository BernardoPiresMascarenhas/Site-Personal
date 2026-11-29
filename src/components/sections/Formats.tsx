"use client";

import Image from "@/components/ui/Picture";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { formats } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { CtaButton } from "@/components/ui/CtaButton";
import { useContact } from "@/components/providers/ContactProvider";
import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Formats() {
  const { requestContact } = useContact();
  const items = formats.filter((f) => f.enabled);

  return (
    <section id="formatos" aria-labelledby="formatos-title" className="on-light relative overflow-clip bg-ice py-24 text-ink sm:py-32 lg:py-40">
      <div aria-hidden className="grid-lines-ink pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionTag index="08" label="Formatos de acompanhamento" tone="light" />
            <RevealText
              as="h2"
              id="formatos-title"
              lines={["Presencial ou online.", { text: "Mesmo método.", className: "text-ink/35" }]}
              className="font-display mt-8 text-[clamp(2.75rem,9vw,8rem)]"
            />
          </div>
          <Reveal className="lg:col-span-4">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-ink/80">
              Escolha o formato que encaixa na sua rotina. Local, horários e disponibilidade são definidos diretamente
              com o profissional.
            </p>
          </Reveal>
        </div>

        <div className={cn("mt-16 grid grid-cols-1 gap-16 sm:mt-20", items.length > 1 && "md:grid-cols-2 md:gap-6 lg:gap-10")}>
          {items.map((f, i) => (
            <article key={f.id} className={cn("group", i === 1 && "md:mt-28 lg:mt-40")}>
              {/* Observador no wrapper sem recorte; a máscara é aplicada no filho via variants */}
              <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
              <motion.div
                className="relative aspect-[4/5] overflow-hidden bg-ink sm:aspect-[5/5]"
                variants={{
                  hidden: { clipPath: i === 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" },
                  show: { clipPath: "inset(0 0% 0 0%)", transition: { duration: 0.95, ease: EASE_IN_OUT } },
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  variants={{ hidden: { scale: 1.18 }, show: { scale: 1, transition: { duration: 1.4, ease: EASE_OUT_EXPO } } }}
                >
                  <Image
                    src={f.image.src}
                    alt={f.image.alt}
                    fill
                    sizes="(min-width: 768px) 48vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                    style={{ objectPosition: f.image.position }}
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/25" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6">
                  <span className="label bg-volt px-2.5 py-1.5 text-ink">{f.label}</span>
                  <span className="font-display text-[clamp(4rem,9vw,7rem)] text-outline-ice">0{i + 1}</span>
                </div>
                <h3 className="font-display absolute bottom-5 left-5 text-[clamp(2.6rem,6vw,5rem)] text-ice sm:bottom-6 sm:left-6">
                  {f.title.split(" ")[0]}
                  <br />
                  {f.title.split(" ").slice(1).join(" ")}
                </h3>
              </motion.div>
              </motion.div>

              <Reveal className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="max-w-md text-[1.0625rem] leading-relaxed text-ink/80">{f.text}</p>
                  <ul className="mt-6 space-y-3">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-[0.95rem] text-ink/85">
                        <span className="grid size-5 shrink-0 place-items-center bg-ink text-volt">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal className="mt-8">
                <CtaButton variant="ink" onClick={() => requestContact(f.title)}>
                  {f.cta}
                </CtaButton>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
