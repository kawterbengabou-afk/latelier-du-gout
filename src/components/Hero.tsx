import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { RESTAURANT } from '../config/restaurant';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Signature scroll-linked animations (GPU-composited only, zero backdrop-blur)
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.85], [0.22, 0.92]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.55], [0, -72]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      id="accueil"
      ref={containerRef}
      className="relative h-[145vh] sm:h-[165vh] md:h-[175vh] bg-olive"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Photo with Scroll-Linked Zoom */}
        <motion.div
          style={{ scale: imageScale }}
          className="absolute inset-0 will-change-transform origin-center"
        >
          <picture className="block w-full h-full">
            <source media="(min-width: 768px)" srcSet={RESTAURANT.images.heroDesktop} />
            <img
              src={RESTAURANT.images.heroMobile}
              alt={`${RESTAURANT.name} — Ambiance gastronomique`}
              className="w-full h-full object-cover object-center"
            />
          </picture>
        </motion.div>

        {/* Base vignette for crisp legibility at scroll start */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(24,34,25,0.68) 0%, rgba(30,42,31,0.28) 42%, rgba(24,34,25,0.82) 100%)',
          }}
        />

        {/* Progressive Hardware-Accelerated Deep Olive Gradient Overlay */}
        <motion.div
          style={{
            opacity: overlayOpacity,
            background:
              'linear-gradient(180deg, rgba(30,42,31,0.92) 0%, rgba(30,42,31,0.96) 55%, #1E2A1F 100%)',
          }}
          className="absolute inset-0 pointer-events-none will-change-[opacity]"
        />

        {/* Subtle Inner Gold Frame */}
        <div className="absolute inset-3 sm:inset-8 lg:inset-10 border border-gold/20 pointer-events-none" />

        {/* Foreground Content */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-10 h-full max-w-5xl mx-auto px-5 sm:px-6 flex flex-col items-center justify-center text-center pt-16 pb-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-2.5 sm:gap-4 mb-4 sm:mb-6"
          >
            <span className="h-px w-5 sm:w-12 bg-gold/70 shrink-0" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-editorial text-gold">
              Maison Gastronomique · Oran
            </span>
            <span className="h-px w-5 sm:w-12 bg-gold/70 shrink-0" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[5.5rem] font-normal tracking-[0.02em] sm:tracking-[0.03em] text-cream leading-[1.05] sm:leading-[1.03]"
          >
            {RESTAURANT.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 sm:mt-6 max-w-xs sm:max-w-xl text-[13px] sm:text-base font-light text-cream/85 leading-relaxed tracking-wide"
          >
            Une cuisine d’auteur où la précision du geste rencontre la noblesse des produits de
            saison, dans un écrin feutré au cœur d’Oran.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full max-w-xs sm:max-w-none sm:w-auto"
          >
            <a
              href="#reservation"
              className="w-full sm:w-auto px-6 sm:px-9 py-3.5 sm:py-4 bg-gold hover:bg-gold-light text-olive text-xs uppercase tracking-editorial font-semibold transition-all duration-300"
            >
              Réserver une table
            </a>
            <a
              href="#carte"
              className="w-full sm:w-auto px-6 sm:px-9 py-3.5 sm:py-4 border border-cream/60 hover:border-gold hover:text-gold text-cream text-xs uppercase tracking-editorial font-medium transition-all duration-300 bg-olive/25 backdrop-blur-sm"
            >
              Voir la carte
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/70 pointer-events-none"
        >
          <span className="text-[10px] uppercase tracking-editorial">Découvrir</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-gold stroke-[1.5]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
