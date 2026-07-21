export interface CourseGrade {
  no: number;
  code: string;
  name: string;
  sks: number;
  grade: "A" | "B" | "C" | "D" | "E";
  weight: number;
}

export interface SemesterGrades {
  label: string;
  courses: CourseGrade[];
  totalSks: number;
  totalWeight: number;
  ip: number;
  maxSksNext: number;
}

export const semester1Grades: SemesterGrades = {
  label: "Semester Gasal 2025/2026",
  courses: [
    { no: 1, code: "11124143", name: "Teori Administrasi Publik", sks: 3, grade: "A", weight: 12 },
    { no: 2, code: "11124153", name: "Teori Organisasi", sks: 3, grade: "A", weight: 12 },
    { no: 3, code: "11124172", name: "Pengantar Ilmu Politik", sks: 2, grade: "A", weight: 8 },
    { no: 4, code: "11124262", name: "Bahasa Inggris", sks: 2, grade: "A", weight: 8 },
    { no: 5, code: "11124342", name: "Sistem Sosial Budaya Indonesia", sks: 2, grade: "A", weight: 8 },
    { no: 6, code: "11124362", name: "Teori Sosial", sks: 2, grade: "A", weight: 8 },
    { no: 7, code: "11124383", name: "Azas-Azas Manajemen", sks: 3, grade: "A", weight: 12 },
    { no: 8, code: "11124393", name: "Hukum Administrasi Negara", sks: 3, grade: "A", weight: 12 },
  ],
  totalSks: 20,
  totalWeight: 80,
  ip: 4.0,
  maxSksNext: 24,
};

export const semester2Grades: SemesterGrades = {
  label: "Semester Genap 2025/2026",
  courses: [
    { no: 1, code: "11124063", name: "Kebijakan Publik", sks: 3, grade: "A", weight: 12 },
    { no: 2, code: "11124093", name: "Manajemen Publik", sks: 3, grade: "A", weight: 12 },
    { no: 3, code: "11124282", name: "Administrasi Pembangunan", sks: 2, grade: "A", weight: 8 },
    { no: 4, code: "11124322", name: "Sistem Ekonomi Indonesia", sks: 2, grade: "A", weight: 8 },
    { no: 5, code: "11124332", name: "Sistem Politik Indonesia", sks: 2, grade: "A", weight: 8 },
    { no: 6, code: "11124352", name: "Statistika Sosial", sks: 2, grade: "A", weight: 8 },
    { no: 7, code: "11124463", name: "Sistem Administrasi Negara", sks: 3, grade: "A", weight: 12 },
    { no: 8, code: "11124473", name: "Teori Pembangunan", sks: 3, grade: "A", weight: 12 },
  ],
  totalSks: 20,
  totalWeight: 80,
  ip: 4.0,
  maxSksNext: 24,
};
