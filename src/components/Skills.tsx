// src/components/Projects.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  techStack: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Website Pemasaran Perumahan',
    category: 'Full-Stack Web',
    image: '/images/projects/greenpalm.png',
    description: 'Platform pemasaran perumahan modern dengan fitur pencarian interaktif, detail kavling, dan sistem manajemen backend untuk developer properti.',
    techStack: ['Next.js', 'Tailwind CSS', 'PHP/Laravel', 'MySQL'],
  },
  {
    id: 2,
    title: 'Game Interaktif Edukasi',
    category: 'SIJA / Network & Cloud',
    image: '/images/projects/game.png',
    description: 'Game edukasi interaktif bertema lingkungan yang dirancang dengan antarmuka 3D blocky untuk memperkenalkan kesadaran ekologis kepada pelajar.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API'],
  },
  {
    id: 3,
    title: 'SatuUrusan',
    category: 'Frontend & UI Design',
    image: '/images/projects/saturusan.png',
    description: 'Platform manajemen administrasi dan event terpadu yang berfokus pada kemudahan navigasi antarmuka dan efisiensi alur kerja pengguna.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
  },
  {
    id: 4,
    title: 'Biogas & Eco Resource',
    category: 'Web Application',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    description: 'Sistem monitoring dan informasi sumber daya energi terbarukan berbasis web untuk efisiensi pengelolaan fasilitas ramah lingkungan.',
    techStack: ['React', 'Tailwind CSS', 'Node.js'],
  },
  {
    id: 5,
    title: 'Meal Explorer App',
    category: 'Design & Visual Identity',
    image: '/images/projects/mealexplorer.png',
    description: 'Aplikasi penjelajah kuliner dan resep makanan dengan palet warna hangat dan pengalaman pengguna yang mulus serta responsif.',
    techStack: ['React Vite', 'Tailwind CSS', 'API Integration'],
  },
  {
    id: 6,
    title: 'Iventra Event Management',
    category: 'Web Platform',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    description: 'Platform manajemen event dan administrasi kompetisi multi-tahap dengan antarmuka yang bersih dan interaktif.',
    techStack: ['Next.js', 'Tailwind CSS', 'TypeScript'],
  },
  {
    id: 7,
    title: 'Smart ZOSS Pedestrian',
    category: 'IoT System',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    description: 'Prototipe sistem IoT zona selamat sekolah menggunakan ESP32, sensor ultrasonik, PIR, dan LDR.',
    techStack: ['ESP32', 'C++', 'IoT Sensors', 'Arduino'],
  },
  {
    id: 8,
    title: 'Stress Level ML Dashboard',
    category: 'Machine Learning',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    description: 'Pipeline klasifikasi machine learning menggunakan model Decision Tree dan KNN untuk menganalisis prediktor tingkat stres.',
    techStack: ['Python', 'Streamlit', 'Scikit-Learn', 'Pandas'],
  },
];

export default function Projects() {
  const [activeId, setActiveId] = useState<number>(1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="relative py-28 w-screen relative left-1/2 -translate-x-1/2 border-b border-[#e2dacb] overflow-hidden bg-[#f3e8cc] text-slate-900">
      {/* Header Seksi */}
      <div className="relative z-10 text-center max-w-3xl mx-auto mb-16 px-6">
        <span className="text-xs font-bold tracking-widest text-[#f96015] uppercase bg-white/60 px-3.5 py-1.5 rounded-full border border-[#ffc926]">
          BEHIND THE DESIGNS
        </span>
        <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-5xl tracking-tight">
          Curious What Else I've Created?
        </h2>
        <p className="mt-3 text-slate-700 text-sm sm:text-base font-medium">
          Arahkan kursor atau klik kartu untuk memperluas tampilan proyek secara maksimal.
        </p>
      </div>

      {/* Area Expanding Cards Gallery */}
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-center gap-3 sm:gap-4 h-[460px] sm:h-[520px] w-full overflow-x-auto no-scrollbar py-2">
          {projects.map((project) => {
            const isActive = activeId === project.id;

            return (
              <motion.div
                key={project.id}
                onMouseEnter={() => setActiveId(project.id)}
                onClick={() => {
                  if (isActive) {
                    setSelectedProject(project);
                  } else {
                    setActiveId(project.id);
                  }
                }}
                layout
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                style={{
                  width: isActive ? '650px' : '75px',
                }}
                className={`relative h-full rounded-[2.5rem] overflow-hidden shadow-2xl cursor-pointer flex-shrink-0 bg-slate-900 group transition-all duration-500 border-2 border-white/40`}
              >
                {/* Gambar Latar Belakang */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay Gradasi Gelap */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent" />

                {/* Konten Saat Aktif/Expanded */}
                {isActive ? (
                  <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-between z-10 text-white">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-wider bg-[#f96015] text-white px-3.5 py-1.5 rounded-full shadow-md">
                        {project.category}
                      </span>
                      <span className="text-sm font-mono font-bold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[#ffc926]">
                        #0{project.id}
                      </span>
                    </div>

                    <div className="max-w-xl">
                      <h3 className="text-2xl sm:text-4xl font-black leading-tight drop-shadow-md">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-slate-200 line-clamp-2 font-medium">
                        {project.description}
                      </p>
                      <div className="mt-5 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ffc926] group-hover:text-white transition-colors">
                        <span>Klik sekali lagi untuk melihat detail lengkap</span>
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Konten Saat Collapsed */
                  <div className="absolute inset-0 py-8 flex flex-col items-center justify-between z-10 text-white">
                    <span className="text-[11px] font-mono font-bold text-[#ffc926]">
                      #0{project.id}
                    </span>
                    <div className="[writing-mode:vertical-lr] rotate-180">
                      <span className="text-xs font-bold uppercase tracking-widest text-white/90 truncate max-h-[180px] block">
                        {project.title}
                      </span>
                    </div>
                    <div className="h-7 w-7 rounded-full bg-[#f96015] flex items-center justify-center text-xs text-white shadow-md">
                      +
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal Detail Proyek */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg rounded-3xl bg-[#f3e8cc] p-6 shadow-2xl border-2 border-[#ffc926] text-slate-900 overflow-hidden"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 z-20 rounded-full bg-slate-900 p-2.5 text-white hover:bg-[#f96015] transition-all shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100 mb-4 shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-white bg-[#f96015] px-3 py-1 rounded-full shadow-xs">
                {selectedProject.category}
              </span>
              <h3 className="mt-3 text-2xl font-black text-slate-900">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed font-medium">
                {selectedProject.description}
              </p>

              {/* Tech Stack */}
              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase text-slate-600 tracking-wider mb-2">
                  Teknologi yang Digunakan:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-slate-800 border border-[#ffc926] shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tombol Tutup */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl bg-[#f96015] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#f96015]/30 hover:bg-slate-900 transition-colors"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <p className="mt-12 text-center text-xs font-semibold text-slate-700">
        ✨ Arahkan kursor ke kartu untuk memperluas secara lebar, lalu klik pada kartu yang terbuka untuk melihat detail lengkapnya.
      </p>
    </section>
  );
}