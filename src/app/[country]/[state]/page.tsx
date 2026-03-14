import Link from 'next/link';

export default async function StatePage({ params }: { params: Promise<{ country: string, state: string }> }) {
  const { country, state } = await params;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-black dark:text-white">
        Umzug & Services in <span className="text-[var(--color-neon-blue)]">{state}</span>, {country}
      </h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
        Entdecken Sie die besten Umzugsfirmen und Dienstleister in {state}.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href={`/${country}/${state}/Köln`} className="glass-panel p-4 hover:neon-glow transition-all rounded-xl text-center cursor-pointer">
          <span className="font-semibold text-black dark:text-white">Köln</span>
        </Link>
        <Link href={`/${country}/${state}/Düsseldorf`} className="glass-panel p-4 hover:neon-glow transition-all rounded-xl text-center cursor-pointer">
          <span className="font-semibold text-black dark:text-white">Düsseldorf</span>
        </Link>
        <Link href={`/${country}/${state}/Dortmund`} className="glass-panel p-4 hover:neon-glow transition-all rounded-xl text-center cursor-pointer">
          <span className="font-semibold text-black dark:text-white">Dortmund</span>
        </Link>
        <Link href={`/${country}/${state}/Bochum`} className="glass-panel p-4 hover:neon-glow transition-all rounded-xl text-center cursor-pointer">
          <span className="font-semibold text-black dark:text-white">Bochum</span>
        </Link>
      </div>
    </div>
  );
}
