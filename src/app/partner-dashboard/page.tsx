import Link from "next/link";
import { Briefcase, TrendingUp, Users, Star, Bell, LogOut, CheckCircle, ChevronRight, MessageSquare, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Partner Dashboard | UmzugPlanen24",
  description: "Verwalten Sie Ihre Leads und Ihr Firmenprofil.",
};

const DUMMY_LEADS = [
  { id: "10492", date: "Heute, 09:30", from: "München (80331)", to: "Berlin (10115)", volume: "75 m³", status: "Neu" },
  { id: "10491", date: "Gestern, 14:15", from: "Stuttgart (70173)", to: "Hamburg (20095)", volume: "45 m³", status: "Angebot gesendet" },
  { id: "10488", date: "10.03.2026", from: "Frankfurt (60311)", to: "Köln (50667)", volume: "120 m³", status: "Abgeschlossen" },
];

export default function PartnerDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#050505]">
      {/* Top Banner specific for Dashboard */}
      <div className="bg-white dark:bg-[#0a0a0a] border-b border-gray-200 dark:border-white/10 sticky top-16 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[var(--color-neon-purple)]/20 rounded-lg flex items-center justify-center text-[var(--color-neon-purple)] font-bold">
              PU
            </div>
            <div>
              <h2 className="font-bold text-black dark:text-white leading-tight">Premium Umzüge GmbH</h2>
              <p className="text-xs text-gray-500">Partner ID: #A9345</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-500 hover:text-[var(--color-neon-purple)] transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition-colors">
              <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Abmelden</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass-panel p-6 rounded-2xl bg-white dark:bg-[#0a0a0a]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-gray-500 font-medium">Neue Leads (Monat)</p>
                <h3 className="text-3xl font-extrabold text-black dark:text-white mt-1">124</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-[var(--color-neon-purple)]/10 flex items-center justify-center text-[var(--color-neon-purple)]">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-center text-sm text-green-500 font-medium tracking-wide">
              <TrendingUp className="w-4 h-4 mr-1" /> +12% ggü. Vormonat
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl bg-white dark:bg-[#0a0a0a]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-gray-500 font-medium">Umsatzpotenzial</p>
                <h3 className="text-3xl font-extrabold text-black dark:text-white mt-1">€45k</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-[var(--color-neon-blue)]/10 flex items-center justify-center text-[var(--color-neon-blue)]">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-center text-sm text-green-500 font-medium tracking-wide">
              <TrendingUp className="w-4 h-4 mr-1" /> +5% ggü. Vormonat
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl bg-white dark:bg-[#0a0a0a]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-gray-500 font-medium">Erfolgsquote</p>
                <h3 className="text-3xl font-extrabold text-black dark:text-white mt-1">68%</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-[var(--color-neon-cyan)]/10 flex items-center justify-center text-[var(--color-neon-cyan)]">
                <CheckCircle className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-center text-sm text-gray-500 font-medium">
              Durchschnitt: 45%
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl bg-white dark:bg-[#0a0a0a]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-gray-500 font-medium">Bewertung</p>
                <h3 className="text-3xl font-extrabold text-black dark:text-white mt-1">4.9</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                <Star className="w-5 h-5 fill-current" />
              </div>
            </div>
            <div className="flex items-center text-sm text-gray-500 font-medium">
              Aus 142 Bewertungen
            </div>
          </div>
        </div>

        {/* Main Content Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Leads Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-black dark:text-white">Aktuelle Leads & Anfragen</h2>
              <Link href="#" className="text-sm font-bold text-[var(--color-neon-purple)] hover:underline">Alle anzeigen</Link>
            </div>
            
            <div className="glass-panel rounded-2xl bg-white dark:bg-[#0a0a0a] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-white/5 text-sm font-medium text-gray-500">
                      <th className="p-4">ID & Datum</th>
                      <th className="p-4">Route</th>
                      <th className="p-4">Volumen</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Aktion</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DUMMY_LEADS.map((lead, i) => (
                      <tr key={i} className="border-b border-gray-100 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-black dark:text-white">#{lead.id}</p>
                          <p className="text-xs text-gray-500">{lead.date}</p>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-black dark:text-white">{lead.from}</span>
                            <ArrowRight className="w-3 h-3 text-gray-400" />
                            <span className="text-sm text-black dark:text-white">{lead.to}</span>
                          </div>
                        </td>
                        <td className="p-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                          {lead.volume}
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex px-2 py-1 rounded-md text-xs font-bold ${
                            lead.status === 'Neu' ? 'bg-[var(--color-neon-blue)]/20 text-[var(--color-neon-blue)]' :
                            lead.status === 'Angebot gesendet' ? 'bg-yellow-500/20 text-yellow-500' :
                            'bg-green-500/20 text-green-500'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button className="p-2 rounded-lg bg-[var(--color-neon-purple)]/10 text-[var(--color-neon-purple)] hover:bg-[var(--color-neon-purple)] hover:text-white transition-all">
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-black dark:text-white">Profil & Aktionen</h2>
            
            <div className="glass-panel p-6 rounded-2xl bg-white dark:bg-[#0a0a0a]">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center border-2 border-[var(--color-neon-purple)]">
                  <Briefcase className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-bold text-black dark:text-white">Premium Umzüge</h3>
                  <p className="text-xs text-green-500 font-medium">Profil 100% vollständig</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-sm font-medium text-black dark:text-white">
                  <span>Firmenprofil bearbeiten</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-sm font-medium text-black dark:text-white">
                  <span>Einstellungen Checkliste</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-sm font-medium text-[var(--color-neon-purple)]">
                  <span className="flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Support kontaktieren</span>
                </button>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-[var(--color-neon-blue)]/30 bg-gradient-to-br from-[var(--color-neon-blue)]/5 to-transparent relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
              <h3 className="font-bold text-black dark:text-white mb-2 relative z-10">Premium Lead-Abo</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 relative z-10">Sichern Sie sich exklusive Leads in Ihrer Region, bevor andere Partner sie sehen.</p>
              <button className="w-full py-3 rounded-xl font-bold bg-[var(--color-neon-blue)] text-black hover:neon-glow transition-all text-sm relative z-10">
                Mehr erfahren
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
