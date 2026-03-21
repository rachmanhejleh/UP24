"use client"

import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import { User, Truck, Box, MapPin, ChevronDown, Package, Zap, PaintRoller, Calendar } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-black/10 dark:border-white/5 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-neon-blue)]/10 flex items-center justify-center group-hover:bg-[var(--color-neon-blue)]/20 transition-colors">
            <Truck className="w-6 h-6 text-[var(--color-neon-blue)]" />
          </div>
          <span className="text-2xl font-extrabold tracking-tighter text-black dark:text-white">
            UmzugPlanen<span className="text-[var(--color-neon-blue)]">24</span>
          </span>
        </Link>
        
        {/* Main Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          
          {/* 1. Umzug & Services Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className={`flex items-center gap-2 text-sm font-bold py-8 transition-colors ${activeDropdown === 'services' ? 'text-[var(--color-neon-blue)]' : 'text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white'}`}>
              <Truck className="w-4 h-4" /> Services <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>
            
            {activeDropdown === 'services' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[400px] glass-panel bg-white/95 dark:bg-[#0a0a0a]/95 border border-[var(--color-neon-blue)]/20 rounded-2xl p-4 shadow-2xl flex flex-col gap-2">
                <Link href="/DE/umzug" className="flex items-start gap-4 p-3 rounded-xl hover:bg-[var(--color-neon-blue)]/10 group transition-colors">
                  <div className="bg-black/5 dark:bg-white/5 p-2 rounded-lg group-hover:bg-[var(--color-neon-blue)]/20"><Truck className="w-5 h-5 text-[var(--color-neon-blue)]" /></div>
                  <div>
                    <h4 className="font-bold text-black dark:text-white">Firmen vergleichen</h4>
                    <p className="text-xs text-gray-500">Sparen Sie bis zu 40% bei Profis</p>
                  </div>
                </Link>
                <Link href="/DE/lagerung" className="flex items-start gap-4 p-3 rounded-xl hover:bg-[var(--color-neon-blue)]/10 group transition-colors">
                  <div className="bg-black/5 dark:bg-white/5 p-2 rounded-lg group-hover:bg-[var(--color-neon-blue)]/20"><Box className="w-5 h-5 text-[var(--color-neon-blue)]" /></div>
                  <div>
                    <h4 className="font-bold text-black dark:text-white">Lagerraum Mieten</h4>
                    <p className="text-xs text-gray-500"><strong className="text-[var(--color-neon-blue)]">7 Tage gratis</strong> Einlagerung</p>
                  </div>
                </Link>
                <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-black/5 dark:border-white/5">
                  <Link href="/DE/renovierung" className="flex items-center gap-2 p-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors"><PaintRoller className="w-4 h-4" /> Endreinigung</Link>
                  <Link href="/DE/strom" className="flex items-center gap-2 p-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors"><Zap className="w-4 h-4" /> Strom/Internet</Link>
                </div>
              </div>
            )}
          </div>

          {/* 2. Shop Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('shop')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className={`flex items-center gap-2 text-sm font-bold py-8 transition-colors ${activeDropdown === 'shop' ? 'text-[var(--color-neon-cyan)]' : 'text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white'}`}>
              <Package className="w-4 h-4" /> Shop <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'shop' ? 'rotate-180' : ''}`} />
            </button>
            
            {activeDropdown === 'shop' && (
               <div className="absolute top-full left-1/2 -translate-x-1/2 w-[300px] glass-panel bg-white/95 dark:bg-[#0a0a0a]/95 border border-[var(--color-neon-cyan)]/20 rounded-2xl p-4 shadow-2xl flex flex-col gap-2">
                 <Link href="/DE/Nordrhein-Westfalen/Bochum/shop" className="flex items-start gap-4 p-3 rounded-xl hover:bg-[var(--color-neon-cyan)]/10 group transition-colors">
                  <div className="bg-black/5 dark:bg-white/5 p-2 rounded-lg group-hover:bg-[var(--color-neon-cyan)]/20"><Package className="w-5 h-5 text-[var(--color-neon-cyan)]" /></div>
                  <div>
                    <h4 className="font-bold text-black dark:text-white">Umzugskartons</h4>
                    <p className="text-xs text-gray-500">Premium Kartons ab 2,50€</p>
                  </div>
                </Link>
                <Link href="/DE/Nordrhein-Westfalen/Bochum/shop" className="flex items-start gap-4 p-3 rounded-xl hover:bg-[var(--color-neon-cyan)]/10 group transition-colors">
                  <div className="bg-black/5 dark:bg-white/5 p-2 rounded-lg group-hover:bg-[var(--color-neon-cyan)]/20"><Box className="w-5 h-5 text-[var(--color-neon-cyan)]" /></div>
                  <div>
                    <h4 className="font-bold text-black dark:text-white">Spar-Pakete</h4>
                    <p className="text-xs text-gray-500">Alles-in-einem Material</p>
                  </div>
                </Link>
               </div>
            )}
          </div>

          {/* 3. Städte Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('cities')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className={`flex items-center gap-2 text-sm font-bold py-8 transition-colors ${activeDropdown === 'cities' ? 'text-[var(--color-neon-purple)]' : 'text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white'}`}>
              <MapPin className="w-4 h-4" /> Städte <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'cities' ? 'rotate-180' : ''}`} />
            </button>
            
            {activeDropdown === 'cities' && (
               <div className="absolute top-full left-1/2 -translate-x-1/2 w-[250px] glass-panel bg-white/95 dark:bg-[#0a0a0a]/95 border border-[var(--color-neon-purple)]/20 rounded-2xl p-4 shadow-2xl flex flex-col gap-2">
                  <Link href="/DE/Nordrhein-Westfalen/Bochum" className="p-3 rounded-xl hover:bg-[var(--color-neon-purple)]/10 font-bold text-black dark:text-white transition-colors">Umzug in Bochum</Link>
                  <Link href="/DE/Nordrhein-Westfalen/Essen" className="p-3 rounded-xl hover:bg-[var(--color-neon-purple)]/10 font-bold text-black dark:text-white transition-colors">Umzug in Essen</Link>
                  <Link href="/DE/Nordrhein-Westfalen/Dortmund" className="p-3 rounded-xl hover:bg-[var(--color-neon-purple)]/10 font-bold text-black dark:text-white transition-colors">Umzug in Dortmund</Link>
                  <Link href="/DE/staaten" className="p-3 text-sm text-[var(--color-neon-purple)] hover:underline mt-2 border-t border-black/5 dark:border-white/5">Alle Städte ansehen &rarr;</Link>
               </div>
            )}
          </div>
        </nav>
        
        {/* Actions */}
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/login" className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">
            <User className="w-5 h-5" />
          </Link>
          
          <Link 
            href="/dashboard" 
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-[var(--color-neon-blue)] text-black hover:neon-glow hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)]"
          >
            <Calendar className="w-5 h-5" /> Mein Planer
          </Link>
        </div>
      </div>
    </header>
  );
}
