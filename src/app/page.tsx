// src/app/page.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDownRight, ArrowRight, Menu, X } from 'lucide-react';
import PortfolioDashboard, { DashboardSection } from '@/components/PortofolioDashboard';

const DASHBOARD_LINKS: {
  label: string;
  section: DashboardSection;
}[] = [
  { label: 'Projects', section: 'projects' },
  { label: 'Competitions', section: 'competitions' },
  { label: 'Certificates', section: 'certificates' },
  { label: 'Skills', section: 'skills' },
];

export default function Page() {
  const [viewMode, setViewMode] = useState<'profile' | 'dashboard'>('profile');
  const [dashboardSection, setDashboardSection] = useState<DashboardSection>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openDashboard = (section: DashboardSection = 'home') => {
    setDashboardSection(section);
    setViewMode('dashboard');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (viewMode === 'dashboard') {
    return (
      <PortfolioDashboard
        activeSection={dashboardSection}
        onSelectSection={(sec) => setDashboardSection(sec)}
        onBackToProfile={() => {
          setViewMode('profile');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex min-h-screen flex-col bg-[#faf8f4] font-sans text-slate-900 selection:bg-[#f7b58d] selection:text-slate-950"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 38%, rgba(249, 115, 22, 0.10), transparent 38%), radial-gradient(rgba(15, 23, 42, 0.035) 0.7px, transparent 0.7px)',
        backgroundSize: 'auto, 18px 18px',
      }}
    >
      <header className="sticky top-0 z-30 border-b border-slate-900/[0.06] bg-[#faf8f4]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <button
            type="button"
            onClick={() => setViewMode('profile')}
            className="flex items-center gap-2 text-sm font-black tracking-tight text-slate-900"
            aria-label="Kembali ke beranda"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e9783f] text-xs text-white">
              MT
            </span>
            <span className="hidden sm:inline">Mohammad Tsaqib</span>
          </button>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            {DASHBOARD_LINKS.map((link) => (
              <button
                key={link.section}
                type="button"
                onClick={() => openDashboard(link.section)}
                className="transition-colors hover:text-[#d96835]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openDashboard('home')}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#d96835] sm:text-sm"
            >
              <span>Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ded4c2] bg-white/80 text-slate-800 md:hidden"
              aria-label={mobileMenuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="border-t border-slate-900/[0.06] bg-[#faf8f4] px-5 py-3 md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col">
              {DASHBOARD_LINKS.map((link) => (
                <button
                  key={link.section}
                  type="button"
                  onClick={() => openDashboard(link.section)}
                  className="rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-white hover:text-[#d96835]"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-8 overflow-hidden px-6 py-10 sm:gap-10 sm:px-10 sm:py-12">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative z-10 max-w-3xl text-center"
          aria-labelledby="hero-title"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 shadow-sm shadow-slate-900/[0.03] sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#e9783f]" />
            Web development <span className="text-slate-300">·</span> Frontend
          </p>
          <h1
            id="hero-title"
            className="mx-auto mt-5 max-w-3xl text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:mt-6 sm:text-6xl lg:text-7xl"
          >
            Merangkai ide jadi{' '}
            <span className="font-serif font-normal italic text-[#d96835]">pengalaman web.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-600 sm:mt-6 sm:text-base sm:leading-7">
            Saya suka mencari inspirasi dan mengolahnya menjadi tampilan frontend yang ekspresif.
          </p>
          <div className="mt-6 flex justify-center sm:mt-7">
            <button
              type="button"
              onClick={() => openDashboard('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#d96835]"
            >
              Lihat karya
              <ArrowDownRight className="h-4 w-4" />
            </button>
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px]"
        >
          <div className="absolute -inset-x-5 bottom-3 top-8 rounded-[48%] bg-gradient-to-br from-[#f7cfad]/80 via-[#f5e8d9]/70 to-[#e9d8c6]/70 blur-2xl" />
          <div className="relative p-2">
            <div className="relative overflow-hidden rounded-[10rem_10rem_2rem_2rem] border-[5px] border-white/90 bg-[#eee1d4] shadow-[0_28px_70px_-38px_rgba(93,56,28,0.42)]">
              <Image
                src="/images/fotoprofile.png"
                alt="Mohammad Tsaqib"
                width={960}
                height={1280}
                sizes="(max-width: 639px) 80vw, 360px"
                className="aspect-[5/4] w-full object-cover object-[center_38%] sm:aspect-[4/3]"
              />
            </div>
            <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/80 bg-white/80 px-4 py-2.5 shadow-lg shadow-slate-900/[0.08] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#e9783f]" />
              <span className="text-xs font-medium text-slate-700">Mohammad Tsaqib</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                Frontend
              </span>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="border-t border-slate-900/[0.06] px-6 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Mohammad Tsaqib
      </footer>
    </motion.div>
  );
}