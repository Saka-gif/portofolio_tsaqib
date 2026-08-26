// src/components/Hero.tsx
'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col justify-between py-10 px-6 sm:px-10 overflow-hidden">
      
      {/* --- UPPER SECTION: HEADLINE CENTER --- */}
      <div className="flex flex-col items-center text-center mt-4 space-y-2 z-10">
        
        {/* Title Nama */}
        <motion.h2 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight"
        >
          Hi I'm <span className="text-slate-900">MOHAMMAD TSAQIB</span>
        </motion.h2>

        {/* Subtitle / Role (Italicized Accent) */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif italic text-slate-900 tracking-tight"
        >
          Full-Stack Engineer
        </motion.h1>

      </div>

      {/* --- MIDDLE SECTION: CONTENT GRID WITH TRANSPARENT CENTER PHOTO --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto relative max-w-7xl mx-auto w-full">
        
        {/* KOLOM KIRI: Status Tag & Social Links */}
        <div className="lg:col-span-4 flex flex-col items-start space-y-6 z-20 order-2 lg:order-1">
          
          {/* Status Badge Melayang */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-orange-100 shadow-sm text-xs font-bold text-slate-700"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500 animate-pulse" />
            Open for freelance & full-time work
          </motion.div>

          {/* Social Links */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-full bg-white text-slate-800 shadow-sm border border-slate-200 hover:scale-110 hover:text-orange-500 hover:border-orange-400 transition-all"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-full bg-white text-slate-800 shadow-sm border border-slate-200 hover:scale-110 hover:text-orange-500 hover:border-orange-400 transition-all"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
            </div>

            <p className="text-xs font-medium text-slate-500 max-w-[220px] leading-relaxed">
              Fokus pada performa sistem web & arsitektur jaringan yang solid.
            </p>
          </motion.div>

        </div>

        {/* KOLOM TENGAH: Foto Profil PNG Transparan */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-4 relative flex justify-center items-end order-1 lg:order-2 my-2 lg:my-0"
        >
          {/* Subtle Soft Orange Ambient Glow */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-orange-200/30 rounded-full filter blur-3xl -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

          {/* Wrapper Foto dengan Masking Bottom Fade */}
          <div className="relative w-full max-w-[320px] sm:max-w-[380px] flex justify-center">
            <img 
              src="/images/fotoprofile.png" 
              alt="Mohammad Tsaqib" 
              className="w-full h-auto object-cover relative z-10 select-none"
              style={{
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 65%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 65%, rgba(0,0,0,0) 100%)'
              }}
            />
          </div>
        </motion.div>

        {/* KOLOM KANAN: Short Description & Call To Action */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end text-left lg:text-right space-y-6 z-20 order-3">
          
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xs sm:text-sm font-medium text-slate-600 max-w-[280px] leading-relaxed"
          >
            I design intuitive digital products and robust network systems that solve real problems and deliver meaningful experiences.
          </motion.p>

          <motion.a 
            href="#projects"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg hover:bg-orange-500 hover:scale-105 transition-all"
          >
            <span>View Projects</span>
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>

        </div>

      </div>

      {/* --- LOWER SECTION: INTRODUCTION --- */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-8 border-t border-orange-200/60 pt-8 max-w-7xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          <div className="md:col-span-4">
            <span className="text-xs font-mono font-bold text-orange-500 tracking-wider uppercase">
              // Introduction
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">
              Tentang Saya & <br />
              <span className="text-orange-500">Keahlian Utama</span>
            </h3>
          </div>

          <div className="md:col-span-8 space-y-3 text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            <p>
              Halo! Saya adalah seorang developer & designer yang berfokus membangun aplikasi web modern, antarmuka bernilai estetika tinggi, serta arsitektur sistem jaringan yang solid. Berpengalaman merancang berbagai platform interaktif dengan performa optimal dan animasi motion yang mulus.
            </p>
          </div>

        </div>
      </motion.div>

    </section>
  );
}