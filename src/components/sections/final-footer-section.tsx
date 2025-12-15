"use client";

import { Container } from "@/components/shared/container";
import { LeadForm } from "@/components/shared/lead-form";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { copy } from "@/content/copy";

export function FinalFooterSection() {
  const { footer } = copy;

  return (
    <footer
      className="section-padding bg-brand-900 text-neutral-50"
      aria-labelledby="footer-title"
    >
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <h2
            id="footer-title"
            className="text-2xl font-semibold md:text-3xl"
          >
            {footer.title}
          </h2>
          <p className="text-sm leading-relaxed text-neutral-200 md:text-base">
            {footer.description}
          </p>
          <p className="text-xs text-neutral-300">
            Seus dados são tratados com confidencialidade e utilizados apenas para
            contato relacionado aos serviços da clínica.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl bg-white/5 p-5 shadow-lg shadow-black/20 ring-1 ring-white/10">
          <LeadForm />
          <div className="flex items-center justify-between gap-3 text-xs text-neutral-200">
            <span>Prefere falar agora?</span>
            <WhatsAppButton label={footer.whatsappAlt} />
          </div>
        </div>
      </Container>
    </footer>
  );
}


