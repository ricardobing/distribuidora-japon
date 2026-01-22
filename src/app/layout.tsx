import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const viewport: Viewport = {
  themeColor: "#003DA5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Distribuidora Japón | Metrología de Alta Precisión en México",
    template: "%s | Distribuidora Japón"
  },
  description: "Distribuidores autorizados de equipos industriales de medición japoneses. Ofrecemos micrómetros, calibradores, máquinas CMM y soporte técnico especializado en México.",
  keywords: ["metrología", "equipos de medición", "Mitutoyo México", "micrómetros", "calibradores industriales", "CMM", "precisión japonesa"],
  authors: [{ name: "Distribuidora Japón" }],
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://distribuidorajapon.mx",
    title: "Distribuidora Japón | Metrología de Alta Precisión",
    description: "La mejor tecnología japonesa en equipos de medición para la industria mexicana.",
    siteName: "Distribuidora Japón",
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
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Navbar />
        <main className="min-h-[calc(100vh-64px)]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
