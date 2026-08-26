// src/app/page.tsx
'use client';

import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Certificates from '../components/Certificates';
import Experience from '../components/Experience';

export default function Page() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#faf8f5] font-sans text-slate-800 selection:bg-orange-200 selection:text-orange-900">
      {/* Background Lighting Gradients Soft */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[45rem] w-[45rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-orange-200/40 via-amber-100/30 to-transparent blur-[140px]" />
        <div className="absolute right-[-10rem] top-[30rem] h-[35rem] w-[35rem] rounded-full bg-gradient-to-br from-orange-300/20 to-amber-200/20 blur-[150px]" />
        <div className="absolute left-[-10rem] top-[65rem] h-[35rem] w-[35rem] rounded-full bg-gradient-to-r from-amber-200/30 to-orange-100/40 blur-[150px]" />
      </div>

      {/* Hero berada di luar main pembatas agar mepet ujung layar */}
      <Hero />

      {/* Komponen lainnya dibungkus dalam container max-w-7xl */}
      <main className="relative mx-auto flex max-w-7xl flex-col px-6 pb-24 sm:px-10">
        <Skills />
        <Projects />
        <Certificates />
        <Experience />
      </main>

      <footer className="border-t border-orange-100 bg-white/60 px-6 py-8 text-center text-xs text-slate-400 backdrop-blur-sm">
        © 2026 Portfolio. Crafted with soft orange aesthetics, precise motion & modern design.
      </footer>
    </div>
  );
}