import { Checklist } from "@/components/dashboard/checklist";
import { Truck, MapPin, Calendar, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Kunden Dashboard | UmzugPlanen24",
  description: "Verfolgen Sie Ihren Umzug und verwalten Sie Ihre Checkliste.",
};

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-black dark:text-white mb-2">Hallo, Max Mustermann! 👋</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">Hier ist die Übersicht für Ihren bevorstehenden Umzug.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tracking Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          {/* Active Process Card */}
          <div className="glass-panel p-6 rounded-2xl border-[var(--color-neon-blue)]/50 shadow-[0_0_30px_rgba(0,229,255,0.1)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-neon-blue)]/20 text-[var(--color-neon-blue)] flex items-center justify-center neon-glow">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-black dark:text-white">Aktiver Umzug</h3>
                <span className="text-sm px-2 py-1 bg-green-500/20 text-green-500 rounded-md font-medium inline-block mt-1">Bestätigt</span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Von</p>
                  <p className="text-black dark:text-white font-medium">München (80331)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--color-neon-cyan)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Nach</p>
                  <p className="text-black dark:text-white font-medium">Berlin (10115)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Umzugsdatum</p>
                  <p className="text-black dark:text-white font-medium">15. August 2026</p>
                </div>
              </div>
            </div>

            <div className="border-t border-black/10 dark:border-white/10 pt-6">
              <p className="text-sm text-gray-500 mb-2">Ausführende Firma:</p>
              <div className="flex justify-between items-center">
                <p className="font-bold text-black dark:text-white">Premium Umzüge GmbH</p>
                <div className="flex items-center text-[var(--color-neon-blue)] text-sm font-bold">
                  <CheckCircle className="w-4 h-4 mr-1" /> Geprüft
                </div>
              </div>
              <Link href="#" className="mt-4 block text-center text-sm font-bold text-[var(--color-neon-blue)] hover:underline">
                Kontaktdaten anzeigen
              </Link>
            </div>
          </div>

          {/* Timeline / Status */}
          <div className="glass-panel p-6 rounded-2xl border-white/10">
            <h3 className="text-xl font-bold text-black dark:text-white mb-6">Status</h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 dark:before:via-gray-700 before:to-transparent">
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#050505] bg-[var(--color-neon-blue)] text-black shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-4 rounded-xl border-[var(--color-neon-blue)]/30">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-black dark:text-white">Anfrage gestellt</div>
                  </div>
                  <div className="text-sm text-gray-500">10. März 2026</div>
                </div>
              </div>
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#050505] bg-[var(--color-neon-blue)] text-black shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-4 rounded-xl border-[var(--color-neon-blue)]/30">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-black dark:text-white">Firma ausgewählt</div>
                  </div>
                  <div className="text-sm text-gray-500">12. März 2026</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#050505] bg-gray-200 dark:bg-gray-800 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-4 rounded-xl opacity-60">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-gray-700 dark:text-gray-300">Materiallieferung</div>
                  </div>
                  <div className="text-sm text-gray-500">Geplant: 1. August</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          <Checklist />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl hover:border-[var(--color-neon-cyan)]/50 transition-colors cursor-pointer group">
              <h3 className="text-lg font-bold text-black dark:text-white flex items-center gap-2 mb-2">
                <Truck className="w-5 h-5 text-[var(--color-neon-cyan)] group-hover:neon-glow transition-all" /> Halteverbotszone
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Möchten Sie eine Halteverbotszone für München oder Berlin buchen?</p>
              <span className="text-sm font-bold text-[var(--color-neon-cyan)] select-none group-hover:underline">Jetzt beantragen &rarr;</span>
            </div>

            <div className="glass-panel p-6 rounded-2xl hover:border-[var(--color-neon-purple)]/50 transition-colors cursor-pointer group">
              <h3 className="text-lg font-bold text-black dark:text-white flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-[var(--color-neon-purple)] group-hover:drop-shadow-[0_0_8px_rgba(138,43,226,0.8)] transition-all" /> Verträge & Ummeldung
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Erinnern Sie sich rechtzeitig an Strom, Internet und GEZ Ummeldung.</p>
              <span className="text-sm font-bold text-[var(--color-neon-purple)] select-none group-hover:underline">Anbieter vergleichen &rarr;</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
