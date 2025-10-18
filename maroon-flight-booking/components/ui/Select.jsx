export default function Select({ className = "", children, ...props }) {
  const base = "w-full h-11 rounded-2xl border border-black/10 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50";
  return (
    <select className={[base, className].join(" ")} {...props}>
      {children}
    </select>
  );
}
