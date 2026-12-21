/**
 * Coordonnées officielles de L'Atelier du Goût.
 * Remplacez WHATSAPP_NUMBER par le numéro réel au format international sans "+".
 */
export const RESTAURANT = {
  name: 'L’Atelier du Goût',
  tagline: 'Haute Gastronomie & Art de Vivre',
  city: 'Oran, Algérie',
  address: 'Boulevard de la Soummam, Centre-Ville, Oran',
  phoneDisplay: '+213 XX XX XX XX',
  whatsappNumber: '213XXXXXXXXX',
  hours: [
    { label: 'Mardi — Jeudi', value: '12h30 – 15h30 · 19h00 – 23h30' },
    { label: 'Vendredi — Samedi', value: '13h00 – 16h00 · 19h00 – 00h00' },
    { label: 'Dimanche', value: '12h30 – 22h30' },
    { label: 'Lundi', value: 'Fermeture hebdomadaire' },
  ],
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  images: {
    logo: '/images/logo.jpg.jpeg',
    heroDesktop: '/images/hero-desktop.jpg.jpg',
    heroMobile: '/images/hero-mobile.jpg.jpg',
  },
};

export function formatDzd(amount: number): string {
  return `${new Intl.NumberFormat('fr-DZ', {
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\u202f|\u00a0/g, ' ')} DZD`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
