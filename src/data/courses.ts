export interface Course {
  code?: string;
  name: string;
  sks: number;
  lecturer: string;
}

export const semester1Courses: Course[] = [
  { code: "11124393", name: "Hukum Administrasi Negara", sks: 3, lecturer: "Alm. Drs. Adi Soesiantoro, M.Si" },
  { code: "11124362", name: "Teori Sosial", sks: 2, lecturer: "Alm. Drs. Adi Soesiantoro, M.Si" },
  { code: "11124383", name: "Azas-Azas Manajemen", sks: 3, lecturer: "Dr. Dida Rahmadanik, S.AP., M.AP" },
  { code: "11124172", name: "Pengantar Ilmu Politik", sks: 2, lecturer: "Rizkya Dwijayanti, S.IP., M.IP" },
  { code: "11124153", name: "Teori Organisasi", sks: 3, lecturer: "Drs. Supri Hartono, M.S" },
  { code: "11124262", name: "Bahasa Inggris", sks: 2, lecturer: "Rizkya Dwijayanti, S.IP., M.IP" },
  { code: "11124143", name: "Teori Administrasi Publik", sks: 3, lecturer: "Dr. Achluddin Ibnu Rochim, SH., M.Si" },
  { code: "11124342", name: "Sistem Sosial Budaya Indonesia", sks: 2, lecturer: "Dr. Achluddin Ibnu Rochim, SH., M.Si" },
];

export const semester2Courses: Course[] = [
  { code: "11124352", name: "Statistika Sosial", sks: 2, lecturer: "Drs. Radjikan, M.Si" },
  { code: "11124322", name: "Sistem Ekonomi Indonesia", sks: 2, lecturer: "Drs. Radjikan, M.Si" },
  { code: "11124093", name: "Manajemen Publik", sks: 3, lecturer: "Drs. Teguh Santoso, M.Si" },
  { code: "11124473", name: "Teori Pembangunan", sks: 3, lecturer: "Dr. Achluddin Ibnu Rochim, SH., M.Si" },
  { code: "11124463", name: "Sistem Administrasi Negara", sks: 3, lecturer: "Drs. Supri Hartono, M.S" },
  { code: "11124332", name: "Sistem Politik Indonesia", sks: 2, lecturer: "Dr. Achluddin Ibnu Rochim, SH., M.Si" },
  { code: "11124063", name: "Kebijakan Publik", sks: 3, lecturer: "Prof. Dr. V. Rudy Handoko, M.S" },
  { code: "11124282", name: "Administrasi Pembangunan", sks: 2, lecturer: "Dr. Bambang Kusbandrijo, M.S" },
];

export const semester3Courses: Course[] = [
  { name: "Entrepreneurship", sks: 2, lecturer: "Dr. Muhammad Roisul Basyar, S.AP., M.KP" },
  { name: "Bahasa Indonesia", sks: 2, lecturer: "Mohammad Alvian, M.Hum." },
  { name: "Governansi & Pembangunan", sks: 3, lecturer: "Dr. Anggraeny Puspaningtyas, S.AP., M.AP." },
  { name: "Pemerintahan Daerah", sks: 3, lecturer: "Dr. Endang Indartuti, M.Si." },
  { name: "Keuangan Publik", sks: 3, lecturer: "Drs. Radjikan, M.Si." },
  { name: "Aplikasi Teknologi Informasi", sks: 2, lecturer: "Dr. Yusuf Hariyoko, S.AP., M.AP." },
  { name: "Metode Penelitian Administrasi & Kebijakan", sks: 3, lecturer: "Prof. Dr. V. Rudy Handoko, M.S." },
  { name: "Pendidikan Kewarganegaraan", sks: 2, lecturer: "Purwo Darminto, S.H., M.H." },
];
