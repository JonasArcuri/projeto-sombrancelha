"use client";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

type WhatsAppButtonProps = {
  className?: string;
  label?: string;
};

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5562000000000";

const defaultText =
  "Olá, quero minha avaliação para Transplante de Sobrancelhas.";

export function WhatsAppButton({
  className,
  label = "Chamar no WhatsApp",
}: WhatsAppButtonProps) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    defaultText,
  )}`;

  return (
    <Button
      type="button"
      variant="ghost"
      className={`border border-brand-900/15 bg-white/80 text-sm text-brand-900 hover:bg-brand-900/[0.03] ${className ?? ""}`}
      onClick={() => {
        trackEvent("whatsapp_click", { source: "landing_footer" });
        window.open(href, "_blank", "noopener,noreferrer");
      }}
    >
      {label}
    </Button>
  );
}


