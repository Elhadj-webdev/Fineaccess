import React from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Ticket className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Fine access</span>
            </div>
            <p className="text-gray-400">
              Votre plateforme de confiance pour acheter des billets d'événements en ligne.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-white transition-colors">
                Accueil
              </Link>
              <Link to="/events" className="block text-gray-400 hover:text-white transition-colors">
                Événements
              </Link>
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors">
                À propos
              </Link>
              <Link to="/contact" className="block text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Légal</h3>
            <div className="space-y-2">
              <Link to="/faq" className="block text-gray-400 hover:text-white transition-colors">
                FAQ
              </Link>
              <Link to="/terms" className="block text-gray-400 hover:text-white transition-colors">
                Conditions d'utilisation
              </Link>
              <Link to="/privacy" className="block text-gray-400 hover:text-white transition-colors">
                Politique de confidentialité
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>fineaccessguinea@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+224 626 19 96 05</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Labé, Guinée</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Fine access. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;