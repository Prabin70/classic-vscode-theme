export default function Input({ className = "", ...props }) {
  const base = "w-full h-11 rounded-2xl border border-black/10 bg-white px-4 text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50";
  return <input className={[base, className].join(" ")} {...props} />;
}
