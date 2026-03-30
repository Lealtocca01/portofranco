import { useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { useCart } from '../context/CartContext';
import { dessertUpsell } from '../data/menuData';

export default function CartPage() {
  const { items, note, subtotal, serviceFee, total, totalItems, removeItem, updateQuantity, setNote, addItem, clearCart } = useCart();
  const [orderSent, setOrderSent] = useState(false);

  const handleSendOrder = () => {
    setOrderSent(true);
    setTimeout(() => {
      clearCart();
      setOrderSent(false);
    }, 3000);
  };

  if (orderSent) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center px-6">
          <span className="material-symbols-outlined text-6xl text-primary mb-4 block filled">
            check_circle
          </span>
          <h2 className="text-3xl font-headline font-bold text-primary mb-2">Ordine Inviato!</h2>
          <p className="text-on-surface-variant">Il tuo ordine è in preparazione.</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-surface">
        <Header title="Portofranco" showBack />
        <div className="pt-24 flex flex-col items-center justify-center min-h-[60vh] px-6">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant/30 mb-4">
            shopping_cart
          </span>
          <h2 className="text-2xl font-headline font-bold text-primary mb-2">Carrello Vuoto</h2>
          <p className="text-on-surface-variant text-center">
            Aggiungi qualcosa dal menu per iniziare il tuo ordine.
          </p>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <Header title="Portofranco" showBack />

      <main className="pt-24 pb-32 px-6 max-w-3xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-headline font-bold text-primary tracking-tight mb-2">
            Il Tuo Ordine
          </h2>
          <p className="text-on-surface-variant font-body">
            Personalizza le quantità o aggiungi note per lo chef.
          </p>
        </div>

        <section className="space-y-8">
          {items.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="bg-surface-container-lowest rounded-xl overflow-hidden flex items-center p-4 gap-6 group transition-all duration-300"
            >
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xl font-headline font-bold text-primary truncate mr-2">
                    {item.name}
                  </h3>
                  <span className="text-lg font-headline font-bold text-primary flex-shrink-0">
                    €{((item.price + (item.extras || []).reduce((s, e) => s + e.price, 0)) * item.quantity).toFixed(2)}
                  </span>
                </div>
                {item.extras && item.extras.length > 0 && (
                  <p className="text-xs text-on-surface-variant mb-2">
                    + {item.extras.map((e) => e.name).join(', ')}
                  </p>
                )}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-4 bg-surface-container-low rounded-full px-3 py-1">
                    <button
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-container transition-colors rounded-full"
                    >
                      <span className="material-symbols-outlined text-sm">remove</span>
                    </button>
                    <span className="font-headline font-bold text-primary px-2">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-container transition-colors rounded-full"
                    >
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-error text-sm font-medium flex items-center gap-1 hover:opacity-80 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-lg">delete_outline</span>
                    Rimuovi
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="pt-6">
            <div className="bg-surface-container-low rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">edit_note</span>
                <h4 className="font-headline font-bold text-primary">Note per la cucina</h4>
              </div>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full bg-surface-container-lowest border-none rounded-xl p-4 text-sm text-on-surface focus:ring-1 focus:ring-primary/20 placeholder:text-on-surface-variant/50 min-h-[100px]"
                placeholder="Aggiungi istruzioni speciali (es. allergie, cottura)..."
              />
            </div>
          </div>
        </section>

        <section className="mt-16 space-y-6">
          <h3 className="text-2xl font-headline font-bold text-primary border-b border-outline-variant/15 pb-4">
            Riepilogo Ordine
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-on-surface-variant">
              <span className="font-body">Subtotale</span>
              <span className="font-headline font-semibold">€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-on-surface-variant">
              <span className="font-body">Coperto & Servizio</span>
              <span className="font-headline font-semibold">€{serviceFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-on-surface-variant">
              <span className="font-body">Consegna</span>
              <span className="font-headline font-semibold text-green-600">Gratis</span>
            </div>
            <div className="pt-6 mt-4 border-t border-outline-variant/15 flex justify-between items-center">
              <span className="text-xl font-headline font-bold text-primary">Totale</span>
              <span className="text-3xl font-headline font-extrabold text-primary tracking-tight">
                €{total.toFixed(2)}
              </span>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="bg-tertiary-container text-on-tertiary rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-2/5 aspect-square rounded-2xl overflow-hidden -rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                alt={dessertUpsell.name}
                className="w-full h-full object-cover"
                src={dessertUpsell.image}
              />
            </div>
            <div className="flex-grow">
              <span className="text-xs font-bold uppercase tracking-widest text-on-tertiary-container mb-2 block">
                Completa il pasto
              </span>
              <h4 className="text-2xl font-headline font-bold mb-3">{dessertUpsell.name}</h4>
              <p className="text-on-tertiary-container text-sm mb-6 leading-relaxed">
                {dessertUpsell.description}
              </p>
              <button
                onClick={() =>
                  addItem({
                    id: dessertUpsell.id,
                    name: dessertUpsell.name,
                    price: dessertUpsell.price,
                    image: dessertUpsell.image,
                    extras: [],
                  })
                }
                className="bg-surface-container-lowest text-primary px-6 py-3 rounded-full font-headline font-bold text-sm hover:scale-105 transition-transform"
              >
                Aggiungi per €{dessertUpsell.price.toFixed(2)}
              </button>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full z-50 px-6 pb-8 pt-4 bg-white/80 backdrop-blur-xl shadow-[0_-20px_50px_rgba(19,28,41,0.06)]">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-6">
          <div className="hidden md:block">
            <span className="text-xs text-on-surface-variant block uppercase font-bold tracking-widest">
              Totale Ordine
            </span>
            <span className="text-2xl font-headline font-extrabold text-primary">
              €{total.toFixed(2)}
            </span>
          </div>
          <button
            onClick={handleSendOrder}
            className="flex-grow bg-gradient-to-br from-primary to-primary-container text-on-primary py-5 rounded-full font-headline font-bold text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            Invia Ordine
            <span className="material-symbols-outlined">restaurant</span>
          </button>
        </div>
      </div>
    </div>
  );
}
