import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .min(2, "Informe seu nome completo.")
    .max(120, "Nome muito longo."),
  email: z
    .string()
    .email("Informe um e-mail válido.")
    .max(160, "E-mail muito longo."),
  phone: z
    .string()
    .min(8, "Informe um WhatsApp válido.")
    .max(20, "Telefone muito longo."),
  interest: z
    .string()
    .min(2, "Selecione um interesse.")
    .max(80),
  message: z
    .string()
    .max(500, "Mensagem muito longa.")
    .optional()
    .or(z.literal("")),
  consent: z.literal(true, {
    message: "É necessário aceitar a política de privacidade.",
  } as any),
  source: z.string().default("landing_transplante_sobrancelhas").optional(),
  startedAt: z.number().optional(),
  honeypot: z.string().optional(),
});

export type LeadSchema = z.infer<typeof leadSchema>;


