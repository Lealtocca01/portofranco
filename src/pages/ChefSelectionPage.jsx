import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/menuData';

export default function ChefSelectionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const item = menuItems.find((i) => i.id === id);

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Piatto non trovato</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image, extras: [] });
  };

  const handleAddAccompaniment = (acc) => {
    addItem({ id: acc.name, name: acc.name, price: acc.price, image: acc.image, extras: [] });
  };

  return (
    <div className="min-h-screen bg-surface pb-32">
      <header className="fixed top-0 w-full z-50 bg-[#f9f9ff]/80 backdrop-blur-lg flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="text-primary active:scale-95 transition-transform duration-200"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-lg tracking-tight text-primary">
            Chef Selection
          </h1>
        </div>
        <button
          onClick={handleAddToCart}
          className="bg-gradient-to-br from-primary to-primary-container text-white px-5 py-2 rounded-full font-label text-sm font-semibold active:scale-95 transition-all shadow-sm"
        >
          Add to Order
        </button>
      </header>

      <main className="pt-20">
        <section className="relative w-full h-[442px] overflow-hidden px-4 md:px-0">
          <div className="w-full h-full rounded-xl md:rounded-none overflow-hidden">
            <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
          </div>
        </section>

        <section className="px-6 py-10 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8">
            <div className="space-y-2">
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight leading-tight font-headline">
                {item.name}
              </h2>
              <div className="flex items-center gap-2">
                <span className="bg-surface-container-low text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  Premium Selection
                </span>
              </div>
            </div>
            <div className="text-3xl font-bold text-primary font-headline">
              €{item.price.toFixed(2)}
            </div>
          </div>

          <p className="text-lg text-on-surface-variant leading-relaxed font-body">
            {item.detailedDescription || item.description}
          </p>

          <div className="mt-12 space-y-12">
            {item.winePairings && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-primary font-headline">
                    Suggested Wine Pairings
                  </h3>
                  <span className="text-primary text-sm font-semibold border-b border-primary/20 cursor-pointer">
                    View Cellar
                  </span>
                </div>
                <div className="flex overflow-x-auto gap-6 pb-4 -mx-6 px-6 hide-scrollbar">
                  {item.winePairings.map((wine) => (
                    <div
                      key={wine.name}
                      className="flex-shrink-0 w-64 bg-surface-container-low rounded-xl p-4 flex gap-4 items-center"
                    >
                      <div className="w-16 h-20 bg-white rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          alt={wine.name}
                          className="w-full h-full object-cover"
                          src={wine.image}
                        />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-primary">{wine.name}</h4>
                        <p className="text-xs text-on-surface-variant">{wine.description}</p>
                        <p className="text-sm font-bold text-primary mt-1">
                          €{wine.price.toFixed(2)} / {wine.unit}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {item.accompaniments && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-primary font-headline">
                  Perfect Accompaniments
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {item.accompaniments.map((acc) => (
                    <div
                      key={acc.name}
                      onClick={() => handleAddAccompaniment(acc)}
                      className="bg-surface-container-lowest rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:bg-white transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <img
                            alt={acc.name}
                            className="w-full h-full object-cover"
                            src={acc.image}
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-primary">{acc.name}</h4>
                          <p className="text-xs text-on-surface-variant">{acc.description}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-sm font-bold text-primary">
                          €{acc.price.toFixed(2)}
                        </span>
                        <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                          add_circle
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-lg z-40">
        <div className="bg-surface-container-highest/80 backdrop-blur-xl p-4 rounded-full flex items-center justify-between shadow-[0_20px_50px_rgba(19,28,41,0.06)]">
          <div className="pl-4">
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
              Estimated Total
            </p>
            <p className="text-lg font-bold text-primary font-headline">
              €{item.price.toFixed(2)}
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            className="bg-primary text-white px-8 py-3 rounded-full font-bold text-sm tracking-tight hover:opacity-90 active:scale-95 transition-all"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
