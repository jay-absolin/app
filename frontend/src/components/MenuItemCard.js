import React from 'react';
import { Leaf, Drumstick } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

const MenuItemCard = ({ item, darkMode = false }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (priceIndex = 0) => {
    addToCart(item, priceIndex);
    toast.success(`${item.name} added to cart!`);
  };

  const getVegIcon = () => {
    if (item.veg === 'veg') {
      return <Leaf size={16} className="text-green-600" />;
    } else if (item.veg === 'non-veg') {
      return <Drumstick size={16} className="text-red-600" />;
    }
    return null;
  };

  return (
    <div
      className={`rounded-2xl p-6 hover:shadow-2xl ${
        darkMode ? 'glass-dark' : 'glass-burgundy'
      }`}
      data-testid={`menu-item-${item.id}`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3
          className={`text-xl font-semibold flex-1 ${
            darkMode ? 'text-gold' : ''
          }`}
          style={!darkMode ? { color: 'var(--burgundy)' } : { color: 'var(--gold)' }}
        >
          {item.name}
        </h3>
        {getVegIcon()}
      </div>

      <p
        className={`text-sm mb-4 line-clamp-3 ${
          darkMode ? 'text-cream opacity-80' : ''
        }`}
        style={!darkMode ? { color: 'var(--charcoal)', opacity: 0.8 } : {}}
      >
        {item.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {item.prices_in_inr.map((price, index) => (
            <button
              key={index}
              onClick={() => handleAddToCart(index)}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                darkMode ? 'btn-gold' : 'btn-gold'
              }`}
              data-testid={`add-to-cart-${item.id}-${index}`}
            >
              ₹{price}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;