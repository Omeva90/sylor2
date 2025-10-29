import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sylor.ai",
  description: "Lead → Book → Dispatch",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-[#0b0b0d] text-white">{children}</body>
    </html>
  );
}