"use client";

import Image from "@/components/ui/Picture";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { movement, type ImageAsset } from "@/data/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { EASE_IN_OUT } from "@/lib/motion";
import { cn } from "@/lib/cn";

const [W1, W2, W3, W4] = movement.words;
const F = movement.frames;

/**
 * Trilho horizontal (desktop): sequência editorial alternando palavras e
 * fotografias em formatos variados, guiada pelo scroll vertical.
 */
type Item =
  | { kind: "word"; text: string; outline?: boolean; accent?: boolean }
  | { kind: "frame"; image: ImageAsset; size: "tall" | "wide" | "square"; align: "top" | "center" | "bottom"; caption: string };

const track: Item[] = [
  { kind: "word", text: W1 },
  { kind: "frame", image: F[0], size: "tall", align: "top", caption: "Tração · Barra fixa" },
  { kind: "frame", image: F[2], size: "wide", align: "bottom", caption: "Força · Levantamento" },
  { kind: "word", text: W2, outline: true },
  { kind: "frame", image: F[3], size: "tall", align: "center", caption: "Potência · Saco de pancada" },
  { kind: "word", text: W3 },
  { kind: "frame", image: F[4], size: "tall", align: "bottom", caption: "Velocidade · Corrida" },
  { kind: "frame", image: F[1], size: "square", align: "top", caption: "Ritmo · Pista" },
  { kind: "word", text: W4, accent: true },
];

export function Movement() {
  return (
    <section aria-labelledby="movimento-title" className="relative bg-ink">
      <h2 id="movimento-title" className="sr-only">
        Movimento em destaque: {movement.words.join(" ")}
      </h2>
      <DesktopTrack />
      <MobileSequence />
    </section>
  );
}

function DesktopTrack() {
  const outer = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bgX = useTransform(smooth, [0, 1], ["0%", "-30%"]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const counter = useTransform(scrollYProgress, (v) => `0${Math.min(4, Math.floor(v * 4) + 1)}`);

  if (reduce) {
    // Sem scroll-jacking visual: grade estática e legível.
    return (
      <div className="mx-auto hidden max-w-[1680px] px-12 py-32 lg:block">
        <SectionTag index="07" label="Movimento em destaque" />
        <div className="mt-12 grid grid-cols-3 gap-4">
          {F.slice(0, 6).map((f) => (
            <div key={f.src} className="relative aspect-[3/4] overflow-hidden">
              <Image src={f.src} alt={f.alt} fill sizes="30vw" className="object-cover" style={{ objectPosition: f.position }} />
            </div>
          ))}
        </div>
        <p className="font-display mt-12 text-[8vw]">{movement.words.join(" ")}</p>
      </div>
    );
  }

  return (
    <div ref={outer} className="relative hidden lg:block" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Tipografia de fundo, mais lenta */}
        <motion.div
          aria-hidden
          style={{ x: bgX }}
          className="font-display pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-[44vh] whitespace-nowrap text-ice/[0.035]"
        >
          MOVIMENTO · MOVIMENTO · MOVIMENTO
        </motion.div>

        <div className="absolute top-0 right-0 left-0 z-10 mx-auto flex max-w-[1680px] items-center justify-between px-12 pt-28">
          <SectionTag index="07" label="Movimento em destaque" />
          <span className="label text-steel">
            Frame <motion.span className="text-volt tabular-nums">{counter}</motion.span> / 04
          </span>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="absolute inset-y-0 left-0 flex items-center gap-[4vw] pr-[8vw] pl-12 will-change-transform">
          {track.map((item, i) =>
            item.kind === "word" ? (
              <WordPanel key={i} {...item} />
            ) : (
              <FramePanel key={i} item={item} progress={smooth} index={i} total={track.length} />
            ),
          )}
        </motion.div>

        <div className="absolute right-12 bottom-8 left-12 z-10 flex items-center gap-6">
          <span className="label text-steel">Força</span>
          <div className="relative h-px flex-1 bg-ice/15">
            <motion.div className="absolute inset-0 origin-left bg-volt" style={{ scaleX: bar }} />
          </div>
          <span className="label text-steel">Evolução</span>
        </div>
      </div>
    </div>
  );
}

function WordPanel({ text, outline, accent }: { text: string; outline?: boolean; accent?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden>
      <span
        className={cn(
          "font-display block text-[min(30vh,22vw)] leading-[0.8]",
          outline && "text-outline-ice [-webkit-text-stroke-width:2px]",
          accent && "text-volt",
        )}
      >
        {text}
      </span>
    </div>
  );
}

function FramePanel({
  item,
  progress,
  index,
  total,
}: {
  item: Extract<Item, { kind: "frame" }>;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const center = index / (total - 1);
  const innerX = useTransform(progress, [center - 0.35, center + 0.35], ["-12%", "12%"]);
  // Revelação guiada pelo próprio trilho (não depende de IntersectionObserver)
  const reveal = useTransform(progress, [center - 0.32, center - 0.12], [100, 0], { clamp: true });
  const clipPath = useTransform(reveal, (v) => `inset(0 0 0 ${v}%)`);
  const scale = useTransform(reveal, [100, 0], [1.25, 1]);
  const sizes = {
    tall: "h-[62vh] w-[min(36vh,26vw)]",
    wide: "h-[46vh] w-[min(70vh,44vw)]",
    square: "h-[44vh] w-[44vh]",
  } as const;
  const align = { top: "self-start mt-[18vh]", center: "self-center", bottom: "self-end mb-[16vh]" } as const;

  return (
    <figure className={cn("relative shrink-0", align[item.align])}>
      <motion.div
        className={cn("relative overflow-hidden bg-graphite", sizes[item.size])}
        style={{ clipPath }}
      >
        <motion.div className="absolute inset-y-0 -inset-x-[14%]" style={{ x: innerX, scale }}>
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="40vw"
            className="object-cover"
            style={{ objectPosition: item.image.position }}
          />
        </motion.div>
      </motion.div>
      <figcaption className="label mt-3 flex items-center gap-2 text-steel">
        <span className="size-1.5 bg-volt" />
        {item.caption}
      </figcaption>
    </figure>
  );
}

/* ---------- Mobile/tablet ---------- */

function MobileSequence() {
  return (
    <div className="overflow-clip py-24 sm:py-32 lg:hidden">
      <div className="px-5 sm:px-8">
        <SectionTag index="07" label="Movimento em destaque" />
      </div>
      <KineticWord text={W1} from="14%" to="-14%" />
      <MaskedFrame image={F[0]} className="ml-auto mr-5 w-[68%] sm:mr-8" aspect="aspect-[3/4]" caption="Tração · Barra fixa" />
      <KineticWord text={W2} from="-14%" to="14%" outline />
      <div className="grid grid-cols-2 gap-3 px-5 sm:px-8">
        <MaskedFrame image={F[3]} aspect="aspect-[3/4.4]" caption="Potência" />
        <MaskedFrame image={F[4]} className="mt-16" aspect="aspect-[3/4.4]" caption="Velocidade" />
      </div>
      <KineticWord text={W3} from="10%" to="-10%" />
      <MaskedFrame image={F[2]} className="mx-5 sm:mx-8" aspect="aspect-[4/3]" caption="Força · Levantamento" />
      <KineticWord text={W4} from="-12%" to="12%" accent />
    </div>
  );
}

function KineticWord({ text, from, to, outline, accent }: { text: string; from: string; to: string; outline?: boolean; accent?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [from, to]);
  // Tamanho proporcional ao número de letras: a palavra cabe inteira na largura útil
  // quando o deslocamento passa por zero (meio da tela). Fator 0,56 ≈ largura média da letra.
  const fontSize = `min(30vw, 13rem, calc((100vw - 4rem) / ${(text.length * 0.56).toFixed(2)}))`;
  return (
    <div ref={ref} aria-hidden className="my-8 px-5 sm:my-12 sm:px-8">
      <motion.span
        style={{ x, fontSize }}
        className={cn(
          "font-display block w-max leading-[0.82] whitespace-nowrap",
          outline && "text-outline-ice",
          accent && "text-volt",
        )}
      >
        {text}
      </motion.span>
    </div>
  );
}

function MaskedFrame({ image, className, caption, aspect }: { image: ImageAsset; className?: string; caption: string; aspect: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);
  return (
    <motion.figure className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        ref={ref}
        className={cn("relative w-full overflow-hidden bg-graphite", aspect)}
        variants={{
          hidden: { clipPath: "inset(14% 14% 14% 14%)" },
          show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.9, ease: EASE_IN_OUT } },
        }}
      >
        <motion.div className="absolute -inset-y-[12%] inset-x-0" style={{ y }}>
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 60vw, 90vw" className="object-cover" style={{ objectPosition: image.position }} />
        </motion.div>
      </motion.div>
      <figcaption className="label mt-2.5 flex items-center gap-2 text-steel">
        <span className="size-1.5 bg-volt" />
        {caption}
      </figcaption>
    </motion.figure>
  );
}
