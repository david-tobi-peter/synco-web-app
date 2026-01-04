import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Synco - The Integrated Project and Process Management Suite",
  description: "Synco provides comprehensive, synchronized views for planning, orchestrating, and optimizing project flows and business processes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen antialiased">
        <main className="flex flex-col flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}