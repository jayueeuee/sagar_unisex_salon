import { useEffect, useRef } from 'react';
import { ArrowDown, Calendar, Crown } from 'lucide-react';
import { BRAND_ASSETS } from '../data/salonData';
import { SafeImage } from './SafeImage';

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    const particles: Array<{
      x: number;
      y: number;
      r: number;
      vy: number;
      alpha: number;
    }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 30; i += 1) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.6,
        vy: -(Math.random() * 0.35 + 0.1),
        alpha: Math.random() * 0.45 + 0.2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y += p.vy;
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 202, 80, ${p.alpha})`;
        ctx.fill();
      }
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex flex-col justify-between overflow-hidden bg-[#0E0E0E] border-b border-[#4D4635]/60"
    >
      {/* Subtle Golden Floating Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70"
        aria-hidden="true"
      />

      {/* Exact Hero Promotional Banner */}
      <div className="relative w-full pt-4 sm:pt-6 pb-2 sm:pb-4 px-4 sm:px-6 lg:px-10 xl:px-12 z-10">
        <div className="relative rounded-md overflow-hidden border border-[#F2CA50]/40 bg-[#0E0E0E]">
          <SafeImage
            src={BRAND_ASSETS.heroBanner}
            alt="Sagar's Unisex Salon Luxury Promotional Banner"
            className="w-full h-auto object-contain block"
            loading="eager"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0E0E0E]/80 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Editorial Headline & Primary CTAs */}
      <div className="relative z-20 w-full px-4 sm:px-6 lg:px-10 xl:px-12 pb-10 sm:pb-16 pt-4 sm:pt-6 text-center flex flex-col items-center gap-4 sm:gap-6 animate-fade-up">
        <div className="inline-flex items-center gap-2 text-[#F2CA50] text-xs font-bold uppercase tracking-[0.14em]">
          <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Unisex Salon</span>
          <span aria-hidden="true" className="text-[#99907C]">
            ·
          </span>
          <span>For Men &amp; Women</span>
        </div>

        <h1 className="font-['Cormorant'] font-semibold italic text-[#E5E2E1] text-[clamp(2.35rem,5vw,4rem)] leading-[1.08] tracking-[-0.01em] text-balance">
          Look Good... <span className="text-[#F2CA50]">Feel Great...</span>
        </h1>

        <p className="font-['Lato'] text-base leading-[1.65] text-[#D0C5AF] max-w-3xl text-pretty">
          Experience Luxury. Experience Confidence. Precision haircuts, signature
          grooming, luminous hair color, and bespoke bridal artistry crafted in a
          calm, refined sanctuary.
        </p>

        <div className="w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
          <a
            href="#booking"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-[#D4AF37] text-[#241A00] font-['Lato'] text-sm font-bold uppercase tracking-[0.06em] transition-colors duration-200 hover:bg-[#F2CA50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book Your Appointment</span>
          </a>

          <a
            href="#services"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm border border-[#F2CA50] text-[#F2CA50] bg-[#1C1B1B]/80 font-['Lato'] text-sm font-bold uppercase tracking-[0.06em] transition-colors duration-200 hover:bg-[#F2CA50]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] whitespace-nowrap"
          >
            <span>Explore Our Services</span>
            <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
