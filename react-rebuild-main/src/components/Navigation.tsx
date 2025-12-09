import { useState } from 'react';
import { ShoppingBag, Menu, X, Sparkles } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navigation = ({ activeTab, setActiveTab, cartCount, onOpenCart }: NavigationProps) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const links = [
    { id: 'home', label: 'HOME' },
    { id: 'shop', label: 'COLLECTION' },
    { 
      id: 'ai-tool', 
      label: (
        <span className="flex items-center whitespace-nowrap">
          <Sparkles size={16} className="mr-1 text-amber-500 animate-pulse flex-shrink-0" />
          BEAD TEXTILE STUDIO
        </span>
      )
    },
    { id: 'contact', label: 'CONTACT' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-lg font-serif transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer group" 
            onClick={() => setActiveTab('home')}
          >
            <div className="w-10 h-10 bg-gray-900 rounded-full mr-2 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500 shadow-md">
              <span className="text-white font-serif italic text-lg font-extrabold">BT</span>
            </div>
            <span className="font-extrabold text-2xl tracking-widest text-foreground group-hover:text-muted-foreground transition-colors">
              Bead Textile
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <button 
                key={link.id} 
                onClick={() => setActiveTab(link.id)} 
                className={`relative group flex items-center text-sm uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeTab === link.id 
                    ? 'text-foreground font-extrabold' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-2 left-0 w-full h-0.5 bg-amber-600 transform origin-left transition-transform duration-300 ${
                  activeTab === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                }`} />
              </button>
            ))}
          </div>
          
          <div className="hidden md:flex items-center">
            <button 
              onClick={onOpenCart} 
              className="relative p-2 text-foreground hover:text-amber-600 transition-transform duration-300 hover:scale-110"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-extrabold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-amber-600 rounded-full shadow-lg animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={onOpenCart} 
              className="relative p-2 text-foreground hover:text-amber-600 transition-transform duration-300 active:scale-90"
            >
              <ShoppingBag size={28} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-extrabold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-amber-600 rounded-full shadow-lg animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={() => setIsMobileOpen(!isMobileOpen)} 
              className="text-foreground transition-transform duration-300 active:scale-90"
            >
              {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {isMobileOpen && (
        <div className="md:hidden bg-card border-t border-border animate-[fadeIn_0.3s_ease-out]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <button 
                key={link.id} 
                onClick={() => { setActiveTab(link.id); setIsMobileOpen(false); }} 
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors tracking-wide ${
                  activeTab === link.id 
                    ? 'bg-muted text-foreground font-bold' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
