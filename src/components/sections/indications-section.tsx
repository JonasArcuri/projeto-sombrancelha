"use client";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { copy } from "@/content/copy";
import { trackEvent } from "@/lib/analytics";

export function IndicationsSection() {
  const { indications } = copy;

  const handleCta = () => {
    trackEvent("cta_click", { position: "indications" });
    const el = document.getElementById("lead-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="section-padding bg-neutral-50"
      aria-labelledby="indications-title"
    >
      <Container className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <h2
            id="indications-title"
            className="text-2xl font-semibold text-brand-900 md:text-3xl"
          >
            {indications.title}
          </h2>
          <ul className="space-y-2 text-sm text-neutral-700">
            {indications.bullets.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 rounded-full bg-accent-500/15 text-[10px] leading-4 text-accent-500"
                >
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 rounded-2xl bg-brand-900 text-neutral-50 px-6 py-7 shadow-lg shadow-brand-900/25">
          <p className="text-sm font-medium">
            Não sabe se o seu caso é indicado?
          </p>
          <p className="text-sm text-neutral-200">
            Uma avaliação cuidadosa ajuda a entender o histórico, as expectativas e
            as melhores alternativas para o seu rosto.
          </p>
          <Button
            type="button"
            variant="secondary"
            className="mt-2 bg-neutral-50 text-brand-900 hover:bg-neutral-100"
            onClick={handleCta}
          >
            {indications.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}


