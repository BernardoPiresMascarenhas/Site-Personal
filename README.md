# VÉRTICE | Performance Training

Site conceitual de personal trainer — projeto demonstrativo de portfólio.
Marca, profissional (Rafael Monteiro) e conteúdos são **fictícios**.

**Design & Development — [Bernardo Pires](https://www.bernardopiresdev.com.br/)**

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4
- Motion (`motion/react`), sem GSAP
- Lucide React
- Fontes locais via `next/font/local` (Archivo variável com eixo de largura + Inter Tight) — o build não depende de download de fontes

## Rodando

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção
npm start        # servir o build
npm run lint     # checagem de tipos
```

## Personalização para um cliente real

Quase tudo está em **`src/data/site.ts`**:

| Bloco | O que editar |
| --- | --- |
| `brand` | nome, tagline, URL do site (`siteUrl`, usado em SEO/OG), `isDemo` (desligue para remover avisos de demonstração) |
| `trainer` | nome, cargo, `registry` (CREF), `credentials`, foto, apresentação, filosofia |
| `contact` | `whatsapp` (só dígitos, ex.: `5511999999999`), mensagem padrão, Instagram, e-mail, localização, dados profissionais |
| `modalities`, `goals`, `method`, `formats`, `pillars`, `faq` | textos, imagens e CTAs de cada seção |
| `testimonials` | depoimentos **reais e autorizados** — com a lista preenchida, a seção troca a estrutura de exemplo pelos depoimentos |

Comportamentos importantes:

- **WhatsApp**: enquanto `contact.whatsapp` estiver vazio, todos os CTAs abrem um modal informando que o projeto é demonstrativo. Com um número válido, abrem o WhatsApp (o seletor de objetivos já preenche o objetivo escolhido na mensagem).
- **Credenciais**: com `registry` e `credentials` vazios, aparece um bloco reservado identificado; nada é inventado.
- **Formatos**: cada formato tem `enabled` para ligar/desligar presencial ou online.
- **Cores**: tokens em `src/app/globals.css` (`@theme`). Tipografia em `src/lib/fonts.ts`.
- **Imagens**: veja "Imagens otimizadas" abaixo. Os textos alternativos ficam em `site.ts`. A imagem de compartilhamento fica em `src/app/opengraph-image.jpg` e `twitter-image.jpg`.

## Imagens otimizadas (sem Image Optimization da Vercel)

As fotos são servidas como arquivos estáticos pré-otimizados — o site não usa `/_next/image`
(`images.unoptimized: true` em `next.config.ts`), portanto não consome transformações da Vercel.

- **Originais** (alta qualidade, fora do deploy): `assets/images/originals/<nome>.png|jpg`
- **Geradas**: `public/img/<nome>-<largura>.<hash>.avif|webp` + `src/data/images.generated.json`
- **Componente**: `src/components/ui/Picture.tsx` (`<picture>` com AVIF, fallback WebP, `srcset`/`sizes`, lazy loading; o hero usa `preload`)

Para trocar ou adicionar uma foto:

1. Salve o original em `assets/images/originals/` com o nome usado no `site.ts` (ex.: `goal-massa.png` para `/images/goal-massa.jpg`).
2. Rode `npm run images` (AVIF q48 4:4:4 + WebP q80, larguras 640–2048 limitadas ao tamanho do original).
3. Faça o build normalmente. Os nomes incluem hash do conteúdo, então o cache longo (`immutable`) nunca serve uma versão antiga.

## Estrutura

```
src/
  app/            layout, página, metadata, favicon (icon.svg), OG, robots, sitemap, manifest
  data/site.ts    conteúdo e configuração central
  components/
    layout/       Header (menu móvel), Footer
    sections/     Hero, Manifesto, About, Modalities, GoalSelector, Method,
                  Movement, Formats, Pillars, Experience, Faq, FinalCta
    ui/           RevealText, Reveal, CtaButton (magnético), Marquee, SectionTag, Logo
    providers/    ContactProvider (WhatsApp / modal demonstrativo), MotionProvider
  lib/            fontes, contato, utilitários
```

## Créditos das imagens

**Geradas por IA** (ilustrativas; as pessoas retratadas não existem): todas as imagens de
`public/images/`, exceto o hero. Os originais em PNG estão em `public/imagesChat/`.

**Unsplash** ([Unsplash License](https://unsplash.com/license)): `hero-barbell.jpg` —
https://unsplash.com/photos/9dzWZQWZMdE

## Versão anterior (imagens do Unsplash)

A versão com todas as fotos do Unsplash está guardada em `_backup/versao-unsplash/`.
Para voltar a ela:

```bash
rm -rf public/images && cp -r _backup/versao-unsplash/images public/images
cp _backup/versao-unsplash/site.ts src/data/site.ts
cp _backup/versao-unsplash/README.md README.md
```
