import { Container } from "@/components/shared/container";
import { Card } from "@/components/ui/card";
import { copy } from "@/content/copy";

export function SolutionSection() {
  const { solution } = copy;

  return (
    <section
      className="section-padding bg-neutral-50"
      aria-labelledby="solution-title"
    >
      <Container className="space-y-8">
        <header className="max-w-2xl space-y-3">
          <h2
            id="solution-title"
            className="text-2xl font-semibold text-brand-900 md:text-3xl"
          >
            {solution.title}
          </h2>
          <p className="text-balance text-sm leading-relaxed text-neutral-600 md:text-base">
            {solution.description}
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-3">
          {solution.steps.map((step) => (
            <Card key={step.title} className="p-5">
              <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-500/15 text-xs font-semibold text-accent-500">
                ●
              </div>
              <h3 className="mb-2 text-sm font-semibold text-brand-900">
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed text-neutral-600">
                {step.description}
              </p>
            </Card>
          ))}
        </div>

        <Card className="border-accent-500/30 bg-accent-500/5 p-6">
          <h3 className="mb-2 text-sm font-semibold text-brand-900">
            {solution.highlight.title}
          </h3>
          <p className="text-sm leading-relaxed text-neutral-700">
            {solution.highlight.description}
          </p>
        </Card>
      </Container>
    </section>
  );
}


