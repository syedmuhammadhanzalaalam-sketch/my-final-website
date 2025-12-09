import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero = ({ onShopNow }: HeroProps) => (
  <div className="relative bg-background overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="relative z-10 pb-16 bg-background sm:pb-24 md:pb-32 lg:max-w-2xl lg:w-full lg:pb-40 xl:pb-48">
        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-24 lg:px-8 xl:mt-36">
          <div className="sm:text-center lg:text-left">
            <Reveal>
              <h1 className="text-5xl tracking-tight font-extrabold text-foreground sm:text-6xl md:text-7xl font-serif">
                <span className="block xl:inline">Timeless Elegance</span>{' '}
                <span className="block xl:inline bg-shine">Handcrafted in Pearl</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-xl text-muted-foreground sm:mt-9 sm:text-2xl sm:max-w-xl sm:mx-auto md:mt-12 md:text-2xl lg:mx-0 leading-relaxed">
                Discover our exclusive collection of handmade pearl bags. Each piece is intricately woven to embody sophistication and grace.
              </p>
            </Reveal>
            <Reveal delay={400}>
              <div className="mt-10 sm:mt-12 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-lg shadow-xl group">
                  <button 
                    onClick={onShopNow} 
                    className="w-full flex items-center justify-center px-10 py-4 border border-transparent text-lg font-extrabold rounded-lg text-white bg-gradient-to-r from-amber-600 to-yellow-700 hover:from-amber-700 hover:to-yellow-800 md:py-5 md:text-xl transition-all duration-300 transform group-hover:translate-y-[-2px] group-hover:shadow-2xl group-hover:ring-4 group-hover:ring-amber-500/50"
                  >
                    View Collection <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={22} />
                  </button>
                </div>
                
                <div className="mt-4 sm:mt-0 sm:ml-4">
                  <button 
                    onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })} 
                    className="w-full flex items-center justify-center px-10 py-4 border border-border text-lg font-bold rounded-lg text-foreground bg-card hover:bg-muted md:py-5 md:text-xl transition-all duration-300 hover:shadow-lg"
                  >
                    Our Process
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </main>
      </div>
    </div>
    <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 overflow-hidden bg-gray-900">
      <div className="h-64 w-full sm:h-80 md:h-96 lg:w-full lg:h-full animate-float">
        <img 
          className="h-full w-full object-cover scale-105 hover:scale-110 transition-transform duration-[20s]" 
          src="https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764169485/Untitled_design_tr0yrp.jpg" 
          alt="Woman holding pearl bag" 
        />
      </div>
    </div>
  </div>
);
