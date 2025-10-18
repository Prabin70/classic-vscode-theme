export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="container-responsive py-6 text-sm text-muted-foreground flex items-center justify-between">
        <span>© {new Date().getFullYear()} MaroonAir</span>
        <span className="text-xs">Made with Next.js + Tailwind</span>
      </div>
    </footer>
  );
}
