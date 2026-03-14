import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";

export const metadata = {
  title: "Partner Login | UmzugPlanen24",
  description: "Login für Umzugsunternehmen und Partner.",
};

export default function PartnerLoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-transparent py-12 px-4">
      <div className="glass-panel p-8 sm:p-12 border-[var(--color-neon-purple)]/30 rounded-3xl w-full max-w-md relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-purple)] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-[var(--color-neon-purple)]/10 text-[var(--color-neon-purple)] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(138,43,226,0.5)]">
              <Briefcase className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-extrabold text-black dark:text-white mb-2">Partner Portal</h1>
            <p className="text-gray-600 dark:text-gray-400">Verwalten Sie Ihre Leads und Ihr Firmenprofil.</p>
          </div>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Geschäftsemail</label>
              <input 
                type="email" 
                defaultValue="info@premium-umzuege.de"
                className="w-full px-4 py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-purple)] text-black dark:text-white transition-all" 
                placeholder="info@firma.de" 
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Passwort</label>
                <Link href="#" className="text-xs text-[var(--color-neon-purple)] hover:underline">Vergessen?</Link>
              </div>
              <input 
                type="password" 
                defaultValue="business123"
                className="w-full px-4 py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-purple)] text-black dark:text-white transition-all" 
                placeholder="••••••••" 
              />
            </div>

            <Link 
              href="/partner-dashboard" 
              className="w-full py-4 rounded-xl font-bold bg-[var(--color-neon-purple)] text-white hover:bg-purple-500 hover:shadow-[0_0_15px_rgba(138,43,226,0.5)] transition-all text-lg flex justify-center items-center gap-2 mt-4"
            >
              Anmelden <ArrowRight className="w-5 h-5" />
            </Link>
          </form>

          <div className="mt-8 border-t border-black/10 dark:border-white/10 pt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Noch kein Partnerunternehmen?{' '}
              <Link href="/DE/fuer-unternehmen" className="font-bold text-[var(--color-neon-purple)] hover:underline block mt-2">
                Jetzt anmelden und mehr Kunden gewinnen
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
