import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT } from '../config/restaurant';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Bonjour ${RESTAURANT.name}, je souhaite réserver ou passer une commande.`
  );

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter L’Atelier du Goût sur WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.1, duration: 0.5 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-30 flex items-center gap-2.5 p-3 sm:px-4 sm:py-3.5 rounded-full bg-gold hover:bg-gold-light text-olive border border-olive/20 shadow-[0_10px_30px_rgba(0,0,0,0.32)] transition-colors"
    >
      <MessageCircle className="w-5 h-5 stroke-[1.9]" />
      <span className="hidden sm:inline text-[11px] uppercase tracking-refined font-semibold">
        WhatsApp
      </span>
    </motion.a>
  );
}
