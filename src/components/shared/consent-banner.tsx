/* Simple, non-blocking consent banner */
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "clinic-cookie-consent";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Evita setState síncrono no efeito inicial
    window.setTimeout(() => {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setVisible(true);
      }
    }, 0);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 pb-4">
      <div className="container">
        <div className="flex flex-col gap-3 rounded-2xl bg-brand-900 text-neutral-50 px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p className="text-balance text-neutral-100">
            Utilizamos cookies para melhorar sua experiência e entender como a
            página é utilizada. Você pode seguir navegando normalmente ou
            ajustar as permissões no seu navegador.
          </p>
          <div className="flex gap-2">
            <Button
              size="md"
              variant="secondary"
              className="bg-neutral-50 text-brand-900 hover:bg-neutral-100"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.localStorage.setItem(STORAGE_KEY, "accepted");
                }
                setVisible(false);
              }}
            >
              Entendi
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}


