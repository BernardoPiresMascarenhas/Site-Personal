"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { brand, contact, navigation } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { useContact } from "@/components/providers/ContactProvider";
import { EASE_OUT_EXPO, EASE_IN_OUT } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Header() {
  const { requestContact } = useContact();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Header sempre visível: apenas ganha fundo sólido após o início da rolagem.
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.15 }}
        className="fixed inset-x-0 top-0 z-50 px-2.5 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-5 sm:pt-4"
      >
        <div
          className={cn(
            "relative mx-auto flex h-[3.25rem] max-w-[1680px] items-center justify-between gap-4 pl-3.5 pr-1 transition-[background-color,backdrop-filter,border-color] duration-500 sm:h-16 sm:pl-6 sm:pr-2",
            "border",
            solid || menuOpen
              ? "border-ice/10 bg-ink/80 backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent bg-transparent",
          )}
        >
          <a href="#topo" className="relative z-10 text-ice" aria-label={`${brand.name} — voltar ao início`}>
            <Logo />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative block overflow-hidden px-3 py-2 text-[0.8125rem] font-medium text-ice/75 transition-colors hover:text-ice"
                  >
                    <span className="block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="absolute inset-x-3 top-full block text-volt transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full"
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => requestContact()}
              className="group relative hidden h-11 items-center gap-2 overflow-hidden bg-volt px-5 text-ink sm:inline-flex sm:h-12"
            >
              <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-ice transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
              <span className="label relative !text-[0.68rem]">Agendar avaliação</span>
              <ArrowUpRight className="relative size-4 transition-transform duration-300 group-hover:rotate-45" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="relative grid size-11 place-items-center text-ice lg:hidden sm:size-12"
            >
              <span className="relative block h-3 w-6">
                <span
                  className={cn(
                    "absolute left-0 block h-[2px] w-6 bg-current transition-all duration-500 ease-[var(--ease-out-expo)]",
                    menuOpen ? "top-[5px] rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute right-0 block h-[2px] bg-current transition-all duration-500 ease-[var(--ease-out-expo)]",
                    menuOpen ? "top-[5px] w-6 -rotate-45" : "top-[10px] w-4",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        onCta={() => {
          closeMenu();
          requestContact();
        }}
      />
    </>
  );
}

function MobileMenu({ open, onClose, onCta }: { open: boolean; onClose: () => void; onCta: () => void }) {
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Fecha ao migrar para o desktop
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const fn = () => mql.matches && onClose();
    mql.addEventListener("change", fn);
    return () => mql.removeEventListener("change", fn);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-40 flex flex-col bg-ink lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: EASE_IN_OUT }}
        >
          <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
          <nav aria-label="Menu móvel" className="relative flex flex-1 flex-col justify-center px-6 pt-[calc(5.5rem+env(safe-area-inset-top))] pb-6 xs:px-8">
            <ul className="flex flex-col">
              {navigation.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-ice/10">
                  <motion.a
                    href={item.href}
                    onClick={onClose}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%", transition: { duration: 0.3 } }}
                    transition={{ duration: 0.8, delay: 0.25 + i * 0.05, ease: EASE_OUT_EXPO }}
                    className="group flex items-baseline justify-between py-3 active:text-volt min-[380px]:py-3.5"
                  >
                    <span className="font-display text-[clamp(2.4rem,12vw,4.5rem)] transition-colors group-hover:text-volt">
                      {item.label}
                    </span>
                    <span className="label text-steel">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>
          <motion.div
            className="relative flex flex-col gap-4 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] xs:px-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: EASE_OUT_EXPO }}
          >
            <button
              type="button"
              onClick={onCta}
              className="flex h-14 w-full items-center justify-between bg-volt px-6 text-ink active:bg-ice"
            >
              <span className="label !text-[0.75rem]">Agendar avaliação</span>
              <ArrowUpRight className="size-5" />
            </button>
            <div className="label flex justify-between text-steel">
              <span>{brand.tagline}</span>
              {contact.instagram ? (
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="text-ice">
                  Instagram
                </a>
              ) : (
                <span>Projeto demonstrativo</span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
