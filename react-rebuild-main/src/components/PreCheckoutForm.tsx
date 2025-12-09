import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { CartItem } from '@/types';
import { formatPrice } from '@/utils/formatPrice';

interface PreCheckoutFormProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  totalBaseUSD: number;
  totalPKR: string;
}

export const PreCheckoutForm = ({ isOpen, onClose, items, totalBaseUSD, totalPKR }: PreCheckoutFormProps) => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');
  const [payment, setPayment] = useState('Cash on Delivery (COD)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const phoneNumber = "923206235452";
  
  const DELIVERY_CHARGE_PKR = 300;
  const totalPKRWithShippingValue = totalBaseUSD + DELIVERY_CHARGE_PKR;
  const totalPKRWithShipping = formatPrice(totalPKRWithShippingValue);

  if (!isOpen) return null;

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const itemList = items.map(item => 
      `${item.quantity || 1}x ${item.name} @ ${formatPrice(item.price / (item.quantity || 1))}`
    ).join('\n');

    const message = `*🛍️ NEW ORDER RECEIVED*
-------------------------------
*CUSTOMER DETAILS*
Full Name: ${name}
Contact Number: ${contact}
Address: ${address}

*ORDER SUMMARY*
${itemList}
Delivery Charge: Rs 300
*GRAND TOTAL: ${totalPKRWithShipping}*

*PAYMENT & DELIVERY*
Payment Method: ${payment}
Delivery Option: Cash on Delivery (COD)
-------------------------------
Please confirm this order.`;

    setTimeout(() => {
      window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
      setIsSubmitting(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center transition-all duration-300 backdrop-blur-sm bg-black/60">
      <div className="bg-card rounded-lg shadow-2xl w-full max-w-lg mx-4 overflow-hidden transform animate-[fadeInUp_0.5s_ease-out]">
        <form onSubmit={handleWhatsAppSubmit}>
          <div className="p-6 border-b border-border flex justify-between items-center">
            <h3 className="text-3xl font-serif font-extrabold text-foreground tracking-tight">Finalize Your Order</h3>
            <button type="button" onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            <div className="p-4 bg-muted border-l-4 border-amber-600 rounded-lg shadow-sm">
              <p className="text-sm uppercase tracking-wider text-foreground">
                Items: {items.length} | Subtotal: {totalPKR}
              </p>
              <div className="flex justify-between items-baseline mt-2 pt-2 border-t border-border/50">
                <span className="text-sm font-extrabold text-foreground uppercase">Grand Total</span>
                <span className="text-xl font-extrabold font-mono text-amber-700">
                  {totalPKRWithShipping}
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-1">Full Name *</label>
                <input 
                  type="text" 
                  required 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="w-full border border-border rounded-lg py-3 px-4 focus:ring-amber-500 focus:border-amber-500 focus:shadow-lg transition-all bg-transparent text-foreground" 
                  placeholder="Your Full Name" 
                />
              </div>
              
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-1">Complete Address *</label>
                <textarea 
                  rows={2} 
                  required 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  className="w-full border border-border rounded-lg py-3 px-4 focus:ring-amber-500 focus:border-amber-500 focus:shadow-lg transition-all bg-transparent text-foreground" 
                  placeholder="House/Street/Area/City"
                />
              </div>
              
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-1">Contact Number *</label>
                <input 
                  type="tel" 
                  required 
                  value={contact} 
                  onChange={(e) => setContact(e.target.value)} 
                  className="w-full border border-border rounded-lg py-3 px-4 focus:ring-amber-500 focus:border-amber-500 focus:shadow-lg transition-all bg-transparent text-foreground" 
                  placeholder="+92 3XX XXXX XXX" 
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-2">Payment Method</label>
                <select 
                  value={payment} 
                  onChange={(e) => setPayment(e.target.value)} 
                  className="w-full border border-border rounded-lg py-3 px-4 focus:ring-amber-500 focus:border-amber-500 focus:shadow-lg transition-all bg-transparent text-foreground"
                >
                  <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="JazzCash/EasyPaisa">JazzCash/EasyPaisa</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-2">Delivery Charges</label>
                <div className="w-full bg-muted rounded-lg py-3 px-4 text-foreground font-extrabold border border-border">
                  Cash on Delivery (COD) - Fixed Fee Rs 300
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t border-border bg-muted">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-emerald-500 text-white font-extrabold text-lg py-4 rounded-lg hover:bg-emerald-600 transition-all flex items-center justify-center shadow-lg transform hover:-translate-y-0.5"
            >
              {isSubmitting ? (
                <><Loader2 size={20} className="mr-2 animate-spin" /> Preparing WhatsApp...</>
              ) : (
                <><WhatsAppIcon size={22} className="mr-2" /> Send Order Total: {totalPKRWithShipping}</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
