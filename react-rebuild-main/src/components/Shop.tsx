import { useState } from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { Reveal } from './Reveal';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import { formatPrice } from '@/utils/formatPrice';
import { Product } from '@/types';

interface ShopProps {
  addToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

export const Shop = ({ addToCart, onViewProduct }: ShopProps) => {
  const [filter, setFilter] = useState('All');
  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="bg-background min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-sm mb-2 block">
              BT 2025 Collection
            </span>
            <h2 className="text-5xl font-serif font-extrabold text-foreground tracking-tight">
              Curated Masterpieces
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mt-6" />
            <p className="mt-6 text-muted-foreground max-w-lg mx-auto text-lg">
              Where Texture Meets Trend.
            </p>
          </div>
        </Reveal>
        
        <Reveal delay={100}>
          <div className="flex justify-start sm:justify-center mb-16 space-x-3 overflow-x-scroll whitespace-nowrap scroll-smooth py-2 no-scrollbar px-4 sm:px-0">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 text-sm uppercase tracking-wider rounded-full font-bold transition-all duration-300 relative overflow-hidden flex-shrink-0 ${
                  filter === cat 
                    ? 'bg-gray-900 text-white shadow-lg scale-105' 
                    : 'bg-card text-muted-foreground hover:text-foreground hover:shadow-md border border-border'
                }`}
              >
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-10 xl:gap-x-12">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id} 
              className="group animate-fadeInUp cursor-pointer" 
              style={{ animationDelay: `${index * 100}ms` }} 
              onClick={() => onViewProduct(product)}
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-muted rounded-lg shadow-2xl cursor-pointer">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-center object-cover transform transition-transform duration-1000 group-hover:scale-105" 
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
                  <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    className="w-full bg-amber-600 text-white py-4 font-bold uppercase text-sm tracking-widest hover:bg-amber-700 transition-colors shadow-2xl flex items-center justify-center rounded-lg"
                  >
                    <ShoppingBag size={18} className="mr-2" /> Add to Bag
                  </button>
                </div>

                <div className="absolute top-4 right-4 bg-amber-600 text-black px-4 py-2 text-sm uppercase tracking-widest font-extrabold rounded-full shadow-lg z-10">
                  {product.category}
                </div>
              </div>

              <div className="mt-6 text-center">
                <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-amber-600 transition-colors duration-300">
                  {product.name}
                </h3>
                
                <div className="flex items-center justify-center mt-2 space-x-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      className={i < Math.floor(product.rating) ? "fill-current" : "text-stone-300"} 
                    />
                  ))}
                </div>

                <p className="mt-3 text-xl font-extrabold text-foreground font-mono">
                  {formatPrice(product.price)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
