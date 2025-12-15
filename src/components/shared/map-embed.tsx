"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const MAP_EMBED_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ??
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.040173326657!2d-49.2648!3d-16.6869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQxJzEzLjAiUyA0OcKwMTUnNTMuMyJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000";

export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl bg-brand-900/5">
      {!loaded && (
        <div className="flex flex-col gap-3 p-5 text-sm text-brand-900 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">Veja como chegar até a clínica</p>
            <p className="text-xs text-neutral-500">
              Ao carregar o mapa, alguns dados podem ser compartilhados com o Google.
            </p>
          </div>
          <Button
            size="md"
            variant="ghost"
            className="bg-white"
            onClick={() => setLoaded(true)}
          >
            Carregar mapa
          </Button>
        </div>
      )}
      {loaded && (
        <iframe
          title="Localização da clínica no mapa"
          src={MAP_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-72 w-full border-0"
        />
      )}
    </div>
  );
}


