import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Chroma Print Lab | Impressao 3D Profissional em Sao Paulo",
    template: "%s | Chroma Print Lab",
  },
  description:
    "Servicos de impressao 3D profissional em Sao Paulo. Prototipagem rapida, producao em serie, modelagem 3D e loja de produtos impressos. Orcamento online gratis.",
  keywords: [
    "impressao 3D",
    "impressora 3D",
    "prototipagem rapida",
    "modelagem 3D",
    "impressao 3D Sao Paulo",
    "servico de impressao 3D",
    "PLA",
    "ABS",
    "PETG",
    "resina",
    "produtos impressos 3D",
  ],
  authors: [{ name: "Chroma Print Lab" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://chromaprintlab.com.br",
    siteName: "Chroma Print Lab",
    title: "Chroma Print Lab | Impressao 3D Profissional",
    description:
      "Servicos de impressao 3D profissional. Prototipagem, producao em serie e loja online.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Chroma Print Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chroma Print Lab | Impressao 3D Profissional",
    description: "Servicos de impressao 3D profissional em Sao Paulo.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans bg-white text-gray-900">
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
