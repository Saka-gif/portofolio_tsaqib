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
  title: "Mohammad Tsaqib | Web Developer & IoT",
  description:
    "Portofolio Mohammad Tsaqib: proyek web, eksplorasi IoT, kompetisi, dan sertifikat.",
  keywords: [
    "Mohammad Tsaqib",
    "Portofolio",
    "Web Developer",
    "IoT",
    "Next.js",
    "React",
  ],
  authors: [{ name: "Mohammad Tsaqib" }],
  openGraph: {
    title: "Mohammad Tsaqib | Web Developer & IoT",
    description: "Proyek web, eksplorasi IoT, kompetisi, dan sertifikat.",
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
