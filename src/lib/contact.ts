import { contact } from "@/data/site";

export function getWhatsAppUrl(message?: string): string | null {
  const digits = contact.whatsapp.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const text = encodeURIComponent(message ?? contact.whatsappMessage);
  return `https://wa.me/${digits}?text=${text}`;
}

export const hasEmail = () => contact.email.includes("@");
