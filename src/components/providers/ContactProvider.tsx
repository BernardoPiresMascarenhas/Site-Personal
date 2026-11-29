"use client";

import { AnimatePresence, motion } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { brand, contact, credits } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/contact";
import { EASE_OUT_EXPO } from "@/lib/motion";

type ContactContextValue = {
  /** Abre o WhatsApp quando configurado; caso contrário, exibe o modal demonstrativo. */
  requestContact: (intent?: string) => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside <ContactProvider>");
  return ctx;
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<string | undefined>();
  const returnFocus = useRef<HTMLElement | null>(null);

  const requestContact = useCallback((nextIntent?: string) => {
    const message = nextIntent
      ? `${contact.whatsappMessage} Objetivo: ${nextIntent}.`
      : contact.whatsappMessage;
    const url = getWhatsAppUrl(message);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    returnFocus.current = document.activeElement as HTMLElement | null;
    setIntent(nextIntent);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => returnFocus.current?.focus());
  }, []);

  return (
    <ContactContext.Provider value={{ requestContact }}>
      {children}
      <AnimatePresence>{open && <DemoModal intent={intent} onClose={close} />}</AnimatePresence>
    </ContactContext.Provider>
  );
}

function DemoModal({ intent, onClose }: { intent?: string; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel) {
        const focusables = panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button
        type="button"
        aria-label="Fechar aviso"
        tabIndex={-1}
        className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        aria-describedby="demo-modal-desc"
        className="relative w-full max-w-lg overflow-hidden bg-ice text-ink sm:rounded-none"
        initial={{ y: 60, opacity: 0, clipPath: "inset(12% 0 0 0)" }}
        animate={{ y: 0, opacity: 1, clipPath: "inset(0% 0 0 0)" }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
      >
        <div className="h-1.5 w-full bg-volt" />
        <div className="p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-10">
          <div className="flex items-start justify-between gap-6">
            <p className="label text-ink/60">Projeto demonstrativo</p>
            <button
              type="button"
              onClick={onClose}
              data-autofocus
              aria-label="Fechar"
              className="-mt-2 -mr-2 grid size-11 place-items-center rounded-full transition-colors hover:bg-ink hover:text-ice"
            >
              <X className="size-5" />
            </button>
          </div>
          <h2 id="demo-modal-title" className="font-display mt-4 text-[clamp(2.5rem,9vw,3.75rem)]">
            Contato em
            <br />
            configuração.
          </h2>
          <div id="demo-modal-desc" className="mt-6 space-y-3 text-[0.975rem] leading-relaxed text-ink/75">
            <p>
              {brand.name} é uma marca conceitual criada para demonstrar um projeto de website. Nenhuma
              mensagem é enviada a partir desta página.
            </p>
            <p>
              Em um projeto real, este botão abre o WhatsApp do profissional
              {intent ? (
                <>
                  {" "}
                  com o objetivo <strong className="font-semibold text-ink">“{intent}”</strong> já preenchido
                </>
              ) : null}
              .
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={credits.designerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center justify-center gap-2 bg-ink px-6 text-ice transition-colors hover:bg-volt hover:text-ink"
            >
              <span className="label !text-[0.7rem]">Conhecer o desenvolvedor</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-12 items-center justify-center border border-ink/20 px-6 transition-colors hover:border-ink"
            >
              <span className="label !text-[0.7rem]">Continuar navegando</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
