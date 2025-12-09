import { useState, useEffect, useRef } from 'react';

interface IntroOverlayProps {
  onComplete: () => void;
}

export const IntroOverlay = ({ onComplete }: IntroOverlayProps) => {
  const headline = "Welcome to Bead Textile";
  const slogan = "Where textile meets trend";
  const [displayText, setDisplayText] = useState('');
  const [showSlogan, setShowSlogan] = useState(false);
  const charIndexRef = useRef(0);
  const finishedRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const playKeySound = () => {
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContextClass();
        }
        const ctx = audioCtxRef.current;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(620, ctx.currentTime);
        gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.12);
      } catch {
        // Ignore audio errors
      }
    };

    const interval = setInterval(() => {
      const nextIndex = charIndexRef.current + 1;
      setDisplayText(headline.slice(0, nextIndex));
      charIndexRef.current = nextIndex;
      playKeySound();

      if (nextIndex >= headline.length) {
        clearInterval(interval);
        setTimeout(() => setShowSlogan(true), 400);
        setTimeout(() => {
          if (!finishedRef.current) {
            finishedRef.current = true;
            onComplete();
          }
        }, 2200);
      }
    }, 110);

    return () => clearInterval(interval);
  }, [headline, onComplete]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center intro-vignette text-white bg-black transition-opacity duration-700">
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 w-full max-w-[85vw] mx-auto px-4 sm:px-6 text-center flex flex-col items-center justify-center">
        <p className="tracking-[0.8em] text-[0.55rem] sm:text-xs uppercase text-stone-300 mb-8">Est. 2025</p>
        <h1 className="typewriter-text font-serif font-extrabold text-white leading-[1.1] uppercase w-full text-center max-w-full break-words text-[clamp(1.4rem,5vw,2.8rem)] sm:text-[clamp(2rem,5vw,4.2rem)] lg:text-[clamp(2.4rem,4vw,5rem)] tracking-[0.05em] sm:tracking-[0.15em] lg:tracking-[0.2em]">
          {displayText}
        </h1>
        <p className={`mt-8 text-base sm:text-xl tracking-[0.4em] uppercase text-stone-200 transition-all duration-700 ${showSlogan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {slogan}
        </p>
      </div>
    </div>
  );
};
