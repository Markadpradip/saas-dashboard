export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "px-6 py-3 rounded-md text-sm font-medium transition-all duration-300 inline-flex items-center justify-center";

  const variants = {
    primary:
      "bg-primary text-white shadow-glow hover:-translate-y-0.5 hover:bg-primary-hover",
    secondary:
      "bg-bg-card border border-white/10 text-text-main hover:bg-bg-hover",
    ghost:
      "bg-transparent text-text-muted hover:text-text-main",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
