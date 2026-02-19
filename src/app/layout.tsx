import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEWTECH | Newtech For Latam",
  description: "Institutional holdings for international finance and innovation.",
};

import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  return (
    <html lang={params.lang || "en"}>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
