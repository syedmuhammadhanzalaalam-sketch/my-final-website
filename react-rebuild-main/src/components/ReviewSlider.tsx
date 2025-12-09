import { Star } from 'lucide-react';
import { Review } from '@/types';
import { Reveal } from './Reveal';

interface ReviewSliderProps {
  reviews: Review[];
}

export const ReviewSlider = ({ reviews }: ReviewSliderProps) => {
  return (
    <div className="bg-muted py-24">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-4xl font-serif font-extrabold text-center text-foreground mb-10">Customer Reviews</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-4" />
        </Reveal>
        
        <Reveal delay={200}>
          <div className="text-center mb-12" />
        </Reveal>

        <div className="overflow-hidden relative py-10">
          <div className="flex w-max animate-slide-reviews hover:animate-pause">
            {reviews.map((review, index) => (
              <div key={`${review.id}-${index}`} className="w-[85vw] sm:w-[450px] flex-shrink-0 px-4">
                <div className="bg-card p-8 rounded-2xl shadow-xl border-t-8 border-amber-500 h-full flex flex-col justify-between transform transition-transform hover:scale-105">
                  <div>
                    {review.image && (
                      <div className="mb-6 rounded-xl overflow-hidden border border-border h-64 shadow-sm">
                        <img src={review.image} alt="Customer review" className="w-full h-full object-cover" />
                      </div>
                    )}
                    
                    <div className="flex text-amber-500 mb-4">
                      {[...Array(review.stars)].map((_, i) => (
                        <Star key={i} size={22} fill="currentColor" />
                      ))}
                    </div>
                    
                    <p className="text-foreground italic mb-6 text-lg font-serif leading-relaxed">
                      "{review.text}"
                    </p>
                  </div>
                  
                  <p className="font-extrabold text-foreground font-serif text-base border-t border-border pt-4 mt-auto">
                    - {review.user}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="absolute inset-y-0 left-0 w-12 sm:w-32 bg-gradient-to-r from-muted to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 right-0 w-12 sm:w-32 bg-gradient-to-l from-muted to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </div>
  );
};
