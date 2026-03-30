import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/menuData';

export default function DishDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const item = menuItems.find((i) => i.id === id);

  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [note, setNote] = useState('');

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Piatto non trovato</p>
      </div>
    );
  }

  const toggleExtra = (extra) => {
    setSelectedExtras((prev) =>
      prev.find((e) => e.name === extra.name)
        ? prev.filter((e) => e.name !== extra.name)
        : [...prev, extra]
    );
  };

  const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const totalPrice = (item.price + extrasTotal) * quantity;

  const handleAddToCart = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      extras: selectedExtras,
      note,
      quantity,
    });
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-surface">
      <Header title="Portofranco" showBack rightAction={
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors active:scale-95 duration-200">
          <span className="material-symbols-outlined text-on-surface">share</span>
        </button>
      } />

      <main className="pt-16 pb-32">
        <section className="relative w-full h-[397px] overflow-hidden md:h-[530px]">
          <img
            alt={item.name}
            className="w-full h-full object-cover"
            src={item.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        </section>

        <div className="max-w-3xl mx-auto px-6 -mt-12 relative z-10">
          <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(19,28,41,0.06)]">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-4xl font-extrabold font-headline tracking-tight text-primary">
                {item.name}
              </h2>
              <span className="text-2xl font-bold text-primary font-headline">
                €{item.price.toFixed(2)}
              </span>
            </div>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              {item.descriptionIt || item.description}
            </p>

            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-10">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-10">
              {item.extras && item.extras.length > 0 && (
                <section>
                  <h3 className="text-lg font-bold font-headline mb-4 flex items-center gap-2">
                    Aggiunte
                    <span className="text-xs font-medium text-on-surface-variant opacity-60 uppercase tracking-widest">
                      (Opzionale)
                    </span>
                  </h3>
                  <div className="space-y-3">
                    {item.extras.map((extra) => {
                      const isSelected = selectedExtras.find((e) => e.name === extra.name);
                      return (
                        <label
                          key={extra.name}
                          onClick={() => toggleExtra(extra)}
                          className="flex items-center justify-between p-4 rounded-xl bg-surface hover:bg-surface-container transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                                isSelected
                                  ? 'bg-primary border-primary'
                                  : 'border-outline-variant group-hover:border-primary'
                              }`}
                            >
                              {isSelected && (
                                <span className="material-symbols-outlined text-sm text-white">
                                  check
                                </span>
                              )}
                            </div>
                            <span className="font-medium">{extra.name}</span>
                          </div>
                          <span className="text-on-surface-variant">
                            {extra.price > 0 ? `+ €${extra.price.toFixed(2)}` : 'Gratis'}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </section>
              )}

              <section>
                <h3 className="text-lg font-bold font-headline mb-4">Note</h3>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-surface border-none focus:ring-2 focus:ring-primary/10 rounded-2xl p-4 text-on-surface placeholder:text-on-surface-variant/40 min-h-[120px] resize-none"
                  placeholder="Es: Senza basilico, cornicione ben cotto..."
                />
              </section>
            </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-outline-variant/15 p-6 z-50">
        <div className="max-w-3xl mx-auto flex items-center gap-6">
          <div className="flex items-center bg-surface-container-low rounded-full px-2 py-1">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-10 flex items-center justify-center text-primary hover:bg-surface-container-high rounded-full transition-colors"
            >
              <span className="material-symbols-outlined">remove</span>
            </button>
            <span className="w-10 text-center font-bold text-lg">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-10 flex items-center justify-center text-primary hover:bg-surface-container-high rounded-full transition-colors"
            >
              <span className="material-symbols-outlined">add</span>
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-gradient-to-br from-primary to-primary-container text-white py-4 px-8 rounded-full font-bold text-lg flex items-center justify-between hover:opacity-90 active:scale-95 transition-all duration-200 shadow-lg shadow-primary/20"
          >
            <span>Aggiungi al Carrello</span>
            <span>€{totalPrice.toFixed(2)}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
