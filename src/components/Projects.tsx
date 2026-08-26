'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  // Posisi saat bertumpuk (Stacked)
  initialRotation: number;
  initialX: number;
  initialY: number;
  // Posisi saat kursor di area (Spread/Mencar)
  spreadX: number;
  spreadY: number;
  spreadRotation: number;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Platform Digitalisasi Desa',
    category: 'Full-Stack Web',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    initialRotation: -10,
    initialX: -40,
    initialY: 10,
    spreadX: -360,
    spreadY: -20,
    spreadRotation: -6,
  },
  {
    id: 2,
    title: 'Jatim Innovator Tourism Portal',
    category: 'SIJA / Network & Cloud',
    image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80',
    initialRotation: -5,
    initialX: -20,
    initialY: -10,
    spreadX: -220,
    spreadY: 20,
    spreadRotation: -3,
  },
  {
    id: 3,
    title: 'Elevra Web Agency Template',
    category: 'Frontend & UI Design',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    initialRotation: 0,
    initialX: 0,
    initialY: -20,
    spreadX: 0,
    spreadY: -30,
    spreadRotation: 0,
  },
  {
    id: 4,
    title: 'Biogas & Eco Resource',
    category: 'Web Application',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    initialRotation: 6,
    initialX: 20,
    initialY: 0,
    spreadX: 220,
    spreadY: 20,
    spreadRotation: 3,
  },
  {
    id: 5,
    title: 'Branding & Odor Solution',
    category: 'Design & Visual Identity',
    image: 'https://images.unsplash.com/photo-1542744094-3a31216994c6?auto=format&fit=crop&w=800&q=80',
    initialRotation: 12,
    initialX: 40,
    initialY: 20,
    spreadX: 360,
    spreadY: -20,
    spreadRotation: 6,
  },
];

export default function Projects() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative py-24 border-b border-orange-200/80 overflow-hidden">
      {/* Header Seksi */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-10 px-4">
        <span className="text-xs font-bold tracking-widest text-orange-600 uppercase">
          SELECTED WORKS
        </span>
        <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-5xl">
          Projects & Explorations
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base font-medium">
          Arahkan kursor ke area bawah untuk membuka tumpukan proyek.
        </p>
      </div>

      {/* Area Interaktif (Arahkan kursor di sini untuk memencar) */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative mx-auto flex min-h-[500px] w-full max-w-6xl items-center justify-center px-4"
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            drag
            dragConstraints={{ left: -300, right: 300, top: -150, bottom: 150 }}
            animate={{
              x: isHovered ? project.spreadX : project.initialX,
              y: isHovered ? project.spreadY : project.initialY,
              rotate: isHovered ? project.spreadRotation : project.initialRotation,
              scale: isHovered ? 0.95 : 1,
            }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 18,
              delay: index * 0.03, // Efek gelombang saat mencar
            }}
            whileHover={{
              scale: 1.08,
              rotate: 0,
              zIndex: 50,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.95 }}
            style={{ zIndex: index + 1 }}
            className="absolute cursor-grab active:cursor-grabbing w-[260px] sm:w-[320px] lg:w-[350px] rounded-2xl border-2 border-white bg-white p-2.5 shadow-[0_15px_30px_rgba(0,0,0,0.1)] transition-shadow hover:shadow-[0_25px_50px_rgba(255,107,0,0.25)]"
          >
            {/* Gambar Proyek */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Label Informasi Proyek */}
            <div className="p-3 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-[11px] font-semibold text-orange-600">
                  {project.category}
                </p>
              </div>
              <span className="rounded-full bg-orange-100 px-2.5 py-1 text-[10px] font-bold text-orange-700">
                View
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs font-semibold text-slate-600">
        ✨ Sorot area untuk menyebarkan kartu, atau tarik (*drag*) kartu manapun.
      </p>
    </section>
  );
}