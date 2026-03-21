import Link from "next/link";
import { Truck, Box, Package, Hammer, PaintRoller, ShieldCheck, CheckCircle, Calendar, ArrowRight, Zap, Ban, Lock, Building2, MapPin } from "lucide-react";
import type { Metadata } from 'next';
import { getCityMetadata, getCitiesByState } from "@/lib/data/cities";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ country: string, state: string, city: string }> }): Promise<Metadata> {
  const { city, state } = await params;
  const decodedCity = decodeURIComponent(city);
  const cityData = getCityMetadata(decodeURIComponent(state), decodedCity);

  return {
    title: `Stressfrei umziehen in ${decodedCity} | UmzugPlanen24`,
    description: cityData 
      ? `Ihr Umzug in ${decodedCity} (${cityData.neighborhoods.slice(0, 3).join(', ')}). 100% Datenschutz, keine Spam-Anrufe und 7 Tage gratis Einlagerung. Jetzt Plan erstellen!`
      : `Stressfrei umziehen in ${decodedCity}. 100% Datenschutz, keine Spam-Anrufe.`,
  };
}

export default async function CityPage({ params }: { params: Promise<{ country: string, state: string, city: string }> }) {
  const { country, state, city } = await params;
  const decodedState = decodeURIComponent(state);
  const decodedCity = decodeURIComponent(city);
  
  const cityData = getCityMetadata(decodedState, decodedCity);

  // Fallback if city not in database
  const fallbackData = {
    name: decodedCity,
    slug: decodedCity.toLowerCase().replace(/\s+/g, '-'),
    state: decodedState,
    zipCodes: ["Zentrum"],
    neighborhoods: ["der Innenstadt", "den Vororten"],
    buergeramtUrl: `https://www.${decodedCity.toLowerCase().replace(/\s+/g, '')}.de`,
    averageMovingCost: 850,
    localChallenge: "den regionalen Verkehr"
  };

  const data = cityData || fallbackData;
  const nearbyCities = getCitiesByState(decodedState).filter(c => c.name !== decodedCity).slice(0, 4);

  // JSON-LD Section
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `UmzugPlanen24 Partner in ${data.name}`,
    "image": "https://www.umzugplanen24.de/logo.png",
    "url": `https://www.umzugplanen24.de/${country}/${state}/${city}`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": data.name,
      "addressRegion": decodedState,
      "postalCode": data.zipCodes[0] || "00000",
      "addressCountry": "DE"
    },
    "priceRange": "€€",
    "description": `100% sicherer Umzug in ${data.name} ohne Datenverkauf.`
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `Wie viel kostet ein Umzug in ${data.name} durchschnittlich?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Die durchschnittlichen Umzugskosten in ${data.name} liegen bei etwa ${data.averageMovingCost} €. Bei UmzugPlanen24 zahlen Sie zudem eine faire, transparente Servicegebühr von nur 3% auf gebuchte Leistungen.`
        }
      },
      {
        "@type": "Question",
        "name": `Wann muss ich mich in ${data.name} beim Bürgeramt ummelden?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Nach Ihrem Einzug haben Sie in der Regel zwei Wochen Zeit für die Ummeldung. Wir empfehlen, bereits 3-4 Wochen vor dem Umzug einen Termin unter ${data.buergeramtUrl} zu buchen.`
        }
      },
      {
        "@type": "Question",
        "name": `Gibt es besondere Herausforderungen beim Umzug in ${data.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `In ${data.name} unterschätzen viele Zugezogene ${data.localChallenge}. Wir empfehlen dringend eine frühzeitige Planung und gegebenenfalls das Einrichten einer Halteverbotszone.`
        }
      }
    ]
  };

  return (
    <div className="bg-white dark:bg-[#050505] min-h-screen pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* 1. Hero Section */}
      <div className="relative pt-12 pb-20 overflow-hidden bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/5">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-[100px] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="flex justify-center mb-6">
            <Breadcrumbs items={[
              { label: "Städte", href: `/${country}/staaten` },
              { label: decodedState, href: `/${country}/${state}` },
              { label: decodedCity, href: `/${country}/${state}/${city}` }
            ]} />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-black dark:text-white leading-tight">
            Stressfreier Umzug in <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)]">
              {data.name}
            </span>
          </h1>
          
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-neon-blue)]/30 bg-[var(--color-neon-blue)]/5 text-gray-800 dark:text-gray-200 text-sm font-bold">
              <Ban className="w-4 h-4 text-[var(--color-neon-blue)]" /> Keine Spam-Anrufe
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-neon-purple)]/30 bg-[var(--color-neon-purple)]/5 text-gray-800 dark:text-gray-200 text-sm font-bold">
              <ShieldCheck className="w-4 h-4 text-[var(--color-neon-purple)]" /> Nur geprüfte Firmen
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-neon-cyan)]/30 bg-[var(--color-neon-cyan)]/5 text-gray-800 dark:text-gray-200 text-sm font-bold">
              <Box className="w-4 h-4 text-[var(--color-neon-cyan)]" /> 7 Tage gratis Einlagerung
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10 relative z-20">
        
        {/* 2. The Hook (Smart Moving Plan) */}
        <div className="max-w-4xl mx-auto glass-panel p-8 rounded-3xl border border-[var(--color-neon-blue)]/30 shadow-[0_0_40px_rgba(0,229,255,0.15)] bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl mb-24">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-black dark:text-white mb-2 flex items-center gap-3">
                <Calendar className="w-6 h-6 text-[var(--color-neon-blue)]" /> Ihr Smart Moving Plan
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Wann möchten Sie umziehen? Geben Sie Ihr Datum ein und wir generieren sofort eine interaktive Checkliste und Timeline für {data.name}.
              </p>
            </div>
            <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="date" 
                className="px-6 py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-black dark:text-white focus:outline-none focus:border-[var(--color-neon-blue)] cursor-pointer"
              />
              <button className="px-8 py-4 rounded-xl font-bold bg-[var(--color-neon-blue)] text-black hover:neon-glow transition-all flex items-center justify-center gap-2 whitespace-nowrap">
                Plan erstellen <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 3. Hyper-Local Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 items-center">
          <div>
             <h2 className="text-3xl font-bold text-black dark:text-white mb-6">Willkommen in {data.name}</h2>
             <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Ein Umzug in die Postleitzahlen <strong>{data.zipCodes.slice(0, 3).join(', ')}</strong> ist aufregend. Egal ob Sie ins belebte <strong>{data.neighborhoods[0]}</strong> ziehen, das familiäre <strong>{data.neighborhoods[1]}</strong> bevorzugen oder sich in <strong>{data.neighborhoods[2] || data.neighborhoods[0]}</strong> niederlassen – {data.name} bietet für jeden das richtige Zuhause.
             </p>
             <div className="glass-panel p-6 border-l-4 border-[var(--color-neon-purple)] bg-[var(--color-neon-purple)]/5 dark:bg-[var(--color-neon-purple)]/10 rounded-r-xl">
               <h4 className="font-bold text-black dark:text-white flex items-center gap-2 mb-2">
                 <MapPin className="w-5 h-5 text-[var(--color-neon-purple)]" /> Lokaler Insider-Tipp
               </h4>
               <p className="text-gray-700 dark:text-gray-300">
                 Die größte Herausforderung in {data.name} ist oft <strong>{data.localChallenge}</strong>. Mit unserer Plattform können Sie das frühzeitig bei der Planung berücksichtigen – z.B. durch das Buchen einer Halteverbotszone.
               </p>
             </div>
          </div>
          <div className="relative">
             <div className="w-full aspect-[4/3] rounded-3xl glass-panel border border-black/10 dark:border-white/10 overflow-hidden relative flex items-center justify-center bg-gray-50 dark:bg-[#111]">
                 <Building2 className="w-32 h-32 text-gray-200 dark:text-gray-800" />
                 <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-neon-blue)]/10 to-transparent"></div>
             </div>
          </div>
        </div>

        {/* 4. Administrative Hub (E-E-A-T) */}
        <div className="glass-panel p-10 rounded-3xl border border-black/10 dark:border-white/10 mb-24 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)]/10 rounded-full blur-[80px]"></div>
           <h2 className="text-3xl font-bold text-black dark:text-white mb-6">Wichtige Ämter in {data.name}</h2>
           <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl">
              Deutschlandweit herrscht Meldepflicht. Nach Ihrem Einzug in {data.name} müssen Sie sich innerhalb von 14 Tagen ummelden. Um Strafen zu vermeiden, empfehlen wir, <strong>bereits 3-4 Wochen vor dem Umzug</strong> einen Termin zu buchen.
           </p>
           <a 
             href={data.buergeramtUrl} 
             target="_blank" 
             rel="noopener noreferrer"
             className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-black dark:bg-white text-white dark:text-black font-bold hover:scale-105 transition-transform"
           >
             Zum Bürgeramt {data.name} <ArrowRight className="w-5 h-5" />
           </a>
        </div>

        {/* 5. Cross-Selling Grid */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-4 text-center">Rundum-Sorglos-Ökosystem</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Wir organisieren nicht nur den LKW. Bei UmzugPlanen24 bekommen Sie alles aus einer Hand – fair, transparent und stressfrei.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href={`/${country}/${state}/${city}/shop`} className="glass-panel p-8 rounded-2xl border border-[var(--color-neon-cyan)]/20 hover:border-[var(--color-neon-cyan)]/60 transition-colors group">
              <Package className="w-10 h-10 text-[var(--color-neon-cyan)] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold text-black dark:text-white mb-2">Umzugsmaterial</h3>
              <p className="text-sm text-gray-500">Starter, Komfort & Premium Pakete direkt nach Hause geliefert.</p>
            </Link>
            <Link href={`/${country}/${state}/${city}/renovierung`} className="glass-panel p-8 rounded-2xl border border-[var(--color-neon-blue)]/20 hover:border-[var(--color-neon-blue)]/60 transition-colors group">
              <PaintRoller className="w-10 h-10 text-[var(--color-neon-blue)] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold text-black dark:text-white mb-2">Endreinigung</h3>
              <p className="text-sm text-gray-500">Besenreine Übergabe oder komplette Malerarbeiten inkl. Abnahme.</p>
            </Link>
            <Link href={`/${country}/${state}/${city}/strom`} className="glass-panel p-8 rounded-2xl border border-[var(--color-neon-purple)]/20 hover:border-[var(--color-neon-purple)]/60 transition-colors group">
              <Zap className="w-10 h-10 text-[var(--color-neon-purple)] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold text-black dark:text-white mb-2">Strom & Internet</h3>
              <p className="text-sm text-gray-500">Tarife ummelden oder wechseln ohne Versorgungsunterbrechung.</p>
            </Link>
            <Link href={`/${country}/${state}/${city}/lagerung`} className="glass-panel p-8 rounded-2xl border border-[var(--color-neon-cyan)]/20 hover:border-[var(--color-neon-cyan)]/60 transition-colors group">
              <Box className="w-10 h-10 text-[var(--color-neon-cyan)] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold text-black dark:text-white mb-2">Möbel-Lagerung</h3>
              <p className="text-sm text-gray-500"><strong className="text-[var(--color-neon-cyan)]">7 Tage gratis!</strong> Sicheres Self-Storage für den Übergang.</p>
            </Link>
          </div>
        </div>

        {/* 6. Us vs Them */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-12 text-center">Warum UmzugPlanen24?</h2>
          <div className="glass-panel rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 max-w-4xl mx-auto">
            <div className="grid grid-cols-3 bg-black/5 dark:bg-white/5 font-bold text-black dark:text-white">
              <div className="p-6">Feature</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10">Andere Vergleichsportale</div>
              <div className="p-6 border-l border-[var(--color-neon-blue)]/30 bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)]">UmzugPlanen24</div>
            </div>
            <div className="grid grid-cols-3 border-t border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-300">
              <div className="p-6 font-medium">Datenschutz</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10 text-red-500">Daten werden an unzählige Firmen verkauft</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10 font-bold text-black dark:text-white flex items-center gap-2"><Lock className="w-4 h-4 text-green-500 flex-shrink-0" /> 100% Privat. Sie wählen.</div>
            </div>
            <div className="grid grid-cols-3 border-t border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-300">
              <div className="p-6 font-medium">Spam-Anrufe</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10 text-red-500">Aggressive Kaltakquise und Anrufe</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10 font-bold text-black dark:text-white flex items-center gap-2"><Lock className="w-4 h-4 text-green-500 flex-shrink-0" /> Keine Anrufe, alles sicher über uns</div>
            </div>
             <div className="grid grid-cols-3 border-t border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-300">
              <div className="p-6 font-medium">Plattform-Gebühren</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10 text-gray-500">Versteckt in teuren Provider-Preisen (~20%)</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10 font-bold text-black dark:text-white flex items-center gap-2"><Lock className="w-4 h-4 text-green-500 flex-shrink-0" /> Faire, transparente 3% Servicegebühr</div>
            </div>
            <div className="grid grid-cols-3 border-t border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-300">
              <div className="p-6 font-medium">Lagerung / Flexibilität</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10 text-gray-500">Oft teure Zusatzpakete und Drittanbieter</div>
              <div className="p-6 border-l border-black/10 dark:border-white/10 font-bold text-black dark:text-white flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[var(--color-neon-cyan)] flex-shrink-0" /> Die ersten 7 Tage kostenlos!</div>
            </div>
          </div>
        </div>

        {/* 7. Local FAQ */}
        <div className="mb-24 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-8 text-center">Häufige Fragen zu {data.name}</h2>
          <div className="space-y-4">
            {faqSchema.mainEntity.map((faq, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-2xl border border-black/5 dark:border-white/5">
                <h4 className="font-bold text-lg text-black dark:text-white mb-3">{faq.name}</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 8. SEO Siloing (Nearby Cities) */}
        {nearbyCities.length > 0 && (
          <div className="border-t border-black/10 dark:border-white/10 pt-16 text-center">
            <h2 className="text-2xl font-bold text-black dark:text-white mb-8">Beliebte Umzugsziele in der Region</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {nearbyCities.map(nearbyCity => (
                <Link 
                  key={nearbyCity.slug} 
                  href={`/${country}/${state}/${nearbyCity.name}`}
                  className="px-6 py-3 rounded-full border border-[var(--color-neon-cyan)]/30 text-gray-700 dark:text-gray-300 hover:bg-[var(--color-neon-cyan)]/10 hover:border-[var(--color-neon-cyan)] transition-colors"
                >
                  Umzug nach {nearbyCity.name}
                </Link>
              ))}
              <Link 
                href={`/${country}/${state}`}
                className="px-6 py-3 rounded-full border border-[var(--color-neon-blue)] bg-[var(--color-neon-blue)]/5 text-[var(--color-neon-blue)] font-bold hover:bg-[var(--color-neon-blue)]/20 transition-colors flex items-center gap-2"
              >
                Alle Städte in {decodedState} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
