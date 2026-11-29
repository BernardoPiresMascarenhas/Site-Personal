"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { brand, contact, credits, navigation, trainer } from "@/data/site";
import { LogoMark } from "@/components/ui/Logo";
import { useContact } from "@/components/providers/ContactProvider";
import { hasEmail } from "@/lib/contact";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function Footer() {
  const { requestContact } = useContact();
  const year = new Date().getFullYear();

  const channels: { label: string; value: string; href?: string; onClick?: () => void }[] = [
    {
      label: "WhatsApp",
      value: contact.whatsapp ? "Conversar agora" : "A configurar",
      onClick: () => requestContact(),
    },
    {
      label: "Instagram",
      value: contact.instagramHandle || "A configurar",
      href: contact.instagram || undefined,
    },
    {
      label: "E-mail",
      value: hasEmail() ? contact.email : "A configurar",
      href: hasEmail() ? `mailto:${contact.email}` : undefined,
    },
    { label: "Localização", value: contact.location || "A configurar" },
  ];

  return (
    <footer className="relative overflow-clip bg-ink pt-20 sm:pt-28">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-ice">
              <LogoMark className="size-10" />
              <div>
                <p className="font-wide text-lg !tracking-[0.2em]">{brand.name}</p>
                <p className="label text-steel">{brand.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm leading-relaxed text-ice/75">{brand.description}</p>
            <p className="label mt-6 text-steel">
              {trainer.firstName} {trainer.lastName} · {trainer.role}
              {trainer.registry ? ` · ${trainer.registry}` : ""}
            </p>
          </div>

          <nav aria-label="Rodapé" className="lg:col-span-2 lg:col-start-6">
            <p className="label text-steel">Navegação</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
              {navigation.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-underline text-ice/80 hover:text-ice">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="label text-steel">Contato</p>
            <ul className="mt-5 border-t border-ice/10">
              {channels.map((c) => {
                const content = (
                  <>
                    <span className="label text-steel">{c.label}</span>
                    <span className="flex items-center gap-2 text-ice/85 group-hover:text-volt">
                      {c.value}
                      {(c.href || c.onClick) && <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                    </span>
                  </>
                );
                const cls = "group flex min-h-12 w-full items-center justify-between gap-4 border-b border-ice/10 py-3 text-left";
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>
                        {content}
                      </a>
                    ) : c.onClick ? (
                      <button type="button" onClick={c.onClick} className={cls}>
                        {content}
                      </button>
                    ) : (
                      <div className={cls}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            {contact.businessInfo && <p className="label mt-4 text-steel">{contact.businessInfo}</p>}
          </div>
        </div>

        {/* Assinatura monumental */}
        <div className="relative mt-20 sm:mt-28" aria-hidden>
          <motion.p
            className="font-display text-center text-[24.5vw] leading-[0.78] text-ice select-none lg:text-[22vw]"
            initial={{ y: "30%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
          >
            VÉRTICE<span className="text-volt">.</span>
          </motion.p>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-ice/10 py-8 text-[0.8125rem] text-steel lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {brand.name} {brand.tagline}. Todos os direitos reservados.
          </p>
          {brand.isDemo && (
            <p className="flex items-center gap-2">
              <span className="size-1.5 bg-volt" />
              Projeto demonstrativo — marca, profissional e conteúdos fictícios. {credits.photos}.
            </p>
          )}
          <div className="flex items-center justify-between gap-6">
            <a href={credits.designerUrl} target="_blank" rel="noopener noreferrer" className="group text-ice/80 hover:text-ice">
              Design &amp; Development — <span className="link-underline font-semibold text-ice">{credits.designer}</span>
            </a>
            <a href="#topo" aria-label="Voltar ao topo" className="grid size-11 place-items-center rounded-full border border-ice/20 text-ice transition-colors hover:border-volt hover:bg-volt hover:text-ink">
              <ArrowUp className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
