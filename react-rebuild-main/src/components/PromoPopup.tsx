import { X } from 'lucide-react';

interface PromoPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PromoPopup = ({ isOpen, onClose }: PromoPopupProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center transition-all duration-300 backdrop-blur-sm bg-black/70">
      <div className="bg-card rounded-xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden transform animate-[fadeInUp_0.5s_ease-out] relative">
        
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-2 bg-card rounded-full transition-colors z-20 hover:bg-muted shadow-lg text-foreground"
          aria-label="Close promotion"
        >
          <X size={20} />
        </button>

        <div className="relative">
          <img 
            src="https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764428029/Your_paragraph_text_f41og8.jpg" 
            alt="Promotion: Get a FREE Keychain + Bracelet with Every Order!" 
            className="w-full h-auto object-cover rounded-xl"
          />
        </div>

        <div className="p-4 bg-amber-500 text-center text-white font-extrabold text-lg uppercase tracking-wider">
          Shop Now to Claim Your Free Gifts!
        </div>
      </div>
    </div>
  );
};
