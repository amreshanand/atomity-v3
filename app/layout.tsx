import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/QueryProvider";
import { ParticleCanvas } from "@/components/ParticleCanvas";

export const metadata: Metadata = {
  title: "Atomity — Cloud Cost Intelligence",
  description: "Real-time cost aggregation across AWS, Azure, GCP and on-premise infrastructure",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Sora:wght@300;400;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>
      </head>
      <body>
        <ParticleCanvas />
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
