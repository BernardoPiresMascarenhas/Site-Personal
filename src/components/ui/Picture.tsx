import { preload as preloadResource } from "react-dom";
import manifest from "@/data/images.generated.json";

/**
 * Imagem estática pré-otimizada (AVIF + WebP), servida direto de /public/img.
 * Substitui o next/image sem usar o serviço de transformação da Vercel.
 *
 * As variantes são geradas por `npm run images` (scripts/optimize-images.mjs).
 * A API espelha o uso anterior (`fill`, `sizes`, `preload`), sempre no modo "fill":
 * a imagem ocupa o contêiner posicionado e é recortada com object-fit.
 */
type Entry = { width: number; height: number; hash: string; widths: number[] };
const images = manifest as Record<string, Entry>;

type Props = {
  /** Caminho lógico, ex.: "/images/hero-barbell.jpg" (o nome do arquivo identifica a imagem). */
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
  /** Mantido por compatibilidade: o componente sempre preenche o contêiner. */
  fill?: boolean;
  /** Imagem prioritária (LCP): carregamento imediato + <link rel="preload"> do AVIF. */
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
};

function entryFor(src: string) {
  const name = src.split("/").pop()!.replace(/\.[^.]+$/, "");
  const entry = images[name];
  if (!entry) throw new Error(`Imagem "${name}" não encontrada. Rode "npm run images".`);
  return { name, entry };
}

const url = (name: string, e: Entry, w: number, ext: "avif" | "webp") => `/img/${name}-${w}.${e.hash}.${ext}`;
const srcSet = (name: string, e: Entry, ext: "avif" | "webp") =>
  e.widths.map((w) => `${url(name, e, w, ext)} ${w}w`).join(", ");

export default function Picture({ src, alt, sizes, className, style, preload = false, fetchPriority }: Props) {
  const { name, entry } = entryFor(src);
  const avif = srcSet(name, entry, "avif");
  const webp = srcSet(name, entry, "webp");
  const fallback = url(name, entry, entry.widths[Math.min(1, entry.widths.length - 1)], "webp");

  if (preload) {
    // Navegadores sem AVIF ignoram este preload (type) e usam o <source> WebP normalmente.
    preloadResource(url(name, entry, entry.widths[entry.widths.length - 1], "avif"), {
      as: "image",
      type: "image/avif",
      imageSrcSet: avif,
      imageSizes: sizes,
      fetchPriority: "high",
    });
  }

  return (
    <picture>
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallback}
        alt={alt}
        width={entry.width}
        height={entry.height}
        sizes={sizes}
        loading={preload ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={fetchPriority ?? (preload ? "high" : undefined)}
        className={className}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent", ...style }}
      />
    </picture>
  );
}
