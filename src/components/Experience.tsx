// src/components/Experience.tsx
'use client';

import { motion } from 'framer-motion';
import { Award, Briefcase, FileText, Trophy } from 'lucide-react';

interface ExperienceItem {
  role: string;
  location: string;
  year: string;
}

const experienceList: ExperienceItem[] = [
  {
    role: 'Essay Competition Juara 2',
    location: 'PEM Akamigas',
    year: '2025',
  },
  {
    role: 'Finalist BCC Competition',
    location: 'Universitas Gajah Mada',
    year: '2025',
  },
  {
    role: 'Proggrammer',
    location: 'Skomda',
    year: '2025-2026',
  },
];

export default function Experience() {
  return (
    <section className="relative py-20 border-b border-orange-200/80">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-start">
          
          {/* Kolom Kiri: Judul & Deskripsi */}
          <div className="space-y-4 text-center lg:text-left">
            <span className="text-xs font-serif italic text-slate-500 tracking-wider">
              Experience
            </span>
            <h2 className="mt-1 text-3xl font-black text-slate-900 sm:text-4xl">
              Daftar Kejuaraan & Pengalaman
            </h2>
            <p className="max-w-xl mx-auto lg:mx-0 mt-3 text-sm font-medium text-slate-600 leading-relaxed">
              Kumpulan peran, prestasi, dan keikutsertaan dalam berbagai kompetisi serta proyek yang telah tercatat dan diakui.
            </p>
            <div className="inline-block mt-5">
                <a href="#" className="flex items-center gap-2 rounded-full border border-orange-200 bg-orange-100/90 px-5 py-2.5 text-xs font-bold text-orange-700 shadow-sm transition-colors hover:bg-orange-200 hover:text-orange-900">
                    <FileText className="h-4 w-4" /> Download CV / Resume
                </a>
            </div>
          </div>

          {/* Kolom Kanan: Daftar Item (Struktur seperti referensi) */}
          <div className="rounded-[2.2rem] border-2 border-white bg-white p-6 sm:p-10 shadow-[0_20px_50px_rgba(255,107,0,0.08)]">
            <div className="space-y-6">
              {experienceList.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-[1.5fr_1.5fr_0.5fr] gap-4 items-center border-b border-orange-100/80 pb-6 last:border-0 last:pb-0"
                >
                  {/* Bagian Peran/Role */}
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-full border border-orange-100 bg-orange-50/80 text-orange-600">
                        {/* Menggunakan ikon yang sesuai */}
                        {item.role.includes('Juara') ? <Trophy className="h-4 w-4" /> : item.role.includes('Founder') ? <Briefcase className="h-4 w-4" /> : <Award className="h-4 w-4" />}
                    </div>
                    <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900">
                          {item.role}
                        </h3>
                    </div>
                  </div>

                  {/* Bagian Lokasi/Instansi */}
                  <div className="text-sm font-medium text-slate-600 text-left lg:text-right">
                    {item.location}
                  </div>

                  {/* Bagian Tahun */}
                  <div className="text-sm font-bold text-slate-500 text-right">
                    {item.year}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}