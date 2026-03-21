import Link from "next/link";
import { ArrowRight, CheckCircle, MapPin, Building2, Truck, Box, PaintRoller, Lock, ClipboardCheck, Home } from "lucide-react";
import type { Metadata } from 'next';
import { MovingFunnelWizard } from "@/components/home/moving-funnel-wizard";

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  return {
    title: `Umzug in ${country} planen | UmzugPlanen24`,
    description: `Finden Sie die besten Umzugsunternehmen, Lagerungen und Renovierungsdienste in ${country}. Vergleichen Sie Preise und buchen Sie online mit UmzugPlanen24.`,
  };
}

export default async function CountryHomePage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  
  const regions = [
    "Bochum", "Dortmund", "Essen", "Düsseldorf", "Köln", 
    "München", "Hamburg", "Berlin", "Frankfurt", "Stuttgart"
  ];

  return (
    <div className="bg-white dark:bg-[#050505]">
      {/* 1. Smart Planner Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-black/5 dark:border-white/5 bg-gray-50 dark:bg-[#0a0a0a]">
        
        {/* Advanced Ambient Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-[150px] opacity-20 animate-pulse-slow"></div>
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[var(--color-neon-purple)] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070')] bg-cover bg-center opacity-[0.03] dark:opacity-10 mix-blend-overlay"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-20 pb-20">
          
          {/* Left Text */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-neon-blue)]/30 bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] text-sm font-bold mb-8">
              <CheckCircle className="w-4 h-4" /> Deutschlands smarter Umzugsplaner
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-black dark:text-white mb-6 leading-[1.1] tracking-tight">
              Kopf frei.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-cyan)]">Umzug geplant.</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Wir berechnen, was Sie brauchen: von der exakten Anzahl der Kartons bis zu geprüften Umzugsfirmen. Vergessen Sie nie wieder ein Detail.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-gray-600 dark:text-gray-400 font-medium">
              <span className="flex items-center gap-2"><Lock className="w-5 h-5 text-gray-400" /> 100% Datenschutz</span>
              <span className="flex items-center gap-2"><MapPin className="w-5 h-5 text-gray-400" /> Bundesweit</span>
            </div>
          </div>

          {/* Right Wizard Card */}
          <div className="w-full max-w-xl mx-auto lg:ml-auto">
            <MovingFunnelWizard />
          </div>
        </div>
      </section>

      {/* 2. Services Grid ("Unsere Umzugsphasen" - Octabau Style) */}
      <section className="py-24 bg-gray-50 dark:bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black dark:text-white mb-4">Unsere Umzugsphasen</h2>
            <p className="text-gray-600 dark:text-gray-400">Ein ganzheitlicher Ansatz für maximale Effizienz und Qualität.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="glass-panel p-10 border border-white/10 dark:border-white/5 bg-white/80 dark:bg-[#111] hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] hover:border-[var(--color-neon-blue)]/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-neon-blue)]/10 flex items-center justify-center mb-6 group-hover:bg-[var(--color-neon-blue)]/20 transition-colors">
                <ClipboardCheck className="w-8 h-8 text-[var(--color-neon-blue)]" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-black dark:text-white">1. Planung & Organisation</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Interaktive Checklisten, Terminkoordination und professionelle Beratung für einen reibungslosen Start. Wir denken an alles, was Sie vergessen könnten.
              </p>
              <Link href={`/${country}/umzugsratgeber`} className="text-sm font-bold text-black dark:text-white flex items-center gap-2 group-hover:text-[var(--color-neon-blue)] transition-colors">
                Smart planen <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="glass-panel p-10 border border-white/10 dark:border-white/5 bg-white/80 dark:bg-[#111] hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(188,19,254,0.15)] hover:border-[var(--color-neon-purple)]/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-neon-purple)]/10 flex items-center justify-center mb-6 group-hover:bg-[var(--color-neon-purple)]/20 transition-colors">
                <Truck className="w-8 h-8 text-[var(--color-neon-purple)]" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-black dark:text-white">2. Logistik & Transport</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Geprüfte Umzugsunternehmen und effiziente Logistik. Wir vermitteln nur Profis, die Ihr Hab und Gut wie Ihren eigenen Schatz behandeln.
              </p>
              <Link href={`/${country}/leistungen`} className="text-sm font-bold text-black dark:text-white flex items-center gap-2 group-hover:text-[var(--color-neon-purple)] transition-colors">
                Unternehmen finden <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="glass-panel p-10 border border-white/10 dark:border-white/5 bg-white/80 dark:bg-[#111] hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] hover:border-[var(--color-neon-cyan)]/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-neon-cyan)]/10 flex items-center justify-center mb-6 group-hover:bg-[var(--color-neon-cyan)]/20 transition-colors">
                <Home className="w-8 h-8 text-[var(--color-neon-cyan)]" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-black dark:text-white">3. Ankommen & Gestalten</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Endreinigung, Renovierung und Ummeldung. Wir begleiten Sie, bis das letzte Bild hängt und Sie sich im neuen Zuhause wirklich wohlfühlen.
              </p>
              <Link href={`/${country}/leistungen`} className="text-sm font-bold text-black dark:text-white flex items-center gap-2 group-hover:text-[var(--color-neon-cyan)] transition-colors">
                Zuhause verschönern <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About/Trust Section ("Warum UmzugPlanen24?" - Octabau Style) */}
      <section className="py-24 bg-white dark:bg-[#050505]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl font-bold text-black dark:text-white mb-6">Warum UmzugPlanen24?</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
                Als etabliertes Portal verstehen wir die Komplexität großer Wohnortwechsel. Privatkunden, Firmen und der öffentliche Sektor vertrauen auf unser Netzwerk aus geprüften Dienstleistern.
              </p>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-[var(--color-neon-blue)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-black dark:text-white">Zuverlässigkeit</h4>
                    <p className="text-gray-600 dark:text-gray-400">Termintreue und transparente Kostenkontrolle durch Preisvergleiche.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-[var(--color-neon-blue)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-black dark:text-white">Qualität</h4>
                    <p className="text-gray-600 dark:text-gray-400">Höchste Standards bei der Auswahl unserer Partnerfirmen.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-[var(--color-neon-blue)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-black dark:text-white">Ganzheitlich</h4>
                    <p className="text-gray-600 dark:text-gray-400">Von der Vorbereitung bis zur Endreinigung alles aus einer Hand.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="relative h-[600px]">
              {/* Grayscale engineering/planning style image */}
              <div className="absolute inset-0 bg-[url('/images/branded-hero.png')] bg-cover bg-center rounded-none shadow-2xl"></div>
              {/* Subtle neon accent border */}
              <div className="absolute -inset-4 border border-[var(--color-neon-blue)]/30 -z-10 hidden lg:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Regions Section ("Unser Einsatzgebiet" - Octabau Style) */}
      <section className="py-24 bg-gray-50 dark:bg-[#0a0a0a]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-10">Unser Einsatzgebiet in {country}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {regions.map((region) => (
              <Link 
                key={region} 
                href={`/${country}/Nordrhein-Westfalen/${region}`} 
                className="px-6 py-3 bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-full text-black dark:text-white hover:border-[var(--color-neon-cyan)] hover:text-[var(--color-neon-cyan)] transition-colors flex items-center gap-2"
              >
                <MapPin className="w-4 h-4" /> {region}
              </Link>
            ))}
            <Link 
              href={`/${country}/staaten`} 
              className="px-6 py-3 bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] border border-[var(--color-neon-blue)]/30 rounded-full font-bold hover:bg-[var(--color-neon-blue)] hover:text-black transition-colors"
            >
              Alle Städte ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CTA Banner (Octabau Style) */}
      <section className="py-24 bg-[#050505] text-center border-t border-[var(--color-neon-purple)]/20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-10">
            Bereit für Ihren<br/>nächsten Umzug?
          </h2>
          <Link href={`/${country}/staaten`} className="inline-block px-10 py-5 bg-[var(--color-neon-blue)] text-black font-bold text-lg rounded-none hover:bg-cyan-300 transition-colors">
            Jetzt Angebot anfordern
          </Link>
        </div>
      </section>
    </div>
  );
}
