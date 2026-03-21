"use client";

import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import Link from "next/link";
import { germanStatesWithCities } from "@/lib/data/cities";

export function CitySearch({ country }: { country: string }) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Flatten the hierarchy to get all cities with their state names
  const allCities = germanStatesWithCities.flatMap(state => 
    state.cities.map(city => ({
      cityName: city.name, // Use city.name instead of city
      stateName: state.name
    }))
  );

  const filteredCities = query.trim() === "" 
    ? [] 
    : allCities
        .filter(c => c.cityName.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 10); // Limit results for performance

  return (
    <div className="relative w-full max-w-2xl mx-auto mb-16 z-20">
      <div className={`relative flex items-center glass-panel rounded-2xl border transition-all duration-300 ${isFocused ? 'border-[var(--color-neon-blue)] shadow-[0_0_20px_rgba(0,229,255,0.2)]' : 'border-black/10 dark:border-white/10'}`}>
        <Search className={`absolute left-4 w-6 h-6 ${isFocused ? 'text-[var(--color-neon-blue)]' : 'text-gray-400'}`} />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)} // Delay to allow clicks
          className="w-full bg-transparent border-none py-5 pl-14 pr-4 rounded-2xl text-lg text-black dark:text-white focus:outline-none focus:ring-0 placeholder-gray-500"
          placeholder="Ihre Stadt suchen (z.B. Berlin, München...)"
        />
        {query && (
          <button 
            onClick={() => setQuery("")}
            className="absolute right-4 text-sm font-bold text-gray-400 hover:text-black dark:hover:text-white"
          >
            Löschen
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {query.trim() !== "" && isFocused && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-panel border border-[var(--color-neon-blue)]/30 rounded-2xl overflow-hidden shadow-2xl bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl">
          {filteredCities.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto">
              {filteredCities.map((result, idx) => (
                <li key={`${result.cityName}-${idx}`}>
                  <Link 
                    href={`/${country}/${result.stateName}/${result.cityName}`}
                    className="flex items-center gap-3 px-6 py-4 hover:bg-[var(--color-neon-blue)]/10 transition-colors border-b border-black/5 dark:border-white/5 last:border-0"
                    onClick={() => setQuery("")}
                  >
                    <MapPin className="w-5 h-5 text-[var(--color-neon-blue)]" />
                    <div>
                      <span className="font-bold text-black dark:text-white">{result.cityName}</span>
                      <span className="text-sm text-gray-500 ml-2">in {result.stateName}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-6 text-center text-gray-500">
              Keine Stadt gefunden für &quot;{query}&quot;
            </div>
          )}
        </div>
      )}
    </div>
  );
}
