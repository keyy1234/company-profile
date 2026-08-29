import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.karyautarabersama.id'),
  title: {
    default: "PT Karya Utara Bersama | Premium Charcoal Exporter",
    template: "%s | PT Karya Utara Bersama"
  },
  description: "Leading producer and exporter of premium international-grade Coconut Shell Charcoal Briquettes and Hardwood Charcoal from Indonesia. Tailored for commercial and industrial markets globally.",
  keywords: [
    "charcoal briquettes", "hardwood charcoal", "coconut shell charcoal", 
    "shisha charcoal", "hookah charcoal", "bbq charcoal", 
    "indonesia charcoal exporter", "premium charcoal supplier", 
    "PT Karya Utara Bersama", "sustainable energy"
  ],
  authors: [{ name: "PT Karya Utara Bersama" }],
  creator: "PT Karya Utara Bersama",
  publisher: "PT Karya Utara Bersama",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "PT Karya Utara Bersama | Premium Charcoal Exporter",
    description: "Leading producer and exporter of premium international-grade Coconut Shell Charcoal Briquettes and Hardwood Charcoal from Indonesia.",
    url: 'https://www.karyautarabersama.id',
    siteName: 'PT Karya Utara Bersama',
    images: [
      {
        url: '/hero-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'PT Karya Utara Bersama Charcoal Production',
      }
    ],
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: "PT Karya Utara Bersama | Premium Charcoal Exporter",
    description: "Premium export-grade Coconut Shell & Hardwood Charcoal from Indonesia.",
    images: ['/hero-bg.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'Fm4OSDwtC0jhNy4Z1mx_HMmZ8rWjDWFV-2EdYwxnKEs',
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
