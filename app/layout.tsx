import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Archiv - The Definitive Work Record and Audit Trail",
  description: "A high-contrast, data-focused Kanban board for tracking and recording work.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen">
        <main className="flex flex-col flex-1 p-8">
          {children}
        </main>
      </body>
    </html>
  );
}