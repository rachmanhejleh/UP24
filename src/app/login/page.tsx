import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

export const metadata = {
  title: "Kundenlogin | UmzugPlanen24",
  description: "Melden Sie sich an, um Ihren Umzug zu verwalten und Angebote zu prüfen.",
};

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-transparent py-12 px-4">
      <div className="glass-panel p-8 sm:p-12 border-[var(--color-neon-blue)]/20 rounded-3xl w-full max-w-md relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-neon-purple)] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] rounded-2xl flex items-center justify-center mx-auto mb-6 neon-glow">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-extrabold text-black dark:text-white mb-2">Willkommen zurück</h1>
            <p className="text-gray-600 dark:text-gray-400">Verwalten Sie Ihren Umzug ganz entspannt.</p>
          </div>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">E-Mail Adresse</label>
              <input 
                type="email" 
                defaultValue="kunde@beispiel.de"
                className="w-full px-4 py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-blue)] text-black dark:text-white transition-all" 
                placeholder="email@beispiel.de" 
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Passwort</label>
                <Link href="#" className="text-xs text-[var(--color-neon-blue)] hover:underline">Vergessen?</Link>
              </div>
              <input 
                type="password" 
                defaultValue="password123"
                className="w-full px-4 py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-blue)] text-black dark:text-white transition-all" 
                placeholder="••••••••" 
              />
            </div>

            {/* This simulates a login - points right to Dashboard */}
            <Link 
              href="/dashboard" 
              className="w-full py-4 rounded-xl font-bold bg-[var(--color-neon-blue)] text-black hover:bg-cyan-300 hover:neon-glow transition-all text-lg flex justify-center items-center gap-2 mt-4"
            >
              Anmelden <ArrowRight className="w-5 h-5" />
            </Link>
          </form>

          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-8">
            Noch kein Konto?{' '}
            <Link href="/" className="font-bold text-[var(--color-neon-blue)] hover:underline">
              Jetzt Anfrage stellen
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
