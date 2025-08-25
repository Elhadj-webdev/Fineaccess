import { Event, User, Ticket } from '../types';

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Concert Jazz Festival',
    date: '2025-02-15',
    time: '20:00',
    location: 'Salle Pleyel, Paris',
    description: 'Une soirée jazz exceptionnelle avec les plus grands artistes internationaux. Découvrez des sonorités uniques dans un cadre prestigieux.',
    price: 65,
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'concert',
    availableTickets: 45,
    totalTickets: 200
  },
  {
    id: '2',
    title: 'Roméo et Juliette',
    date: '2025-02-20',
    time: '19:30',
    location: 'Théâtre National, Lyon',
    description: 'La célèbre tragédie de Shakespeare dans une mise en scène moderne et captivante. Une expérience théâtrale inoubliable.',
    price: 42,
    image: 'https://images.pexels.com/photos/109669/pexels-photo-109669.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'theatre',
    availableTickets: 78,
    totalTickets: 150
  },
  {
    id: '3',
    title: 'Soirée Stand-Up Comedy',
    date: '2025-02-25',
    time: '21:00',
    location: 'Comedy Club, Marseille',
    description: 'Une soirée d\'humour avec les meilleurs comédiens français. Rires garantis dans une ambiance décontractée.',
    price: 28,
    image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'humour',
    availableTickets: 32,
    totalTickets: 80
  },
  {
    id: '4',
    title: 'Match de Football',
    date: '2025-03-01',
    time: '17:00',
    location: 'Stade Vélodrome, Marseille',
    description: 'Un match de championnat passionnant avec une ambiance électrique. Venez soutenir votre équipe favorite.',
    price: 35,
    image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'sport',
    availableTickets: 1200,
    totalTickets: 2000
  },
  {
    id: '5',
    title: 'Festival de Musique Électronique',
    date: '2025-03-05',
    time: '22:00',
    location: 'Palais des Sports, Nice',
    description: 'Une nuit électrisante avec les meilleurs DJs internationaux. Danse, lumières et sonorités exceptionnelles.',
    price: 55,
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'concert',
    availableTickets: 234,
    totalTickets: 500
  },
  {
    id: '6',
    title: 'Spectacle de Danse Contemporaine',
    date: '2025-03-10',
    time: '20:30',
    location: 'Opéra de Bordeaux',
    description: 'Une chorégraphie moderne qui repousse les limites de l\'art de la danse. Émotion et créativité au rendez-vous.',
    price: 48,
    image: 'https://images.pexels.com/photos/2061056/pexels-photo-2061056.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'autre',
    availableTickets: 67,
    totalTickets: 120
  }
];

export const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  firstName: 'Jean',
  lastName: 'Dupont',
  phone: '06 12 34 56 78',
  isAdmin: false
};

export const mockAdminUser: User = {
  id: 'admin',
  email: 'admin@billeterie.com',
  firstName: 'Admin',
  lastName: 'System',
  isAdmin: true
};

export const mockTickets: Ticket[] = [
  {
    id: '1',
    eventId: '1',
    userId: '1',
    purchaseDate: '2025-01-15',
    qrCode: 'QR123456789',
    status: 'valid',
    quantity: 2,
    totalPrice: 130
  }
];