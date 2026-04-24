import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Varela Refrigeración - Instalación y Reparación de Aires Acondicionados, Heladeras y Lavarropas",
  description:
    "Técnicos matriculados. Instalación y reparación de aires acondicionados, heladeras y lavarropas en La Carlota y zona sur de Córdoba. Presupuesto sin cargo. ¡Contactanos al 3584-409050 o por WhatsApp!",
  keywords: [
    "aire acondicionado",
    "heladera",
    "lavarropas",
    "instalación",
    "reparación",
    "servicio técnico",
    "La Carlota",
    "zona sur Córdoba",
    "electrodomésticos",
  ],
  authors: [{ name: "Varela Refrigeración" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Varela Refrigeración - Instalación y Reparación",
    description:
      "Varela Refrigeración: técnicos matriculados. Instalación y reparación de aires acondicionados, heladeras y lavarropas en La Carlota y zona sur de Córdoba. Presupuesto sin cargo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
