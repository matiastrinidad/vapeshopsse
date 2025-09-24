import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeVerificationModal from "@/components/AgeVerificationModal";
import { CartProvider } from "@/contexts/CartContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VapeShop CBA - Vapes Premium en Córdoba",
  description: "La mejor selección de vapes, cigarrillos electrónicos y accesorios en Córdoba. Productos premium, envíos rápidos y atención personalizada.",
  keywords: "vapes, cigarrillos electrónicos, Córdoba, Argentina, vaping, e-cigarettes, premium",
  authors: [{ name: "VapeShop CBA" }],
  openGraph: {
    title: "VapeShop CBA - Vapes Premium en Córdoba",
    description: "La mejor selección de vapes y cigarrillos electrónicos en Córdoba",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <CartProvider>
          <Header />
          <main>
            {children}
          </main>
          <Footer />
          <AgeVerificationModal />
        </CartProvider>
      </body>
    </html>
  );
}
