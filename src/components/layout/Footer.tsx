import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-border-dark shadow-clay-sm dark:shadow-clay-sm-dark py-8">
      <div className="container-main flex justify-between items-center flex-wrap gap-3 font-mono text-[10px] text-text-muted dark:text-text-dark-muted tracking-[1.2px] uppercase">
        <span>
          &copy; {new Date().getFullYear()} {SITE_CONFIG.author}
        </span>
        <span>
          {SITE_CONFIG.university} &middot; {SITE_CONFIG.organization}
        </span>
      </div>
    </footer>
  );
}
