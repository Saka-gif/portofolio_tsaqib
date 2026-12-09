'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  image: string;
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: 'Finalis BCC Competition - Vokasi UGM',
    issuer: 'Telkom Indonesia',
    image: '/images/certificates/bccfinalis.jpg',
  },
  {
    id: 2,
    title: 'Juara 2 Essay Competition - YoutChamp PEM AKAMIGAS',
    issuer: 'SEFEST',
    image: '/images/certificates/essay_runnerup.png',
  },
  {
    id: 3,
    title: 'Best Essay - YoutChamp PEM AKAMIGAS',
    issuer: 'Kompetisi Regional',
    image: '/images/certificates/best_essay.png',
  },
  {
    id: 4,
    title: 'JABFC 2025 - Pembangunan Jaya',
    issuer: 'Tingkat Kabupaten',
    image: '/images/certificates/jabfc2025.jpg',
  },
  {
    id: 5,
    title: 'JABFC 2024 - Pembangunan Jaya',
    issuer: 'Diknas',
    image: '/images/certificates/jabfc2024.png',
  },
  {
    id: 6,
    title: 'Impact Competition - Perbasi Indonesia',
    issuer: 'Olimpiade Sains & Teknologi',
    image: '/images/certificates/impact.jpg',
  },
  {
    id: 7,
    title: 'JABFC Jogarua 2026',
    issuer: 'Pembangunan Jaya Sidoarjo',
    image: '/images/certificates/Jabfc.jpg',
  },
  {
    id: 8,
    title: 'Multimedia in Action 2026 - UI/UX in Action',
    issuer: 'KSM Multimedia UPN Veteran Jakarta',
    image: '/images/certificates/Mia2026.jpg',
  },
  {
    id: 9,
    title: 'Top 10 Web Development - Informatics Event 2.0',
    issuer: 'HM-TI FTI UNISSULA',
    image: '/images/certificates/Webdev_infinetera.jpeg',
  },
];

export default function Certificates() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section className="relative py-28 border-b border-orange-200/80 bg-slate-50/50 overflow-hidden">
      {/* Header Seksi */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-16 px-4">
        <span className="text-xs font-bold tracking-widest text-orange-600 uppercase">
          Achievements & Awards
        </span>
        <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-5xl tracking-tight">
          My Certificates
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base font-medium">
          Arahkan kursor atau klik pada tumpukan sertifikat untuk melihat tampilan penuhnya.
        </p>
      </div>

      {/* Area Tumpukan Vertikal 3D (Lebih Rapat & Padat) */}
      <div className="relative mx-auto max-w-3xl min-h-[420px] flex flex-col items-center justify-center px-4 py-4">
        <div 
          className="relative w-full max-w-md flex flex-col items-center"
          style={{ perspective: '1000px' }}
        >
          {certificates.map((cert, index) => {
            const isHovered = hoveredId === cert.id;

            return (
              <motion.div
                key={cert.id}
                onMouseEnter={() => setHoveredId(cert.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedCert(cert)}
                // Jarak negatif diperbesar (misal: -110px) agar tumpukan sertifikat semakin rapat/rapat ke atas
                style={{
                  marginTop: index === 0 ? '0px' : '-110px',
                  zIndex: isHovered ? 50 : index + 1,
                }}
                animate={{
                  scale: isHovered ? 1.05 : 1 - index * 0.015,
                  y: isHovered ? -24 : 0,
                  rotateX: isHovered ? 0 : 6,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="w-full cursor-pointer group relative rounded-2xl bg-white p-3 shadow-lg border border-orange-100/80 backdrop-blur-md transition-all"
              >
                <div className="flex items-center justify-between gap-3">
                  {/* Info Singkat */}
                  <div className="flex items-center gap-2.5 pl-1">
                    <div className="h-7 w-7 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 shrink-0 font-bold text-[11px]">
                      #0{index + 1}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider">
                        {cert.issuer}
                      </span>
                      <h3 className="font-bold text-slate-900 text-xs line-clamp-1">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  {/* Indikator Tombol */}
                  <div className="h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-orange-600 group-hover:text-white transition-colors shrink-0 text-[10px]">
                    ↗
                  </div>
                </div>

                {/* Gambar Thumbnail Kompak */}
                <div className="mt-2 relative aspect-[21/9] w-full overflow-hidden rounded-xl bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal / Tampilan Full Sertifikat Ketika Diklik */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl border border-orange-100 overflow-hidden text-slate-900"
            >
              {/* Tombol Tutup */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-5 right-5 z-20 rounded-full bg-slate-100 p-2.5 text-slate-600 hover:bg-orange-600 hover:text-white transition-all shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
                {selectedCert.issuer}
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">
                {selectedCert.title}
              </h3>

              {/* Gambar Full Sertifikat */}
              <div className="mt-5 relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-inner border border-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="h-full w-full object-contain bg-slate-900"
                />
              </div>

              {/* Tombol Aksi Bawah */}
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-900/20 hover:bg-orange-600 transition-colors"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <p className="mt-12 text-center text-xs font-semibold text-slate-500">
        ✨ Sentuh atau arahkan kursor ke tumpukan kartu sertifikat untuk melihat detail interaktifnya.
      </p>
    </section>
  );
}