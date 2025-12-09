import { useState, useEffect } from 'react';
import { X, Star, Check, ShoppingBag } from 'lucide-react';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { Product, CartItem } from '@/types';
import { formatPrice } from '@/utils/formatPrice';
import { REVIEWS_BASE } from '@/data/products';

interface ProductDetailViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: CartItem) => void;
  onOpenPreCheckout: (items: CartItem[], totalUSD: number) => void;
}

export const ProductDetailView = ({ product, onClose, onAddToCart, onOpenPreCheckout }: ProductDetailViewProps) => {
  const [selectedImage, setSelectedImage] = useState(product?.image || '');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      const initialImage = product.images && product.images.length > 0 ? product.images[0] : product.image;
      setSelectedImage(initialImage);
      setQuantity(1);
      window.scrollTo(0, 0);
    }
  }, [product]);
  
  if (!product) return null;

  const basePriceUSD = product.price;
  const totalPriceUSD = basePriceUSD * quantity;

  const productImages = product.images && Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [product.image].filter(Boolean);

  const handleDirectWhatsAppCheckout = () => {
    const singleItemArray: CartItem[] = [{ 
      ...product, 
      quantity: quantity, 
      price: totalPriceUSD 
    }];
    onOpenPreCheckout(singleItemArray, totalPriceUSD);
  };

  const subtotalPKR = formatPrice(totalPriceUSD);
  const totalPKRWithShipping = formatPrice(totalPriceUSD + 300);

  return (
    <div className={`fixed inset-0 z-[70] transition-all duration-500 ${product ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-0 w-full h-full bg-background shadow-2xl overflow-y-auto animate-[fadeIn_0.4s_ease-out]">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen max-w-7xl mx-auto bg-card py-16">
          
          <div className="flex flex-col px-6 sm:px-10 lg:px-12 py-8">
            <div className="relative bg-card aspect-square flex items-center justify-center overflow-hidden rounded-xl shadow-2xl border-[3px] border-border">
              <img 
                src={selectedImage} 
                alt={product.name} 
                className="w-full h-full object-contain transition-opacity duration-500 transform hover:scale-105" 
                key={selectedImage} 
              />
              <div className="absolute top-4 left-4 bg-gray-900 text-white px-3 py-1 text-xs uppercase tracking-widest font-extrabold rounded-full shadow-md">
                {product.category}
              </div>
            </div>
            
            {productImages.length > 1 && (
              <div className="mt-8 flex space-x-4 overflow-x-auto pb-2 justify-center">
                {productImages.map((imgUrl, index) => (
                  <div 
                    key={index} 
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`relative w-20 h-20 flex-shrink-0 cursor-pointer rounded-lg overflow-hidden transition-all duration-300
                      border-2 ${selectedImage === imgUrl ? 'border-amber-500 shadow-md transform scale-105' : 'border-border opacity-80 hover:opacity-100 hover:border-muted-foreground'}
                      hover:shadow-lg hover:-translate-y-1`}
                  >
                    <img 
                      src={imgUrl} 
                      alt={`${product.name} thumbnail ${index + 1}`} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <Reveal delay={0} className="w-full">
                <div className="flex justify-between items-start border-b border-border pb-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-bold">BEAD TEXTILE HANDCRAFTED</p>
                    <h3 className="text-4xl font-serif font-extrabold text-foreground mt-2 tracking-tight">{product.name}</h3>
                  </div>
                  <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors flex-shrink-0">
                    <X size={20} />
                  </button>
                </div>
              </Reveal>

              <Reveal delay={100} className="w-full">
                <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} className={i < Math.floor(product.rating) ? "fill-current" : "text-stone-300"} />
                      ))}
                    </div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium border-l border-border pl-3">
                      ({REVIEWS_BASE.length} Reviews)
                    </span>
                  </div>
                  <p className="text-4xl lg:text-5xl font-serif font-extrabold text-amber-700">{formatPrice(basePriceUSD)}</p>
                </div>
              </Reveal>
              
              <Reveal delay={200}>
                <p className="mt-8 text-muted-foreground leading-relaxed border-b border-border pb-8 text-lg">{product.description}</p>
              </Reveal>
              
              <Reveal delay={300}>
                <div className="mt-8">
                  <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground font-extrabold mb-2">DIMENSIONS</p>
                  <p className="text-sm font-medium text-foreground">{product.dimensions}</p>
                </div>
              </Reveal>
              
              <Reveal delay={400}>
                <div className="mt-6">
                  <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground font-extrabold mb-3">KEY FEATURES</p>
                  <ul className="space-y-2">
                    {product.features?.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <Check size={16} className="text-emerald-500 mr-2 flex-shrink-0" /> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <Reveal delay={500}>
                <div className="mb-4 flex items-center justify-between">
                  <label htmlFor="quantity" className="text-sm font-extrabold text-foreground uppercase tracking-wider">Quantity:</label>
                  <div className="flex items-center border border-border rounded-lg overflow-hidden transition-all hover:shadow-lg">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-xl text-foreground hover:bg-muted transition-colors disabled:opacity-50"
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      min="1"
                      className="w-16 text-center border-x border-border text-foreground font-extrabold focus:outline-none bg-transparent"
                    />
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 text-xl text-foreground hover:bg-muted transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-2xl font-extrabold font-mono text-foreground mb-6 text-right border-t border-border pt-3">
                  <p>Subtotal: {subtotalPKR}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    + Delivery Charge (Rs 300)
                  </p>
                </div>
                
                <div className="space-y-4">
                  <button 
                    onClick={() => { onAddToCart({ ...product, quantity: quantity, price: totalPriceUSD }); }}
                    className="w-full bg-gray-900 text-white px-8 py-4 uppercase tracking-widest text-sm font-extrabold hover:bg-gray-800 transition-all flex items-center justify-center transform hover:-translate-y-0.5 rounded-lg shadow-md"
                  >
                    <ShoppingBag size={16} className="mr-3" /> ADD {quantity} TO SHOPPING BAG
                  </button>

                  <button 
                    onClick={handleDirectWhatsAppCheckout}
                    className="w-full bg-emerald-500 text-white px-8 py-4 uppercase tracking-widest text-sm font-extrabold shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center transform hover:-translate-y-0.5 rounded-lg"
                  >
                    <WhatsAppIcon size={20} className="mr-3" /> CHECKOUT ({totalPKRWithShipping})
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
