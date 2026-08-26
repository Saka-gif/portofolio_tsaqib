'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

export default function Contact() {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  return (
    <section className="py-20">
      <div className="rounded-[2.5rem] border border-neutral-800/80 bg-neutral-900/50 p-8 shadow-[0_0_80px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-400">Feedback</p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Kritik & Masukan</h2>
            <p className="text-sm leading-relaxed text-neutral-400">
              Pendapat Anda sangat berharga untuk pengembangan karya dan platform ini ke depannya. Kirimkan pesan, saran, atau potensi kolaborasi Anda di sini.
            </p>
            <div className="space-y-3 pt-4">
              <a href="mailto:hello@portfolio.dev" className="flex items-center gap-3 rounded-full border border-neutral-800 bg-neutral-950/80 px-5 py-3 text-sm text-neutral-300 hover:border-amber-400/40 hover:text-white">
                <Mail className="h-4 w-4 text-amber-400" /> hello@portfolio.dev
              </a>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setFeedbackSubmitted(true);
            }}
            className="space-y-4 rounded-[2rem] border border-neutral-800/80 bg-neutral-950/80 p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                type="text"
                className="rounded-full border border-neutral-800 bg-neutral-900/80 px-5 py-3.5 text-sm text-white placeholder:text-neutral-500 focus:border-amber-400/50 focus:outline-none"
                placeholder="Nama Anda"
              />
              <input
                required
                type="email"
                className="rounded-full border border-neutral-800 bg-neutral-900/80 px-5 py-3.5 text-sm text-white placeholder:text-neutral-500 focus:border-amber-400/50 focus:outline-none"
                placeholder="Email Anda"
              />
            </div>
            <input
              type="text"
              className="w-full rounded-full border border-neutral-800 bg-neutral-900/80 px-5 py-3.5 text-sm text-white placeholder:text-neutral-500 focus:border-amber-400/50 focus:outline-none"
              placeholder="Subjek / Topik"
            />
            <textarea
              required
              className="min-h-[140px] w-full rounded-[1.5rem] border border-neutral-800 bg-neutral-900/80 px-5 py-4 text-sm text-white placeholder:text-neutral-500 focus:border-amber-400/50 focus:outline-none"
              placeholder="Tuliskan kritik, saran, atau masukan Anda di sini..."
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400 px-6 py-4 text-sm font-bold text-black shadow-[0_0_30px_rgba(245,158,11,0.3)]"
            >
              Kirim Masukan <Send className="h-4 w-4" />
            </motion.button>
            {feedbackSubmitted && (
              <p className="text-center text-sm font-medium text-amber-300">
                Terima kasih! Masukan Anda berhasil terkirim.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}