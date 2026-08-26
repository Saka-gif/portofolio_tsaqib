"use client";

import { motion } from "framer-motion";
import { Sparkles, Code2, Layers, Award } from "lucide-react";

const highlights = [
  {
    title: "Full-stack Creative Builder",
    description: "Membangun antarmuka yang mudah dipahami dengan arsitektur komponen modern.",
    icon: Code2,
  },
  {
    title: "Design Thinking & Branding",
    description: "Menciptakan pengalaman visual yang rileks namun memorable untuk portofolio dan personal branding.",
    icon: Layers,
  },
  {
    title: "Interactive Motion",
    description: "Animasi halus dan micro-interaction membuat setiap project terasa hidup.",
    icon: Sparkles,
  },
  {
    title: "Quality Deliverables",
    description: "Dari project showcase hingga sertifikasi, semua ditata agar terlihat profesional dan mudah dinavigasi.",
    icon: Award,
  },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-[#ffebd3] px-4 py-2 text-sm font-semibold text-[#ff8c62]">
              About Me
            </span>
            <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Saya membantu memvisualisasikan ide menjadi website portofolio yang menarik.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-700">
              Dengan fokus pada struktur terpisah, warna ceria, dan interaksi yang lembut, saya membuat portofolio yang profesional sekaligus terasa playful.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -6 }}
                    className="rounded-[2rem] border border-[#ffe4bb] bg-white p-6 shadow-xl shadow-slate-200/40"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#ffcf44]/20 text-[#ff9b4b]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-3 text-slate-600 leading-7">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-[#fff3d6] p-8 shadow-xl shadow-slate-200/40">
            <div className="rounded-[2rem] bg-white p-6 shadow-md shadow-slate-200/60">
              <p className="text-sm uppercase tracking-[0.35em] text-[#ff8c62]">Why choose this style</p>
              <h3 className="mt-4 text-3xl font-bold text-slate-950">Gaya Minimalis-Playful</h3>
              <p className="mt-4 text-slate-700 leading-7">
                Layout ini memberi ruang bernapas, fokus pada informasi penting, dan tetap punya aksen warna ceria yang membuat portofolio terasa dinamis, bukan ramai.
              </p>
              <div className="mt-8 grid gap-3">
                <div className="rounded-[1.75rem] bg-[#fff2d8] p-4">
                  <p className="text-sm text-slate-600">Rounded cards, soft gradients, and playful micro animations.</p>
                </div>
                <div className="rounded-[1.75rem] bg-[#fff2d8] p-4">
                  <p className="text-sm text-slate-600">Clear sections for projects, certifications, and contact form.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
