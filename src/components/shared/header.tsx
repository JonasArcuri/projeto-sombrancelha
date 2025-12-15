"use client";

import { Container } from "./container";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const handleClick = () => {
    trackEvent("cta_click", { position: "header" });
    const target = document.getElementById("lead-form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-brand-900/5 bg-neutral-50/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Navegação principal" className="flex items-center gap-4">
          <Button size="md" onClick={handleClick}>
            Avaliação gratuita
          </Button>
        </nav>
      </Container>
    </header>
  );
}


