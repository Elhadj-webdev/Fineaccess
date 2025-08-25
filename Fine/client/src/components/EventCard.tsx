import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users } from 'lucide-react';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'concert':
        return 'bg-purple-100 text-purple-800';
      case 'theatre':
        return 'bg-red-100 text-red-800';
      case 'humour':
        return 'bg-yellow-100 text-yellow-800';
      case 'sport':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'concert':
        return 'Concert';
      case 'theatre':
        return 'Théâtre';
      case 'humour':
        return 'Humour';
      case 'sport':
        return 'Sport';
      default:
        return 'Autre';
    }
  };

  const availableTickets = (event.totalTickets || 0) - (event.soldTickets || 0);
  const isSoldOut = availableTickets <= 0;
  const isPopular = availableTickets > 0 && availableTickets <= 10;

  // ✅ Construction intelligente du chemin d’image
  const getImageUrl = (image: string) => {
    if (!image) return ''; // évite le crash si image est vide

    const baseURL = 'http://localhost:5000';
    if (image.startsWith('http')) return image;
    if (image.startsWith('/uploads')) return `${baseURL}${image}`;
    return `${baseURL}/uploads/${image}`;
  };

  return (
    <Link to={`/event/${event._id}`}>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transform transition duration-300">
        <div className="relative">
          <img
            src={getImageUrl(event.image)}
            alt={event.title}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(event.category)}`}>
              {getCategoryLabel(event.category)}
            </span>
          </div>

          {isSoldOut && (
            <div className="absolute top-4 right-4 bg-red-600 text-white px-2 py-1 text-sm font-medium rounded">
              Complet
            </div>
          )}

          {isPopular && (
            <div className="absolute bottom-4 right-4 bg-yellow-500 text-white px-2 py-1 text-xs font-medium rounded">
              🔥 Populaire
            </div>
          )}
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
          <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>

          <div className="space-y-2 mb-4">
            <div className="flex items-center text-gray-600">
              <Calendar className="h-4 w-4 mr-2" />
              <span className="text-sm">{formatDate(event.date)} à {event.time}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="h-4 w-4 mr-2" />
              <span className="text-sm">{event.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Users className="h-4 w-4 mr-2" />
              <span className="text-sm">{availableTickets} places disponibles</span>
            </div>
          </div>

          <div className="text-2xl font-bold text-blue-600">
            {Number(event.price).toLocaleString('fr-GN', {
              style: 'currency',
              currency: 'GNF'
            })}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
