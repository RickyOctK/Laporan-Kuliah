export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-[60px] h-1 rounded-sm mx-auto bg-gradient-to-r from-pk-red to-pk-gold shadow-clay-sm dark:shadow-clay-sm-dark ${className}`}
    />
  );
}
