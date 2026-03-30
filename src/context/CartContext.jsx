import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(
        (i) => i.id === action.payload.id && JSON.stringify(i.extras) === JSON.stringify(action.payload.extras)
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i === existing
              ? { ...i, quantity: i.quantity + (action.payload.quantity || 1) }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          { ...action.payload, quantity: action.payload.quantity || 1 },
        ],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((_, index) => index !== action.payload),
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map((item, index) =>
          index === action.payload.index
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        ),
      };
    case 'SET_NOTE':
      return { ...state, note: action.payload };
    case 'CLEAR_CART':
      return { items: [], note: '' };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], note: '' });

  const addItem = (item) => dispatch({ type: 'ADD_ITEM', payload: item });
  const removeItem = (index) => dispatch({ type: 'REMOVE_ITEM', payload: index });
  const updateQuantity = (index, quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { index, quantity } });
  const setNote = (note) => dispatch({ type: 'SET_NOTE', payload: note });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => {
    const extrasTotal = (i.extras || []).reduce((s, e) => s + (e.price || 0), 0);
    return sum + (i.price + extrasTotal) * i.quantity;
  }, 0);
  const serviceFee = totalItems > 0 ? 4.50 : 0;
  const total = subtotal + serviceFee;

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        note: state.note,
        totalItems,
        subtotal,
        serviceFee,
        total,
        addItem,
        removeItem,
        updateQuantity,
        setNote,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
