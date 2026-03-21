"use client";

import { ArrowLeft, Calendar, UserCheck } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ExpertePlanerPage() {
  const params = useParams();
  const country = params.country as string;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#050505] pt-32 pb-24 px-4">
      <div className="container mx-auto max-w-3xl">
         <Link href={`/${country}`} className="text-sm font-bold text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-2 mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4"/> Zurück zur Startseite
         </Link>
         
         <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-[var(--color-neon-cyan)]/30 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,229,255,0.05)] bg-white/60 dark:bg-[#111]/80 backdrop-blur-2xl relative overflow-hidden text-center">
            <div className="w-20 h-20 rounded-full bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)] flex items-center justify-center mx-auto mb-6">
              <UserCheck className="w-10 h-10" />
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-black dark:text-white mb-6">
              Vor-Ort Experte buchen
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto">
              Die bequemste Art umzuziehen. Ein Umzugsberater kommt kostenlos zu Ihnen nach Hause, inspiziert das Volumen und erstellt ein Festpreis-Angebot.
            </p>

            <form className="max-w-md mx-auto space-y-4 text-left">
               <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-2">Ihre Adresse</label>
                  <input type="text" placeholder="Straße, Hausnummer, PLZ, Ort" className="w-full px-5 py-4 rounded-xl bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[var(--color-neon-cyan)] focus:outline-none text-black dark:text-white mt-1" />
               </div>
               <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-2">Wunschtermin für Besichtigung</label>
                  <div className="relative mt-1">
                     <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                     <input type="date" className="w-full pl-12 pr-5 py-4 rounded-xl bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[var(--color-neon-cyan)] focus:outline-none text-gray-600 dark:text-gray-300" />
                  </div>
               </div>
               <button type="button" className="w-full py-4 mt-4 rounded-xl font-bold bg-[var(--color-neon-cyan)] text-black hover:neon-glow hover:bg-cyan-300 transition-all text-lg flex justify-center items-center gap-2">
                 Termin verbindlich anfragen
               </button>
            </form>
         </div>
      </div>
    </div>
  );
}
