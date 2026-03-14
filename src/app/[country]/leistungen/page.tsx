import Link from "next/link";
import { Truck, Box, Package, Hammer, PaintRoller, Wrench, ShieldCheck, MapPin, Car } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return {
    title: `Alle Umzugsservices & Leistungen in ${country} | UmzugPlanen24`,
    description: `Entdecken Sie alle unsere Services für Ihren perfekten Umzug in ${country}: Umzugsunternehmen, Transporter, Lagerung, Renovierung und mehr.`,
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;

  const breadcrumbItems = [
    { label: "Leistungen", href: `/${country}/leistungen` }
  ];

  const services = [
    {
      id: "umzug",
      title: "Umzugsunternehmen",
      description: "Finden Sie geprüfte Umzugsfirmen für Privat- und Firmenumzüge. Sparen Sie Zeit und Geld durch unseren direkten Preisvergleich.",
      icon: <Truck className="w-8 h-8 text-[var(--color-neon-blue)]" />,
      color: "border-[var(--color-neon-blue)]/50 shadow-[var(--color-neon-blue)]/20",
    },
    {
      id: "transporter-mieten",
      title: "Transporter mieten",
      description: "Mieten Sie günstige Umzugstransporter und LKW in Ihrer Nähe. Flexible Tarife für Stunden- oder Tagesmiete möglich.",
      icon: <Car className="w-8 h-8 text-[var(--color-neon-cyan)]" />,
      color: "border-[var(--color-neon-cyan)]/50 shadow-[var(--color-neon-cyan)]/20",
    },
    {
      id: "lagerung",
      title: "Möbel Lagerung (Self-Storage)",
      description: "Sichere und flexible Lagerräume für Ihre Möbel. Egal ob für wenige Wochen oder mehrere Jahre.",
      icon: <Box className="w-8 h-8 text-[var(--color-neon-purple)]" />,
      color: "border-[var(--color-neon-purple)]/50 shadow-[var(--color-neon-purple)]/20",
    },
    {
      id: "renovierung",
      title: "Renovierung & Malerarbeiten",
      description: "Professionelle Handwerker für die Übergabe Ihrer alten Wohnung oder die Gestaltung Ihres neuen Zuhauses.",
      icon: <PaintRoller className="w-8 h-8 text-[var(--color-neon-blue)]" />,
      color: "border-[var(--color-neon-blue)]/50 shadow-[var(--color-neon-blue)]/20",
    },
    {
      id: "werkzeug-mieten",
      title: "Werkzeug mieten",
      description: "Bohrmaschinen, Sägen und Spezialwerkzeuge einfach ausleihen statt neu kaufen.",
      icon: <Wrench className="w-8 h-8 text-[var(--color-neon-cyan)]" />,
      color: "border-[var(--color-neon-cyan)]/50 shadow-[var(--color-neon-cyan)]/20",
    },
    {
      id: "shop",
      title: "Umzugsmaterial Shop",
      description: "Umzugskartons, Klebeband, Luftpolsterfolie und Packdecken direkt nach Hause geliefert.",
      icon: <Package className="w-8 h-8 text-[var(--color-neon-purple)]" />,
      color: "border-[var(--color-neon-purple)]/50 shadow-[var(--color-neon-purple)]/20",
    },
    {
      id: "halteverbotszone",
      title: "Halteverbotszone einrichten",
      description: "Wir beantragen Ihre Halteverbotszone beim Amt und stellen die Schilder rechtzeitig auf.",
      icon: <ShieldCheck className="w-8 h-8 text-[var(--color-neon-blue)]" />,
      color: "border-[var(--color-neon-blue)]/50 shadow-[var(--color-neon-blue)]/20",
    },
    {
      id: "entruempelung",
      title: "Entrümpelung & Sperrmüll",
      description: "Fachgerechte Entsorgung von Altmöbeln und besenreine Räumung von Wohnungen und Kellern.",
      icon: <Hammer className="w-8 h-8 text-[var(--color-neon-cyan)]" />,
      color: "border-[var(--color-neon-cyan)]/50 shadow-[var(--color-neon-cyan)]/20",
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <Breadcrumbs items={breadcrumbItems} />
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)]">
          Unsere Leistungen in {country}
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-300">
          Alles aus einer Hand für Ihren stressfreien Umzug. Wählen Sie einen Service, um regionale Experten und Angebote zu vergleichen.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20">
        {services.map((service) => (
          <div key={service.id} className={`glass-panel p-8 rounded-2xl border flex flex-col items-start transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${service.color}`}>
            <div className="bg-white/10 dark:bg-black/20 p-4 rounded-xl mb-6">
              {service.icon}
            </div>
            <h2 className="text-2xl font-bold text-black dark:text-white mb-3">{service.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
              {service.description}
            </p>
            {/* Directs the user to the generic search or info page for that service in the country */}
            <Link href={`/${country}/staaten`} className="font-bold text-[var(--color-neon-blue)] hover:underline flex items-center gap-2 mt-auto">
              <MapPin className="w-4 h-4" /> Regional finden
            </Link>
          </div>
        ))}
      </div>
      
      <div className="glass-panel p-10 rounded-3xl border-white/20 text-center max-w-4xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-purple)] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <h2 className="text-3xl font-bold text-black dark:text-white mb-4 relative z-10">Bereit für den nächsten Schritt?</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 relative z-10">Starten Sie jetzt und berechnen Sie Ihre Umzugskosten kostenlos.</p>
        <Link href={`/${country}`} className="inline-block bg-[var(--color-neon-blue)] text-black font-bold text-lg px-8 py-4 rounded-xl hover:bg-cyan-300 hover:neon-glow transition-all relative z-10">
          Zum Kostenrechner
        </Link>
      </div>
    </div>
  );
}
