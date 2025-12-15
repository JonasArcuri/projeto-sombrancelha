import type { Metadata } from "next";
import "@/app/globals.css";
import { marketingMetadata } from "@/lib/seo";
import { Header } from "@/components/shared/header";
import { ConsentBanner } from "@/components/shared/consent-banner";

export const metadata: Metadata = marketingMetadata;

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-neutral-50 text-brand-900">
      <Header />
      <main className="pt-20">{children}</main>
      <ConsentBanner />
    </div>
  );
}

