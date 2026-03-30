import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function DishCard({ item }) {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const handleClick = () => {
    if (item.isSpecial) {
      navigate(`/chef/${item.id}`);
    } else {
      navigate(`/dish/${item.id}`);
    }
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image, extras: [] });
  };

  if (item.isSpecial) {
    return (
      <div
        onClick={handleClick}
        className="group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col transition-all duration-300 lg:col-span-2 cursor-pointer"
      >
        <div className="grid md:grid-cols-2 h-full">
          <div className="relative h-64 md:h-full overflow-hidden rounded-t-xl md:rounded-l-xl md:rounded-tr-none">
            <img
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src={item.image}
            />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mb-2 block">
                  House Special
                </span>
                <h3 className="font-headline text-2xl font-bold text-primary">{item.name}</h3>
              </div>
              <span className="font-label font-semibold text-primary text-xl">
                €{item.price.toFixed(2)}
              </span>
            </div>
            <p className="text-on-surface-variant text-base mb-8 leading-relaxed">
              {item.description}
            </p>
            <div className="mt-auto">
              <button
                onClick={handleAdd}
                className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full font-label font-medium flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-sm">shopping_basket</span>
                Add Sharing Platter
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      className="group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col transition-all duration-300 cursor-pointer"
    >
      <div className="relative h-64 overflow-hidden rounded-t-xl">
        <img
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={item.image}
        />
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-headline text-xl font-bold text-primary">{item.name}</h3>
          <span className="font-label font-semibold text-primary">€{item.price.toFixed(2)}</span>
        </div>
        <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">{item.description}</p>
        <div className="mt-auto">
          <button
            onClick={handleAdd}
            className="w-full py-3 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full font-label font-medium flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}
