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
      className="flex min-h-screen flex-col bg-[#f6f1e7] font-sans text-slate-900 selection:bg-[#ffc926] selection:text-slate-950"
      style={{
        backgroundImage:
          'repeating-linear-gradient(to bottom, rgba(15,23,42,0.025) 0px, rgba(15,23,42,0.025) 1px, transparent 1px, transparent 36px)',
      }}
    >
      <header className="sticky top-0 z-30 border-b border-[#e6ddcd] bg-[#f6f1e7]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <button
            type="button"
            onClick={() => setViewMode('profile')}
            className="flex items-center gap-2 text-sm font-black tracking-tight text-slate-900"
            aria-label="Kembali ke beranda"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f96015] text-xs text-white">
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
                className="transition-colors hover:text-[#e95412]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openDashboard('home')}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#e95412] sm:text-sm"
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
          <nav className="border-t border-[#e6ddcd] bg-[#f6f1e7] px-5 py-3 md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col">
              {DASHBOARD_LINKS.map((link) => (
                <button
                  key={link.section}
                  type="button"
                  onClick={() => openDashboard(link.section)}
                  className="rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-white hover:text-[#e95412]"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-xl"
          aria-labelledby="hero-title"
        >
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#f96015]" />
            Mohammad Tsaqib <span className="text-slate-300">/</span> Indonesia
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-6xl"
          >
            Web &amp; IoT,
            <br />
            <span className="font-serif font-normal italic text-[#e95412]">
              dibuat lebih sederhana.
            </span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-600 sm:text-lg">
            Saya merancang dan membangun pengalaman digital yang terasa jelas, berguna, dan dekat
            dengan kebutuhan nyata.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openDashboard('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#e95412]"
            >
              Lihat karya
              <ArrowDownRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openDashboard('home')}
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-950"
            >
              Jelajahi arsip
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 18, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mx-auto w-full max-w-[390px]"
        >
          <div className="relative p-3 sm:p-4">
            <div
              aria-hidden="true"
              className="absolute inset-5 rotate-3 rounded-[2rem] border-2 border-[#f96015]/70"
            />
            <div className="relative overflow-hidden rounded-[1.7rem] border-[6px] border-white bg-[#e8ddc8] shadow-[0_24px_70px_-35px_rgba(15,23,42,0.5)]">
              <Image
                src="/images/fotoprofile.png"
                alt="Mohammad Tsaqib"
                width={960}
                height={1280}
                sizes="(max-width: 1023px) 80vw, 390px"
                className="aspect-[4/5] w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent px-5 pb-5 pt-16 text-white">
                <p className="text-xs font-medium tracking-wide text-white/75">WEB DEVELOPER · IoT</p>
                <p className="mt-1 text-lg font-semibold tracking-tight">Mohammad Tsaqib</p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="border-t border-[#e6ddcd] px-6 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Mohammad Tsaqib
      </footer>
    </motion.div>
  );
}