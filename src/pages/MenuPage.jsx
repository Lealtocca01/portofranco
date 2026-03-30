import { useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import DishCard from '../components/DishCard';
import CartSummaryBar from '../components/CartSummaryBar';
import { categories, menuItems } from '../data/menuData';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('Antipasti');
  const filtered = menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-surface">
      <Header />

      <main className="pt-24 pb-32">
        <section className="px-6 mb-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-headline text-5xl font-bold tracking-tight text-primary mb-2">
              Our Menu
            </h2>
            <p className="text-on-surface-variant max-w-md">
              Authentic Italian flavors reimagined for an informal, boutique dining experience.
            </p>
          </div>
        </section>

        <nav className="sticky top-[72px] z-40 bg-surface/80 backdrop-blur-xl mb-12 border-none">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex gap-4 overflow-x-auto hide-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-full font-headline font-semibold text-sm whitespace-nowrap active:scale-95 transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-highest'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <section className="px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filtered.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>

      <CartSummaryBar />
      <BottomNav />
    </div>
  );
}
