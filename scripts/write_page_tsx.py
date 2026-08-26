from pathlib import Path

content = """
"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, GitBranch, Moon, Sun } from "lucide-react";

const navItems = ["Home", "About", "Skills", "Projects", "Certifications", "Contact"];
const skills = ["Next.js", "React", "Tailwind CSS", "TypeScript", "PHP", "MySQL", "Figma", "Animation", "UI Design"];
const projects = [
  {
    title: "TaskFlow Hub",
    subtitle: "Interactive analytics workspace",
    description: "A modern productivity dashboard with clean cards and real-time analytics.",
    tags: ["Next.js", "Tailwind", "API"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com",
    code: "https://github.com",
  },
  {
    title: "Brand Pulse",
    subtitle: "Modern brand campaign interface",
    description: "A marketing experience page with bold typography and vibrant visuals.",
    tags: ["React", "Figma", "UX"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com",
    code: "https://github.com",
  },
  {
    title: "LaunchPad Studio",
    subtitle: "Conversion-focused product page",
    description: "A product showcase interface designed for conversion and storytelling.",
    tags: ["TypeScript", "Design", "Performance"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com",
    code: "https://github.com",
  },
];
const certificates = [
  {
    title: "Certified Web Developer",
    issuer: "Web Academy",
    year: "2024",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "UI/UX Design Pro",
    issuer: "Design Institute",
    year: "2024",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Frontend Mastery",
    issuer: "Code Academy",
    year: "2023",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
];
const fragments = Array.from({ length: 9 }, (_, index) => ({
  id: index,
  row: Math.floor(index / 3),
  col: index % 3,
  xDir: index % 3 === 0 ? -1 : index % 3 === 1 ? 0 : 1,
  yDir: index < 3 ? -1 : index < 6 ? 0 : 1,
  rotateDir: index % 2 ? 5 : -5,
}));

function ExplodingThumbnail({ image }: { image: string }) {
  const [hovered, setHovered] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x, y });
  }

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovered(false);
        setPointer({ x: 0, y: 0 });
      }}
      className="relative h-[300px] w-full overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/60 shadow-2xl shadow-black/30 backdrop-blur-md"
    >
      <div className="absolute inset-0 bg-slate-950/20" />
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-[1px] p-[1px]">
        {fragments.map((fragment) => {
          const x = hovered ? pointer.x * fragment.xDir * 22 : 0;
          const y = hovered ? pointer.y * fragment.yDir * 22 : 0;
          const rotate = hovered ? fragment.rotateDir : 0;
          const scale = hovered ? 1.04 : 1;
          const bgX = fragment.col * 50;
          const bgY = fragment.row * 50;

          return (
            <motion.div
              key={fragment.id}
              animate={{ x, y, rotate, scale }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative overflow-hidden rounded-xl"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundPosition: `${bgX}% ${bgY}%`,
                  backgroundSize: "300% 300%",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-slate-950/20 via-transparent to-slate-950/25" />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const [isDark, setIsDark] = useState(true);
  const projectScroller = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute left-10 top-16 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-24 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-72 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />

      <header className="fixed top-4 left-1/2 z-50 w-[min(92vw,1200px)] -translate-x-1/2 rounded-full border border-slate-800/80 bg-slate-900/80 px-6 py-3 shadow-xl shadow-slate-950/50 backdrop-blur-lg">
        <div className="flex items-center justify-between gap-6 text-sm font-medium text-slate-200">
          <span className="font-semibold uppercase tracking-[0.32em] text-slate-100">Portfolio</span>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <button key={item} onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" })} className="transition hover:text-white">
                {item}
              </button>
            ))}
          </nav>
          <button onClick={() => setIsDark((prev) => !prev)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-800/90 text-slate-100 transition hover:bg-slate-700" aria-label="Toggle theme">
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <main className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-24 pt-32 sm:px-10">
        <section id="home" className="mb-24 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center py-20">
          <div className="space-y-8">
            <p className="text-sm uppercase tracking-[0.32em] text-pink-400/80">Hi, I'm [Nama Kamu] 👋 — Web Developer & Visual Creator</p>
            <h1 className="max-w-3xl text-5xl font-black tracking-tight text-white sm:text-6xl">Crafting modern web experiences with motion, design, and clean code.</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">I build polished digital products using modern frameworks. From interactive dashboards to brand experiences, I deliver web solutions with performance and visual clarity.</p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]">
                View Projects <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">
                Get in Touch
              </button>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/60 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
            <div className="rounded-[1.75rem] border border-slate-700/80 bg-slate-950/90 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">About Me</p>
              <p className="mt-4 text-slate-300 leading-7">I’m passionate about translating ideas into polished interfaces. My workflow blends strategy, UI design, and frontend engineering for websites that feel fast and delightful.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/80 p-4">
                  <p className="text-sm text-slate-400">Experience</p>
                  <p className="mt-2 text-3xl font-semibold text-white">4+ yrs</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-4">
                  <p className="text-sm text-slate-400">Clients</p>
                  <p className="mt-2 text-3xl font-semibold text-white">20+</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="space-y-8 py-20">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.32em] text-pink-400/80">What I do</p>
            <h2 className="text-4xl font-bold text-white">Skill set & tech stack</h2>
            <p className="max-w-3xl text-slate-300">Interactive tools, elegant layouts, and scalable web applications built with a modern frontend toolkit.</p>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-slate-800/80 bg-slate-900/50 p-6 shadow-2xl shadow-black/20 backdrop-blur-md">
            <div className="flex flex-wrap gap-4 pb-4">
              {skills.map((skill) => (
                <motion.div key={skill} whileHover={{ y: -4, scale: 1.03 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="rounded-full border border-slate-800/80 bg-slate-950/90 px-5 py-3 text-sm font-semibold text-slate-100 shadow-sm shadow-slate-950/20">
                  {skill}
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex overflow-x-auto gap-3 pb-3 text-sm uppercase tracking-[0.3em] text-slate-500 no-scrollbar">
              <span className="rounded-full bg-slate-800/70 px-4 py-2">Interactive</span>
              <span className="rounded-full bg-slate-800/70 px-4 py-2">Responsive</span>
              <span className="rounded-full bg-slate-800/70 px-4 py-2">Fast</span>
              <span className="rounded-full bg-slate-800/70 px-4 py-2">Clean</span>
            </div>
          </div>
        </section>

        <section id="skills" className="space-y-8 py-20">
          <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/60 p-6 shadow-2xl shadow-black/20 backdrop-blur-md">
            <div className="grid gap-6 md:grid-cols-3">
              {skills.slice(0, 6).map((skill) => (
                <motion.div key={skill} whileHover={{ y: -6 }} className="rounded-3xl border border-slate-800/90 bg-slate-950/95 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Skill</p>
                  <p className="mt-4 text-xl font-semibold text-white">{skill}</p>
                  <div className="mt-4 h-2 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-amber-400" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="space-y-8 py-20">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.32em] text-pink-400/80">Featured Projects</p>
            <h2 className="text-4xl font-bold text-white">Abstract Explode project showcase</h2>
            <p className="max-w-3xl text-slate-300">Each project features an interactive mockup preview with subtle fragment motion that reacts to cursor position.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article key={project.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1, duration: 0.5 }} className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-2xl shadow-black/30 backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.28em] text-purple-300/80">{project.tags.join(" • ")}</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-slate-300">{project.description}</p>
                <ExplodingThumbnail image={project.image} />
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-700/80 bg-white/5 px-3 py-1 text-xs text-slate-300">{tag}</span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:opacity-95">Live Demo <ArrowRight className="h-4 w-4" /></a>
                  <a href={project.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/90 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">GitHub <GitBranch className="h-4 w-4" /></a>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-3xl border border-slate-800/80 bg-slate-900/70 p-4 shadow-2xl shadow-black/20">
            <p className="text-sm text-slate-400">Swipe or use arrows to browse project previews.</p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => projectScroller.current?.scrollBy({ left: -360, behavior: "smooth" })} className="rounded-full border border-slate-700/80 bg-slate-950/90 p-3 text-slate-200 transition hover:bg-slate-800">◀</button>
              <button type="button" onClick={() => projectScroller.current?.scrollBy({ left: 360, behavior: "smooth" })} className="rounded-full border border-slate-700/80 bg-slate-950/90 p-3 text-slate-200 transition hover:bg-slate-800">▶</button>
            </div>
          </div>
          <div ref={projectScroller} className="flex gap-6 overflow-x-auto pb-4 scroll-smooth">
            {projects.map((project) => (
              <div key={project.title} className="min-w-[320px] flex-shrink-0 rounded-3xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-2xl shadow-black/30 backdrop-blur-md">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{project.subtitle}</p>
                <div className="mt-6">
                  <ExplodingThumbnail image={project.image} />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-200">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="certifications" className="space-y-8 py-20">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.32em] text-pink-400/80">Certifications</p>
            <h2 className="text-4xl font-bold text-white">Proof of skill and quality</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {certificates.map((certificate) => (
              <div key={certificate.title} className="group rounded-3xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-2xl shadow-black/30 backdrop-blur-md hover:-translate-y-1 transition-transform">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{certificate.issuer}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{certificate.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{certificate.year}</p>
                <div className="mt-6 h-28 rounded-3xl bg-slate-950/90" />
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="space-y-8 py-20">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.32em] text-pink-400/80">Contact</p>
            <h2 className="text-4xl font-bold text-white">Let’s build something together.</h2>
            <p className="max-w-3xl text-slate-300">Send a short message or connect on social media — I’m available for freelance or collaboration on your next web project.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input type="text" placeholder="Your name" className="rounded-3xl border border-slate-800/80 bg-slate-950/90 px-5 py-4 text-sm text-slate-100 outline-none focus:border-pink-400/70" />
                  <input type="email" placeholder="Your email" className="rounded-3xl border border-slate-800/80 bg-slate-950/90 px-5 py-4 text-sm text-slate-100 outline-none focus:border-pink-400/70" />
                </div>
                <textarea placeholder="Write your message..." className="h-40 w-full rounded-[1.75rem] border border-slate-800/80 bg-slate-950/90 px-5 py-4 text-sm text-slate-100 outline-none focus:border-pink-400/70" />
                <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95">Send Message <ArrowRight className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
              <p className="text-sm uppercase tracking-[0.32em] text-pink-400/80">Social</p>
              <div className="mt-6 space-y-4">
                <a href="#" className="block rounded-3xl border border-slate-800/80 bg-slate-950/90 px-5 py-4 text-sm text-slate-100 transition hover:bg-slate-800">GitHub</a>
                <a href="#" className="block rounded-3xl border border-slate-800/80 bg-slate-950/90 px-5 py-4 text-sm text-slate-100 transition hover:bg-slate-800">LinkedIn</a>
                <a href="#" className="block rounded-3xl border border-slate-800/80 bg-slate-950/90 px-5 py-4 text-sm text-slate-100 transition hover:bg-slate-800">Instagram</a>
              </div>
            </div>
          </div>
        </section>
        <footer className="border-t border-slate-800/70 pt-8 text-center text-sm text-slate-500">© 2026 [Nama Kamu]. Built with modern web tools.</footer>
      </main>
    </div>
  );
}
"""

Path("src/app/page.tsx").write_text(content, encoding="utf-8")
print("page.tsx overwritten")
