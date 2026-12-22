import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import NavProgress from "@/components/NavProgress";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "thaotranBMT — Giày authentic chính hãng",
  description: "Mua bán giày authentic, giày pass chính hãng đã kiểm định.",
};

// Render at device width on phones instead of a zoomed-out desktop layout.
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("shoes-theme")==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Suspense fallback={null}><NavProgress /></Suspense>
        {children}
      </body>
    </html>
  );
}
