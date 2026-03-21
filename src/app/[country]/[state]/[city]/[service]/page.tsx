import { CheckCircle, Star, Clock, Shield } from "lucide-react";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export async function generateMetadata({ params }: { params: Promise<{ country: string, state: string, city: string, service: string }> }): Promise<Metadata> {
  const { city, service } = await params;
  const formattedService = service.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  return {
    title: `${formattedService} in ${city} | Top Anbieter & Preise vergleichen`,
    description: `Finden Sie die besten Angebote für ${formattedService} in ${city}. Kostenlos und unverbindlich anfragen, vergleichen und bis zu 40% sparen!`,
  };
}

export default async function CityServicePage({ params }: { params: Promise<{ country: string, state: string, city: string, service: string }> }) {
  const { country, state, city, service } = await params;
  
  const decodedState = decodeURIComponent(state);
  const decodedCity = decodeURIComponent(city);
  const formattedService = service.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  const breadcrumbItems = [
    { label: "Städte", href: `/${country}/staaten` },
    { label: decodedState, href: `/${country}/${state}` },
    { label: decodedCity, href: `/${country}/${state}/${city}` },
    { label: formattedService, href: `/${country}/${state}/${city}/${service}` }
  ];

  // Programmatic JSON-LD Schema for the Service Page
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": formattedService,
    "provider": {
      "@type": "LocalBusiness",
      "name": `geprüfte Partner für ${formattedService} in ${decodedCity}`,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": decodedCity,
        "addressRegion": decodedState,
        "addressCountry": "DE"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": decodedCity
    },
    "description": `Vergleichen Sie kostenlos geprüfte Anbieter für ${formattedService} in ${decodedCity}.`
  };

  return (
    <div className="bg-white dark:bg-[#050505]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {/* Hero Section */}
      <div className="relative py-16 lg:py-20 overflow-hidden bg-black/5 dark:bg-white/5">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-[100px] opacity-20"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="flex flex-col lg:flex-row gap-12 items-center mt-4">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-neon-blue)]/30 bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] text-sm font-bold mb-6">
                <Star className="w-4 h-4 fill-current" /> 4.9/5 aus über 10.000 Bewertungen in {city}
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 text-black dark:text-white capitalize leading-tight">
                {formattedService} in <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)]">{city}</span>
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl">
                Vergleichen Sie kostenlos geprüfte Anbieter für {formattedService} in {city} ({state}). Sparen Sie bis zu 40% der Kosten.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-600 dark:text-green-400">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Kostenlose Anfrage</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-neon-blue)]/20 flex items-center justify-center text-[var(--color-neon-blue)]">
                    <Shield className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Geprüfte Firmen</span>
                </div>
              </div>
            </div>
            
            {/* Lead Form */}
            <div className="w-full max-w-md">
              <div className="glass-panel p-8 rounded-2xl border-[var(--color-neon-blue)]/30 shadow-[0_0_40px_rgba(0,229,255,0.15)] relative">
                <h2 className="text-2xl font-bold mb-6 text-black dark:text-white text-center">Jetzt Angebot einholen</h2>
                <form className="space-y-5">
                  <div>
                    <input type="text" className="w-full px-4 py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-blue)]" placeholder="Ihr Name" />
                  </div>
                  <div>
                    <input type="email" className="w-full px-4 py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-blue)]" placeholder="Ihre E-Mail / Telefon" />
                  </div>
                  <div>
                    <textarea rows={3} className="w-full px-4 py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-blue)]" placeholder={`Was genau benötigen Sie in ${city}?`}></textarea>
                  </div>
                  <button type="button" className="w-full py-4 rounded-xl font-bold bg-[var(--color-neon-blue)] text-black hover:bg-cyan-300 hover:neon-glow transition-all text-lg flex justify-center items-center gap-2">
                    Kostenlos anfragen
                  </button>
                  <p className="text-xs text-center text-gray-500 mt-4">100% kostenlos und unverbindlich.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="py-20 bg-white dark:bg-[#050505]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-16">Einfach, sicher und schnell</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-2xl bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] flex items-center justify-center mb-6 neon-glow">
                <Clock className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-black dark:text-white mb-3">1. Anfrage stellen</h3>
              <p className="text-gray-600 dark:text-gray-400">Sie beschreiben Ihr Projekt in {city} in nur 2 Minuten.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-2xl bg-[var(--color-neon-purple)]/10 text-[var(--color-neon-purple)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(138,43,226,0.5)]">
                <Shield className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-black dark:text-white mb-3">2. Vergleichen</h3>
              <p className="text-gray-600 dark:text-gray-400">Sie erhalten Angebote von geprüften Anbietern aus {city} und Umgebung.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-2xl bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(0,191,255,0.5)]">
                <Star className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-black dark:text-white mb-3">3. Buchen & Sparen</h3>
              <p className="text-gray-600 dark:text-gray-400">Wählen Sie das beste Angebot und bewerten Sie den Service.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="container mx-auto px-4 py-20 border-t border-black/10 dark:border-white/10">
        <h2 className="text-3xl font-bold text-black dark:text-white mb-10 text-center">Häufige Fragen zu {formattedService} in {city}</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="glass-panel p-6 rounded-xl">
            <h4 className="text-lg font-bold text-black dark:text-white mb-2">Wie schnell erhalte ich Angebote?</h4>
            <p className="text-gray-700 dark:text-gray-300">In der Regel erhalten Sie die ersten Angebote innerhalb von 24 Stunden direkt von Firmen aus {city}.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl">
            <h4 className="text-lg font-bold text-black dark:text-white mb-2">Ist der Vergleich wirklich kostenlos?</h4>
            <p className="text-gray-700 dark:text-gray-300">Ja, die Plattform und der Vergleich sind für Sie als Kunde absolut kostenfrei und unverbindlich.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
