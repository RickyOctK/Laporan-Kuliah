"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { BookIcon } from "@/components/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function PendahuluanSection() {
  const reduced = useReducedMotion();

  const stagger = {
    initial: reduced ? {} : { opacity: 0, y: 15 },
    animate: reduced ? {} : { opacity: 1, y: 0 },
  };

  return (
    <SectionWrapper id="pendahuluan" alt>
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="section-label">Pendahuluan</span>
            <h2 className="section-title mt-1">Latar Belakang Beasiswa</h2>
            <SectionDivider className="mt-4" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={reduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={reduced ? { duration: 0 } : { duration: 0.5 }}
            className="rounded-lg bg-surface-light dark:bg-surface-dark shadow-clay-md dark:shadow-clay-md-dark p-6 md:p-8"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-md bg-pk-red/10 dark:bg-pk-red/20 flex items-center justify-center shrink-0 shadow-clay-sm dark:shadow-clay-sm-dark">
                <BookIcon className="w-5 h-5 text-pk-red" />
              </div>
              <div className="space-y-3">
                <motion.p
                  {...stagger}
                  transition={reduced ? { duration: 0 } : { duration: 0.4, delay: 0.1 }}
                  className="text-sm md:text-[14px] text-text-secondary dark:text-text-dark-secondary leading-relaxed"
                >
                  Laporan ini disusun untuk memenuhi kewajiban pelaporan
                  perkembangan studi mahasiswa penerima beasiswa kerja sama
                  antara{" "}
                  <strong className="text-text-primary dark:text-text-dark-primary">
                    Universitas 17 Agustus 1945 Surabaya
                  </strong>{" "}
                  dengan{" "}
                  <strong className="text-text-primary dark:text-text-dark-primary">
                    Pemuda Katolik Komisariat Daerah Jawa Timur
                  </strong>{" "}
                  tentang Kerja Sama Pendidikan, Penelitian, Pengabdian Kepada
                  Masyarakat, dan Pengembangan Sumber Daya Manusia Nomor
                  1347/K/Um/VI/2025.
                </motion.p>

                <motion.p
                  {...stagger}
                  transition={reduced ? { duration: 0 } : { duration: 0.4, delay: 0.2 }}
                  className="text-sm md:text-[14px] text-text-secondary dark:text-text-dark-secondary leading-relaxed"
                >
                  Penetapan sebagai penerima beasiswa didasarkan pada{" "}
                  <strong className="text-text-primary dark:text-text-dark-primary">
                    SK Penetapan Penerima Beasiswa Pendidikan Umat Katolik
                    Tahun Akademik 2025/2026 Nomor 593/SK/R/VIII/2025
                  </strong>
                  .
                </motion.p>

                <motion.p
                  {...stagger}
                  transition={reduced ? { duration: 0 } : { duration: 0.4, delay: 0.3 }}
                  className="text-sm md:text-[14px] text-text-secondary dark:text-text-dark-secondary leading-relaxed"
                >
                  Selama menjalankan studi,{" "}
                  <strong className="text-text-primary dark:text-text-dark-primary">
                    Dr. Endang Indartuti, M.Si.
                  </strong>{" "}
                  bertindak sebagai Dosen Wali yang membimbing dan mengarahkan
                  perjalanan akademik.
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
