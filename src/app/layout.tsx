import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "KHO Life Acupuncture Clinic | Nutrition Centre in Ambattur | Cupping Therapy | Diet & Weight Loss Centre",
  
  description:
    "KHO Life Acupuncture Clinic in Ambattur provides Acupuncture, Physiotherapy, Cupping Therapy, Sujok Therapy, Magneto Therapy, Reflexology, Moxa Therapy and personalized Diet Charts for weight loss and health improvement.",
  
  keywords: [
    "Acupuncture clinic Ambattur",
    "Nutrition centre Ambattur",
    "Cupping therapy Ambattur",
    "Weight loss centre Ambattur",
    "Diet clinic Ambattur",
    "Physiotherapy Ambattur",
    "Sujok therapy Chennai",
    "Magneto therapy Chennai"
  ],

  authors: [{ name: "KHO Life Clinic" }],
  
  openGraph: {
    title:
      "KHO Life Acupuncture Clinic | Nutrition Centre in Ambattur",
    description:
      "Holistic healing through Acupuncture, Physiotherapy, Cupping Therapy and Nutrition programs in Ambattur, Chennai.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}