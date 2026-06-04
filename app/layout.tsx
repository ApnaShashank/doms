import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOMS | Premium Creative Stationery",
  description:
    "A premium DOMS stationery experience for pencils, brush pens, oil pastels, watercolors, and creative tools loved by students and artists.",
  keywords:
    "DOMS stationery, pencils, brush pens, oil pastels, watercolors, art supplies India, DOMS products",
  openGraph: {
    title: "DOMS | Premium Creative Stationery",
    description: "A refined creative stationery experience for students and artists.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
