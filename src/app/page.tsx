import { SiteChrome } from "@/components/layout/SiteChrome";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PendahuluanSection } from "@/components/sections/PendahuluanSection";
import { SemesterCourses } from "@/components/sections/SemesterCourses";
import { GradeTable } from "@/components/sections/GradeTable";
import { AchievementSection } from "@/components/sections/AchievementSection";
import { FieldProjectSection } from "@/components/sections/FieldProjectSection";
import { OrganizationSection } from "@/components/sections/OrganizationSection";
import { semester1Courses, semester2Courses, semester3Courses } from "@/data/courses";
import { semester1Grades, semester2Grades } from "@/data/grades";
import {
  achievementsSemester1,
  achievementsSemester2,
  fieldProject,
} from "@/data/achievements";
import { orgActivities } from "@/data/organization";

export default function Home() {
  return (
    <>
      <SiteChrome />
      <BackToTop />

      <main id="main-content">
        <HeroSection />
        <PendahuluanSection />

        <SemesterCourses
          id="semester-1-courses"
          semester={1}
          label="Semester Gasal 2025/2026"
          period="8 September 2025"
          courses={semester1Courses}
        />

        <GradeTable id="semester-1-grades" grades={semester1Grades} alt />

        <AchievementSection
          id="semester-1-podcast"
          achievements={achievementsSemester1}
        />

        <SemesterCourses
          id="semester-2-courses"
          semester={2}
          label="Semester Genap 2025/2026"
          period="2 Maret 2026"
          courses={semester2Courses}
          alt
        />

        <GradeTable id="semester-2-grades" grades={semester2Grades} />

        <AchievementSection
          id="semester-2-boncafe"
          achievements={achievementsSemester2}
          alt
        />

        <FieldProjectSection id="obe-project" project={fieldProject} />

        <SemesterCourses
          id="semester-3-courses"
          semester={3}
          label="Semester Gasal 2026/2027"
          period="1 September 2026"
          courses={semester3Courses}
          alt
        />

        <OrganizationSection
          id="organisasi"
          activities={orgActivities}
        />
      </main>

      <Footer />
    </>
  );
}
