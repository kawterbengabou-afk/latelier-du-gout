import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT } from '../config/restaurant';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#histoire', label: 'Notre Histoire' },
  { href: '#carte', label: 'La Carte' },
  { href: '#reservation', label: 'Réservation' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-olive/95 backdrop-blur-md border-b border-gold/25 py-3'
            : 'bg-olive/20 backdrop-blur-sm border-b border-gold/10 py-3.5 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Logo & Brand */}
          <a
            href="#accueil"
            className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 group focus:outline-none"
            aria-label={RESTAURANT.name}
          >
            <div className="relative h-9 w-9 sm:h-11 sm:w-11 rounded-full overflow-hidden border border-gold/40 bg-olive-deep shrink-0 transition-transform duration-500 group-hover:scale-105">
              <img
                src={RESTAURANT.images.logo}
                alt={`Logo ${RESTAURANT.name}`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-serif text-lg sm:text-2xl tracking-[0.04em] sm:tracking-[0.06em] text-cream font-medium truncate">
                {RESTAURANT.name}
              </span>
              <span className="text-[10px] uppercase tracking-editorial text-gold/90 mt-1 hidden sm:block">
                Oran · Gastronomie
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-refined text-cream/85 hover:text-gold transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Ouvrir le panier"
              className="relative flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-4 py-2 border border-gold/40 bg-olive-deep/40 hover:bg-gold hover:text-olive text-cream transition-all duration-300 group"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.6] text-gold group-hover:text-olive transition-colors" />
              <span className="hidden sm:inline text-xs uppercase tracking-refined font-medium">
                Panier
              </span>
              <AnimatePresence mode="wait">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gold text-olive text-[11px] font-semibold group-hover:bg-olive group-hover:text-cream transition-colors"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
              className="md:hidden p-2 border border-gold/30 text-cream hover:text-gold transition-colors"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 md:hidden bg-olive-deep/95 backdrop-blur-md flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-gold/25">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.05em] text-cream truncate">
                {RESTAURANT.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="p-2 border border-gold/30 text-cream hover:text-gold transition-colors"
              >
                <X className="w-5 h-5 stroke-[1.6]" />
              </button>
            </div>

            <nav className="flex flex-col items-center justify-center flex-1 gap-8 px-6">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index, duration: 0.4 }}
                  className="font-serif text-3xl text-cream hover:text-gold tracking-wide transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#reservation"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="mt-4 px-8 py-3.5 bg-gold text-olive text-xs uppercase tracking-editorial font-semibold"
              >
                Réserver une table
              </motion.a>
            </nav>

            <div className="px-6 py-6 border-t border-gold/20 text-center text-xs text-cream/65 tracking-wider">
              {RESTAURANT.city} · {RESTAURANT.phoneDisplay}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
