import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "FITNESS 360 — Six Mile, Guwahati",
    template: "%s | FITNESS 360",
  },
  description:
    "FITNESS 360 in Six Mile, Guwahati. Strength, hypertrophy, conditioning, and personal coaching.",
  openGraph: {
    title: "FITNESS 360 — Six Mile, Guwahati",
    description:
      "Guwahati's dedicated strength and conditioning floor. VIP Road, Six Mile.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-[#0d1117] text-[#f4f3ef] antialiased selection:bg-[#06b6d4] selection:text-white">
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
