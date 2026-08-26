// src/components/Skills.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const SKILLS = [
  { name: 'React', color: 'orange', position: 'left-[10%] top-[20%]' },
  { name: 'Next.js', color: 'violet', position: 'left-[25%] top-[15%]' },
  { name: 'Tailwind CSS', color: 'cyan', position: 'left-[50%] top-[20%]' },
  { name: 'TypeScript', color: 'emerald', position: 'left-[70%] top-[10%]' },
  { name: 'PHP', color: 'pink', position: 'left-[15%] top-[50%]' },
  { name: 'MySQL', color: 'blue', position: 'left-[40%] top-[60%]' },
  { name: 'Figma', color: 'amber', position: 'left-[80%] top-[45%]' },
  { name: 'Git', color: 'purple', position: 'left-[30%] top-[35%]' },
  { name: 'Docker', color: 'teal', position: 'left-[65%] top-[55%]' },
];

const colorMap: Record<string, string> = {
  orange: 'bg-orange-500 text-white shadow-[0_0_25px_5px_rgba(249,115,22,0.4)] border border-orange-400',
  violet: 'bg-violet-600 text-white shadow-[0_0_25px_5px_rgba(124,58,237,0.4)] border border-violet-500',
  cyan: 'bg-cyan-500 text-white shadow-[0_0_25px_5px_rgba(6,182,212,0.4)] border border-cyan-400',
  emerald: 'bg-emerald-600 text-white shadow-[0_0_25px_5px_rgba(5,150,105,0.4)] border border-emerald-500',
  pink: 'bg-pink-500 text-white shadow-[0_0_25px_5px_rgba(236,72,153,0.4)] border border-pink-400',
  blue: 'bg-blue-600 text-white shadow-[0_0_25px_5px_rgba(37,99,235,0.4)] border border-blue-500',
  amber: 'bg-amber-500 text-white shadow-[0_0_25px_5px_rgba(245,158,11,0.4)] border border-amber-400',
  purple: 'bg-purple-600 text-white shadow-[0_0_25px_5px_rgba(147,51,234,0.4)] border border-purple-500',
  teal: 'bg-teal-500 text-white shadow-[0_0_25px_5px_rgba(20,184,166,0.4)] border border-teal-400',
};

const dotColorMap: Record<string, string> = {
  orange: 'bg-orange-200',
  violet: 'bg-violet-200',
  cyan: 'bg-cyan-200',
  emerald: 'bg-emerald-200',
  pink: 'bg-pink-200',
  blue: 'bg-blue-200',
  amber: 'bg-amber-200',
  purple: 'bg-purple-200',
  teal: 'bg-teal-200',
};

export default function Skills() {
  return (
    <section className="relative w-full overflow-hidden px-6 py-20 text-slate-800">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-orange-100 px-4 py-1.5 text-xs font-bold tracking-wider text-orange-600 uppercase mb-3">
          SELECTED WORKS
        </span>
        <h2 className="text-3xl font-black text-slate-900 sm:text-5xl tracking-tight">
          Kombinasi <span className="text-orange-500">Teknologi</span> & <span className="text-orange-500">Kreativitas</span>
        </h2>
      </div>

      {/* Tanpa Wadah Card Kaku (Langsung Menyatu dengan Background) */}
      <div className="relative mx-auto mt-12 min-h-[420px] w-full max-w-5xl overflow-visible">
        {SKILLS.map((skill, index) => (
          <motion.div
            key={skill.name}
            drag
            dragConstraints={{ left: -100, right: 100, top: -50, bottom: 50 }}
            whileHover={{ scale: 1.12, rotate: index % 2 === 0 ? 4 : -4 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 250, damping: 18 }}
            className={`absolute ${skill.position} z-10 cursor-grab select-none rounded-full px-6 py-3.5 flex items-center gap-3 backdrop-blur-sm active:cursor-grabbing ${colorMap[skill.color]}`}
          >
            <span className={`h-2.5 w-2.5 rounded-full ${dotColorMap[skill.color]}`} />
            <span className="text-sm font-black tracking-wide">{skill.name}</span>
          </motion.div>
        ))}
      </div>

      {/* Footer Tip */}
      <div className="mt-8 text-center flex items-center justify-center gap-2">
        <ShieldCheck className="h-4 w-4 text-orange-500" />
      </div>
    </section>
  );
}