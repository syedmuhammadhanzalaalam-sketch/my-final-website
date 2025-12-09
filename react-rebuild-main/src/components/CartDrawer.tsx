import { ShoppingBag, X, Trash2 } from 'lucide-react';
import { CartItem } from '@/types';
import { formatPrice } from '@/utils/formatPrice';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (index: number) => void;
  onOpenPreCheckout: (items: CartItem[], totalUSD: number) => void;
}

export const CartDrawer = ({ isOpen, onClose, items, onRemove, onOpenPreCheckout }: CartDrawerProps) => {
  const totalBaseUSD = items.reduce((sum, item) => sum + (item.price / (item.quantity || 1)), 0);
  
  const handleCheckout = () => {
    if (items.length === 0) return;
    onOpenPreCheckout(items, totalBaseUSD);
  };

  return (
    <div className={`fixed inset-0 z-[60] transition-all duration-500 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-card shadow-2xl transform transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          <div className="p-6 border-b border-border flex justify-between items-center bg-gray-900 shadow-md">
            <h2 className="text-xl font-serif font-extrabold text-white flex items-center tracking-wide">
              <ShoppingBag className="mr-3 text-amber-500" size={22} /> Your Shopping Bag ({items.length})
            </h2>
            <button onClick={onClose} className="p-2 text-stone-300 hover:bg-gray-800 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-80">
                <ShoppingBag size={64} className="mb-4 text-stone-300" />
                <p className="text-lg font-serif">Your bag is empty.</p>
                <button onClick={onClose} className="mt-4 text-amber-600 underline font-bold">
                  Continue Shopping
                </button>
              </div>
            ) : (
              items.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 border-b border-border pb-4 last:border-b-0 animate-[fadeIn_0.3s_ease-out]">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-border shadow-sm">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between text-base font-extrabold text-foreground">
                      <h3 className="font-serif">{item.name}</h3>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground font-medium">{item.category}</p>
                    
                    <p className="mt-2 text-md font-mono font-bold text-amber-600">
                      {formatPrice(item.price / (item.quantity || 1))} x {item.quantity || 1}
                    </p>

                    <button 
                      type="button" 
                      onClick={() => onRemove(index)} 
                      className="font-medium text-red-500 hover:text-red-700 flex items-center mt-2 transition-colors text-xs"
                    >
                      <Trash2 size={12} className="mr-1" /> Remove Item
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          
          {items.length > 0 && (
            <div className="border-t border-border p-6 bg-muted shadow-inner">
              <div className="flex justify-between text-xl font-extrabold font-serif text-foreground mb-4">
                <p>Subtotal</p>
                <p className="text-amber-700">{formatPrice(totalBaseUSD)}</p>
              </div>
              
              <p className="text-xs text-muted-foreground mb-4">Shipping calculated at checkout.</p>

              <button 
                onClick={handleCheckout} 
                className="w-full flex items-center justify-center rounded-lg border border-transparent bg-amber-600 px-6 py-4 text-lg font-extrabold text-white shadow-xl hover:bg-amber-700 transition-all active:scale-[0.99] uppercase tracking-widest"
              >
                PROCEED TO DELIVERY DETAILS
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
