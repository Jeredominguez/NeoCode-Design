import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeoCode Design | Webs que venden, no que decoran",
  description:
    "Diseñamos y desarrollamos sitios web de alto impacto para comercios y proveedores de servicios. Código de calidad premium con estrategia de venta incorporada.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neo-black text-foreground selection:bg-neo-cyan selection:text-neo-black">
        <SmoothScroll />
        <CustomCursor />
        <div className="bg-grain pointer-events-none fixed inset-0 z-40 opacity-[0.04] mix-blend-overlay" />
        {children}
      </body>
    </html>
  );
}
