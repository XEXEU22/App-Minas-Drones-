export type Screen = 
  | 'home' 
  | 'store'
  | 'videos'
  | 'video-player'
  | 'product-details' 
  | 'cart' 
  | 'order-success'
  | 'notifications'
  | 'service-selection' 
  | 'booking-date' 
  | 'booking-summary' 
  | 'booking-confirmation' 
  | 'profile' 
  | 'my-bookings' 
  | 'order-details' 
  | 'generate-quote' 
  | 'view-quote';

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  date: string;
  duration: string;
  location: string;
  category: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  specs: {
    flightTime: string;
    resolution: string;
    maxRange: string;
    weight: string;
    sensor: string;
    storage: string;
    maxSpeed: string;
  };
  reviews: number;
  rating: number;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  basePrice: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Booking {
  id: string;
  service: Service;
  date: string;
  time: string;
  location: string;
  status: 'Confirmado' | 'Em Progresso' | 'Concluído';
  costs: {
    base: number;
    travel: number;
    processing: number;
  };
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  status: 'Entregue' | 'Em Trânsito' | 'Saiu para Entrega' | 'Pedido Realizado';
  address: string;
  paymentMethod: string;
  subtotal: number;
  discount: number;
}
