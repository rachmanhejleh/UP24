"use client";

import * as React from "react";
import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MovingCalculator() {
  const [rooms, setRooms] = React.useState(2);
  const [distance, setDistance] = React.useState(50);
  const [packingService, setPackingService] = React.useState(false);

  const estimatedCost = React.useMemo(() => {
    let base = rooms * 300; // Base cost roughly 300 per room
    base += distance * 1.5; // Plus 1.50 per km
    if (packingService) base += rooms * 150;
    return base;
  }, [rooms, distance, packingService]);

  return (
    <div className="glass-panel p-8 rounded-2xl border-[var(--color-neon-purple)]/30 shadow-[0_0_30px_rgba(138,43,226,0.15)] max-w-2xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-8 text-[var(--color-neon-purple)]">
        <Calculator className="w-8 h-8" />
        <h2 className="text-2xl font-bold text-black dark:text-white">Umzugskosten Schätzen</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="flex justify-between text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            <span>Anzahl der Zimmer</span>
            <span className="text-[var(--color-neon-purple)] font-bold">{rooms}</span>
          </label>
          <input 
            type="range" 
            min="1" max="8" 
            value={rooms} 
            onChange={(e) => setRooms(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--color-neon-purple)]"
          />
        </div>

        <div>
          <label className="flex justify-between text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            <span>Entfernung (km)</span>
            <span className="text-[var(--color-neon-purple)] font-bold">{distance} km</span>
          </label>
          <input 
            type="range" 
            min="5" max="1000" step="5"
            value={distance} 
            onChange={(e) => setDistance(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--color-neon-purple)]"
          />
        </div>

        <div className="flex items-center gap-3 p-4 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
          <input 
            type="checkbox" 
            id="packing" 
            checked={packingService}
            onChange={(e) => setPackingService(e.target.checked)}
            className="w-5 h-5 accent-[var(--color-neon-purple)] rounded"
          />
          <label htmlFor="packing" className="text-gray-700 dark:text-gray-300 font-medium cursor-pointer flex-1">
            Ein- und Auspackservice dazu buchen
          </label>
        </div>

        <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Geschätzte Kosten*</p>
          <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-blue)]">
            ca. {estimatedCost.toFixed(0)} €
          </div>
          <p className="text-xs text-gray-500 mt-4">*Dies ist eine Schätzung. Holen Sie sich für genaue Preise konkrete Angebote ein.</p>
        </div>

        <Button className="w-full mt-6 py-4 text-lg" variant="secondary">
          Kostenlose Angebote erhalten
        </Button>
      </div>
    </div>
  );
}
