import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { leadSchema } from "@/lib/validations";
import { sendLead } from "@/lib/analytics";

const MIN_FILL_TIME_MS = 4000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

const ipHits = new Map<string, { count: number; timestamp: number }>();

export async function POST(request: NextRequest) {
  const ipHeader = request.headers.get("x-forwarded-for");
  const ip = (ipHeader ?? "unknown").split(",")[0]?.trim() || "unknown";

  const now = Date.now();
  const existing = ipHits.get(ip);
  if (existing && now - existing.timestamp < RATE_LIMIT_WINDOW_MS) {
    if (existing.count >= RATE_LIMIT_MAX) {
      return NextResponse.json(
        { ok: false, message: "Muitas tentativas. Tente novamente em instantes." },
        { status: 429 },
      );
    }
    existing.count += 1;
  } else {
    ipHits.set(ip, { count: 1, timestamp: now });
  }

  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, message: "Dados inválidos." },
      { status: 400 },
    );
  }

  // Honeypot
  if (body.honeypot) {
    return NextResponse.json({ ok: true });
  }

  // Tempo mínimo de preenchimento (enviado pelo front)
  const startedAt = Number(body.startedAt);
  if (!Number.isNaN(startedAt) && now - startedAt < MIN_FILL_TIME_MS) {
    return NextResponse.json(
      { ok: false, message: "Envio muito rápido. Tente novamente." },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Revise os campos do formulário." },
      { status: 400 },
    );
  }

  const data = parsed.data;

  try {
    const integrationTarget = process.env.LEAD_INTEGRATION_TARGET ?? "stub";

    // Aqui apenas simulamos as integrações.
    if (integrationTarget === "email") {
      // TODO: implementar Resend/SMTP
      console.info("[lead] Enviar para e-mail:", data);
    } else if (integrationTarget === "sheets") {
      // TODO: implementar Google Sheets
      console.info("[lead] Enviar para Google Sheets:", data);
    } else if (integrationTarget === "webhook") {
      const url = process.env.LEAD_WEBHOOK_URL;
      if (url) {
        await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      }
    } else {
      console.info("[lead] Stub de recebimento:", data);
    }

    await sendLead(data);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[lead] Erro no envio:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Não foi possível enviar seus dados. Tente novamente em instantes.",
      },
      { status: 500 },
    );
  }
}


