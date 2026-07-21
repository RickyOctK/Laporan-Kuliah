type BadgeVariant = "red" | "gold" | "green" | "cream" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  red: "bg-pk-red text-white",
  gold: "bg-pk-gold text-text-primary",
  green: "bg-pk-green text-white",
  cream:
    "bg-pk-cream text-text-primary border border-border-light",
  outline:
    "bg-surface-light dark:bg-surface-dark text-pk-red border border-pk-red/30",
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "red",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold shadow-clay-sm dark:shadow-clay-sm-dark ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
