import Link from "next/link";
import { Truck, Box, Package, Hammer, PaintRoller, Wrench, ShieldCheck, Car, CheckCircle } from "lucide-react";
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ country: string, state: string, city: string }> }): Promise<Metadata> {
  const { city, state, country } = await params;
  return {
    title: `Umzug in ${city} planen & Services finden | UmzugPlanen24`,
    description: `Die besten Umzugsunternehmen, Transporter-Vermietungen und Handwerker in ${city} (${state}, ${country}). Vergleichen Sie Preise und buchen Sie online.`,
  };
}

export default async function CityPage({ params }: { params: Promise<{ country: string, state: string, city: string }> }) {
  const { country, state, city } = await params;

  const services = [
    {
      id: "umzug",
      title: "Umzugsunternehmen",
      icon: <Truck className="w-6 h-6 text-[var(--color-neon-blue)]" />,
      color: "border-[var(--color-neon-blue)]/30 hover:shadow-[var(--color-neon-blue)]/20",
    },
    {
      id: "transporter-mieten",
      title: "Transporter mieten",
      icon: <Car className="w-6 h-6 text-[var(--color-neon-cyan)]" />,
      color: "border-[var(--color-neon-cyan)]/30 hover:shadow-[var(--color-neon-cyan)]/20",
    },
    {
      id: "lagerung",
      title: "Möbel Lagerung",
      icon: <Box className="w-6 h-6 text-[var(--color-neon-purple)]" />,
      color: "border-[var(--color-neon-purple)]/30 hover:shadow-[var(--color-neon-purple)]/20",
    },
    {
      id: "renovierung",
      title: "Renovierung & Maler",
      icon: <PaintRoller className="w-6 h-6 text-[var(--color-neon-blue)]" />,
      color: "border-[var(--color-neon-blue)]/30 hover:shadow-[var(--color-neon-blue)]/20",
    },
    {
      id: "werkzeug-mieten",
      title: "Werkzeug mieten",
      icon: <Wrench className="w-6 h-6 text-[var(--color-neon-cyan)]" />,
      color: "border-[var(--color-neon-cyan)]/30 hover:shadow-[var(--color-neon-cyan)]/20",
    },
    {
      id: "shop",
      title: "Umzugsmaterial Shop",
      icon: <Package className="w-6 h-6 text-[var(--color-neon-purple)]" />,
      color: "border-[var(--color-neon-purple)]/30 hover:shadow-[var(--color-neon-purple)]/20",
    },
    {
      id: "halteverbotszone",
      title: "Halteverbotszone",
      icon: <ShieldCheck className="w-6 h-6 text-[var(--color-neon-blue)]" />,
      color: "border-[var(--color-neon-blue)]/30 hover:shadow-[var(--color-neon-blue)]/20",
    },
    {
      id: "entruempelung",
      title: "Entrümpelung",
      icon: <Hammer className="w-6 h-6 text-[var(--color-neon-cyan)]" />,
      color: "border-[var(--color-neon-cyan)]/30 hover:shadow-[var(--color-neon-cyan)]/20",
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-4xl mx-auto mb-16">
        <h1 className="text-5xl font-extrabold mb-6 text-black dark:text-white">
          Umzug & Services in <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)]">
            {city}
          </span>
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-300">
          Ihr lokaler Guide für {city}, {state} ({country}). Finden Sie alles von Umzugsfirmen über Transporter bis hin zur Endreinigung direkt vor Ort.
        </p>
      </div>

      {/* Services Grid (Internal Linking Hub) */}
      <h2 className="text-3xl font-bold mb-8 text-black dark:text-white">Alle Services für {city}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-20">
        {services.map((service) => (
          <Link href={`/${country}/${state}/${city}/${service.id}`} key={service.id} className={`glass-panel p-6 rounded-xl border flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:bg-black/5 dark:hover:bg-white/5 ${service.color}`}>
            <div className="bg-white/10 dark:bg-black/20 p-4 rounded-full mb-4 inline-flex items-center justify-center">
              {service.icon}
            </div>
            <h3 className="text-lg font-bold text-black dark:text-white">{service.title} in {city}</h3>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
        <div className="lg:col-span-2 space-y-10">
          <section className="glass-panel p-8 rounded-2xl border border-black/10 dark:border-white/10">
            <h2 className="text-2xl font-bold text-black dark:text-white mb-4">Leben & Wohnen in {city}</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              {city} bietet vielfältige Stadtteile für Familien, Studenten und Berufstätige. Wenn Sie einen Umzug nach {city} planen, ist es ratsam, sich frühzeitig über die verschiedenen Viertel zu informieren. Die Nachfrage nach Wohnraum und guten Dienstleistern ist hoch.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Vergleichen Sie frühzeitig Optionen für Transporter oder Umzugsunternehmen, um am Umzugstag in {city} keine Überraschungen zu erleben.
            </p>
          </section>
          
          <section className="glass-panel p-8 rounded-2xl border border-black/10 dark:border-white/10">
            <h2 className="text-2xl font-bold text-black dark:text-white mb-4">Durchschnittliche Kosten</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Ein Überblick über die durchschnittlichen Kosten für gängige Dienstleistungen bei einem Umzug in {city}:
            </p>
            <ul className="space-y-4">
              <li className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-2 text-gray-700 dark:text-gray-300">
                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[var(--color-neon-blue)]" /> Transporter Miete (Tag)</span>
                <span className="font-bold">ab 59 €</span>
              </li>
              <li className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-2 text-gray-700 dark:text-gray-300">
                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[var(--color-neon-blue)]" /> Halteverbotszone inkl. Schilder</span>
                <span className="font-bold">ab 85 €</span>
              </li>
              <li className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-2 text-gray-700 dark:text-gray-300">
                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[var(--color-neon-blue)]" /> Umzugshelfer (pro Stunde)</span>
                <span className="font-bold">ab 15 €</span>
              </li>
            </ul>
          </section>
        </div>
        
        <div className="space-y-6">
          <div className="glass-panel p-8 rounded-2xl border border-[var(--color-neon-purple)]/30 bg-gradient-to-b from-transparent to-[var(--color-neon-purple)]/5 sticky top-24">
            <h3 className="text-xl font-bold text-black dark:text-white mb-4">Umzug planen?</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
              Erhalten Sie bis zu 5 Angebote von lokalen Umzugsfirmen in {city} und sparen Sie bis zu 40%.
            </p>
            <Link href={`/${country}/${state}/${city}/umzug`} className="w-full block text-center py-4 rounded-xl font-bold outline outline-1 outline-[var(--color-neon-purple)] bg-[var(--color-neon-purple)]/10 text-[var(--color-neon-purple)] hover:bg-[var(--color-neon-purple)] hover:text-white hover:shadow-[0_0_15px_rgba(138,43,226,0.5)] transition-all">
              Jetzt Angebote vergleichen
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
