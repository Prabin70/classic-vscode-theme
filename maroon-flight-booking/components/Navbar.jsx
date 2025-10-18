import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-black/10 dark:border-white/10">
      <div className="container-responsive h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-black">✈</span>
          </div>
          <span className="font-semibold tracking-tight">MaroonAir</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/" className="px-3 py-2 rounded-2xl hover:bg-primary/10 transition-colors">Home</Link>
          <Link href="/admin" className="px-3 py-2 rounded-2xl text-primary hover:bg-primary/10 transition-colors">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
