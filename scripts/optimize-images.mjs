/**
 * VÉRTICE — pipeline de imagens pré-otimizadas (sem Image Optimization da Vercel).
 *
 * Lê os originais em `assets/images/originals/` (fora de `public/`, não vão para o deploy)
 * e gera em `public/img/` versões AVIF + WebP nas larguras realmente usadas pelo layout.
 * Também escreve `src/data/images.generated.json`, consumido pelo componente <Picture>.
 *
 * Uso: npm run images
 *
 * Qualidade (validada com PSNR e comparação visual em fundos escuros, pele e tons de laranja):
 *  - AVIF q48, croma 4:4:4, effort 6, a partir do original sem perdas — ~8% mais leve que o
 *    otimizador da Vercel entregava (AVIF q47 4:2:0 a partir de JPG), com fidelidade igual ou maior em
 *    todas as imagens testadas (inclusive nas sombras) e sem perda de saturação no laranja.
 *  - WebP q80 — fallback para navegadores sem AVIF.
 * Nunca amplia: larguras acima do original são descartadas (o original entra como maior variante).
 */
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "assets/images/originals");
const OUT = path.join(ROOT, "public/img");
const MANIFEST = path.join(ROOT, "src/data/images.generated.json");

const AVIF = { quality: 48, effort: 6, chromaSubsampling: "4:4:4" };
const WEBP = { quality: 80, effort: 6, smartSubsample: true };

/**
 * Larguras geradas: a mesma escada que o otimizador da Vercel usava (deviceSizes), para que cada
 * tela baixe exatamente a mesma resolução de antes — sem perda de nitidez e sem peso extra.
 * Limitada à largura do original (nunca amplia) e sem degraus quase iguais (< 5% de diferença).
 */
const LADDER = [640, 750, 828, 1080, 1280, 1600, 1920, 2048];

function widthsFor(sourceWidth) {
  const out = LADDER.filter((w) => w < sourceWidth);
  if (sourceWidth <= LADDER[LADDER.length - 1]) out.push(sourceWidth);
  // remove degraus redundantes (ex.: 1080 quando o original tem 1122)
  return out.filter((w, i) => i === out.length - 1 || out[i + 1] / w > 1.05);
}

const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g|webp|tiff?)$/i.test(f)).sort();
await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const manifest = {};
let count = 0;
let bytes = { avif: 0, webp: 0 };

for (const file of files) {
  const name = file.replace(/\.[^.]+$/, "");
  const input = await readFile(path.join(SRC, file));
  const meta = await sharp(input).metadata();
  const widths = widthsFor(meta.width);
  // hash curto do original + configuração: muda quando a imagem ou a qualidade mudam (cache imutável)
  const hash = createHash("sha1").update(input).update(JSON.stringify([AVIF, WEBP])).digest("hex").slice(0, 8);

  const variants = [];
  for (const w of widths) {
    const base = sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).toColorspace("srgb");
    const stem = `${name}-${w}.${hash}`;
    const a = await base.clone().avif(AVIF).toFile(path.join(OUT, `${stem}.avif`));
    const b = await base.clone().webp(WEBP).toFile(path.join(OUT, `${stem}.webp`));
    bytes.avif += a.size;
    bytes.webp += b.size;
    count += 2;
    variants.push(w);
  }
  manifest[name] = { width: meta.width, height: meta.height, hash, widths: variants };
  console.log(`${name.padEnd(22)} ${meta.width}×${meta.height} → ${variants.join(", ")}`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  `\n${files.length} originais → ${count} arquivos | AVIF ${Math.round(bytes.avif / 1024)} KB · WebP ${Math.round(bytes.webp / 1024)} KB`,
);
