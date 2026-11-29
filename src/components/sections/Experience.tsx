"use client";

import { Quote } from "lucide-react";
import { experience, testimonials } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";

/**
 * A experiência de acompanhamento + depoimentos.
 *
 * Os depoimentos só aparecem quando `testimonials` (src/data/site.ts) tiver
 * conteúdo REAL e AUTORIZADO. Enquanto a lista estiver vazia, nada é exibido
 * no lugar — sem cards de exemplo, sem conteúdo inventado.
 */
export function Experience() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section aria-labelledby="experiencia-title" className="relative overflow-clip bg-graphite py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-5">
            <SectionTag index="10" label="A experiência" />
            <RevealText
              as="h2"
              id="experiencia-title"
              lines={["O que muda", "quando alguém", { text: "treina com você.", className: "text-steel" }]}
              className="font-display mt-8 text-[clamp(2.6rem,7vw,5.25rem)]"
            />
          </div>

          <ul className="border-t border-ice/15 lg:col-span-6 lg:col-start-7">
            {experience.map((e, i) => (
              <Reveal
                as="li"
                key={e.title}
                delay={i * 0.06}
                className="grid grid-cols-[2.25rem_1fr] gap-x-4 border-b border-ice/15 py-6 sm:grid-cols-[3rem_1fr_1fr] sm:gap-x-6 sm:py-7"
              >
                <span className="label pt-1.5 text-volt">0{i + 1}</span>
                <h3 className="text-xl leading-snug font-semibold tracking-tight">{e.title}</h3>
                <p className="col-start-2 mt-1.5 leading-relaxed text-ice/75 sm:col-start-3 sm:mt-0">{e.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        {hasTestimonials && (
          <div className="mt-20 sm:mt-28">
            <p className="label border-b border-ice/15 pb-4 text-ice/80">Depoimentos de alunos</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {testimonials.map((t, i) => (
                <Reveal as="li" key={i} delay={i * 0.06} className="bg-ink p-8">
                  <Quote aria-hidden className="size-6 text-volt" />
                  <blockquote className="mt-5 text-xl leading-snug font-medium text-balance">“{t.quote}”</blockquote>
                  <p className="label mt-6 text-ice/80">
                    {t.name} · {t.context}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
