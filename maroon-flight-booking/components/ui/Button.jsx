export default function Button({ as: Comp = "button", className = "", variant = "primary", size = "md", ...props }) {
  const base = "inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none rounded-2xl";
  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-4 text-sm",
    lg: "h-12 px-6 text-base",
  };
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-[#6e001c]",
    outline: "border border-black/10 hover:bg-black/5",
    ghost: "hover:bg-black/5",
  };
  const cls = [base, sizes[size], variants[variant], className].filter(Boolean).join(" ");
  return <Comp className={cls} {...props} />;
}
