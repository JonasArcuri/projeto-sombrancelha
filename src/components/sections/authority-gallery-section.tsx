import { Container } from "@/components/shared/container";
import { BeforeAfterCarousel } from "@/components/shared/before-after-carousel";
import { copy } from "@/content/copy";

export function AuthorityGallerySection() {
  const { authority } = copy;

  return (
    <section
      id="before-after"
      className="section-padding bg-white"
      aria-labelledby="authority-title"
    >
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="space-y-6">
          <header className="space-y-3">
            <h2
              id="authority-title"
              className="text-2xl font-semibold text-brand-900 md:text-3xl"
            >
              {authority.title}
            </h2>
            <p className="text-sm leading-relaxed text-neutral-700 md:text-base">
              {authority.about}
            </p>
          </header>
          <ul className="space-y-2 text-sm text-neutral-700">
            {authority.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 rounded-full bg-brand-900/90 text-[10px] leading-4 text-neutral-50"
                >
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <BeforeAfterCarousel />
      </Container>
    </section>
  );
}


