export interface AchievementMedia {
  type: "video" | "image";
  driveId: string;
  caption?: string;
}

export interface Achievement {
  title: string;
  description: string;
  date: string;
  location?: string;
  media: AchievementMedia[];
  externalLink?: { label: string; url: string };
}

export const achievementsSemester1: Achievement[] = [
  {
    title: "Video Podcast — Mata Kuliah Bahasa Inggris",
    description:
      "Mendapatkan kesempatan menjadi perwakilan mahasiswa dalam pembuatan Video Podcast bersama Ibu Rizkya Dwijayanti, S.IP., M.IP selaku dosen pengampu mata kuliah Bahasa Inggris.",
    date: "Semester Gasal 2025/2026",
    media: [{ type: "video", driveId: "1exgfsF0tpbnIruEZ2dUdcZ1FWkyr-RMD", caption: "Video Podcast Bahasa Inggris" }],
  },
  {
    title: "Presentasi di DPRD Kabupaten Sidoarjo",
    description:
      "Pada kegiatan Praktikum Lapangan Pengantar Ilmu Politik, mendapatkan kepercayaan dari Ibu Rizkya Dwijayanti, S.IP., M.IP untuk menjadi perwakilan mahasiswa membawakan presentasi di hadapan mahasiswa lintas jurusan dan angkatan serta anggota DPRD Kabupaten Sidoarjo: Bapak H. Tarkit Erdianto, S.H., M.H. dan Kusumo Adi Nugroho, S.E.",
    date: "17 Desember 2025",
    location: "DPRD Kabupaten Sidoarjo",
    media: [
      { type: "image", driveId: "1JVwn0bWOxMnxldV2TN9yESAJma0qQWV2", caption: "Dokumentasi Presentasi — Foto 1" },
      { type: "image", driveId: "12UK6HleTmpB77S-UgAAJO545yzw_PWZT", caption: "Dokumentasi Presentasi — Foto 2" },
      { type: "video", driveId: "1AqDvQT-ChdzWXcXYZbJsnCTytq20d2bT", caption: "Dokumentasi Presentasi — Video 1" },
      { type: "video", driveId: "1rQn0kpzFaOM9dsM7_MkyFxn5vu3mdYki", caption: "Dokumentasi Presentasi — Video 2" },
    ],
  },
];

export const achievementsSemester2: Achievement[] = [
  {
    title: "Presentasi Praktikum Lapangan — Sistem Politik Indonesia",
    description:
      "Pada kegiatan Praktikum Lapangan Sistem Politik Indonesia di Bon Cafe Gubeng Surabaya yang bekerja sama dengan Yayasan Pondok Kasih, mendapatkan kepercayaan dari Ibu Rizkya Dwijayanti, S.IP., M.IP untuk menjadi perwakilan mahasiswa membawakan presentasi pemaparan. Hadir dalam kegiatan ini: J. Subekti, S.H., M.M. (Ketua Yayasan Perguruan 17 Agustus 1945 Surabaya), Prof. Dr. V. Rudy Handoko, M.S (Dekan FISIP), Yusuf Hariyoko, S.AP., M.AP (Kaprodi Ilmu Administrasi Negara), Dr. Dida Rahmadanik, S.AP., M.AP (Ketua Laboratorium OTODA), Pendiri dan Jajaran Pengurus Yayasan Pondok Kasih, serta Pdt. Andri Purnawan sebagai Pemateri.",
    date: "20 Mei 2026",
    location: "Bon Cafe Gubeng, Surabaya",
    media: [
      { type: "image", driveId: "1Szd6KiyBHucacR4CXrOyw84aYPIvdZ8Y", caption: "Dokumentasi — Foto" },
      { type: "video", driveId: "1Z_IgfJH6o_d_N_Qy7dSZl5NCyfHLhZZU", caption: "Dokumentasi — Video" },
    ],
    externalLink: {
      label: "Publikasi Tribunnews",
      url: "https://surabaya.tribunnews.com/surabaya-metro/1939937/refleksi-kritis-mahasiswa-untag-surabaya-di-hari-kebangkitan-nasional-korupsi-membelenggu-indonesia",
    },
  },
];

export const fieldProject = {
  title: "Project Turun Lapangan — Administrasi Pembangunan",
  description:
    "Sebagai bagian dari Outcome Based Education (OBE) pada Mata Kuliah Administrasi Pembangunan, melakukan observasi terhadap Implementasi Pengembangan Pariwisata Berbasis Masyarakat di tingkat Desa/Kelurahan. Luaran berupa laporan dan video dokumenter.",
  date: "Semester Genap 2025/2026",
  location: "RT 03 & RT 05, RW 01, Kelurahan Banjar Sugihan, Kecamatan Manukan, Kota Surabaya",
  media: [{ type: "video" as const, driveId: "1RySxVdhQxAMNhAidzjmYWNweT5HWCmgI", caption: "Video Dokumenter — Pariwisata Berbasis Masyarakat" }],
};
