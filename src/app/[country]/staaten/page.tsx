import Link from 'next/link';
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CitySearch } from "@/components/search/city-search";
import { germanStatesWithCities } from "@/lib/data/cities";

export default async function StatesDirectoryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  
  const breadcrumbItems = [
    { label: "Städte", href: `/${country}/staaten` }
  ];

  return (
    <div className="bg-white dark:bg-[#050505] min-h-screen pb-20">
      <div className="bg-black/5 dark:bg-white/5 pt-12 pb-24 border-b border-black/5 dark:border-white/5 relative overflow-hidden mb-12">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-[100px] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="flex justify-center mb-6">
             <Breadcrumbs items={breadcrumbItems} />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-black dark:text-white">
            Ihr Umzug in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-cyan)]">{country}</span>
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            Geben Sie Ihre Stadt ein oder wählen Sie Ihr Bundesland, um regionale Umzugsfirmen und Services zu finden.
          </p>

          <CitySearch country={country} />
        </div>
      </div>

      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-black dark:text-white text-center">
          Oder nach Bundesland suchen
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {germanStatesWithCities.map((state) => (
            <Link 
              key={state.name} 
              href={`/${country}/${state.name}`} 
              className="glass-panel p-6 border border-black/10 dark:border-white/10 hover:border-[var(--color-neon-blue)]/50 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] transition-all rounded-2xl cursor-pointer group flex flex-col items-center text-center"
            >
              <h3 className="text-xl font-bold text-black dark:text-white mb-2 group-hover:text-[var(--color-neon-blue)] transition-colors">{state.name}</h3>
              <p className="text-sm font-medium px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 text-gray-600 dark:text-gray-400 mt-auto">
                {state.cities.length} Top-Städte gelistet
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
