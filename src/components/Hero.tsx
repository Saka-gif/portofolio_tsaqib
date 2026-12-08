// src/components/Hero.tsx
'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[92vh] flex flex-col justify-between py-12 px-6 sm:px-12 overflow-hidden bg-[#e6edf5] text-slate-900">
      
      {/* --- BACKGROUND RETRO POP-ART ORNAMENTS (Bintang/Burst Motif ala Referensi) --- */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden flex items-center justify-center opacity-40">
        <div className="absolute w-[800px] h-[800px] bg-gradient-to-tr from-blue-400 via-indigo-300 to-sky-200 rounded-full blur-2xl transform rotate-45 scale-125" />
        {/* Pola Bintang Abstrak / Burst */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/80 via-transparent to-transparent opacity-70 transform rotate-12" />
        </div>
      </div>

      {/* --- UPPER SECTION: HEADLINE CENTER --- */}
      <div className="flex flex-col items-center text-center mt-2 space-y-3 z-10">
        
        {/* Status Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white shadow-md text-xs font-bold tracking-wide uppercase"
        >
          <span className="h-2 w-2 rounded-full bg-orange-400 animate-ping" />
          <span>Available for Work</span>
        </motion.div>

        {/* Title Nama */}
        <motion.h2 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-slate-900 uppercase drop-shadow-sm"
        >
          MOHAMMAD <span className="text-orange-600">TSAQIB</span>
        </motion.h2>

        {/* Subtitle / Role */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif italic text-slate-800 tracking-tight"
        >
          Full-Stack Engineer
        </motion.h1>

      </div>

      {/* --- MIDDLE SECTION: CONTENT GRID WITH EDITORIAL PHOTO FRAME --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto relative max-w-7xl mx-auto w-full py-6">
        
        {/* KOLOM KIRI: Social Links & Quick Intro */}
        <div className="lg:col-span-4 flex flex-col items-start space-y-6 z-20 order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3.5 rounded-2xl bg-white text-slate-800 shadow-md border border-slate-200 hover:scale-110 hover:text-orange-600 transition-all"
                aria-label="GitHub"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3.5 rounded-2xl bg-white text-slate-800 shadow-md border border-slate-200 hover:scale-110 hover:text-orange-600 transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
            </div>

            <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm max-w-[260px]">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-1">
                <Terminal className="h-3.5 w-3.5 text-orange-600" />
                <span>Core Focus</span>
              </div>
              <p className="text-xs font-medium text-slate-600 leading-relaxed">
                Clean Architecture, Web Performance, & Cloudflare Edge Deployment.
              </p>
            </div>
          </motion.div>
        </div>

        {/* KOLOM TENGAH: FOTO DENGAN BINGKAI POSTER EDITORIAL RETRO */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 }}
          className="lg:col-span-4 relative flex justify-center items-center order-1 lg:order-2 my-4 lg:my-0"
        >
          {/* Bingkai Poster Majalah Bergaya Retro */}
          <div className="relative w-full max-w-[320px] sm:max-w-[380px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
            
            {/* Foto Profil (Tidak perlu hapus background, kita buat menyatu estetik) */}
            <img 
              src="/images/fotoprofile.png" 
              alt="Mohammad Tsaqib" 
              className="w-full h-full object-cover filter contrast-105 brightness-95 group-hover:scale-105 transition-transform duration-700"
            />

            {/* Overlay Gradasi Poster Majalah */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

            {/* Aksen Teks Editorial di Dalam Bingkai Foto */}
            <div className="absolute bottom-4 left-4 right-4 text-white z-10 flex justify-between items-end">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-orange-400 uppercase font-bold bg-black/40 px-2 py-0.5 rounded backdrop-blur-xs">
                  FEATURED PROFILE
                </span>
                <p className="text-sm font-bold tracking-wide mt-1 drop-shadow">
                  MOHAMMAD TSAQIB S.
                </p>
              </div>
              <span className="text-xs font-mono opacity-70">2026</span>
            </div>

          </div>
        </motion.div>

        {/* KOLOM KANAN: Short Description & Call To Action */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end text-left lg:text-right space-y-6 z-20 order-3">
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xs sm:text-sm font-medium text-slate-700 max-w-[280px] leading-relaxed"
          >
            I design intuitive digital products and robust network systems that solve real problems and deliver meaningful experiences.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 lg:justify-end"
          >
            <a 
              href="#projects"
              className="inline-flex items-center gap-2 bg-orange-600 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg shadow-orange-600/30 hover:bg-slate-900 hover:scale-105 transition-all"
            >
              <span>View Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

      </div>

      {/* --- LOWER SECTION: INTRODUCTION BOX --- */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35 }}
        className="mt-6 border-t border-slate-300/80 pt-8 max-w-7xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white shadow-sm">
          
          <div className="md:col-span-4">
            <span className="text-xs font-mono font-bold text-orange-600 tracking-wider uppercase">
              // Background & Expertise
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">
              Tentang Saya & <br />
              <span className="text-orange-600">Keahlian Utama</span>
            </h3>
          </div>

          <div className="md:col-span-8 text-slate-700 text-xs sm:text-sm font-medium leading-relaxed">
            <p>
              Halo! Saya adalah seorang developer & engineer yang berfokus membangun aplikasi web modern, antarmuka bernilai estetika tinggi, serta arsitektur sistem jaringan yang solid. Berpengalaman merancang berbagai platform interaktif dengan performa optimal, struktur database handal, dan animasi motion yang mulus.
            </p>
          </div>

        </div>
      </motion.div>

    </section>
  );
}