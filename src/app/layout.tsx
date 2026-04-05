import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientOverlays from "@/components/ui/ClientOverlays";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harshavardhan Shinde — Full-Stack & Cross-Platform Developer",
  description:
    "I build high-performance web apps, blazing-fast desktop software, and cross-platform mobile apps. Available for freelance.",
  openGraph: {
    type: "website",
    title: "Harshavardhan Shinde — Developer for Hire",
    description: "Web · Desktop · Mobile · SaaS · E-commerce",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="bg-bg text-text font-body antialiased overflow-x-hidden">
        <ClientOverlays />
        {children}
      </body>
    </html>
  );
}
