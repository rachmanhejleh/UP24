"use client";

import { useState } from "react";
import { ShoppingCart, Plus, Minus, Trash2, Package, CheckCircle } from "lucide-react";
import Image from "next/image";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "box" | "material" | "tool";
};

const PRODUCTS: Product[] = [
  { id: "p-1", name: "Standard Umzugskarton", description: "Zweiwellig, belastbar bis 40kg. Maße: 60x30x33 cm.", price: 2.50, category: "box" },
  { id: "p-2", name: "Bücherkarton", description: "Extra starker Boden für schwere Bücher und Akten.", price: 2.90, category: "box" },
  { id: "p-3", name: "Kleiderbox inkl. Kleiderstange", description: "Hängender Transport Ihrer Kleidung ohne Knittern.", price: 15.00, category: "box" },
  { id: "p-4", name: "Luftpolsterfolie (50m)", description: "Premium Schutz für Möbel und Zerbrechliches.", price: 12.50, category: "material" },
  { id: "p-5", name: "Packseide / Seidenpapier", description: "250 Blatt zum Einwickeln von Geschirr und Gläsern.", price: 9.90, category: "material" },
  { id: "p-6", name: "PVC Packband", description: "Reißfest und geräuscharm abrollbar.", price: 2.00, category: "material" },
  { id: "p-7", name: "Packdecke PRO", description: "Maße: 150x200cm, Wiederverwendbarer Möbelschutz.", price: 4.50, category: "material" },
  { id: "p-8", name: "Möbelroller (Hund)", description: "Belastbar bis 200kg, mit Anti-Rutsch-Beschichtung.", price: 18.00, category: "tool" },
  { id: "p-9", name: "Arbeitshandschuhe", description: "Griffig und atmungsaktiv, Größe L/XL.", price: 3.50, category: "tool" },
];

export function ShopClient({ city }: { city: string }) {
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);

  const handleUpdateQuantity = (product: Product, delta: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        const newQuantity = existing.quantity + delta;
        if (newQuantity <= 0) {
          return prev.filter(item => item.product.id !== product.id);
        }
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: newQuantity } : item);
      } else if (delta > 0) {
        return [...prev, { product, quantity: delta }];
      }
      return prev;
    });
  };

  const getQuantity = (productId: string) => {
    return cart.find(item => item.product.id === productId)?.quantity || 0;
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingCost = totalPrice > 50 ? 0 : 5.90;

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Product Grid */}
      <div className="flex-1 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map(product => {
            const qty = getQuantity(product.id);
            return (
              <div key={product.id} className="glass-panel p-6 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-gray-100 dark:border-white/5 flex flex-col hover:border-[var(--color-neon-blue)]/50 transition-colors group">
                <div className="w-full aspect-square bg-gray-50 dark:bg-white/5 rounded-xl mb-4 flex items-center justify-center text-[var(--color-neon-blue)] group-hover:scale-105 transition-transform duration-300">
                  <Package className="w-16 h-16 opacity-50" />
                </div>
                <h3 className="font-bold text-lg text-black dark:text-white mb-1 line-clamp-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2 min-h-[40px]">{product.description}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xl font-extrabold text-[var(--color-neon-blue)]">
                    {product.price.toFixed(2).replace('.', ',')} €
                  </span>
                  
                  {qty === 0 ? (
                    <button 
                      onClick={() => handleUpdateQuantity(product, 1)}
                      className="bg-black/5 dark:bg-white/10 text-black dark:text-white p-2 rounded-full hover:bg-[var(--color-neon-blue)] hover:text-white transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 bg-[var(--color-neon-blue)]/10 rounded-full p-1">
                      <button 
                        onClick={() => handleUpdateQuantity(product, -1)}
                        className="p-1 rounded-full text-[var(--color-neon-blue)] hover:bg-[var(--color-neon-blue)] hover:text-white transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold w-4 text-center text-[var(--color-neon-blue)] text-sm">{qty}</span>
                      <button 
                        onClick={() => handleUpdateQuantity(product, 1)}
                        className="p-1 rounded-full text-[var(--color-neon-blue)] hover:bg-[var(--color-neon-blue)] hover:text-white transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Cart Summary Sidebar */}
      <div className="w-full lg:w-96 sticky top-24">
        <div className="glass-panel p-6 rounded-3xl bg-white dark:bg-[#0a0a0a] border-[var(--color-neon-blue)]/30 shadow-[0_0_30px_rgba(0,229,255,0.05)]">
          <h2 className="text-2xl font-bold flex items-center gap-3 mb-6 text-black dark:text-white">
            <div className="w-10 h-10 rounded-full bg-[var(--color-neon-blue)]/10 flex items-center justify-center text-[var(--color-neon-blue)]">
              <ShoppingCart className="w-5 h-5" />
            </div>
            Warenkorb
          </h2>

          {cart.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Ihr Warenkorb ist leer.</p>
            </div>
          ) : (
            <>
              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 mb-6">
                {cart.map(item => (
                  <div key={item.product.id} className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-black dark:text-white line-clamp-1">{item.product.name}</h4>
                      <p className="text-xs text-gray-500">{item.quantity}x {(item.product.price).toFixed(2).replace('.', ',')} €</p>
                    </div>
                    <div className="font-bold text-black dark:text-white">
                      {(item.quantity * item.product.price).toFixed(2).replace('.', ',')} €
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 dark:border-white/10 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Zwischensumme</span>
                  <span>{totalPrice.toFixed(2).replace('.', ',')} €</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Versand ({city})</span>
                  <span>{shippingCost === 0 ? 'Kostenlos' : `${shippingCost.toFixed(2).replace('.', ',')} €`}</span>
                </div>
                {totalPrice > 0 && totalPrice < 50 && (
                  <p className="text-xs text-[var(--color-neon-blue)]">
                    Noch {(50 - totalPrice).toFixed(2).replace('.', ',')} € bis zum kostenlosen Versand!
                  </p>
                )}
                <div className="flex justify-between text-lg font-bold text-black dark:text-white pt-2 border-t border-gray-100 dark:border-white/10">
                  <span>Gesamtsumme</span>
                  <span className="text-[var(--color-neon-blue)]">{(totalPrice + (totalPrice > 0 ? shippingCost : 0)).toFixed(2).replace('.', ',')} €</span>
                </div>
              </div>

              <p className="text-xs text-center text-gray-500 mb-4 flex items-center justify-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-500" /> Lieferung in 1-2 Werktagen nach {city}
              </p>

              <button className="w-full py-4 rounded-xl font-bold bg-[var(--color-neon-blue)] text-black hover:neon-glow transition-all text-lg">
                Zur Kasse ({totalItems} Artikel)
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
