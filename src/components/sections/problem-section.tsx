import { Container } from "@/components/shared/container";
import { copy } from "@/content/copy";

export function ProblemSection() {
  const { problem } = copy;

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="problem-title"
    >
      <Container className="grid gap-10 md:grid-cols-[1.3fr_minmax(0,1fr)]">
        <div className="space-y-4">
          <h2
            id="problem-title"
            className="text-2xl font-semibold text-brand-900 md:text-3xl"
          >
            {problem.title}
          </h2>
          <p className="text-balance text-sm leading-relaxed text-neutral-600 md:text-base">
            {problem.description}
          </p>
        </div>
        <div className="rounded-2xl bg-brand-900/3 p-5 shadow-sm shadow-black/5 ring-1 ring-brand-900/5">
          <p className="mb-3 text-sm font-medium text-brand-900">
            Dores mais comuns:
          </p>
          <ul className="space-y-2 text-sm text-neutral-700">
            {problem.pains.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 rounded-full border border-brand-900/20 text-[10px] leading-4 text-brand-900"
                >
                  •
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}


