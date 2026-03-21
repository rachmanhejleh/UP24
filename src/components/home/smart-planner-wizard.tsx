"use client";

import { Box, Handshake, Zap } from "lucide-react";
import { useRouter, useParams } from "next/navigation";

export function SmartPlannerWizard() {
  const router = useRouter();
  const params = useParams();
  const country = params.country as string || "DE";

  return (
    <div className="glass-panel p-8 md:p-10 rounded-[2.5rem] border border-white/50 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,229,255,0.05)] relative overflow-hidden bg-white/60 dark:bg-[#111]/80 backdrop-blur-2xl min-h-[500px]">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-neon-blue)]/20 rounded-full blur-[60px]"></div>
      
      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h3 className="text-xl font-bold text-black dark:text-white mb-6 relative z-10">Wie möchten Sie Ihren Umzug strukturieren?</h3>
        
        {/* Option 1 */}
        <button 
          onClick={() => router.push(`/${country}/planer/schnell`)}
          className="w-full text-left glass-panel p-5 rounded-2xl border border-black/10 dark:border-white/10 hover:border-[var(--color-neon-blue)]/50 hover:bg-black/5 dark:hover:bg-white/5 transition-all group flex items-start gap-4"
        >
          <div className="bg-[var(--color-neon-blue)]/10 p-3 rounded-xl text-[var(--color-neon-blue)] group-hover:scale-110 transition-transform">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-black dark:text-white text-lg">Schnell-Planer</h4>
            <p className="text-sm text-gray-500 mt-1">Für ein Basis-Profil. Ideal für Singles oder spontane Umzüge.</p>
          </div>
        </button>

        {/* Option 2 */}
        <button 
          onClick={() => router.push(`/${country}/planer/detail`)}
          className="w-full text-left glass-panel p-5 rounded-2xl border border-[var(--color-neon-purple)]/30 hover:shadow-[0_0_20px_rgba(138,43,226,0.3)] hover:bg-black/5 dark:hover:bg-white/5 transition-all group flex items-start gap-4"
        >
          <div className="bg-[var(--color-neon-purple)]/10 p-3 rounded-xl text-[var(--color-neon-purple)] group-hover:scale-110 transition-transform">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-black dark:text-white text-lg flex items-center gap-2">Detail-Planer <span className="bg-[var(--color-neon-purple)] text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">Beliebt</span></h4>
            <p className="text-sm text-gray-500 mt-1">Premium Dashboard: Checklisten, PDFs und 37 smarte Aufgaben.</p>
          </div>
        </button>

        {/* Option 3 */}
        <button 
          onClick={() => router.push(`/${country}/planer/experte`)}
          className="w-full text-left glass-panel p-5 rounded-2xl border border-[var(--color-neon-cyan)]/30 hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:bg-black/5 dark:hover:bg-white/5 transition-all group flex items-start gap-4 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-neon-cyan)]/10 rounded-full blur-xl"></div>
          <div className="bg-[var(--color-neon-cyan)]/10 p-3 rounded-xl text-[var(--color-neon-cyan)] group-hover:scale-110 transition-transform z-10">
            <Handshake className="w-6 h-6" />
          </div>
          <div className="z-10 relative">
            <h4 className="font-bold text-black dark:text-white text-lg">Vor-Ort Experte</h4>
            <p className="text-sm text-gray-500 mt-1">Kostenloser Hausbesuch: Wir planen 100% stressfrei für Sie.</p>
          </div>
        </button>
      </div>
    </div>
  );
}
