import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full border-t border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur-md mt-auto">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-xl font-bold tracking-tighter text-black dark:text-white mb-4 block">
              UmzugPlanen24
            </span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Die digitale Plattform für Ihren perfekten Umzug. Finden Sie Services, Unternehmen und Ratgeber an einem Ort.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-black dark:text-white">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/DE/leistungen/umzug" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors">Umzug</Link></li>
              <li><Link href="/DE/leistungen/lagerung" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors">Lagerung</Link></li>
              <li><Link href="/DE/leistungen/renovierung" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors">Renovierung</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-black dark:text-white">Plattform</h3>
            <ul className="space-y-2">
              <li><Link href="/DE/staaten" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors">Städte & Regionen</Link></li>
              <li><Link href="/DE/umzugsratgeber" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors">Ratgeber & Tools</Link></li>
              <li><Link href="/DE/fuer-unternehmen" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors">Partner werden</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-black dark:text-white">Rechtliches</h3>
            <ul className="space-y-2">
              <li><Link href="/impressum" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-purple)] transition-colors">Impressum</Link></li>
              <li><Link href="/datenschutz" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-purple)] transition-colors">Datenschutz</Link></li>
              <li><Link href="/agb" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-purple)] transition-colors">AGB</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-black/10 dark:border-white/10 text-center text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} UmzugPlanen24. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
