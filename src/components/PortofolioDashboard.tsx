// src/components/PortfolioDashboard.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Folder,
  FolderOpen,
  Trophy,
  Award,
  Layers,
  Search,
  SlidersHorizontal,
  ArrowLeft,
  Pin,
  History,
  ExternalLink,
  X,
  Sparkles,
  Medal,
  Lightbulb,
} from 'lucide-react';

export type DashboardSection =
  | 'home'
  | 'projects'
  | 'competitions'
  | 'certificates'
  | 'skills';

interface ArchiveEntry {
  id: string;
  section: Exclude<DashboardSection, 'home'>;
  folderLabel: string;
  title: string;
  countText: string;
  sizeOrMeta: string;
  subtitle: string;
  image?: string;
  description: string;
  /** Khusus competitions: fokus ke pengalaman lomba, bukan sekadar sertifikat */
  roleOrResult?: string;
  topicOrSolution?: string;
  linkedCertificateId?: string;
  properties: {
    label: string;
    value: string;
  }[];
  tags: string[];
  pinned?: boolean;
}

const ARCHIVE_DATA: ArchiveEntry[] = [
  // --- PROJECTS ---
  {
    id: 'proj-greenpalm',
    section: 'projects',
    folderLabel: 'Web Platform',
    title: 'Website Pemasaran Perumahan',
    countText: '4 tech stack',
    sizeOrMeta: '2025',
    subtitle: 'Full-Stack Web',
    image: '/images/projects/greenpalm.png',
    description:
      'Platform pemasaran perumahan modern dengan fitur pencarian interaktif, detail kavling, dan sistem manajemen backend untuk developer properti.',
    properties: [
      { label: 'Category', value: 'Full-Stack Web' },
      { label: 'Stack', value: 'Next.js, Laravel, MySQL' },
      { label: 'Status', value: 'Completed' },
    ],
    tags: ['Next.js', 'Tailwind', 'Laravel', 'MySQL'],
    pinned: true,
  },
  {
    id: 'proj-game',
    section: 'projects',
    folderLabel: 'Interactive',
    title: 'Game Interaktif Edukasi',
    countText: '3D Blocky UI',
    sizeOrMeta: '2025',
    subtitle: 'SIJA / Network & Cloud',
    image: '/images/projects/game.png',
    description:
      'Game edukasi interaktif bertema lingkungan yang dirancang untuk memperkenalkan kesadaran ekologis kepada pelajar.',
    properties: [
      { label: 'Category', value: 'SIJA / Web Game' },
      { label: 'Stack', value: 'HTML5, JS, Canvas' },
      { label: 'Status', value: 'Completed' },
    ],
    tags: ['Game', 'Canvas', 'Education'],
  },
  {
    id: 'proj-saturusan',
    section: 'projects',
    folderLabel: 'UI & Frontend',
    title: 'SatuUrusan',
    countText: 'Unified Flow',
    sizeOrMeta: '2025',
    subtitle: 'Frontend & UI Design',
    image: '/images/projects/saturusan.png',
    description:
      'Platform manajemen administrasi dan event terpadu yang berfokus pada kemudahan navigasi antarmuka dan efisiensi alur kerja.',
    properties: [
      { label: 'Category', value: 'Frontend & UI' },
      { label: 'Stack', value: 'Next.js, React, Tailwind' },
      { label: 'Status', value: 'Live / Demo' },
    ],
    tags: ['Next.js', 'React', 'UI/UX'],
    pinned: true,
  },
  {
    id: 'proj-biogas',
    section: 'projects',
    folderLabel: 'Eco Web',
    title: 'Biogas & Eco Resource',
    countText: 'Monitoring UI',
    sizeOrMeta: '2025',
    subtitle: 'Web Application',
    description:
      'Sistem monitoring dan informasi sumber daya energi terbarukan berbasis web untuk pengelolaan fasilitas ramah lingkungan.',
    properties: [
      { label: 'Category', value: 'Web Application' },
      { label: 'Stack', value: 'React, Tailwind, Node.js' },
      { label: 'Status', value: 'Prototype' },
    ],
    tags: ['React', 'Eco Tech', 'Dashboard'],
  },
  {
    id: 'proj-meal',
    section: 'projects',
    folderLabel: 'Culinary App',
    title: 'Meal Explorer App',
    countText: 'Recipe & API',
    sizeOrMeta: '2025',
    subtitle: 'Design & Visual Identity',
    image: '/images/projects/mealexplorer.png',
    description:
      'Aplikasi penjelajah kuliner dan resep makanan dengan palet warna hangat serta pengalaman pengguna yang responsif.',
    properties: [
      { label: 'Category', value: 'Visual & Frontend' },
      { label: 'Stack', value: 'React Vite, Tailwind' },
      { label: 'Status', value: 'Completed' },
    ],
    tags: ['Vite', 'Food API', 'UI'],
  },
  {
    id: 'proj-zoss',
    section: 'projects',
    folderLabel: 'IoT System',
    title: 'Smart ZOSS Pedestrian',
    countText: 'ESP32 + Sensors',
    sizeOrMeta: '2025',
    subtitle: 'Zona Selamat Sekolah',
    description:
      'Prototipe sistem IoT zona selamat sekolah menggunakan ESP32 serta sensor ultrasonik, PIR, dan LDR.',
    properties: [
      { label: 'Category', value: 'IoT System' },
      { label: 'Hardware', value: 'ESP32, Ultrasonic, PIR' },
      { label: 'Status', value: 'Prototype' },
    ],
    tags: ['ESP32', 'IoT', 'C++'],
  },

  // --- COMPETITIONS ---
  {
    id: 'comp-formasda',
    section: 'competitions',
    folderLabel: 'Basket • Provinsi',
    title: 'Lomba Olahraga FORMASDA',
    countText: 'Basket • Jawa Timur',
    sizeOrMeta: 'Oktober 2024',
    subtitle: 'Kompetisi Bola Basket',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Bertanding dalam cabang olahraga bola basket.',
    description:
      'Mengikuti kompetisi bola basket yang diselenggarakan Forum Mahasiswa Unesa Sidoarjo dengan peserta dari sekolah-sekolah di Jawa Timur.',
    properties: [
      { label: 'Penyelenggara', value: 'Forum Mahasiswa Unesa Sidoarjo' },
      { label: 'Tingkat', value: 'Provinsi Jawa Timur' },
      { label: 'Waktu', value: 'Oktober 2024' },
    ],
    tags: ['Basket', 'Olahraga', '2024'],
  },
  {
    id: 'comp-jabfc',
    section: 'competitions',
    folderLabel: 'Basket • Provinsi',
    title: 'JABFC — Pembangunan Jaya',
    countText: 'Bola Basket • Provinsi',
    sizeOrMeta: 'November 2024 & 2025',
    subtitle: 'Kompetisi Bola Basket',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Berpartisipasi dalam kompetisi bola basket tingkat provinsi.',
    linkedCertificateId: 'cert-jabfc-2025',
    description:
      'Mengikuti kompetisi bola basket JABFC yang diselenggarakan SMA Pembangunan Jaya Sidoarjo pada November 2024 dan November 2025.',
    properties: [
      { label: 'Penyelenggara', value: 'SMA Pembangunan Jaya Sidoarjo' },
      { label: 'Tingkat', value: 'Provinsi Jawa Timur' },
      { label: 'Waktu', value: 'November 2024 & 2025' },
    ],
    tags: ['JABFC', 'Basket', '2024', '2025'],
  },
  {
    id: 'comp-troist',
    section: 'competitions',
    folderLabel: 'Basket • Provinsi',
    title: 'TROIST — Basket',
    countText: 'Bola Basket • Jawa Timur',
    sizeOrMeta: 'Februari 2025',
    subtitle: 'Kompetisi Bola Basket',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Bertanding dalam cabang olahraga bola basket.',
    description:
      'Mengikuti kompetisi bola basket yang diselenggarakan SMA Negeri 3 Sidoarjo dengan peserta dari sekolah-sekolah di Jawa Timur.',
    properties: [
      { label: 'Penyelenggara', value: 'SMA Negeri 3 Sidoarjo' },
      { label: 'Tingkat', value: 'Provinsi Jawa Timur' },
      { label: 'Waktu', value: 'Februari 2025' },
    ],
    tags: ['TROIST', 'Basket', '2025'],
  },
  {
    id: 'comp-impact',
    section: 'competitions',
    folderLabel: 'Basket • 3x3',
    title: 'Impact 3x3 Challenge',
    countText: 'Sirkuit Sidoarjo',
    sizeOrMeta: 'Juli 2025',
    subtitle: 'Kompetisi Bola Basket',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Bertanding dalam format bola basket 3 lawan 3.',
    linkedCertificateId: 'cert-impact',
    description:
      'Mengikuti Impact 3x3 Challenge 2025 Sirkuit Sidoarjo, diselenggarakan pada 14 Juni–27 Juli 2025.',
    properties: [
      { label: 'Penyelenggara', value: 'Impact 3x3 Circuit Sidoarjo' },
      { label: 'Cabang', value: 'Bola basket 3x3' },
      { label: 'Waktu', value: 'Juni–Juli 2025' },
    ],
    tags: ['Impact', 'Basket', '3x3', '2025'],
  },
  {
    id: 'comp-dbl-academy',
    section: 'competitions',
    folderLabel: 'Basket • 3x3',
    title: 'DBL Academy 3x3',
    countText: 'Bola Basket • Provinsi',
    sizeOrMeta: 'Agustus 2025',
    subtitle: 'Kompetisi Bola Basket',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Mengikuti pertandingan bola basket 3 lawan 3.',
    description:
      'Mengikuti kompetisi bola basket 3x3 tingkat provinsi yang diselenggarakan DBL Academy Surabaya.',
    properties: [
      { label: 'Penyelenggara', value: 'DBL Academy Surabaya' },
      { label: 'Tingkat', value: 'Provinsi Jawa Timur' },
      { label: 'Waktu', value: 'Agustus 2025' },
    ],
    tags: ['DBL Academy', 'Basket', '3x3', '2025'],
  },
  {
    id: 'comp-iefba',
    section: 'competitions',
    folderLabel: 'Business Plan',
    title: 'IEFBA Business Plan Competition',
    countText: 'Tingkat Internasional',
    sizeOrMeta: 'September 2025',
    subtitle: 'Kompetisi Rencana Bisnis',
    roleOrResult: 'Peserta',
    topicOrSolution:
      'Menyusun ide bisnis yang bermanfaat dan mudah digunakan oleh masyarakat.',
    description:
      'Mengikuti IEFBA Business Plan Competition tingkat internasional dengan gagasan bisnis yang ditujukan untuk memberi manfaat bagi masyarakat.',
    properties: [
      { label: 'Bidang', value: 'Business Plan' },
      { label: 'Tingkat', value: 'Internasional' },
      { label: 'Waktu', value: 'September 2025' },
    ],
    tags: ['IEFBA', 'Business Plan', '2025'],
  },
  {
    id: 'comp-ikutlomba',
    section: 'competitions',
    folderLabel: 'Business Plan',
    title: 'IKUTLOMBA Business Plan Competition',
    countText: 'Tingkat Nasional',
    sizeOrMeta: 'September 2025',
    subtitle: 'Kompetisi Rencana Bisnis',
    roleOrResult: 'Peserta',
    topicOrSolution:
      'Mengembangkan solusi untuk masalah sehari-hari melalui ide bisnis dan pemecahan masalah.',
    description:
      'Mengikuti kompetisi business plan tingkat nasional dengan fokus pada solusi yang dapat diterapkan untuk permasalahan sehari-hari.',
    properties: [
      { label: 'Bidang', value: 'Business Plan' },
      { label: 'Tingkat', value: 'Nasional' },
      { label: 'Waktu', value: 'September 2025' },
    ],
    tags: ['IKUTLOMBA', 'Business Plan', '2025'],
  },
  {
    id: 'comp-vocentic',
    section: 'competitions',
    folderLabel: 'Business Case',
    title: 'Business Case Competition Vocentic',
    countText: 'Finalis • Tingkat Nasional',
    sizeOrMeta: 'Oktober 2025',
    subtitle: 'Kompetisi Studi Kasus Bisnis',
    roleOrResult: 'Finalis Nasional',
    topicOrSolution: 'Menyusun solusi dan inovasi untuk sebuah kasus bisnis.',
    description:
      'Menjadi finalis Business Case Competition Vocentic tingkat nasional dengan solusi dan inovasi untuk permasalahan studi kasus perusahaan.',
    properties: [
      { label: 'Pencapaian', value: 'Finalis Nasional' },
      { label: 'Bidang', value: 'Business Case' },
      { label: 'Waktu', value: 'Oktober 2025' },
    ],
    tags: ['Vocentic', 'Business Case', 'Finalis', '2025'],
  },
  {
    id: 'comp-bcc',
    section: 'competitions',
    folderLabel: 'Finalist',
    title: 'BCC Competition — Vokasi UGM',
    countText: 'Finalist • Telkom Indonesia',
    sizeOrMeta: '2025',
    subtitle: 'Business & Innovation Challenge',
    roleOrResult: 'Finalis Nasional / Kompetisi',
    topicOrSolution:
      'Menyusun dan mempresentasikan solusi inovatif berbasis teknologi serta strategi implementasi pada tahap final.',
    linkedCertificateId: 'cert-bcc-finalis',
    description:
      'Mengikuti rangkaian seleksi hingga tahap final bersama Vokasi UGM dan Telkom Indonesia, melatih perancangan solusi, validasi masalah, dan pitching.',
    properties: [
      { label: 'Pencapaian', value: 'Finalis' },
      { label: 'Penyelenggara', value: 'Vokasi UGM x Telkom' },
      { label: 'Tahun', value: '2025' },
    ],
    tags: ['Finalist', 'Innovation', 'Pitching'],
    pinned: true,
  },
  {
    id: 'comp-genethic',
    section: 'competitions',
    folderLabel: 'Business Plan',
    title: 'GENETHIC Business Plan Competition',
    countText: 'KIR SMAN 3 Sidoarjo',
    sizeOrMeta: 'November 2025',
    subtitle: 'Kompetisi Rencana Bisnis',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Mengikuti kompetisi business plan.',
    description:
      'Mengikuti Business Plan Competition GENETHIC yang diselenggarakan oleh KIR SMAN 3 Sidoarjo.',
    properties: [
      { label: 'Penyelenggara', value: 'KIR SMAN 3 Sidoarjo' },
      { label: 'Bidang', value: 'Business Plan' },
      { label: 'Waktu', value: 'November 2025' },
    ],
    tags: ['GENETHIC', 'Business Plan', '2025'],
  },
  {
    id: 'comp-alazhar',
    section: 'competitions',
    folderLabel: 'Business Plan',
    title: 'Business Plan Competition — Institut Al Azhar',
    countText: 'Institut Al Azhar Menganti Gresik',
    sizeOrMeta: 'Januari 2026',
    subtitle: 'Kompetisi Rencana Bisnis',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Mengikuti kompetisi business plan.',
    description:
      'Mengikuti Business Plan Competition yang diselenggarakan Institut Al Azhar Menganti Gresik.',
    properties: [
      { label: 'Penyelenggara', value: 'Institut Al Azhar Menganti Gresik' },
      { label: 'Bidang', value: 'Business Plan' },
      { label: 'Waktu', value: 'Januari 2026' },
    ],
    tags: ['Business Plan', 'Institut Al Azhar', '2026'],
  },
  {
    id: 'comp-youtchamp-essay',
    section: 'competitions',
    folderLabel: 'Essay • Regional',
    title: 'Essay Competition — PEM AKAMIGAS',
    countText: 'Juara 2 • SEFEST',
    sizeOrMeta: 'Februari 2026',
    subtitle: 'Kompetisi Esai',
    roleOrResult: 'Juara 2',
    topicOrSolution:
      'Menyusun esai dan gagasan untuk kompetisi YoutChamp dalam rangkaian SEFEST.',
    linkedCertificateId: 'cert-best-essay',
    description:
      'Mengikuti Essay Competition PEM AKAMIGAS pada Februari 2026. Arsip penghargaan Juara 2 dan Best Essay tersimpan di bagian sertifikat.',
    properties: [
      { label: 'Pencapaian', value: 'Juara 2 / Best Essay' },
      { label: 'Ajang', value: 'YoutChamp • SEFEST' },
      { label: 'Waktu', value: 'Februari 2026' },
    ],
    tags: ['PEM AKAMIGAS', 'Essay', 'Juara 2', '2026'],
  },
  {
    id: 'comp-infinitera',
    section: 'competitions',
    folderLabel: 'Web Development',
    title: 'INFINITERA — Web Development',
    countText: 'Top 10 • Informatics Event 2.0',
    sizeOrMeta: 'September 2026',
    subtitle: 'Kompetisi Pengembangan Web',
    roleOrResult: 'Top 10',
    topicOrSolution: 'Mengembangkan website untuk kompetisi web development.',
    linkedCertificateId: 'cert-informatics-event-2026',
    description:
      'Mengikuti kompetisi web development pada September 2026 dan meraih Top 10. Sertifikat mencantumkan Informatics Event 2.0.',
    properties: [
      { label: 'Pencapaian', value: 'Top 10 Web Development' },
      { label: 'Ajang', value: 'Informatics Event 2.0' },
      { label: 'Waktu', value: 'September 2026' },
    ],
    tags: ['INFINITERA', 'Web Development', 'Top 10', '2026'],
  },
  {
    id: 'comp-mia-2026',
    section: 'competitions',
    folderLabel: 'UI/UX',
    title: 'Multimedia in Action (MIA) 2026',
    countText: 'UI/UX in Action Track',
    sizeOrMeta: '2026',
    subtitle: 'Kompetisi UI/UX',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Mengikuti track UI/UX in Action.',
    linkedCertificateId: 'cert-mia-2026',
    description:
      'Mengikuti Multimedia in Action (MIA) 2026 pada track UI/UX in Action, diselenggarakan KSM Multimedia UPN Veteran Jakarta.',
    properties: [
      { label: 'Penyelenggara', value: 'KSM Multimedia UPN Veteran Jakarta' },
      { label: 'Track', value: 'UI/UX in Action' },
      { label: 'Tahun', value: '2026' },
    ],
    tags: ['MIA', 'UI/UX', '2026'],
  },
  {
    id: 'comp-uinic-8',
    section: 'competitions',
    folderLabel: 'Web Development',
    title: 'UINIC 8.0 — Web Development',
    countText: 'Kompetisi Pengembangan Web',
    sizeOrMeta: 'November 2026',
    subtitle: 'Kompetisi Web Development',
    roleOrResult: 'Peserta',
    topicOrSolution: 'Mengikuti lomba pengembangan web.',
    description:
      'Mengikuti lomba web development UINIC 8.0 pada November 2026.',
    properties: [
      { label: 'Ajang', value: 'UINIC 8.0' },
      { label: 'Bidang', value: 'Web Development' },
      { label: 'Waktu', value: 'November 2026' },
    ],
    tags: ['UINIC 8.0', 'Web Development', '2026'],
  },

  // --- CERTIFICATES (Khusus arsip sertifikat & dokumen penghargaan) ---
  {
    id: 'cert-bcc-finalis',
    section: 'certificates',
    folderLabel: 'Finalis Cert',
    title: 'Sertifikat Finalis BCC Competition - Vokasi UGM',
    countText: 'Telkom Indonesia',
    sizeOrMeta: '2025',
    subtitle: 'Dokumen Sertifikat Kompetisi',
    image: '/images/certificates/bccfinalis.jpg',
    description:
      'Sertifikat resmi Finalis BCC Competition yang diselenggarakan bersama Vokasi UGM dan Telkom Indonesia.',
    properties: [
      { label: 'Penerbit', value: 'Vokasi UGM x Telkom' },
      { label: 'Jenis', value: 'Sertifikat Finalis' },
      { label: 'Tahun', value: '2025' },
    ],
    tags: ['Certificate', 'BCC', 'UGM'],
    pinned: true,
  },
  {
    id: 'cert-essay-runnerup',
    section: 'certificates',
    folderLabel: 'Juara 2 Cert',
    title: 'Sertifikat Juara 2 Essay - YoutChamp PEM AKAMIGAS',
    countText: 'SEFEST',
    sizeOrMeta: '2026',
    subtitle: 'Dokumen Sertifikat Kejuaraan',
    image: '/images/certificates/essay_runnerup.png',
    description:
      'Sertifikat penghargaan Juara 2 Essay Competition pada YoutChamp PEM AKAMIGAS (SEFEST).',
    properties: [
      { label: 'Penerbit', value: 'YoutChamp PEM AKAMIGAS' },
      { label: 'Jenis', value: 'Sertifikat Juara 2' },
      { label: 'Tahun', value: '2026' },
    ],
    tags: ['Certificate', 'Juara 2', 'Essay'],
  },
  {
    id: 'cert-best-essay',
    section: 'certificates',
    folderLabel: 'Best Essay',
    title: 'Sertifikat Best Essay - YoutChamp PEM AKAMIGAS',
    countText: 'Kompetisi Regional',
    sizeOrMeta: '2026',
    subtitle: 'Dokumen Sertifikat Penghargaan',
    image: '/images/certificates/best_essay.png',
    description:
      'Sertifikat penghargaan Best Essay pada kompetisi regional YoutChamp PEM AKAMIGAS.',
    properties: [
      { label: 'Penerbit', value: 'YoutChamp PEM AKAMIGAS' },
      { label: 'Cakupan', value: 'Kompetisi Regional' },
      { label: 'Tahun', value: '2026' },
    ],
    tags: ['Certificate', 'Best Essay'],
    pinned: true,
  },
  {
    id: 'cert-jabfc-2025',
    section: 'certificates',
    folderLabel: 'JABFC 2025',
    title: 'Sertifikat JABFC 2025 - Pembangunan Jaya',
    countText: 'Tingkat Kabupaten',
    sizeOrMeta: '2025',
    subtitle: 'Dokumen Sertifikat',
    image: '/images/certificates/jabfc2025.jpg',
    description:
      'Sertifikat partisipasi/prestasi JABFC 2025 bersama Pembangunan Jaya tingkat kabupaten.',
    properties: [
      { label: 'Penerbit', value: 'Pembangunan Jaya' },
      { label: 'Tingkat', value: 'Kabupaten' },
      { label: 'Tahun', value: '2025' },
    ],
    tags: ['Certificate', 'JABFC', '2025'],
  },
  {
    id: 'cert-jabfc-2024',
    section: 'certificates',
    folderLabel: 'JABFC 2024',
    title: 'Sertifikat JABFC 2024 - Pembangunan Jaya',
    countText: 'Diknas',
    sizeOrMeta: '2024',
    subtitle: 'Dokumen Sertifikat',
    image: '/images/certificates/jabfc2024.png',
    description:
      'Sertifikat JABFC 2024 bersama Pembangunan Jaya dan Diknas.',
    properties: [
      { label: 'Penerbit', value: 'Pembangunan Jaya / Diknas' },
      { label: 'Kategori', value: 'Sertifikat' },
      { label: 'Tahun', value: '2024' },
    ],
    tags: ['Certificate', 'JABFC', '2024'],
  },
  {
    id: 'cert-impact',
    section: 'certificates',
    folderLabel: 'Impact Cert',
    title: 'Sertifikat Impact Competition',
    countText: 'Olimpiade Sains & Teknologi',
    sizeOrMeta: '2025',
    subtitle: 'Dokumen Sertifikat',
    image: '/images/certificates/impact.jpg',
    description:
      'Sertifikat kompetisi bidang Sains & Teknologi pada ajang Impact Competition.',
    properties: [
      { label: 'Bidang', value: 'Sains & Teknologi' },
      { label: 'Event', value: 'Impact Competition' },
      { label: 'Tahun', value: '2025' },
    ],
    tags: ['Certificate', 'Sci-Tech'],
  },
  {
    id: 'cert-jabfc-2026',
    section: 'certificates',
    folderLabel: 'JABFC 2026',
    title: 'Sertifikat JABFC Jogarua 2026',
    countText: 'Senior High School Category',
    sizeOrMeta: '2026',
    subtitle: 'Jaya Artomic Basketball Competition',
    image: '/images/certificates/Jabfc.jpg',
    description:
      'Sertifikat partisipasi Jaya Artomic Basketball Competition "Jogarua" yang diselenggarakan di Pembangunan Jaya Sidoarjo High School.',
    properties: [
      { label: 'Penyelenggara', value: 'Pembangunan Jaya Sidoarjo' },
      { label: 'Kategori', value: 'Senior High School' },
      { label: 'Tahun', value: '2026' },
    ],
    tags: ['Certificate', 'JABFC', 'Jogarua'],
  },
  {
    id: 'cert-mia-2026',
    section: 'certificates',
    folderLabel: 'Multimedia in Action',
    title: 'Sertifikat Multimedia in Action 2026',
    countText: 'UI/UX in Action Track',
    sizeOrMeta: '2026',
    subtitle: 'From Visionaries to Architects of Change',
    image: '/images/certificates/Mia2026.jpg',
    description:
      'Sertifikat partisipasi pada Multimedia in Action 2026, UI/UX in Action Track, yang diselenggarakan KSM Multimedia UPN Veteran Jakarta.',
    properties: [
      { label: 'Penyelenggara', value: 'KSM Multimedia UPN Veteran Jakarta' },
      { label: 'Track', value: 'UI/UX in Action' },
      { label: 'Tahun', value: '2026' },
    ],
    tags: ['Certificate', 'Multimedia', 'UI/UX'],
  },
  {
    id: 'cert-informatics-event-2026',
    section: 'certificates',
    folderLabel: 'Web Development',
    title: 'Top 10 Web Development — Informatics Event 2.0',
    countText: 'HM-TI FTI UNISSULA',
    sizeOrMeta: '2026',
    subtitle: 'Sertifikat Pencapaian',
    image: '/images/certificates/Webdev_infinetera.jpeg',
    description:
      'Sertifikat pencapaian Top 10 kategori Web Development pada Informatics Event 2.0 yang diselenggarakan Himpunan Mahasiswa Teknik Informatika UNISSULA.',
    properties: [
      { label: 'Penyelenggara', value: 'HM-TI FTI UNISSULA' },
      { label: 'Pencapaian', value: 'Top 10 Web Development' },
      { label: 'Tahun', value: '2026' },
    ],
    tags: ['Certificate', 'Web Development', 'Top 10'],
  },

  // --- SKILLS ---
  {
    id: 'skill-react-next',
    section: 'skills',
    folderLabel: 'Frontend',
    title: 'React, Next.js & Tailwind',
    countText: 'Core Web UI',
    sizeOrMeta: 'Primary',
    subtitle: 'Modern Web Interface',
    description:
      'Membangun antarmuka responsif, komponen modular, dan animasi mulus dengan ekosistem React & Next.js.',
    properties: [
      { label: 'Domain', value: 'Frontend & Full-Stack' },
      { label: 'Tools', value: 'React, Next.js, TS, Tailwind' },
      { label: 'Focus', value: 'Clean UI & Performance' },
    ],
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    pinned: true,
  },
  {
    id: 'skill-backend-db',
    section: 'skills',
    folderLabel: 'Backend & DB',
    title: 'PHP / Laravel & MySQL',
    countText: 'Server & Data',
    sizeOrMeta: 'Core',
    subtitle: 'Backend Architecture',
    description:
      'Menyusun logika server, API, serta struktur basis data relasional untuk aplikasi web.',
    properties: [
      { label: 'Domain', value: 'Backend & Database' },
      { label: 'Tools', value: 'PHP, Laravel, MySQL' },
      { label: 'Focus', value: 'Data & Auth Flow' },
    ],
    tags: ['PHP', 'Laravel', 'MySQL'],
  },
  {
    id: 'skill-iot-ops',
    section: 'skills',
    folderLabel: 'IoT & Ops',
    title: 'ESP32, Git & Deployment',
    countText: 'Hardware & Cloud',
    sizeOrMeta: 'Core',
    subtitle: 'Systems & Delivery',
    description:
      'Mengintegrasikan perangkat sensor mikroprosesor serta mengelola repositori dan deployment aplikasi.',
    properties: [
      { label: 'Domain', value: 'IoT & DevOps Basics' },
      { label: 'Tools', value: 'ESP32, Git, VPS/Cloud' },
      { label: 'Focus', value: 'Prototyping & Deploy' },
    ],
    tags: ['ESP32', 'Git', 'Cloud'],
  },
];

interface PortfolioDashboardProps {
  activeSection: DashboardSection;
  onSelectSection: (section: DashboardSection) => void;
  onBackToProfile: () => void;
}

export default function PortfolioDashboard({
  activeSection,
  onSelectSection,
  onBackToProfile,
}: PortfolioDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyPinned, setOnlyPinned] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(ARCHIVE_DATA[0].id);
  const [modalItem, setModalItem] = useState<ArchiveEntry | null>(null);

  const visibleItems = useMemo(() => {
    return ARCHIVE_DATA.filter((item) => {
      const matchesSection = activeSection === 'home' || item.section === activeSection;
      const matchesPin = !onlyPinned || Boolean(item.pinned);
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.folderLabel.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesSection && matchesPin && matchesQuery;
    });
  }, [activeSection, onlyPinned, searchQuery]);

  useEffect(() => {
    if (visibleItems.length > 0 && !visibleItems.some((i) => i.id === selectedId)) {
      setSelectedId(visibleItems[0].id);
    }
  }, [visibleItems, selectedId]);

  const selectedItem =
    visibleItems.find((i) => i.id === selectedId) || visibleItems[0] || ARCHIVE_DATA[0];

  const sectionTitleMap: Record<DashboardSection, string> = {
    home: 'All Archive',
    projects: 'Projects',
    competitions: 'Competitions',
    certificates: 'Certificates',
    skills: 'Skills & Tech',
  };

  const projectFolders = ARCHIVE_DATA.filter((i) => i.section === 'projects').slice(0, 3);

  const openLinkedCertificate = (certId?: string) => {
    if (!certId) return;
    const cert = ARCHIVE_DATA.find((i) => i.id === certId);
    if (cert) {
      onSelectSection('certificates');
      setSelectedId(cert.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="min-h-screen w-full bg-[#f3e8cc] text-slate-900 p-2 sm:p-4 lg:p-6"
    >
      <div className="mx-auto max-w-[1520px] min-h-[calc(100vh-3rem)] rounded-[1.75rem] bg-[#fbf7ee] border-2 border-[#e6d7b5] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* ================= LEFT SIDEBAR ================= */}
        <aside className="lg:col-span-3 xl:col-span-2 bg-[#f7efe0] border-b lg:border-b-0 lg:border-r border-[#e6d7b5] p-4 sm:p-5 flex flex-col justify-between">
          <div>
            {/* Tombol Kembali ke Beranda yang Sangat Jelas di Paling Atas */}
            <motion.button
              type="button"
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBackToProfile}
              className="w-full mb-4 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm hover:bg-[#f96015] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#ffc926]" />
              <span>Kembali ke Beranda</span>
            </motion.button>

            {/* Brand */}
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#e6d7b5]">
              <span className="h-8 w-8 rounded-xl bg-[#f96015] text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                MT
              </span>
              <div className="min-w-0">
                <p className="text-sm font-black tracking-tight text-slate-900 truncate">
                  Tsaqib Archive
                </p>
                <p className="text-[10px] font-bold text-slate-500 truncate">
                  Workspace & Records
                </p>
              </div>
            </div>

            {/* Tree Navigation */}
            <nav className="mt-4 space-y-1 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => onSelectSection('home')}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer ${
                  activeSection === 'home'
                    ? 'bg-[#f96015] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-[#efe2c6]'
                }`}
              >
                <Home className="h-4 w-4 shrink-0" />
                <span>Home</span>
              </button>

              {/* Folder Projects + Sub-items */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onSelectSection('projects')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer ${
                    activeSection === 'projects'
                      ? 'bg-[#f96015] text-white shadow-xs'
                      : 'text-slate-800 hover:bg-[#efe2c6]'
                  }`}
                >
                  {activeSection === 'projects' ? (
                    <FolderOpen className="h-4 w-4 shrink-0" />
                  ) : (
                    <Folder className="h-4 w-4 shrink-0" />
                  )}
                  <span>Projects</span>
                </button>

                <div className="ml-5 mt-1 pl-3 border-l border-[#dcc9a3] space-y-1 text-xs">
                  {projectFolders.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onSelectSection('projects');
                        setSelectedId(p.id);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg font-semibold truncate transition-colors cursor-pointer ${
                        selectedId === p.id && activeSection === 'projects'
                          ? 'bg-[#ffc926]/60 text-slate-950 font-bold'
                          : 'text-slate-600 hover:bg-[#efe2c6]/70'
                      }`}
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectSection('competitions')}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer ${
                  activeSection === 'competitions'
                    ? 'bg-[#f96015] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-[#efe2c6]'
                }`}
              >
                <Trophy className="h-4 w-4 shrink-0" />
                <span>Competitions</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectSection('certificates')}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer ${
                  activeSection === 'certificates'
                    ? 'bg-[#f96015] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-[#efe2c6]'
                }`}
              >
                <Award className="h-4 w-4 shrink-0" />
                <span>Certificates</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectSection('skills')}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer ${
                  activeSection === 'skills'
                    ? 'bg-[#f96015] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-[#efe2c6]'
                }`}
              >
                <Layers className="h-4 w-4 shrink-0" />
                <span>Skills</span>
              </button>
            </nav>
          </div>

          {/* Bawah Sidebar */}
          <div className="mt-8 pt-4 border-t border-[#e6d7b5] flex items-center justify-end px-1">
            <span className="text-[11px] font-mono font-bold text-slate-500">
              {visibleItems.length} shown
            </span>
          </div>
        </aside>

        {/* ================= MAIN WORKSPACE (TENGAH) ================= */}
        <main className="lg:col-span-6 xl:col-span-7 p-5 sm:p-7 flex flex-col">
          {/* Breadcrumb + Tombol Beranda Cepat */}
          <div className="flex items-center justify-between gap-3 text-xs text-slate-500 font-semibold pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onBackToProfile}
                className="inline-flex items-center gap-1 rounded-lg bg-[#f3e8cc] px-2.5 py-1 text-slate-900 font-extrabold hover:bg-[#ffc926] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#f96015]" />
                <span>Beranda</span>
              </button>
              <span>/</span>
              <span className="text-slate-800 font-bold truncate">
                {sectionTitleMap[activeSection]}
              </span>
            </div>
            <span className="hidden sm:inline font-mono text-[11px] text-[#f96015] font-bold">
              {visibleItems.length} folders
            </span>
          </div>

          {/* Section Heading + Primary Action */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              {sectionTitleMap[activeSection]}
            </h1>

            {selectedItem?.image && (
              <button
                type="button"
                onClick={() => setModalItem(selectedItem)}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#f96015] transition-colors cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Buka Preview Penuh</span>
              </button>
            )}
          </div>

          {/* Search & Filter Row */}
          <div className="flex items-center gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, lomba, sertifikat, atau skill..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#e6d7b5] text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#f96015]"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlyPinned((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold border transition-colors cursor-pointer ${
                onlyPinned
                  ? 'bg-[#f96015] text-white border-[#f96015]'
                  : 'bg-white text-slate-700 border-[#e6d7b5] hover:border-[#f96015]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{onlyPinned ? 'Pinned Only' : 'Filter'}</span>
            </button>
          </div>

          {/* FOLDER CARDS GRID */}
          {visibleItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#decba3] bg-white/70 p-10 text-center">
              <p className="text-sm font-bold text-slate-800">Tidak ada folder yang cocok</p>
              <p className="text-xs text-slate-500 mt-1">
                Ubah kata kunci pencarian atau matikan filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {visibleItems.map((item) => {
                const isSelected = selectedItem?.id === item.id;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    onClick={() => setSelectedId(item.id)}
                    whileHover={{ y: -4 }}
                    className={`group relative cursor-pointer rounded-3xl p-4 transition-all border ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#f96015] via-[#ff7b29] to-[#ffc926] text-white border-[#f96015] shadow-xl'
                        : 'bg-white text-slate-900 border-[#e6d7b5] hover:border-[#ffc926] shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                          isSelected
                            ? 'bg-white/20 text-white backdrop-blur-xs'
                            : 'bg-[#f3e8cc] text-slate-800'
                        }`}
                      >
                        {item.folderLabel}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold ${
                          isSelected ? 'text-white/90' : 'text-slate-400'
                        }`}
                      >
                        {item.section}
                      </span>
                    </div>

                    {item.image && (
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-black/10 mb-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.title}
                          className={`h-full w-full transition-transform duration-500 ${
                            item.section === 'certificates'
                              ? 'object-contain'
                              : 'object-cover group-hover:scale-105'
                          }`}
                        />
                      </div>
                    )}

                    <h3
                      className={`text-sm sm:text-base font-black leading-snug line-clamp-1 ${
                        isSelected ? 'text-white' : 'text-slate-900 group-hover:text-[#f96015]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-xs font-semibold mt-0.5 line-clamp-1 ${
                        isSelected ? 'text-white/90' : 'text-slate-500'
                      }`}
                    >
                      {item.countText}
                    </p>
                    <p
                      className={`text-[11px] font-mono font-bold mt-2 ${
                        isSelected ? 'text-[#fff7dc]' : 'text-[#f96015]'
                      }`}
                    >
                      {item.sizeOrMeta}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </main>

        {/* ================= RIGHT INSPECTOR PANEL (INFO) ================= */}
        <aside className="lg:col-span-3 bg-[#f7efe0] border-t lg:border-t-0 lg:border-l border-[#e6d7b5] p-5 sm:p-6 flex flex-col justify-between">
          {selectedItem && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#e6d7b5]">
                <span className="text-sm font-black text-slate-900">Info</span>
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#ffc926] text-slate-950 uppercase">
                  {selectedItem.section}
                </span>
              </div>

              {/* Highlight Box */}
              <div className="rounded-2xl bg-white p-4 border border-[#e6d7b5] shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-500">Highlight</span>
                  <Sparkles className="h-3.5 w-3.5 text-[#f96015]" />
                </div>
                <p className="mt-1 text-base font-black text-slate-900 leading-snug">
                  {selectedItem.title}
                </p>
                <p className="text-xs font-semibold text-[#f96015] mt-0.5">
                  {selectedItem.subtitle}
                </p>
                <div className="mt-3 h-1.5 w-full rounded-full bg-[#f3e8cc] overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-[#f96015]" />
                </div>
              </div>

              {/* Detail khusus Competitions: Peran/Hasil & Gagasan/Topik */}
              {selectedItem.section === 'competitions' && (
                <div className="space-y-2.5">
                  {selectedItem.roleOrResult && (
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d7b5]">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#f96015]">
                        <Medal className="h-3.5 w-3.5" />
                        <span>Peran & Pencapaian</span>
                      </div>
                      <p className="mt-1 text-xs font-bold text-slate-900">
                        {selectedItem.roleOrResult}
                      </p>
                    </div>
                  )}

                  {selectedItem.topicOrSolution && (
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d7b5]">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-700">
                        <Lightbulb className="h-3.5 w-3.5 text-[#f96015]" />
                        <span>Fokus & Gagasan</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {selectedItem.topicOrSolution}
                      </p>
                    </div>
                  )}

                  {selectedItem.linkedCertificateId && (
                    <button
                      type="button"
                      onClick={() => openLinkedCertificate(selectedItem.linkedCertificateId)}
                      className="w-full flex items-center justify-between rounded-xl bg-[#ffc926]/45 hover:bg-[#ffc926] px-3.5 py-2.5 text-xs font-extrabold text-slate-950 border border-[#e2c268] transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-[#f96015]" />
                        <span>Lihat Arsip Sertifikat Terkait</span>
                      </span>
                      <span>→</span>
                    </button>
                  )}
                </div>
              )}

              {/* Preview Gambar (Projects & Certificates) */}
              {selectedItem.image && (
                <div
                  onClick={() => setModalItem(selectedItem)}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white border border-[#e6d7b5] cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className={`h-full w-full transition-transform duration-500 ${
                      selectedItem.section === 'certificates'
                        ? 'object-contain'
                        : 'object-cover group-hover:scale-105'
                    }`}
                  />
                  <div className="absolute bottom-2 right-2 rounded-lg bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                    Klik untuk zoom
                  </div>
                </div>
              )}

              {/* Properties */}
              <div className="space-y-2">
                <h4 className="text-xs font-black text-slate-900">Properties</h4>
                <div className="rounded-2xl bg-white p-3.5 border border-[#e6d7b5] space-y-2 text-xs">
                  {selectedItem.properties.map((prop) => (
                    <div key={prop.label} className="flex items-center justify-between gap-2">
                      <span className="text-slate-400 font-semibold">{prop.label}</span>
                      <span className="text-slate-800 font-bold text-right truncate">
                        {prop.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-black text-slate-900">Summary</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {selectedItem.description}
                </p>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <h4 className="text-xs font-black text-slate-900">Tags</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#f3e8cc] border border-[#e2d2af] px-2.5 py-0.5 text-[11px] font-bold text-slate-800"
                    >
                      • {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer Info Panel */}
          <div className="mt-6 pt-4 border-t border-[#e6d7b5] space-y-2 text-xs font-bold text-slate-600">
            <div className="flex items-center gap-2">
              <Pin className="h-3.5 w-3.5 text-[#f96015]" />
              <span>Pinned items: {ARCHIVE_DATA.filter((i) => i.pinned).length}</span>
            </div>
            <div className="flex items-center gap-2">
              <History className="h-3.5 w-3.5 text-[#f96015]" />
              <span>Archive updated • 2026</span>
            </div>
          </div>
        </aside>
      </div>

      {/* ================= MODAL FULL PREVIEW ================= */}
      <AnimatePresence>
        {modalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              className="relative w-full max-w-3xl rounded-3xl bg-[#fbf7ee] p-6 border-2 border-[#ffc926] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalItem(null)}
                className="absolute top-5 right-5 rounded-full bg-slate-900 p-2 text-white hover:bg-[#f96015] transition-colors cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full bg-[#f96015] px-3 py-1 text-[11px] font-extrabold uppercase text-white">
                {modalItem.section} • {modalItem.sizeOrMeta}
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-black text-slate-900">
                {modalItem.title}
              </h3>
              <p className="text-xs font-bold text-slate-600 mt-0.5">{modalItem.subtitle}</p>

              {modalItem.image && (
                <div className="mt-4 relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-900 border border-[#e6d7b5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={modalItem.image}
                    alt={modalItem.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              <p className="mt-4 text-sm text-slate-700 leading-relaxed">{modalItem.description}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}