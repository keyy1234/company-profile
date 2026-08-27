import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PT Karya Utara Bersama — Premium Charcoal Exporter",
  description: "Produsen dan eksportir briket arang batok kelapa dan arang kayu keras kualitas premium dari Indonesia. Melayani pasar komersial dan industri global.",
  keywords: ["charcoal briquettes", "hardwood charcoal", "coconut shell charcoal", "shisha charcoal", "bbq charcoal", "indonesia charcoal exporter", "PT Karya Utara Bersama"],
  openGraph: {
    title: "PT Karya Utara Bersama — Premium Charcoal Exporter",
    description: "Premium Export-Grade Charcoal from Indonesia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
