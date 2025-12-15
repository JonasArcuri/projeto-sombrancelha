import { Container } from "@/components/shared/container";
import { copy } from "@/content/copy";

export function ComparisonSection() {
  const { comparison } = copy;

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="comparison-title"
    >
      <Container className="space-y-6">
        <header className="space-y-3">
          <h2
            id="comparison-title"
            className="text-2xl font-semibold text-brand-900 md:text-3xl"
          >
            {comparison.title}
          </h2>
        </header>

        <div className="overflow-hidden rounded-2xl border border-brand-900/10 bg-neutral-50">
          <div className="grid grid-cols-[1.2fr_repeat(2,minmax(0,1fr))] bg-brand-900 text-xs font-medium uppercase tracking-[0.16em] text-neutral-100">
            <div className="px-4 py-3 text-left">Aspecto</div>
            <div className="px-4 py-3 text-center">Micropigmentação</div>
            <div className="px-4 py-3 text-center">Transplante</div>
          </div>
          <dl className="divide-y divide-brand-900/5 text-sm">
            {comparison.rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[1.2fr_repeat(2,minmax(0,1fr))]"
              >
                <dt className="border-r border-brand-900/5 bg-neutral-50 px-4 py-3 font-medium text-brand-900">
                  {row.label}
                </dt>
                <dd className="px-4 py-3 text-neutral-600">{row.micropigmentation}</dd>
                <dd className="border-l border-brand-900/5 bg-accent-500/5 px-4 py-3 text-neutral-800">
                  {row.transplant}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}


