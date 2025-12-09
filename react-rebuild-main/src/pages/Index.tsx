import { useState, useEffect } from 'react';
import { Check, ShoppingBag, ArrowRight, Sparkles, Wand2 } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Shop } from '@/components/Shop';
import { AIStudio } from '@/components/AIStudio';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { ProductDetailView } from '@/components/ProductDetailView';
import { PreCheckoutForm } from '@/components/PreCheckoutForm';
import { IntroOverlay } from '@/components/IntroOverlay';
import { PromoPopup } from '@/components/PromoPopup';
import { Toast } from '@/components/Toast';
import { Reveal } from '@/components/Reveal';
import { ReviewSlider } from '@/components/ReviewSlider';
import { Product, CartItem, Review, ToastState } from '@/types';
import { REVIEWS_BASE } from '@/data/products';
import { formatPrice } from '@/utils/formatPrice';

const Index = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [isPromoPopupOpen, setIsPromoPopupOpen] = useState(false);
  const [isPreCheckoutOpen, setIsPreCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [checkoutTotalUSD, setCheckoutTotalUSD] = useState(0);
  const [allReviews, setAllReviews] = useState<Review[]>([]);
  const [toast, setToast] = useState<ToastState>({ isVisible: false, message: '', icon: Check });

  const handleClosePromoPopup = () => {
    setIsPromoPopupOpen(false);
    sessionStorage.setItem('promo_seen', 'true');
  };

  useEffect(() => {
    const savedReviews = localStorage.getItem('userReviews');
    const userOnlyReviews = savedReviews ? JSON.parse(savedReviews) : [];
    const initialReviews = [...REVIEWS_BASE, ...userOnlyReviews];
    setAllReviews([...initialReviews, ...initialReviews]);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const hasSeenPromo = sessionStorage.getItem('promo_seen');
    if (!hasSeenPromo) {
      const delay = showIntro ? 4850 : 500;
      const timer = setTimeout(() => setIsPromoPopupOpen(true), delay);
      return () => clearTimeout(timer);
    }
  }, [activeTab, showIntro]);

  const handleAddToCart = (product: Product) => {
    const cartItem: CartItem = { ...product, quantity: 1 };
    setCartItems([...cartItems, cartItem]);
    setIsCartOpen(true);
    setToast({ isVisible: true, message: `${product.name} added to bag!`, icon: ShoppingBag });
  };

  const handleViewProduct = (product: Product) => setSelectedProduct(product);
  const handleCloseProduct = () => setSelectedProduct(null);
  const handleRemoveFromCart = (index: number) => setCartItems(cartItems.filter((_, i) => i !== index));

  const handleOpenPreCheckout = (items: CartItem[], totalUSD: number) => {
    setCheckoutItems(items);
    setCheckoutTotalUSD(totalUSD);
    setIsCartOpen(false);
    setSelectedProduct(null);
    setIsPreCheckoutOpen(true);
  };

  const handleClosePreCheckout = () => {
    setIsPreCheckoutOpen(false);
    setCheckoutItems([]);
    setCheckoutTotalUSD(0);
    setCartItems([]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'shop':
        return <Shop addToCart={handleAddToCart} onViewProduct={handleViewProduct} />;
      case 'ai-tool':
        return <AIStudio />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <>
            <Hero onShopNow={() => setActiveTab('shop')} />
            <div id="how-it-works" className="py-24 bg-card">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-4xl font-serif font-extrabold text-foreground">Why Bead Textile?</h2>
                <p className="mt-4 text-lg text-muted-foreground">Handcrafted luxury, designed by you, created by us.</p>
              </div>
              <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-3 max-w-7xl mx-auto px-4">
                <Reveal delay={100}>
                  <div className="text-center group hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-amber-600/10 text-amber-600 mx-auto mb-6 shadow-xl ring-2 ring-amber-500/50 transition-all duration-300 group-hover:bg-amber-600 group-hover:text-white group-hover:ring-amber-500">
                      <Sparkles size={32} className="group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold text-foreground tracking-tight">Premium Materials</h3>
                    <p className="mt-2 text-base text-muted-foreground max-w-xs mx-auto">Sourced from the finest ethical pearl farms.</p>
                  </div>
                </Reveal>
                <Reveal delay={300}>
                  <div className="text-center group hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-amber-600/10 text-amber-600 mx-auto mb-6 shadow-xl ring-2 ring-amber-500/50 transition-all duration-300 group-hover:bg-amber-600 group-hover:text-white group-hover:ring-amber-500">
                      <Wand2 size={32} className="group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold text-foreground tracking-tight">Customization</h3>
                    <p className="mt-2 text-base text-muted-foreground max-w-xs mx-auto">Design a bag that is uniquely yours with our AI studio.</p>
                  </div>
                </Reveal>
                <Reveal delay={500}>
                  <div className="text-center group hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-amber-600/10 text-amber-600 mx-auto mb-6 shadow-xl ring-2 ring-amber-500/50 transition-all duration-300 group-hover:bg-amber-600 group-hover:text-white group-hover:ring-amber-500">
                      <Check size={32} className="group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold text-foreground tracking-tight">Handmade Uniqueness</h3>
                    <p className="mt-2 text-base text-muted-foreground max-w-xs mx-auto">We stand by the quality of our craftsmanship.</p>
                  </div>
                </Reveal>
              </div>
            </div>
            <ReviewSlider reviews={allReviews} />
            <div className="bg-card py-16">
              <div className="max-w-7xl mx-auto px-4">
                <div className="mt-1 text-center">
                  <Reveal delay={700}>
                    <p className="text-xl font-serif text-foreground mb-1">Ready to experience the Bead Textile difference?</p>
                    <button
                      onClick={() => setActiveTab('shop')}
                      className="inline-flex items-center px-6 py-4 border border-transparent font-extrabold rounded-lg text-white bg-gradient-to-r from-amber-600 to-yellow-700 hover:from-amber-700 hover:to-yellow-800 md:text-lg md:px-10 md:py-5 md:mt-6 transition-all duration-300 shadow-xl transform hover:scale-[1.02] uppercase tracking-widest text-[0.6rem] whitespace-nowrap hover:ring-4 hover:ring-amber-500/50"
                    >
                      SHOP ALL HANDCRAFTED PIECES <ArrowRight className="ml-2 md:ml-3" size={16} />
                    </button>
                  </Reveal>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-amber-100 selection:text-amber-900">
      <Toast message={toast.message} icon={toast.icon} isVisible={toast.isVisible} onClose={() => setToast(prev => ({ ...prev, isVisible: false }))} />
      <PromoPopup isOpen={isPromoPopupOpen} onClose={handleClosePromoPopup} />
      {showIntro && <IntroOverlay onComplete={() => setShowIntro(false)} />}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} cartCount={cartItems.length} onOpenCart={() => setIsCartOpen(true)} />
      <div className="animate-[fadeIn_0.5s_ease-out]">{renderContent()}</div>
      <Footer navigate={setActiveTab} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cartItems} onRemove={handleRemoveFromCart} onOpenPreCheckout={handleOpenPreCheckout} />
      <ProductDetailView product={selectedProduct} onClose={handleCloseProduct} onAddToCart={(product) => { setCartItems([...cartItems, product]); handleCloseProduct(); setToast({ isVisible: true, message: `${product.name} added to bag!`, icon: ShoppingBag }); }} onOpenPreCheckout={handleOpenPreCheckout} />
      <PreCheckoutForm isOpen={isPreCheckoutOpen} onClose={handleClosePreCheckout} items={checkoutItems} totalBaseUSD={checkoutTotalUSD} totalPKR={formatPrice(checkoutTotalUSD)} />
    </div>
  );
};

export default Index;
