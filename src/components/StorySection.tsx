import { motion } from 'framer-motion';
import { Leaf, Sparkles, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT } from '../config/restaurant';

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: 'Produits Frais',
    description:
      'Sélection quotidienne de viandes nobles, produits de la mer et herbes aromatiques auprès de producteurs choisis.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Cuisine de Saison',
    description:
      'Une carte épurée qui évolue au fil des récoltes, mêlant maîtrise française et délicatesse méditerranéenne.',
  },
  {
    icon: Sparkles,
    title: 'Ambiance Feutrée',
    description:
      'Lumière tamisée, matières naturelles et service attentif pour des dîners confidentiels et mémorables.',
  },
];

export function StorySection() {
  return (
    <section
      id="histoire"
      className="relative bg-cream text-cream-ink py-16 sm:py-24 lg:py-32 overflow-hidden"
    >
      {/* Subtle architectural top rule */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Photo Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden border border-gold/35">
              <img
                src={RESTAURANT.images.heroMobile}
                alt={`Salle et ambiance de ${RESTAURANT.name}`}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-olive/45 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Offset decorative hairline frame */}
            <div className="hidden sm:block absolute -bottom-5 -right-5 w-full h-full border border-gold/30 -z-10 pointer-events-none" />

            {/* Subtle editorial caption */}
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-refined text-cream-muted">
              <span>{RESTAURANT.city}</span>
              <span>Art de la table</span>
            </div>
          </motion.div>

          {/* Storytelling Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs uppercase tracking-editorial text-gold-dark font-medium">
                Notre Histoire
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.6rem] font-normal text-olive leading-[1.1] sm:leading-[1.08]">
              L’exigence du goût,{' '}
              <span className="italic text-gold-dark">l’élégance</span> en héritage
            </h2>

            <p className="mt-5 sm:mt-7 text-[13.5px] sm:text-base text-cream-muted leading-[1.8] sm:leading-[1.85] font-light max-w-2xl">
              Pensé comme un atelier culinaire contemporain, <strong className="font-medium text-olive">L’Atelier du Goût</strong> célèbre
              le temps long, la justesse des cuissons et la pureté des saveurs. Chaque assiette est
              composée comme une œuvre éphémère, équilibrant textures, sauces réduites et produits
              d’exception.
            </p>

            <p className="mt-4 text-[13.5px] sm:text-base text-cream-muted leading-[1.8] sm:leading-[1.85] font-light max-w-2xl">
              Que ce soit pour un déjeuner d’affaires, un dîner en tête-à-tête ou une livraison
              raffinée à domicile, notre équipe cultive une hospitalité sincère et discrète.
            </p>

            {/* Thin gold divider */}
            <div className="my-8 sm:my-10 h-px bg-gold/30" />

            {/* 3 Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, delay: 0.1 * idx }}
                    className="group"
                  >
                    <div className="w-10 h-10 border border-gold/45 flex items-center justify-center mb-4 text-gold-dark group-hover:bg-olive group-hover:text-gold transition-colors duration-300">
                      <Icon className="w-4 h-4 stroke-[1.6]" />
                    </div>
                    <h3 className="font-serif text-xl text-olive font-medium tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-cream-muted font-light">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
