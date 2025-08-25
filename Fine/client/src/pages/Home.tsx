import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Zap } from 'lucide-react';
import EventCard from '../components/EventCard';
import { Event } from '../types';

const Home: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then(res => res.json())
      .then(data => {
        console.log('Data reçue :', data);
        if (Array.isArray(data)) {
          // ✅ Ajout du prefix de l'URL d'image pour chaque événement
          const updatedEvents = data.map((event: Event) => ({
            ...event,
            image: `http://localhost:5000/uploads/${event.image}`
          }));
          setEvents(updatedEvents);
        } else {
          console.error('La réponse des événements n\'est pas un tableau :', data);
        }
      })
      .catch(err => console.error('Erreur lors de la récupération des événements :', err));
  }, []);

  const featuredEvents = events.slice(0, 3);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Vos billets d'événements en un clic
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Découvrez les meilleurs concerts, théâtres et spectacles. Achat sécurisé et codes QR instantanés.
          </p>
          <Link
            to="/events"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
          >
            Voir tous les événements
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pourquoi choisir Fine Access ?
          </h2>
          <p className="text-xl text-gray-600">
            Une expérience d'achat simple, sécurisée et moderne
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Feature icon={<Zap className="h-8 w-8 text-blue-600" />} title="Achat instantané" description="Recevez vos billets immédiatement après l'achat avec des codes QR prêts à l'emploi." />
          <Feature icon={<Shield className="h-8 w-8 text-green-600" />} title="Paiement sécurisé" description="Vos données sont protégées avec les dernières technologies de sécurité." />
          <Feature icon={<Star className="h-8 w-8 text-purple-600" />} title="Événements premium" description="Accédez aux meilleurs événements avec une sélection soigneusement choisie." />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Événements à la une
            </h2>
            <p className="text-xl text-gray-600">
              Ne manquez pas ces événements exceptionnels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map(event => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/events"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center"
            >
              Voir tous les événements
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const Feature: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="text-center">
    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-gray-200">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default Home;
