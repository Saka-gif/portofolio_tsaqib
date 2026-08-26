"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Sparkles, Code2 } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About Me", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <header className="sticky top-4 z-50 mx-auto w-full px-4 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-black/10 bg-white/80 shadow-xl shadow-slate-200/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-[#ffcf44] transition-transform duration-300 group-hover:-rotate-12">
              <Code2 className="h-5 w-5 text-slate-950" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">PortoPlay</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Minimalist Portfolio</p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-[#ffebac] hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => setIsDark(!isDark)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-sm transition hover:scale-105"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-slate-100"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-black/10 px-5 py-4 dark:border-white/10">
            <div className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-3xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#ffebac] hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => setIsDark(!isDark)}
                className="flex w-full items-center justify-center gap-2 rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
              >
                {isDark ? "Light Mode" : "Dark Mode"}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
