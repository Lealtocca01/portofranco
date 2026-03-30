import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const navItems = [
  { icon: 'restaurant_menu', label: 'Menu', path: '/' },
  { icon: 'search', label: 'Search', path: '/search' },
  { icon: 'receipt_long', label: 'Orders', path: '/orders' },
  { icon: 'shopping_bag', label: 'Cart', path: '/cart' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 backdrop-blur-xl rounded-t-[32px] z-50 shadow-[0_-20px_50px_rgba(19,28,41,0.06)] border-t border-outline-variant/15">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center px-5 py-2 transition-all duration-300 relative ${
              isActive
                ? 'bg-primary text-on-primary rounded-full scale-110'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}>
              {item.icon}
            </span>
            <span className="font-label text-[11px] font-medium">{item.label}</span>
            {item.path === '/cart' && totalItems > 0 && !isActive && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-on-error text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
