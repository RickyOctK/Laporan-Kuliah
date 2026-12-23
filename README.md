# Laporan Perkembangan Kuliah — Ricky Octavianus Kuswanto

Situs laporan perkembangan studi satu halaman (single-page) untuk Ricky Octavianus Kuswanto, mahasiswa Ilmu Administrasi Negara, Fakultas Ilmu Sosial dan Ilmu Politik, Universitas 17 Agustus 1945 Surabaya, penerima beasiswa kerja sama dengan Pemuda Katolik Komisariat Daerah Jawa Timur.

Live: <https://laporankuliah.vercel.app>

## Isi Halaman

- Hero & identitas mahasiswa
- Pendahuluan (latar belakang beasiswa)
- Mata kuliah & laporan nilai Semester 1 dan Semester 2, serta daftar mata kuliah Semester 3 (Gasal 2026/2027, 8 MK / 20 SKS)
- Prestasi & aktivitas (podcast, presentasi DPRD Sidoarjo, presentasi Bon Cafe)
- Project lapangan OBE Administrasi Pembangunan
- Aktivitas organisasi Pemuda Katolik Komda Jawa Timur
- Mode terang/gelap, navigasi bagian, progress bar scroll, dan back-to-top

## Tech Stack

- Next.js 14 (App Router) + React 18 + TypeScript strict
- Tailwind CSS 3.4 (token warna `pk-*`, shadow `shadow-clay-*`)
- Framer Motion 12, next-themes, `next/font/google` (Playfair Display, Nunito, JetBrains Mono)

## Menjalankan Lokal

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm run start
```

## Struktur

```text
src/
├── app/            # layout.tsx (font, ThemeProvider, metadata), page.tsx (komposisi section), globals.css
├── components/
│   ├── layout/     # Navbar, SiteChrome, DotIndicator, BackToTop, Footer, FooterYear
│   ├── sections/   # Hero, Pendahuluan, SemesterCourses, GradeTable, Achievement, FieldProject, Organization
│   ├── ui/         # Badge, ClayCard, MediaEmbed, MediaSkeleton, SectionDivider, SectionWrapper
│   └── icons/      # ikon SVG inline
├── data/           # konten statis bertipe: courses, grades, achievements, organization
├── hooks/          # useActiveSection, useReducedMotion, useScrollProgress
└── lib/            # constants.ts (SITE_CONFIG, SECTION_IDS, NAV_LINKS), scroll.ts
```

## Mengubah Konten

Semua konten statis ada di `src/data/*.ts` (mata kuliah, nilai, prestasi & media, aktivitas organisasi). Metadata situs ada di `src/lib/constants.ts`.

- Foto dokumentasi: Google Drive, ditampilkan via `https://drive.google.com/thumbnail?id=<ID>&sz=w1200` (gambar `unoptimized`).
- Video: YouTube, di-embed via `https://www.youtube-nocookie.com/embed/<VIDEO_ID>` dan baru dimuat saat mendekati viewport.
- Logo situs ada di `public/logos/`.
- Daftar mata kuliah ada di `src/data/courses.ts` (`semester1Courses`, `semester2Courses`, `semester3Courses`); `Course.code` opsional dan baris kode tidak ditampilkan bila kosong.

## Deployment

Proyek dideploy di Vercel (production: <https://laporankuliah.vercel.app>).
