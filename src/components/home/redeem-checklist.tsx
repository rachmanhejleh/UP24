"use client";

import { useState } from "react";
import { Key, Loader2, Search } from "lucide-react";
import { getGuestChecklist, GuestChecklistState } from "@/lib/firebase/plannerDb";

export function RedeemChecklist({ onRedeemed }: { onRedeemed: (state: GuestChecklistState) => void }) {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRedeem = async () => {
    if (!code) return;
    setIsLoading(true);
    setError("");

    try {
      const state = await getGuestChecklist(code.toUpperCase().trim());
      if (state) {
        onRedeemed(state);
      } else {
        setError("Code nicht gefunden. Bitte prüfen Sie Ihre Eingabe.");
      }
    } catch (err) {
      console.error(err);
      setError("Fehler beim Abrufen der Daten aus der Datenbank.");
    }

    setIsLoading(false);
  };

  return (
      <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-white/50 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,229,255,0.05)] bg-white/60 dark:bg-[#111]/80 backdrop-blur-2xl relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-purple)]/10 rounded-full blur-[80px]"></div>

        <div className="w-20 h-20 rounded-full bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)] flex items-center justify-center mx-auto mb-6 relative z-10">
          <Key className="w-10 h-10" />
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-black dark:text-white mb-4 relative z-10">
          Tracking-Code einlösen
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 relative z-10 max-w-md mx-auto">
          Geben Sie Ihren UMZ-Code aus der E-Mail ein, um Ihre gespeicherte Checkliste und den Fortschritt wiederherzustellen.
        </p>

        <div className="max-w-sm mx-auto relative z-10">
           <input 
             type="text" 
             placeholder="z.B. UMZ-8X4P" 
             value={code}
             onChange={e => setCode(e.target.value)}
             className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/40 border border-gray-200 dark:border-white/20 focus:outline-none focus:border-[var(--color-neon-cyan)] focus:ring-1 focus:ring-[var(--color-neon-cyan)] text-center text-xl font-mono uppercase tracking-widest text-black dark:text-white transition-all shadow-inner mb-4"
           />
           
           {error && <p className="text-red-500 text-sm font-bold mb-4">{error}</p>}

           <button 
             onClick={handleRedeem}
             disabled={isLoading || !code}
             className="w-full py-4 rounded-2xl font-bold bg-[var(--color-neon-cyan)] text-black hover:neon-glow hover:bg-cyan-300 transition-all text-lg flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.3)] disabled:opacity-50"
           >
             {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Search className="w-5 h-5"/> Checkliste laden</>}
           </button>
        </div>
      </div>
  );
}
