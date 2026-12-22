import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, formatDzd, RESTAURANT } from '../config/restaurant';
import { CartItem, DeliveryFormState } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

const INITIAL_FORM: DeliveryFormState = {
  name: '',
  phone: '',
  address: '',
  note: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [form, setForm] = useState<DeliveryFormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const total = items.reduce((sum, entry) => sum + entry.item.priceDzd * entry.quantity, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError('Veuillez renseigner votre nom, téléphone et adresse de livraison.');
      return;
    }

    setError('');

    const lines = items.map(
      ({ item, quantity }) =>
        `• ${quantity}x ${item.name} — ${formatDzd(item.priceDzd * quantity)}`
    );

    const message = [
      `Bonjour ${RESTAURANT.name},`,
      `Je souhaite passer une commande en livraison :`,
      '',
      ...lines,
      '',
      `Total estimé : ${formatDzd(total)}`,
      '—',
      `Nom : ${form.name.trim()}`,
      `Téléphone : ${form.phone.trim()}`,
      `Adresse : ${form.address.trim()}`,
      form.note.trim() ? `Note : ${form.note.trim()}` : null,
      '',
      'Merci de me confirmer la prise en charge.',
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    onClearCart();
    setForm(INITIAL_FORM);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-olive-deep/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Votre panier"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-cream text-cream-ink h-full flex flex-col border-l border-gold/35"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gold/30 flex items-center justify-between bg-cream-soft">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-gold-dark stroke-[1.8]" />
                <h2 className="font-serif text-2xl text-olive font-medium">
                  Votre Commande
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le panier"
                className="p-2 border border-gold/35 text-olive hover:bg-olive hover:text-cream transition-colors"
              >
                <X className="w-4 h-4 stroke-[1.8]" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-14 h-14 border border-gold/40 flex items-center justify-center text-gold-dark mb-5">
                    <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <p className="font-serif text-2xl text-olive">Votre panier est vide</p>
                  <p className="mt-2 text-xs text-cream-muted max-w-[240px] leading-relaxed">
                    Parcourez notre carte et sélectionnez vos plats signatures pour commander en
                    livraison.
                  </p>
                  <a
                    href="#carte"
                    onClick={onClose}
                    className="mt-6 px-7 py-3 bg-olive text-cream text-xs uppercase tracking-refined hover:bg-gold hover:text-olive transition-colors"
                  >
                    Découvrir la carte
                  </a>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Added Dishes List */}
                  <ul className="divide-y divide-gold/25">
                    {items.map(({ item, quantity }) => (
                      <li key={item.id} className="py-4 first:pt-0 flex gap-4">
                        <div className="w-16 h-16 shrink-0 overflow-hidden border border-gold/30 bg-olive-deep">
                          <img
                            src={item.image}
                            alt={item.name}
                            className={`w-full h-full ${
                              item.imageClassName ?? 'object-cover object-center'
                            }`}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-lg text-olive leading-tight font-medium">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Retirer ${item.name}`}
                              className="text-cream-muted hover:text-olive transition-colors p-0.5"
                            >
                              <Trash2 className="w-3.5 h-3.5 stroke-[1.8]" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-gold/40 bg-cream-soft">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                aria-label="Diminuer la quantité"
                                className="px-2.5 py-1 text-olive hover:bg-gold/20 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 text-xs font-semibold text-olive">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label="Augmenter la quantité"
                                className="px-2.5 py-1 text-olive hover:bg-gold/20 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-serif text-lg text-gold-dark font-semibold">
                              {formatDzd(item.priceDzd * quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Delivery Form */}
                  <form id="cart-checkout-form" onSubmit={handleSubmit} className="pt-4 border-t border-gold/30 space-y-4">
                    <h3 className="font-serif text-xl text-olive font-medium">
                      Informations de livraison
                    </h3>

                    <div>
                      <label htmlFor="delivery-name" className="block text-[11px] uppercase tracking-refined text-cream-muted mb-1.5">
                        Nom complet *
                      </label>
                      <input
                        id="delivery-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Ex. Amine Benali"
                        className="w-full px-3.5 py-2.5 text-sm bg-cream-soft border border-gold/35 text-olive placeholder:text-cream-muted/60 focus:outline-none focus:border-olive transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="delivery-phone" className="block text-[11px] uppercase tracking-refined text-cream-muted mb-1.5">
                        Téléphone *
                      </label>
                      <input
                        id="delivery-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        placeholder="Ex. 05 55 00 00 00"
                        className="w-full px-3.5 py-2.5 text-sm bg-cream-soft border border-gold/35 text-olive placeholder:text-cream-muted/60 focus:outline-none focus:border-olive transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="delivery-address" className="block text-[11px] uppercase tracking-refined text-cream-muted mb-1.5">
                        Adresse de livraison *
                      </label>
                      <input
                        id="delivery-address"
                        type="text"
                        required
                        value={form.address}
                        onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
                        placeholder="Quartier, rue, bâtiment..."
                        className="w-full px-3.5 py-2.5 text-sm bg-cream-soft border border-gold/35 text-olive placeholder:text-cream-muted/60 focus:outline-none focus:border-olive transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="delivery-note" className="block text-[11px] uppercase tracking-refined text-cream-muted mb-1.5">
                        Note (optionnelle)
                      </label>
                      <textarea
                        id="delivery-note"
                        rows={2}
                        value={form.note}
                        onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
                        placeholder="Cuisson souhaitée, allergies, digicode..."
                        className="w-full px-3.5 py-2.5 text-sm bg-cream-soft border border-gold/35 text-olive placeholder:text-cream-muted/60 focus:outline-none focus:border-olive transition-colors resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs text-olive bg-gold/20 border border-gold/50 px-3 py-2">
                        {error}
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Footer Total & WhatsApp CTA */}
            {items.length > 0 && (
              <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-gold/35 bg-cream-soft space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-editorial text-cream-muted">
                    Total
                  </span>
                  <span className="font-serif text-3xl text-olive font-semibold">
                    {formatDzd(total)}
                  </span>
                </div>

                <button
                  type="submit"
                  form="cart-checkout-form"
                  className="w-full py-4 bg-olive hover:bg-gold hover:text-olive text-cream text-xs uppercase tracking-editorial font-semibold transition-all duration-300 flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.8]" />
                  Commander via WhatsApp
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
