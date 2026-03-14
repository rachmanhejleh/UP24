import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import { User } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 dark:border-white/5 rounded-none">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tighter text-black dark:text-white">
            UmzugPlanen24
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/DE/leistungen" className="text-sm font-medium hover:text-[var(--color-neon-blue)] transition-colors">
            Leistungen
          </Link>
          <Link href="/DE/staaten" className="text-sm font-medium hover:text-[var(--color-neon-cyan)] transition-colors">
            Städte
          </Link>
          <Link href="/DE/umzugsratgeber" className="text-sm font-medium hover:text-[var(--color-neon-purple)] transition-colors">
            Ratgeber
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/login" className="hidden sm:inline-flex items-center justify-center gap-2 text-sm font-medium border border-[var(--color-neon-blue)]/50 text-[var(--color-neon-blue)] px-4 py-2 rounded-xl hover:bg-[var(--color-neon-blue)]/10 transition-colors">
            <User className="w-4 h-4" /> Kundenlogin
          </Link>
          <Link href="/DE/fuer-unternehmen" className="hidden sm:inline-flex text-sm font-medium border border-black/20 dark:border-white/20 px-4 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            Für Unternehmen
          </Link>
        </div>
      </div>
    </header>
  );
}
