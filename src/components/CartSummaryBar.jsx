import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartSummaryBar() {
  const navigate = useNavigate();
  const { totalItems, subtotal } = useCart();

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-40">
      <div className="bg-surface-container-highest/80 backdrop-blur-xl border border-outline-variant/15 rounded-full p-2 shadow-[0_20px_50px_rgba(19,28,41,0.06)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 pl-4">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary">
            <span className="material-symbols-outlined text-xl filled">shopping_bag</span>
          </div>
          <div>
            <span className="block text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
              Your Cart
            </span>
            <span className="block font-headline font-bold text-primary">
              {totalItems} {totalItems === 1 ? 'Item' : 'Items'} • €{subtotal.toFixed(2)}
            </span>
          </div>
        </div>
        <button
          onClick={() => navigate('/cart')}
          className="bg-primary text-on-primary px-8 py-3 rounded-full font-headline font-semibold text-sm hover:scale-105 active:scale-95 transition-all"
        >
          View Order
        </button>
      </div>
    </div>
  );
}
