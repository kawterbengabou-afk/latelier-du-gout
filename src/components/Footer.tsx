import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT } from '../config/restaurant';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-olive-deep text-cream border-t border-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#accueil" className="inline-flex items-center gap-3.5 group">
              <div className="h-12 w-12 rounded-full overflow-hidden border border-gold/45 bg-olive shrink-0">
                <img
                  src={RESTAURANT.images.logo}
                  alt={`Logo ${RESTAURANT.name}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <span className="block font-serif text-2xl text-cream tracking-wide">
                  {RESTAURANT.name}
                </span>
                <span className="block text-[10px] uppercase tracking-editorial text-gold">
                  Oran · Algérie
                </span>
              </div>
            </a>
            <p className="mt-5 text-xs text-cream/65 leading-relaxed font-light max-w-xs">
              Haute gastronomie, produits de saison et art de vivre dans une atmosphère intimiste
              au cœur d’Oran.
            </p>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xs uppercase tracking-editorial text-gold mb-5">Horaires</h3>
            <ul className="space-y-2.5 text-xs text-cream/75 font-light">
              {RESTAURANT.hours.map((h) => (
                <li key={h.label}>
                  <span className="block text-cream/90">{h.label}</span>
                  <span className="text-cream/60">{h.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-editorial text-gold mb-5">Contact</h3>
            <div className="space-y-3 text-xs text-cream/75 font-light">
              <p>{RESTAURANT.address}</p>
              <a
                href={buildWhatsAppUrl(`Bonjour ${RESTAURANT.name}, je souhaite vous contacter.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cream hover:text-gold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-gold" />
                {RESTAURANT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Navigation & Socials */}
          <div>
            <h3 className="text-xs uppercase tracking-editorial text-gold mb-5">Suivez-nous</h3>
            <div className="flex items-center gap-3 mb-6">
              <a
                href={RESTAURANT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 border border-gold/30 flex items-center justify-center text-cream/80 hover:border-gold hover:text-gold transition-colors"
              >
                <Instagram className="w-4 h-4 stroke-[1.6]" />
              </a>
              <a
                href={RESTAURANT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 border border-gold/30 flex items-center justify-center text-cream/80 hover:border-gold hover:text-gold transition-colors"
              >
                <Facebook className="w-4 h-4 stroke-[1.6]" />
              </a>
              <a
                href={buildWhatsAppUrl(`Bonjour ${RESTAURANT.name} !`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 border border-gold/30 flex items-center justify-center text-cream/80 hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.6]" />
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] uppercase tracking-refined text-cream/60">
              <li>
                <a href="#accueil" className="hover:text-gold transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#histoire" className="hover:text-gold transition-colors">
                  Histoire
                </a>
              </li>
              <li>
                <a href="#carte" className="hover:text-gold transition-colors">
                  Carte
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-gold transition-colors">
                  Réserver
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-gold/15 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left text-[11px] text-cream/50 tracking-wider">
          <p>© {year} {RESTAURANT.name}. Tous droits réservés.</p>
          <p>{RESTAURANT.city}</p>
        </div>
      </div>
    </footer>
  );
}
