 "use client";

import Image from "next/image";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/shared/rating";
import { copy } from "@/content/copy";
import { trackEvent } from "@/lib/analytics";

export function HeroSection() {
  const { hero } = copy;

  const scrollToForm = () => {
    trackEvent("cta_click", { position: "hero_primary" });
    const el = document.getElementById("lead-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToGallery = () => {
    trackEvent("cta_click", { position: "hero_secondary" });
    const el = document.getElementById("before-after");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="section-padding bg-neutral-50"
      aria-labelledby="hero-title"
    >
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              Transplante de Sobrancelhas em Goiânia
            </p>
            <h1
              id="hero-title"
              className="heading-balance text-3xl font-semibold text-brand-900 md:text-4xl lg:text-5xl"
            >
              {hero.title}
            </h1>
            <p className="text-balance text-sm leading-relaxed text-neutral-600 md:text-base">
              {hero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={scrollToForm}>{hero.primaryCta}</Button>
            <Button variant="ghost" onClick={scrollToGallery}>
              {hero.secondaryCta}
            </Button>
          </div>

          <div className="space-y-3">
            <Rating value={4.9} count={120} />
            <ul className="grid gap-1.5 text-sm text-neutral-600">
              {hero.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 rounded-full bg-accent-500/10 text-[10px] leading-4 text-accent-500"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative h-[320px] w-full md:h-[420px]">
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-accent-500/15 via-white to-brand-900/5" />
          <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-white/60 bg-neutral-100 shadow-xl shadow-brand-900/10">
            <Image
              src="/images/hero-brows-desktop.svg"
              alt="Close de sobrancelhas naturais após transplante"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 520px, 100vw"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}


