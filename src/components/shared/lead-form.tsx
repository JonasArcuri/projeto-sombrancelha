"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, type LeadSchema } from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

type LeadFormProps = {
  compact?: boolean;
};

export function LeadForm({ compact }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const startedAtRef = useRef<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadSchema>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      source: "landing_transplante_sobrancelhas",
      interest: "",
    },
  });

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const onSubmit = async (values: LeadSchema) => {
    setStatus("loading");
    setErrorMessage(null);

    const payload = {
      ...values,
      startedAt: startedAtRef.current ?? Date.now(),
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = (await res.json().catch(() => null)) as
        | { ok: boolean; message?: string }
        | null;

      if (!res.ok || !json?.ok) {
        setStatus("error");
        setErrorMessage(json?.message ?? "Não foi possível enviar. Tente novamente.");
        trackEvent("lead_submit_error");
        return;
      }

      setStatus("success");
      reset();
      trackEvent("lead_submit_success");
    } catch {
      setStatus("error");
      setErrorMessage("Não foi possível enviar. Verifique sua conexão.");
      trackEvent("lead_submit_error");
    } finally {
      setStatus((prev) => (prev === "loading" ? "idle" : prev));
    }
  };

  const disabled = isSubmitting || status === "loading";

  return (
    <form
      id="lead-form"
      className="space-y-4"
      onSubmit={handleSubmit(onSubmit)}
      aria-describedby="lead-form-status"
    >
      <div
        className={`grid gap-4 ${compact ? "md:grid-cols-1" : "md:grid-cols-2"}`}
      >
        <Input
          label="Nome completo"
          placeholder="Como prefere ser chamada?"
          autoComplete="name"
          {...register("name")}
          error={errors.name?.message}
        />
        <Input
          label="WhatsApp"
          placeholder="(00) 00000-0000"
          autoComplete="tel"
          {...register("phone")}
          error={errors.phone?.message}
        />
        <Input
          label="E-mail"
          placeholder="seuemail@exemplo.com"
          autoComplete="email"
          type="email"
          {...register("email")}
          error={errors.email?.message}
        />
        <div className="space-y-1.5">
          <label
            htmlFor="interest"
            className="block text-sm font-medium text-brand-900"
          >
            Interesse
          </label>
          <select
            id="interest"
            className="w-full rounded-xl border border-brand-900/15 bg-white px-3 py-2.5 text-sm text-brand-900 shadow-sm placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            {...register("interest")}
          >
            <option value="">Selecione</option>
            <option value="transplante_sobrancelhas">
              Transplante de sobrancelhas
            </option>
            <option value="avaliacao_completa">Avaliação completa</option>
            <option value="outras_areas">Outras áreas de transplante</option>
          </select>
          {errors.interest?.message && (
            <p className="text-xs text-red-600" role="alert">
              {errors.interest.message}
            </p>
          )}
        </div>
      </div>

      <Textarea
        label="Conte um pouco do que te incomoda (opcional)"
        placeholder="Falhas, cicatrizes, procedimentos anteriores..."
        {...register("message")}
        error={errors.message?.message}
      />

      {/* Honeypot invisível para bots */}
      <div className="hidden">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          {...register("honeypot")}
        />
      </div>

      <Checkbox
        label="Autorizo o contato da clínica pelos canais informados e concordo com a política de privacidade."
        {...register("consent")}
        error={errors.consent?.message}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          disabled={disabled}
          onClick={() => trackEvent("cta_click", { position: "form_footer" })}
        >
          {disabled ? "Enviando..." : "Agendar avaliação agora"}
        </Button>
      </div>

      <p
        id="lead-form-status"
        aria-live="polite"
        className="text-xs text-neutral-100"
      >
        {status === "success" && "Recebemos seus dados. Em breve entraremos em contato."}
        {status === "error" && errorMessage}
      </p>
    </form>
  );
}


