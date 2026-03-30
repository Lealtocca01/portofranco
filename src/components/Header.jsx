import { useNavigate, useLocation } from 'react-router-dom';

export default function Header({ title = 'Portofranco', showBack = false, rightAction }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isMenu = location.pathname === '/';

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9ff]">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          {showBack ? (
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors active:scale-95 duration-200"
            >
              <span className="material-symbols-outlined text-on-surface">arrow_back</span>
            </button>
          ) : (
            <button className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-95 duration-200">
              <span className="material-symbols-outlined text-on-surface">menu</span>
            </button>
          )}
          <h1 className="text-2xl font-extrabold text-on-surface tracking-tighter font-headline">
            {title}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {rightAction || (
            <button className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-95 duration-200">
              <span className="material-symbols-outlined text-on-surface">search</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
