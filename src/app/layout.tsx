import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "FITNESS 360 — Six Mile, Guwahati",
    template: "%s | FITNESS 360",
  },
  description:
    "Fitness 360 on VIP Road, Six Mile, Guwahati. A 360-degree fitness station for HIIT, strength & conditioning, weight training, and nutrition.",
  openGraph: {
    title: "FITNESS 360 — Six Mile, Guwahati",
    description:
      "Guwahati's 360-degree fitness station. VIP Road, Chandan Nagar, Sachal Path, Six Mile.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0d1117] text-[#f4f3ef] antialiased selection:bg-[#06b6d4] selection:text-[#0d1117]">
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
