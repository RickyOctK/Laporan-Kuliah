export const SITE_CONFIG = {
  title: "Laporan Perkembangan Kuliah — Ricky Octavianus Kuswanto",
  description:
    "Laporan perkembangan studi mahasiswa penerima beasiswa Pemuda Katolik — Universitas 17 Agustus 1945 Surabaya. Mencakup laporan akademik, prestasi, dan aktivitas organisasi.",
  author: "Ricky Octavianus Kuswanto",
  nim: "1112500095",
  university: "Universitas 17 Agustus 1945 Surabaya",
  faculty: "Fakultas Ilmu Sosial dan Ilmu Politik",
  program: "Ilmu Administrasi Negara",
  organization: "Pemuda Katolik Komisariat Daerah Jawa Timur",
  role: "Kepala Kesekretariatan",
} as const;

export const SECTION_IDS = [
  "hero",
  "pendahuluan",
  "semester-1-courses",
  "semester-1-grades",
  "semester-1-podcast",
  "semester-1-dprd",
  "semester-2-courses",
  "semester-2-grades",
  "semester-2-boncafe",
  "obe-project",
  "organisasi",
] as const;

export const NAV_LINKS = [
  { id: "hero", label: "Beranda" },
  { id: "pendahuluan", label: "Pendahuluan" },
  { id: "semester-1-courses", label: "Semester 1" },
  { id: "semester-1-grades", label: "Nilai Semester 1" },
  { id: "semester-2-courses", label: "Semester 2" },
  { id: "semester-2-grades", label: "Nilai Semester 2" },
  { id: "organisasi", label: "Organisasi" },
] as const;
