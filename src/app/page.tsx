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
          'radial-gradient(ellipse at 50% 38%, rgba(249, 115, 22, 0.08), transparent 42%), linear-gradient(to right, rgba(15, 23, 42, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.09) 1px, transparent 1px)',
        backgroundSize:
          'auto, clamp(90px, 16vw, 220px) 100%, 100% clamp(90px, 16vh, 160px)',
      }}
    >
      <header className="sticky top-0 z-30 border-b border-slate-900/[0.06] bg-[#faf8f4]/65 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-5 py-3 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
          <span aria-hidden="true" />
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

          <div className="flex items-center justify-end gap-2">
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

      <main className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-8 overflow-hidden px-6 py-10 sm:gap-10 sm:px-10 sm:py-12">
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
            className="group mx-auto mt-5 max-w-3xl cursor-default text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:mt-6 sm:text-6xl lg:text-7xl"
          >
            <span className="inline-block">
              {'Merangkai ide jadi'.split('').map((character, index) => (
                <motion.span
                  key={`${character}-${index}`}
                  className="inline-block"
                  whileHover={
                    character === ' '
                      ? undefined
                      : {
                          y: -7,
                          rotate: index % 3 === 0 ? -4 : index % 3 === 1 ? 3 : 0,
                          color: '#d96835',
                        }
                  }
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                >
                  {character === ' ' ? '\u00a0' : character}
                </motion.span>
              ))}
            </span>{' '}
            <span className="inline-block font-serif font-normal italic text-[#d96835]">
              {'pengalaman web.'.split('').map((character, index) => (
                <motion.span
                  key={`${character}-${index}`}
                  className="inline-block"
                  whileHover={{
                    y: -7,
                    rotate: index % 3 === 0 ? 4 : index % 3 === 1 ? -3 : 0,
                    color: '#1e293b',
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                >
                  {character === ' ' ? '\u00a0' : character}
                </motion.span>
              ))}
            </span>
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
          whileHover={{ y: -8, rotate: -1.5 }}
          className="group relative z-10 mx-auto w-full max-w-[350px] sm:max-w-[410px]"
        >
          <div
            aria-hidden="true"
            className="absolute -left-6 top-10 h-[72%] w-[82%] rotate-[-7deg] rounded-[1.8rem] border border-[#d96835]/20 bg-[#efcdb3]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-5 bottom-1 h-24 w-24 rotate-12 rounded-[1.4rem] border border-slate-900/10 bg-[#e9783f]"
          />
          <div className="relative ml-auto w-[88%]">
            <div className="relative overflow-hidden rounded-[1.5rem] border-[5px] border-white/95 bg-[#eee1d4] shadow-[0_28px_70px_-38px_rgba(93,56,28,0.42)]">
              <Image
                src="/images/fotoprofile.png"
                alt="Mohammad Tsaqib"
                width={960}
                height={1280}
                sizes="(max-width: 639px) 78vw, 410px"
                className="aspect-[4/5] w-full object-cover object-[center_42%] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
            <div className="absolute -bottom-4 -left-10 flex items-center gap-3 whitespace-nowrap rounded-full border border-white/90 bg-white/90 px-4 py-2.5 shadow-lg shadow-slate-900/[0.08] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#e9783f]" />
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