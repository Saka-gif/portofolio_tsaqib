'use client';

import { motion } from 'framer-motion';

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
    image: '/images/bccfinalis.jpg',
  },
  {
    id: 2,
    title: 'Juara 2 Essay Competition - YoutChamp PEM AKAMIGAS',
    issuer: 'SEFEST',
    image: '/images/essay_runnerup.png',
  },
  {
    id: 3,
    title: 'Best Essay - YoutChamp PEM AKAMIGAS ',
    issuer: 'Kompetisi Regional',
    image: 'images/best_essay.png'
  },
  {
    id: 4,
    title: 'JABFC 2025 - Pembangunan Jaya',
    issuer: 'Tingkat Kabupaten',
    image: '/images/jabfc2025.jpg',
  },
  {
    id: 5,
    title: 'JABFC 2024 - Pembangunan Jaya',
    issuer: 'Diknas',
    image: '/images/jabfc2024.png',
  },
  {
    id: 6,
    title: 'Impact Competition - Perbasi Indonesia',
    issuer: 'Olimpiade Sains & Teknologi',
    image: '/images/impact.jpg',
  },
];

export default function Certificates() {
  return (
    <section className="py-20 border-b border-orange-200/80">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header Seksi */}
        <div className="text-center mb-12">
          <span className="text-xs font-serif italic text-slate-500 tracking-wider">
            Achievements
          </span>
          <h2 className="mt-1 text-3xl font-black text-slate-900 sm:text-4xl">
            My Certificates
          </h2>
        </div>

        {/* Grid 3 Kolom Sederhana */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              className="group flex flex-col items-center"
            >
              {/* Box Gambar Sertifikat */}
              <div className="w-full overflow-hidden rounded-3xl border border-orange-100 bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.04)] group-hover:shadow-[0_15px_35px_rgba(255,107,0,0.12)] transition-shadow">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Judul di Bawah Kartu */}
              <h3 className="mt-4 text-center text-sm font-bold text-slate-800 line-clamp-2 px-2 max-w-[90%]">
                {cert.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}