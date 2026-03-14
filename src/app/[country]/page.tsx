import Link from "next/link";
import { ArrowRight, CheckCircle, MapPin, Building2, Truck, Box, PaintRoller } from "lucide-react";
import type { Metadata } from 'next';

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
      {/* 1. Hero Section (Octabau Style) */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Abstract Dark/Neon Background instead of plain image for now to fit the brand */}
        <div className="absolute inset-0 bg-[#0a0a0a] z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-neon-blue)] rounded-full mix-blend-screen filter blur-[150px] opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[var(--color-neon-purple)] rounded-full mix-blend-screen filter blur-[150px] opacity-20"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-2xl">
            Wir gestalten die Zukunft <br />Ihrer Umzüge.
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto drop-shadow-md">
            Ein ganzheitlicher Ansatz für maximale Effizienz und Qualität bei Ihrem Wohnortwechsel in {country}.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href={`/${country}/leistungen`} className="px-8 py-4 bg-[var(--color-neon-blue)] text-black font-bold rounded-none hover:bg-cyan-300 transition-colors flex items-center justify-center gap-2">
              Leistungen ansehen <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href={`/${country}/staaten`} className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-none hover:bg-white/10 transition-colors flex items-center justify-center">
              Regional suchen
            </Link>
          </div>

          {/* Service Icons Row beneath Hero (Octabau style) */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-white/80">
            <div className="flex flex-col items-center gap-2">
              <Truck className="w-8 h-8 text-[var(--color-neon-blue)]" />
              <span className="text-sm font-medium uppercase tracking-wider">Transport</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Building2 className="w-8 h-8 text-[var(--color-neon-cyan)]" />
              <span className="text-sm font-medium uppercase tracking-wider">Firmenumzug</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Box className="w-8 h-8 text-[var(--color-neon-purple)]" />
              <span className="text-sm font-medium uppercase tracking-wider">Lagerung</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <PaintRoller className="w-8 h-8 text-[var(--color-neon-blue)]" />
              <span className="text-sm font-medium uppercase tracking-wider">Renovierung</span>
            </div>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="bg-white dark:bg-[#111] p-10 border border-gray-100 dark:border-white/5 hover:shadow-xl transition-shadow group">
              <h3 className="text-xl font-bold mb-4 text-black dark:text-white">Planung & Organisation</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 line-clamp-3">
                Koordination, Beratung und Organisation für einen reibungslosen Start. Wir vermitteln die passenden Checklisten und Experten.
              </p>
              <Link href={`/${country}/umzugsratgeber`} className="text-sm font-bold text-black dark:text-white flex items-center gap-2 group-hover:text-[var(--color-neon-blue)] transition-colors">
                Mehr erfahren <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="bg-white dark:bg-[#111] p-10 border border-gray-100 dark:border-white/5 hover:shadow-xl transition-shadow group">
              <h3 className="text-xl font-bold mb-4 text-black dark:text-white">Logistik & Transport</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 line-clamp-3">
                Effiziente Möbellogistik und Materialtransport für termingerechte Abläufe durch geprüfte Umzugsunternehmen.
              </p>
              <Link href={`/${country}/leistungen`} className="text-sm font-bold text-black dark:text-white flex items-center gap-2 group-hover:text-[var(--color-neon-blue)] transition-colors">
                Mehr erfahren <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white dark:bg-[#111] p-10 border border-gray-100 dark:border-white/5 hover:shadow-xl transition-shadow group">
              <h3 className="text-xl font-bold mb-4 text-black dark:text-white">Ausbau & Gestaltung</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 line-clamp-3">
                Innenausbau, Trockenbau, Malerarbeiten und Renovierungen auf höchstem Niveau für Ihr neues Zuhause.
              </p>
              <Link href={`/${country}/leistungen`} className="text-sm font-bold text-black dark:text-white flex items-center gap-2 group-hover:text-[var(--color-neon-blue)] transition-colors">
                Mehr erfahren <ArrowRight className="w-4 h-4" />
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
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070')] bg-cover bg-center grayscale rounded-none shadow-2xl"></div>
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
