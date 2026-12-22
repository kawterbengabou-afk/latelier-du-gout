import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { formatDzd } from '../config/restaurant';
import { MenuCategory, MenuItem } from '../types';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('plats');
  const [recentlyAdded, setRecentlyAdded] = useState<Record<string, boolean>>({});

  const visibleItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setRecentlyAdded((prev) => ({ ...prev, [item.id]: true }));
    window.setTimeout(() => {
      setRecentlyAdded((prev) => ({ ...prev, [item.id]: false }));
    }, 1100);
  };

  return (
    <section
      id="carte"
      className="relative bg-olive-surface text-cream py-16 sm:py-24 lg:py-32 subtle-grain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-xs uppercase tracking-editorial text-gold">
              La Carte
            </span>
            <span className="h-px w-10 bg-gold/60" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.75rem] font-normal text-cream leading-[1.1] sm:leading-[1.08]">
            Créations de <span className="italic text-gold">la Maison</span>
          </h2>

          <p className="mt-4 sm:mt-5 text-[13.5px] sm:text-base text-cream/75 font-light leading-relaxed">
            Découvrez notre sélection gastronomique préparée à la commande. Ajoutez vos plats
            favoris pour une livraison élégante via WhatsApp.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 sm:mt-14 -mx-4 px-4 sm:mx-0 sm:px-0 flex items-center justify-start sm:justify-center gap-2 sm:gap-3 overflow-x-auto pb-2 no-scrollbar"
          role="tablist"
          aria-label="Catégories de la carte"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-4 sm:px-7 py-2.5 sm:py-3 text-[11px] sm:text-xs uppercase tracking-refined whitespace-nowrap transition-colors duration-300 border shrink-0 ${
                  isActive
                    ? 'text-olive border-gold font-semibold'
                    : 'text-cream/80 border-gold/25 hover:border-gold/60 hover:text-cream bg-olive/35'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-gold -z-0"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Hairline Divider */}
        <div className="my-10 h-px bg-gold/20" />

        {/* Dishes Grid */}
        <div className="min-h-[420px] sm:min-h-[540px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10"
            >
              {visibleItems.map((item) => {
                const isAdded = Boolean(recentlyAdded[item.id]);
                return (
                  <article
                    key={item.id}
                    className="group grid grid-cols-1 sm:grid-cols-12 border border-gold/25 bg-olive/70 hover:border-gold/55 transition-colors duration-500 overflow-hidden"
                  >
                    {/* Dish Image */}
                    <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[250px] overflow-hidden bg-olive-deep">
                      <div className="w-full h-full transition-transform duration-700 group-hover:scale-105 will-change-transform">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full ${
                            item.imageClassName ?? 'object-cover object-center'
                          }`}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-olive-deep/55 via-transparent to-transparent pointer-events-none" />
                      {item.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-olive/90 border border-gold/45 text-[10px] uppercase tracking-refined text-gold">
                          {item.badge}
                        </span>
                      )}
                    </div>

                  {/* Dish Content */}
                  <div className="sm:col-span-7 p-5 sm:p-7 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif text-xl sm:text-2xl text-cream leading-snug font-medium">
                          {item.name}
                        </h3>
                      </div>

                      <p className="mt-2.5 sm:mt-3 text-xs sm:text-[13px] text-cream/70 leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-gold/20 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase tracking-refined text-cream/50">
                          Prix
                        </span>
                        <span className="font-serif text-xl sm:text-2xl text-gold font-medium tracking-wide whitespace-nowrap">
                          {formatDzd(item.priceDzd)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        className={`inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2.5 text-[11px] uppercase tracking-refined font-semibold border transition-all duration-300 shrink-0 ${
                          isAdded
                            ? 'bg-cream text-olive border-cream'
                            : 'bg-transparent text-gold border-gold/60 hover:bg-gold hover:text-olive'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                            Ajouté
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 stroke-[2]" />
                            Ajouter
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtle Note */}
        <p className="mt-12 text-center text-xs text-cream/55 font-light tracking-wide">
          Tous nos prix sont exprimés en Dinars Algériens (DZD). Frais de livraison confirmés lors de
          la validation sur WhatsApp.
        </p>
      </div>
    </section>
  );
}
