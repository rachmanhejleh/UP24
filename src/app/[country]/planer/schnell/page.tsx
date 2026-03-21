"use client";

import { ArrowLeft, Clock, Package, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function SchnellPlanerPage() {
  const params = useParams();
  const country = params.country as string;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#050505] pt-32 pb-24 px-4">
      <div className="container mx-auto max-w-3xl">
         <Link href={`/${country}`} className="text-sm font-bold text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-2 mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4"/> Zurück zur Startseite
         </Link>
         
         <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-[var(--color-neon-blue)]/30 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,229,255,0.05)] bg-white/60 dark:bg-[#111]/80 backdrop-blur-2xl relative overflow-hidden text-center">
            <div className="w-20 h-20 rounded-full bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] flex items-center justify-center mx-auto mb-6">
              <Clock className="w-10 h-10" />
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-black dark:text-white mb-6">
              Ihr Schnell-Planer
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto">
              Perfekt für kleine Wohnungen oder kurzfristige Umzüge. Sichern Sie sich jetzt direkt die zwei wichtigsten Dinge für Ihren Umzug.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
               <div className="p-6 rounded-2xl bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 hover:border-[var(--color-neon-cyan)]/50 transition-colors">
                  <Package className="w-8 h-8 text-[var(--color-neon-cyan)] mb-4" />
                  <h3 className="font-bold text-lg text-black dark:text-white mb-2">Umzugskartons bestellen</h3>
                  <p className="text-sm text-gray-500 mb-4">Günstige Pakete für 1-2 Zimmer Wohnungen.</p>
                  <Link href={`/${country}/Nordrhein-Westfalen/Bochum/shop`} className="text-[var(--color-neon-cyan)] font-bold hover:underline flex items-center gap-2">Zum Shop &rarr;</Link>
               </div>
               <div className="p-6 rounded-2xl bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 hover:border-[var(--color-neon-purple)]/50 transition-colors">
                  <CheckCircle2 className="w-8 h-8 text-[var(--color-neon-purple)] mb-4" />
                  <h3 className="font-bold text-lg text-black dark:text-white mb-2">Transporter / Helfer</h3>
                  <p className="text-sm text-gray-500 mb-4">Mieten Sie einen Transporter oder buchen Sie 2 Tragehelfer für 3 Stunden.</p>
                  <Link href={`/${country}/leistungen`} className="text-[var(--color-neon-purple)] font-bold hover:underline flex items-center gap-2">Helfer finden &rarr;</Link>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
