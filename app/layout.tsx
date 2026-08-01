import type { Metadata } from "next";
import { Baloo_2, Inter } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RicoDeli Café — Café, Pizzas y Más en Patulul",
  description:
    "30 años de sabor y tradición en Patulul, Suchitepéquez. Café artesanal, pizzas, panadería, sándwiches y menú completo. Delivery disponible. Pide por WhatsApp.",
  keywords: [
    "café Patulul",
    "pizza Patulul",
    "delivery Patulul",
    "RicoDeli",
    "café Guatemala",
    "Suchitepéquez",
  ],
  openGraph: {
    title: "RicoDeli Café — 30 años de sabor",
    description:
      "Café artesanal, pizzas, panadería y más. Delivery en Patulul. ¡Pide por WhatsApp!",
    type: "website",
    locale: "es_GT",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "RicoDeli Café — Café artesanal en Patulul",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${baloo.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
