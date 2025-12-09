import { useState } from 'react';
import { MapPin, Phone, Mail, Loader2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const phoneNumber = "923206235452";

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);

    const whatsappMessage = `*💼 New Contact Message*\n-------------------------------\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${message}\n-------------------------------\nPlease respond to this inquiry.`;

    setTimeout(() => {
      window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 500);
  };

  return (
    <div className="bg-background min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-extrabold text-foreground tracking-tight">Get in Touch</h2>
            <p className="mt-4 text-xl text-muted-foreground">Have a vision for a custom piece? Reach out to us to bring your unique design to life.</p>
          </div>
        </Reveal>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <Reveal delay={200}>
            <div className="bg-gray-900 shadow-2xl rounded-xl p-10 space-y-8 text-white h-full">
              <h3 className="text-3xl font-serif font-extrabold text-amber-500 mb-6 border-b border-gray-700 pb-3">Contact Information</h3>
              
              <div className="flex items-start group">
                <div className="p-3 bg-gray-700/50 rounded-full mr-4 transition-colors">
                  <MapPin size={24} className="text-amber-500" />
                </div>
                <div>
                  <p className="font-extrabold text-white text-lg">Bead Textile Studio</p>
                  <p className="text-stone-300">73 B Eden Boulevard College Road<br/>Pakistan, Lahore</p>
                </div>
              </div>
              
              <div className="flex items-center group">
                <div className="p-3 bg-gray-700/50 rounded-full mr-4 transition-colors">
                  <Phone size={24} className="text-amber-500" />
                </div>
                <span className="text-white font-extrabold text-lg">+92 320 6235452</span>
              </div>
              
              <div className="flex items-center group">
                <div className="p-3 bg-gray-700/50 rounded-full mr-4 transition-colors">
                  <Mail size={24} className="text-amber-500" />
                </div>
                <span className="text-white font-medium text-lg">beadtextile@gmail.com</span>
              </div>
              
              <div className="pt-8 border-t border-gray-700">
                <h4 className="font-extrabold text-amber-500 mb-4 text-xl">Opening Hours</h4>
                <div className="grid grid-cols-2 gap-4 text-sm text-stone-300">
                  <div>Mon - Sat</div>
                  <div className="font-medium">10:00 AM - 10:00 PM</div>
                  <div>Sunday</div>
                  <div className="font-medium text-red-400">Closed</div>
                </div>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={400}>
            <form onSubmit={handleWhatsAppSubmit} className="bg-card shadow-2xl rounded-xl p-10 space-y-6 hover:shadow-3xl transition-shadow duration-300">
              <h3 className="text-3xl font-serif font-extrabold text-foreground mb-6">Send a Message</h3>
              
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-2">Your Name</label>
                <input 
                  type="text" 
                  required 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="mt-1 block w-full border border-border rounded-lg shadow-sm py-3 px-4 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 focus:shadow-lg bg-transparent text-foreground" 
                  placeholder="Your Full Name" 
                />
              </div>
              
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-2">Email Address</label>
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="mt-1 block w-full border border-border rounded-lg shadow-sm py-3 px-4 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 focus:shadow-lg bg-transparent text-foreground" 
                  placeholder="you@example.com" 
                />
              </div>
              
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-2">Message</label>
                <textarea 
                  rows={5} 
                  required 
                  value={message} 
                  onChange={(e) => setMessage(e.target.value)} 
                  className="mt-1 block w-full border border-border rounded-lg shadow-sm py-3 px-4 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 focus:shadow-lg bg-transparent text-foreground" 
                  placeholder="How can we help you?"
                />
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full text-white font-extrabold text-lg py-4 px-4 rounded-lg transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-widest flex items-center justify-center ${
                  isSubmitting ? 'bg-gray-700 cursor-not-allowed' : 'bg-gray-900 hover:bg-amber-600'
                }`}
              >
                {isSubmitting ? (
                  <><Loader2 size={18} className="mr-2 animate-spin" /> SENDING...</>
                ) : (
                  <><WhatsAppIcon size={20} className="mr-2" /> SEND MESSAGE</>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
};
