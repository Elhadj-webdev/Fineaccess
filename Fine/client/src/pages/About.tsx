import React from 'react';
import { Users, Award, Shield, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            À propos de Fine access
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nous sommes passionnés par l'expérience culturelle et nous nous efforçons de rendre l'accès aux événements simple, sécurisé et accessible à tous.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Notre Mission</h2>
          <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto">
            Démocratiser l'accès à la culture en proposant une plateforme moderne et intuitive pour l'achat de billets d'événements. Nous croyons que chacun devrait pouvoir découvrir et profiter des meilleurs spectacles, concerts et événements culturels sans contrainte technique.
          </p>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Communauté</h3>
            <p className="text-gray-600">
              Nous créons des liens entre les artistes et leur public, favorisant les échanges culturels.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Excellence</h3>
            <p className="text-gray-600">
              Nous sélectionnons avec soin les meilleurs événements pour offrir une expérience de qualité.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Sécurité</h3>
            <p className="text-gray-600">
              Vos données personnelles et vos paiements sont protégés par les meilleures technologies.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Passion</h3>
            <p className="text-gray-600">
              Notre équipe est animée par l'amour de la culture et des spectacles vivants.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Notre Équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Abdoul Ghadiri Dialo</h3>
              <p className="text-gray-600 mb-2">Fondateur & CEO</p>
              <p className="text-sm text-gray-500">
                Passionnée de théâtre et d'innovation technologique, Abdoul Ghadiri Diallo a créé Fine access pour révolutionner l'accès à la culture.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-blue-600 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Souleymane Bah</h3>
              <p className="text-gray-600 mb-2">Directeur Technique</p>
              <p className="text-sm text-gray-500">
                Expert en développement web et sécurité, Souleymane assure la fiabilité et la performance de notre plateforme.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Mariame Ben Barry</h3>
              <p className="text-gray-600 mb-2">Responsable Partenariats</p>
              <p className="text-sm text-gray-500">
                Ben développe nos relations avec les salles de spectacle et les artistes pour enrichir notre offre culturelle.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Fine access en Chiffres</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-blue-100">Billets vendus</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Événements organisés</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Partenaires</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5,000+</div>
              <div className="text-blue-100">Clients satisfaits</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;