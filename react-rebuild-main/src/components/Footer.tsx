import { Instagram } from 'lucide-react';
import { Reveal } from './Reveal';
import { TikTokIcon } from './icons/TikTokIcon';

interface FooterProps {
  navigate: (tab: string) => void;
}

export const Footer = ({ navigate }: FooterProps) => (
  <footer className="bg-gray-950 text-white">
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Reveal delay={0}>
            <h3 className="text-3xl font-serif font-extrabold mb-4">Bead Textile</h3>
            <p className="text-stone-400 text-sm">
              Handcrafted luxury for the modern individual. Ethical pearls, sustainable production.
            </p>
          </Reveal>
        </div>
        <div>
          <Reveal delay={100}>
            <h4 className="text-sm font-extrabold uppercase tracking-wider mb-4 text-amber-500">Shop</h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li>
                <button onClick={() => navigate('shop')} className="hover:text-white hover:underline transition-all">
                  New Arrivals
                </button>
              </li>
              <li>
                <button onClick={() => navigate('shop')} className="hover:text-white hover:underline transition-all">
                  Bestsellers
                </button>
              </li>
              <li>
                <button onClick={() => navigate('ai-tool')} className="hover:text-white hover:underline transition-all">
                  Custom Design
                </button>
              </li>
            </ul>
          </Reveal>
        </div>
        <div>
          <Reveal delay={200}>
            <h4 className="text-sm font-extrabold uppercase tracking-wider mb-4 text-amber-500">Support</h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li>
                <button onClick={() => navigate('contact')} className="hover:text-white hover:underline transition-all">
                  Contact Us
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-all">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-all">
                  Care Guide
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
        <div>
          <Reveal delay={300} className="flex flex-col items-center">
            <h4 className="text-sm font-extrabold uppercase tracking-wider mb-4 text-center text-amber-500">
              Stay Connected
            </h4>
            <div className="flex space-x-4 justify-center">
              <a 
                href="https://www.instagram.com/bead_textile?igsh=MW5tZ3hnamd0cDFqNA==" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Instagram className="text-stone-400 hover:text-amber-500 cursor-pointer hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.tiktok.com/@bead_textile?_r=1&_t=ZS-91Z59kRqS2L" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <TikTokIcon className="text-stone-400 hover:text-amber-500 cursor-pointer hover:scale-110 transition-transform" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-stone-500">
        &copy; 2025 Bead Textile. All rights reserved.
      </div>
    </div>
  </footer>
);
