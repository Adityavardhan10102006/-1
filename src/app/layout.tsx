import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE C-SUITE | Inter-College Business Simulation — GWD, VJIT",
  description:
    "Think Like a CEO. Compete Like a Corporation. A two-day inter-college business simulation organised by GWD Community at VJIT, Hyderabad (6–7 January 2027).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FFFFFF] text-[#111111] antialiased selection:bg-[#C8102E] selection:text-white">
        {children}
      </body>
    </html>
  );
}
