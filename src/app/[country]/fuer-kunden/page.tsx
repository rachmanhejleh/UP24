export default async function CustomerPortalPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-black dark:text-white">
        Kundenportal <span className="text-[var(--color-neon-purple)]">UmzugPlanen24</span>
      </h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl">
        Verwalten Sie Ihre Anfragen, Umzüge und Dienstleistungen in {country}.
      </p>

      <div className="glass-panel p-8 rounded-xl border border-black/10 dark:border-white/10 max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-center mb-6 text-black dark:text-white">Kunden Login</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300" htmlFor="email">E-Mail</label>
            <input type="email" id="email" className="w-full px-4 py-3 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-purple)]" placeholder="Ihre E-Mail" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300" htmlFor="password">Passwort</label>
            <input type="password" id="password" className="w-full px-4 py-3 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-purple)]" placeholder="Ihr Passwort" />
          </div>
          <button type="button" className="w-full py-4 rounded-xl font-bold bg-[var(--color-neon-purple)] text-white hover:shadow-[0_0_15px_rgba(138,43,226,0.5)] transition-all text-lg mt-4">
            Einloggen
          </button>
        </form>
        <div className="text-center mt-6">
          <a href="#" className="text-sm text-[var(--color-neon-purple)] hover:underline">Neu hier? Account erstellen</a>
        </div>
      </div>
    </div>
  );
}
