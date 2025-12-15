import { Container } from "@/components/shared/container";
import { Card } from "@/components/ui/card";
import { MapEmbed } from "@/components/shared/map-embed";
import { copy } from "@/content/copy";

const reviews = [
  {
    name: "Mariana",
    text: "Sempre tive falhas nas sobrancelhas e vivia de lápis e sombra. Hoje acordo pronta, com um resultado super natural.",
  },
  {
    name: "Fernanda",
    text: "O cuidado no atendimento e no pós-operatório fez toda a diferença. Me senti segura em todas as etapas.",
  },
  {
    name: "Ana Paula",
    text: "O resultado é tão natural que ninguém percebe que fiz um procedimento, apenas elogiam meu olhar.",
  },
];

export function SocialProofLocationSection() {
  const { socialProof, map } = copy;

  return (
    <section
      className="section-padding bg-neutral-50"
      aria-labelledby="social-map-title"
    >
      <Container className="space-y-10">
        <div className="space-y-6">
          <h2
            id="social-map-title"
            className="text-2xl font-semibold text-brand-900 md:text-3xl"
          >
            {socialProof.title}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <Card key={review.name} className="flex h-full flex-col justify-between p-5">
                <p className="mb-3 text-sm leading-relaxed text-neutral-700">
                  “{review.text}”
                </p>
                <p className="text-xs font-medium text-brand-900">
                  {review.name}
                </p>
              </Card>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-brand-900">{map.title}</h3>
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <MapEmbed />
            <div className="space-y-2 text-sm text-neutral-700">
              <p className="font-medium text-brand-900">
                Clínica de Transplante de Sobrancelhas
              </p>
              <p>Rua Exemplo, 123 - Setor Bueno</p>
              <p>Goiânia - GO</p>
              <p className="mt-2 text-neutral-600">
                Atendimento de segunda a sexta, das 9h às 19h.
              </p>
              <p className="mt-4 text-sm text-neutral-700">
                Telefone/WhatsApp:{" "}
                <a
                  href="tel:+5562000000000"
                  className="font-medium text-brand-900 underline-offset-2 hover:underline"
                >
                  (62) 0000-0000
                </a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}


