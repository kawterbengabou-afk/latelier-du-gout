import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT } from '../config/restaurant';
import { ReservationFormState } from '../types';

const INITIAL_RESERVATION: ReservationFormState = {
  name: '',
  phone: '',
  guests: '2 personnes',
  dateTime: '',
  specialRequest: '',
};

const GUEST_OPTIONS = [
  '1 personne',
  '2 personnes',
  '3 personnes',
  '4 personnes',
  '5 personnes',
  '6 personnes',
  '8 personnes',
  '10+ personnes (Salon privé)',
];

export function ReservationSection() {
  const [form, setForm] = useState<ReservationFormState>(INITIAL_RESERVATION);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formattedDate = form.dateTime
      ? new Date(form.dateTime).toLocaleString('fr-FR', {
          dateStyle: 'full',
          timeStyle: 'short',
        })
      : 'À convenir';

    const message = [
      `Bonjour ${RESTAURANT.name},`,
      `Je souhaite réserver une table :`,
      '',
      `• Nom : ${form.name.trim()}`,
      `• Téléphone : ${form.phone.trim()}`,
      `• Nombre de personnes : ${form.guests}`,
      `• Date & Heure : ${formattedDate}`,
      form.specialRequest.trim()
        ? `• Demande spéciale : ${form.specialRequest.trim()}`
        : null,
      '',
      'Merci de me confirmer la disponibilité.',
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="reservation"
      className="relative bg-olive text-cream py-16 sm:py-24 lg:py-32 border-t border-gold/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Editorial Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-gold/70" />
              <span className="text-xs uppercase tracking-editorial text-gold">
                Réservation
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-normal text-cream leading-[1.1] sm:leading-[1.08]">
              Réserver votre <span className="italic text-gold">table</span>
            </h2>

            <p className="mt-4 sm:mt-6 text-[13.5px] sm:text-base text-cream/75 font-light leading-relaxed">
              Offrez-vous une parenthèse hors du temps. Complétez votre demande ci-contre : notre
              équipe vous confirme immédiatement votre table par WhatsApp.
            </p>

            <div className="my-8 sm:my-10 h-px bg-gold/25" />

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/35 flex items-center justify-center shrink-0 text-gold">
                  <MapPin className="w-4 h-4 stroke-[1.6]" />
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-refined text-gold mb-1">
                    Adresse
                  </span>
                  <p className="text-cream/85 font-light">{RESTAURANT.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/35 flex items-center justify-center shrink-0 text-gold">
                  <Phone className="w-4 h-4 stroke-[1.6]" />
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-refined text-gold mb-1">
                    Téléphone &amp; WhatsApp
                  </span>
                  <a
                    href={buildWhatsAppUrl(`Bonjour ${RESTAURANT.name}, je souhaite un renseignement.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream/85 hover:text-gold transition-colors font-light"
                  >
                    {RESTAURANT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/35 flex items-center justify-center shrink-0 text-gold">
                  <Clock className="w-4 h-4 stroke-[1.6]" />
                </div>
                <div className="w-full">
                  <span className="block text-[11px] uppercase tracking-refined text-gold mb-1.5">
                    Horaires d’ouverture
                  </span>
                  <ul className="space-y-1.5 text-xs text-cream/75 font-light">
                    {RESTAURANT.hours.map((row) => (
                      <li key={row.label} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-gold/10 pb-1.5">
                        <span>{row.label}</span>
                        <span className="text-cream/90">{row.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="border border-gold/30 bg-olive-surface/80 p-5 sm:p-10 lg:p-12 space-y-5 sm:space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-[11px] uppercase tracking-refined text-gold mb-2"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Votre nom"
                    className="w-full px-4 py-3 text-sm bg-olive/70 border border-gold/25 text-cream placeholder:text-cream/35 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-[11px] uppercase tracking-refined text-gold mb-2"
                  >
                    Téléphone *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="Ex. 05 55 00 00 00"
                    className="w-full px-4 py-3 text-sm bg-olive/70 border border-gold/25 text-cream placeholder:text-cream/35 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-[11px] uppercase tracking-refined text-gold mb-2"
                  >
                    Nombre de personnes *
                  </label>
                  <select
                    id="res-guests"
                    value={form.guests}
                    onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
                    className="w-full px-4 py-3 text-sm bg-olive/70 border border-gold/25 text-cream focus:outline-none focus:border-gold transition-colors"
                  >
                    {GUEST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-olive text-cream">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-datetime"
                    className="block text-[11px] uppercase tracking-refined text-gold mb-2"
                  >
                    Date &amp; Heure *
                  </label>
                  <input
                    id="res-datetime"
                    type="datetime-local"
                    required
                    value={form.dateTime}
                    onChange={(e) => setForm((prev) => ({ ...prev, dateTime: e.target.value }))}
                    className="w-full min-w-0 px-4 py-3 text-sm bg-olive/70 border border-gold/25 text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-note"
                  className="block text-[11px] uppercase tracking-refined text-gold mb-2"
                >
                  Demande spéciale
                </label>
                <textarea
                  id="res-note"
                  rows={3}
                  value={form.specialRequest}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, specialRequest: e.target.value }))
                  }
                  placeholder="Anniversaire, table calme, préférences alimentaires..."
                  className="w-full px-4 py-3 text-sm bg-olive/70 border border-gold/25 text-cream placeholder:text-cream/35 focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gold hover:bg-gold-light text-olive text-xs uppercase tracking-editorial font-semibold transition-all duration-300 flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.9]" />
                Confirmer via WhatsApp
              </button>

              <p className="text-center text-[11px] text-cream/50 font-light">
                Votre demande ouvrira WhatsApp avec votre récapitulatif prêt à être envoyé.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
