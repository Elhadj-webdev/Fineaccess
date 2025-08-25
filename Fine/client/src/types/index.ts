export interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  price: number;
  totalTickets: number;
  soldTickets: number;
  image: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  isAdmin: boolean;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  purchaseDate: string;
  qrCode: string;
  status: 'valid' | 'used' | 'cancelled';
  quantity: number;
  totalPrice: number;
}

export interface CartItem {
  eventId: string;
  quantity: number;
  price: number;
}