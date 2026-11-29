import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { archivo, interTight } from "@/lib/fonts";
import { brand, trainer } from "@/data/site";
import "./globals.css";

const title = `${brand.name} | ${brand.tagline} — ${trainer.firstName} ${trainer.lastName}`;

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: title, template: `%s | ${brand.name}` },
  description: brand.description,
  applicationName: brand.name,
  keywords: ["personal trainer", "treinamento personalizado", "hipertrofia", "condicionamento físico", "performance esportiva", "consultoria online"],
  authors: [{ name: "Bernardo Pires", url: "https://www.bernardopiresdev.com.br/" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: brand.name,
    title,
    description: brand.description,
  },
  twitter: { card: "summary_large_image", title, description: brand.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0d0c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${interTight.variable}`}>
      <body>
        <a
          href="#conteudo"
          className="label fixed top-3 left-3 z-[200] -translate-y-24 bg-volt px-4 py-3 text-ink transition-transform focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
