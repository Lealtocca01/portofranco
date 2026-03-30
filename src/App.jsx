import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import MenuPage from './pages/MenuPage';
import DishDetailPage from './pages/DishDetailPage';
import ChefSelectionPage from './pages/ChefSelectionPage';
import CartPage from './pages/CartPage';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/dish/:id" element={<DishDetailPage />} />
          <Route path="/chef/:id" element={<ChefSelectionPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/search" element={<MenuPage />} />
          <Route path="/orders" element={<MenuPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
