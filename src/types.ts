export type MenuCategory = 'entrees' | 'plats' | 'desserts' | 'boissons';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceDzd: number;
  image: string;
  imageClassName?: string;
  badge?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface DeliveryFormState {
  name: string;
  phone: string;
  address: string;
  note: string;
}

export interface ReservationFormState {
  name: string;
  phone: string;
  guests: string;
  dateTime: string;
  specialRequest: string;
}
