"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { Navbar } from "./Navbar";
import { DotIndicator } from "./DotIndicator";

export function SiteChrome() {
  const activeSection = useActiveSection();

  return (
    <>
      <Navbar activeSection={activeSection} />
      <DotIndicator activeSection={activeSection} />
    </>
  );
}
