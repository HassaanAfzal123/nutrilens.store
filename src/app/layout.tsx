import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NutriLens — AI Nutrition & Dietary Analysis",
  description:
    "Scan food labels instantly with AI-powered OCR. Get personalized NutriScore ratings, allergen detection, and dietary insights powered by machine learning.",
  keywords: [
    "nutrition",
    "AI",
    "food scanner",
    "NutriScore",
    "OCR",
    "health",
    "dietary analysis",
  ],
  openGraph: {
    title: "NutriLens — AI Nutrition & Dietary Analysis",
    description:
      "Scan food labels instantly with AI-powered OCR. Get personalized NutriScore ratings and dietary insights.",
    type: "website",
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
