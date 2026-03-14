import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ShopClient } from "@/components/shop/shop-client";
import { Package } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ country: string, state: string, city: string }> }): Promise<Metadata> {
  const { city } = await params;
  return {
    title: `Umzugsmaterial Shop in ${city} | Kartons & Folie online kaufen`,
    description: `Bestellen Sie professionelles Umzugszubehör direkt nach ${city}. Schneller Versand von Umzugskartons, Kleiderboxen, Polsterfolie und mehr.`,
  };
}

export default async function ShopPage({ params }: { params: Promise<{ country: string, state: string, city: string }> }) {
  const { country, state, city } = await params;

  const breadcrumbItems = [
    { label: "Städte", href: `/${country}/staaten` },
    { label: state, href: `/${country}/${state}` },
    { label: city, href: `/${country}/${state}/${city}` },
    { label: "Shop", href: `/${country}/${state}/${city}/shop` }
  ];

  return (
    <div className="bg-gray-50 dark:bg-[#050505] min-h-screen pb-20">
      {/* Hero Header */}
      <div className="bg-white dark:bg-[#0a0a0a] pt-12 pb-16 border-b border-black/5 dark:border-white/5 relative overflow-hidden mb-12">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-[100px] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs items={breadcrumbItems} />
          
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] text-sm font-bold mb-4">
                <Package className="w-4 h-4" /> Zubehör & Material
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-black dark:text-white">
                Der Umzugsmaterial Shop <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)]">für {city}</span>
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Kartons, Klebeband & Co. bequem online bestellen. Wir liefern Ihr Material in höchster Profi-Qualität direkt vor Ihre Haustür. Kostenloser Versand ab 50 €.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <ShopClient city={city} />
      </div>
    </div>
  );
}
