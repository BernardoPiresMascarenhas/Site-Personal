import { ContactProvider } from "@/components/providers/ContactProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { About } from "@/components/sections/About";
import { Modalities } from "@/components/sections/Modalities";
import { GoalSelector } from "@/components/sections/GoalSelector";
import { Method } from "@/components/sections/Method";
import { Movement } from "@/components/sections/Movement";
import { Formats } from "@/components/sections/Formats";
import { Pillars } from "@/components/sections/Pillars";
import { Experience } from "@/components/sections/Experience";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Marquee } from "@/components/ui/Marquee";
import { brand, faq, trainer } from "@/data/site";

const words = ["Força", "Foco", "Movimento", "Evolução", "Disciplina", "Performance"];

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: `${brand.name} ${brand.tagline}`,
      description: brand.description,
      url: brand.siteUrl,
      founder: { "@type": "Person", name: `${trainer.firstName} ${trainer.lastName}`, jobTitle: trainer.role },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <ContactProvider>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee items={[...words, ...words]} />
        <Manifesto />
        <About />
        <Modalities />
        <GoalSelector />
        <Method />
        <Movement />
        <Formats />
        <Pillars />
        <Experience />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </ContactProvider>
  );
}
