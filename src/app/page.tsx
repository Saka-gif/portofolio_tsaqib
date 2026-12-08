// src/app/page.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import PortfolioDashboard, { DashboardSection } from '@/components/PortofolioDashboard';

const QUICK_BADGES: {
  label: string;
  section: DashboardSection;
  bg: string;
  text: string;
}[] = [
  {
    label: 'Full-Stack Web',
    section: 'projects',
    bg: 'bg-[#ffc926]',
    text: 'text-slate-950',
  },
  {
    label: 'IoT & Systems',
    section: 'projects',
    bg: 'bg-[#f96015]',
    text: 'text-white',
  },
  {
    label: 'Competitions',
    section: 'competitions',
    bg: 'bg-slate-900',
    text: 'text-white',
  },
  {
    label: 'Certificates',
    section: 'certificates',
    bg: 'bg-white',
    text: 'text-slate-900',
  },
  {
    label: 'Tech Stack',
    section: 'skills',
    bg: 'bg-[#ffc926]',
    text: 'text-slate-950',
  },
];

export default function Page() {
  const [viewMode, setViewMode] = useState<'profile' | 'dashboard'>('profile');
  const [dashboardSection, setDashboardSection] = useState<DashboardSection>('home');

  const openDashboard = (section: DashboardSection = 'home') => {
    setDashboardSection(section);
    setViewMode('dashboard');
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
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-[#f3e8cc] font-sans text-slate-900 flex flex-col justify-between selection:bg-[#ffc926] selection:text-slate-950"
      style={{
        backgroundImage:
          'repeating-linear-gradient(to bottom, rgba(15,23,42,0.04) 0px, rgba(15,23,42,0.04) 1px, transparent 1px, transparent 32px)',
      }}
    >
      {/* --- TOP BAR --- */}
      <header className="sticky top-0 z-30 border-b border-[#dfd0b0] bg-[#fbf7ee]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#f96015]" />
            <span className="text-xs sm:text-sm font-black tracking-tight text-slate-900">
              HOME
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
            <button
              type="button"
              onClick={() => openDashboard('projects')}
              className="hover:text-[#f96015] transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => openDashboard('competitions')}
              className="hover:text-[#f96015] transition-colors cursor-pointer"
            >
              Competitions
            </button>
            <button
              type="button"
              onClick={() => openDashboard('certificates')}
              className="hover:text-[#f96015] transition-colors cursor-pointer"
            >
              Certificates
            </button>
            <button
              type="button"
              onClick={() => openDashboard('skills')}
              className="hover:text-[#f96015] transition-colors cursor-pointer"
            >
              Skills
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white border border-[#dfd0b0] text-slate-800 hover:text-[#f96015] hover:-translate-y-0.5 transition-all"
              aria-label="GitHub"
            >
              <FaGithub className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white border border-[#dfd0b0] text-slate-800 hover:text-[#f96015] hover:-translate-y-0.5 transition-all"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-3.5 w-3.5" />
            </a>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openDashboard('home')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#f96015] transition-colors cursor-pointer"
            >
              <span>Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* --- HERO PROFIL SCRAPBOOK --- */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center text-center"
        >
          <p className="font-serif italic text-sm sm:text-base text-slate-600">my name is</p>

          {/* Baris Nama + Stiker Sejajar */}
          <div className="mt-2 flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5 sm:gap-4">
            <motion.span
              whileHover={{ rotate: 0, scale: 1.06 }}
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
              className="rounded-full bg-[#ffc926] border border-slate-900/15 px-3 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-950 -rotate-3 shrink-0 cursor-default shadow-2xs"
            >
              Build & Ship
            </motion.span>

            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="relative rounded-2xl border-2 border-[#f96015] bg-[#fbf7ee] px-5 py-2.5 sm:px-8 sm:py-3.5 shadow-sm"
            >
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 uppercase whitespace-nowrap">
                MOHAMMAD TSAQIB
              </h1>
            </motion.div>

            <motion.span
              whileHover={{ rotate: 0, scale: 1.06 }}
              animate={{ y: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
              className="rounded-full bg-white border border-[#dfd0b0] px-3 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-800 rotate-3 shrink-0 cursor-default shadow-2xs"
            >
              Sweat The Details
            </motion.span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
            <span className="rounded-lg bg-[#ffc926]/65 px-3 py-1">Full-Stack & IoT</span>
            <span>•</span>
            <span className="text-[#f96015]">Open to Projects & Competitions</span>
            <span>•</span>
            <span className="rounded-lg bg-white border border-[#dfd0b0] px-3 py-1">
              Indonesia
            </span>
          </div>

          <h2 className="mt-6 max-w-2xl text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            I craft practical web &{' '}
            <motion.span
              whileHover={{ scale: 1.08, rotate: -3 }}
              className="inline-flex items-center align-middle rounded-full bg-[#f96015] px-2.5 py-0.5 text-sm sm:text-base font-extrabold text-white cursor-default"
            >
              <Sparkles className="h-3.5 w-3.5 mr-1" />
              IoT
            </motion.span>{' '}
            experiences that stay clear and useful.
          </h2>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openDashboard('home')}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white shadow-md hover:bg-[#f96015] transition-colors cursor-pointer"
          >
            <span>Open Dashboard Archive</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </motion.div>

        <div className="my-9 border-t border-dashed border-[#d5c39e]" />

        {/* Bagian Bawah: Polaroid Kiri, Teks "what's up" + Badge Satu Baris, Polaroid Kanan */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
        >
          {/* Polaroid Kiri */}
          <div className="md:col-span-3 flex justify-center">
            <motion.div
              whileHover={{ rotate: 0, y: -6, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              onClick={() => openDashboard('skills')}
              className="relative w-44 sm:w-48 -rotate-3 rounded-xl bg-white p-2.5 pb-5 shadow-lg border border-[#e6d7b5] cursor-pointer"
            >
              <div className="mx-auto -mt-4 mb-2 h-4 w-14 bg-[#ffc926]/85 rotate-2 rounded-xs" />
              <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#f3e8cc]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/fotoprofile.png"
                  alt="Mohammad Tsaqib"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2 text-center font-serif italic text-xs text-slate-600">
                tsaqib • profile
              </p>
            </motion.div>
          </div>

          {/* Tengah: What's up + Narasi + Badges */}
          <div className="md:col-span-6 flex flex-col items-center text-center">
            <span className="rounded-lg border border-slate-900/20 bg-white px-4 py-1 text-xs font-extrabold tracking-wide text-slate-900 shadow-2xs">
              what&apos;s up
            </span>

            <p className="mt-4 font-serif text-base sm:text-lg leading-relaxed text-slate-800">
              Saya senang membangun aplikasi web, prototipe IoT, serta mendokumentasikan proyek,
              perlombaan, dan sertifikat secara rapi. Klik badge di bawah atau buka dashboard
              untuk melihat seluruh arsipnya.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {QUICK_BADGES.map((badge) => (
                <motion.button
                  key={badge.label}
                  type="button"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => openDashboard(badge.section)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold shadow-2xs border border-slate-900/10 whitespace-nowrap transition-shadow hover:shadow-md cursor-pointer ${badge.bg} ${badge.text}`}
                >
                  {badge.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Polaroid Kanan */}
          <div className="md:col-span-3 flex justify-center">
            <motion.div
              whileHover={{ rotate: 0, y: -6, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              onClick={() => openDashboard('projects')}
              className="relative w-44 sm:w-48 rotate-3 rounded-xl bg-white p-2.5 pb-5 shadow-lg border border-[#e6d7b5] cursor-pointer"
            >
              <div className="mx-auto -mt-4 mb-2 h-4 w-14 bg-[#f96015]/80 -rotate-2 rounded-xs" />
              <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#f3e8cc]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/greenpalm.png"
                  alt="Featured Project"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2 text-center font-serif italic text-xs text-slate-600">
                archive • 2026
              </p>
            </motion.div>
          </div>
        </motion.div>
      </main>

      <footer className="border-t border-[#dfd0b0] bg-[#fbf7ee]/80 px-6 py-4 text-center text-xs font-medium text-slate-500">
        © 2026 Mohammad Tsaqib
      </footer>
    </motion.div>
  );
}