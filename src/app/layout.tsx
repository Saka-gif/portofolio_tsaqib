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
  title: "Portofolio Saya | Full Stack Developer & UI/UX Specialist",
  description: "Website portofolio profesional dibuat menggunakan Next.js, TypeScript, dan Tailwind CSS. Menampilkan project terbaik, keahlian, dan informasi kontak.",
  keywords: ["Portofolio", "Next.js", "React", "TypeScript", "Tailwind CSS", "Developer", "Web Developer Indonesia", "Vercel"],
  authors: [{ name: "Developer Portfolio" }],
  openGraph: {
    title: "Portofolio Saya | Full Stack Developer",
    description: "Website portofolio interaktif dan modern dengan Next.js & Vercel deployment.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#07090e] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
