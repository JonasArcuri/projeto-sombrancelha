import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { GTMScript } from "@/lib/analytics";
import { getLocalBusinessJsonLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Transplante de Sobrancelhas em Goiânia | Clínica Referência",
  description:
    "Transplante de sobrancelhas definitivo em Goiânia, com fios naturais, alta densidade e técnica minimamente invasiva.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased bg-background text-foreground`}>
        <GTMScript />
        <Script
          id="ld-local-business"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: getLocalBusinessJsonLd() }}
        />
        {children}
      </body>
    </html>
  );
}
