import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookOpen, FileText, Calculator, Lightbulb, Box, CheckSquare } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Umzugsratgeber & Tipps | UmzugPlanen24",
  description: "Hilfreiche Tipps, Checklisten und Rechner für einen stressfreien Umzug.",
};

export default async function UmzugsratgeberPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  
  const breadcrumbItems = [
    { label: "Ratgeber", href: `/${country}/umzugsratgeber` }
  ];

  const categories = [
    {
      title: "Vorbereitung",
      icon: <CheckSquare className="w-6 h-6 text-[var(--color-neon-blue)]" />,
      articles: [
        "Wann sollte ich mit der Planung beginnen?",
        "Die perfekte Umzugscheckliste",
        "Mietvertrag kündigen: Fristen beachten",
        "Sonderurlaub für den Umzug beantragen",
      ]
    },
    {
      title: "Packen & Sortieren",
      icon: <Box className="w-6 h-6 text-[var(--color-neon-purple)]" />,
      articles: [
        "Wie viele Umzugskartons brauche ich?",
        "Richtig packen: Tipps für zerbrechliche Gegenstände",
        "Keller und Dachboden ausmisten",
        "Möbel richtig demontieren",
      ]
    },
    {
      title: "Finanzen & Bürokratie",
      icon: <Calculator className="w-6 h-6 text-[var(--color-neon-cyan)]" />,
      articles: [
        "Was kostet ein Umzugsunternehmen im Durchschnitt?",
        "Ummelden: Behördengänge nach dem Umzug",
        "Strom und Internet ummelden",
        "Umzugskosten von der Steuer absetzen",
      ]
    },
    {
      title: "Tools & Rechner",
      icon: <FileText className="w-6 h-6 text-[var(--color-neon-blue)]" />,
      articles: [
        "Umzugsvolumen-Rechner",
        "Umzugskosten-Rechner",
        "Muster: Kündigung Mietvertrag",
        "Muster: Wohnungsgeberbestätigung",
      ]
    }
  ];

  return (
    <div className="bg-white dark:bg-[#050505] min-h-screen">
      {/* Hero Header */}
      <div className="bg-black/5 dark:bg-white/5 py-12 border-b border-black/5 dark:border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-neon-purple)] rounded-full mix-blend-multiply filter blur-[100px] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs items={breadcrumbItems} />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-black dark:text-white">
            Umzugsratgeber <span className="text-[var(--color-neon-purple)]">& Tools</span>
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl">
            Willkommen im offiziellen Umzugsratgeber. Hier finden Sie alle wertvollen Tipps, 
            kostenlose Vorlagen und Rechner, um Ihren Umzug in {country} stressfrei zu gestalten.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Featured Guide */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border-[var(--color-neon-blue)]/30 mb-16 relative overflow-hidden group hover:shadow-[0_0_40px_rgba(0,229,255,0.15)] transition-all">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] text-sm font-bold mb-4">
                <Lightbulb className="w-4 h-4" /> Top Ratgeber
              </div>
              <h2 className="text-3xl font-bold text-black dark:text-white mb-4">Der ultimative Umzugs-Guide für 2026</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-8 text-lg">
                Vom ersten Tag der Planung bis zur Schlüsselübergabe. Lesen Sie unseren Schritt-für-Schritt-Guide 
                und sparen Sie viel Zeit, Geld und Nerven bei Ihrem bevorstehenden Wohnungswechsel.
              </p>
              <Link href="#" className="inline-block bg-[var(--color-neon-blue)] text-black font-bold px-6 py-3 rounded-xl hover:bg-cyan-300 transition-colors">
                Jetzt kostenlos lesen
              </Link>
            </div>
            <div className="hidden lg:flex justify-end">
              <div className="w-64 h-64 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center border border-black/10 dark:border-white/10 group-hover:scale-105 transition-transform duration-500">
                <BookOpen className="w-32 h-32 text-[var(--color-neon-blue)]/50" />
              </div>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <h2 className="text-3xl font-bold text-black dark:text-white mb-10 text-center">Entdecken Sie unsere Themen</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl border border-black/10 dark:border-white/10 hover:border-[var(--color-neon-purple)]/30 transition-colors">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-black/5 dark:bg-white/10 rounded-xl flex items-center justify-center">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-bold text-black dark:text-white">{cat.title}</h3>
              </div>
              <ul className="space-y-4">
                {cat.articles.map((article, i) => (
                  <li key={i}>
                    <Link href="#" className="flex items-start group">
                      <span className="text-[var(--color-neon-blue)] mr-3 font-bold group-hover:translate-x-1 transition-transform">→</span>
                      <span className="text-gray-700 dark:text-gray-300 group-hover:text-[var(--color-neon-blue)] transition-colors font-medium">
                        {article}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
