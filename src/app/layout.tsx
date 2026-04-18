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
  title: "Maitry Makwana | Software Engineer",
  description:
    "Software Engineer focused on performance-driven design, backend depth, and end-to-end delivery across enterprise and full-stack products.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Java",
    "Spring Boot",
    "TanStack Query",
    "PostgreSQL",
    "Azure DevOps",
  ],
  authors: [{ name: "Maitry Makwana" }],
  openGraph: {
    title: "Maitry Makwana | Software Engineer",
    description:
      "Software Engineer focused on performance-driven design, backend depth, and end-to-end delivery across enterprise and full-stack products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-[#fafafa]`}
      >
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
