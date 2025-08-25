import React from 'react';
import { Scale, Shield, FileText } from 'lucide-react';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Conditions Générales d'Utilisation
          </h1>
          <p className="text-xl text-gray-600">
            Dernière mise à jour : 15 janvier 2025
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Conditions Légales</h3>
              <p className="text-sm text-gray-600">Droits et obligations des utilisateurs</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Protection des Données</h3>
              <p className="text-sm text-gray-600">Sécurité et confidentialité</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Utilisation du Service</h3>
              <p className="text-sm text-gray-600">Règles d'utilisation de la plateforme</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 prose max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Objet</h2>
          <p className="text-gray-700 mb-6">
            Les présentes conditions générales d'utilisation (CGU) régissent l'accès et l'utilisation du site web Billeterie Online, 
            exploité par la société Billeterie Online SAS. En accédant à notre site et en utilisant nos services, vous acceptez 
            d'être lié par ces conditions.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Définitions</h2>
          <ul className="list-disc pl-6 text-gray-700 mb-6">
            <li><strong>Site</strong> : Le site web Billeterie Online accessible à l'adresse www.billeterie.com</li>
            <li><strong>Utilisateur</strong> : Toute personne physique ou morale utilisant le site</li>
            <li><strong>Billet</strong> : Titre d'accès à un événement culturel ou sportif</li>
            <li><strong>Organisateur</strong> : Personne physique ou morale organisant l'événement</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Accès aux services</h2>
          <p className="text-gray-700 mb-4">
            L'accès aux services de Billeterie Online est gratuit. Cependant, l'achat de billets nécessite la création d'un compte 
            utilisateur et le paiement du prix des billets sélectionnés.
          </p>
          <p className="text-gray-700 mb-6">
            Nous nous réservons le droit de suspendre ou d'interrompre l'accès à tout ou partie du site à tout moment et sans préavis, 
            notamment pour des raisons de maintenance, de sécurité ou de force majeure.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Création de compte</h2>
          <p className="text-gray-700 mb-4">
            Pour acheter des billets, vous devez créer un compte en fournissant des informations exactes et complètes. Vous êtes 
            responsable de la confidentialité de vos identifiants de connexion et de toutes les activités qui se déroulent sous votre compte.
          </p>
          <p className="text-gray-700 mb-6">
            Vous vous engagez à nous informer immédiatement de toute utilisation non autorisée de votre compte ou de toute violation 
            de sécurité.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Commandes et paiement</h2>
          <p className="text-gray-700 mb-4">
            Les commandes sont confirmées par email après validation du paiement. Les billets sont disponibles immédiatement après 
            le paiement sous forme électronique (PDF et codes QR).
          </p>
          <p className="text-gray-700 mb-4">
            Les prix affichés sont exprimés en euros, toutes taxes comprises. Nous acceptons les principales cartes de crédit et PayPal.
          </p>
          <p className="text-gray-700 mb-6">
            En cas de problème de paiement, nous nous réservons le droit d'annuler la commande et d'en informer l'utilisateur.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Annulation et remboursement</h2>
          <p className="text-gray-700 mb-4">
            Les billets peuvent être annulés jusqu'à 48 heures avant l'événement. Des frais de traitement de 5€ s'appliquent à 
            toute annulation.
          </p>
          <p className="text-gray-700 mb-4">
            En cas d'annulation de l'événement par l'organisateur, le remboursement intégral est effectué dans les 5 à 10 jours ouvrables.
          </p>
          <p className="text-gray-700 mb-6">
            Aucun remboursement ne sera accordé pour les no-shows (non-présentation à l'événement).
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Protection des données personnelles</h2>
          <p className="text-gray-700 mb-4">
            Nous collectons et traitons vos données personnelles conformément à notre politique de confidentialité et au Règlement 
            Général sur la Protection des Données (RGPD).
          </p>
          <p className="text-gray-700 mb-6">
            Vos données sont utilisées uniquement pour le traitement de vos commandes, la communication relative à vos événements 
            et l'amélioration de nos services.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Propriété intellectuelle</h2>
          <p className="text-gray-700 mb-4">
            Tous les contenus présents sur le site (textes, images, logos, graphiques) sont protégés par les droits d'auteur et 
            appartiennent à Billeterie Online ou à ses partenaires.
          </p>
          <p className="text-gray-700 mb-6">
            Toute reproduction, représentation ou exploitation non autorisée de ces contenus est interdite et peut donner lieu à 
            des poursuites judiciaires.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Responsabilité</h2>
          <p className="text-gray-700 mb-4">
            Billeterie Online s'efforce de fournir des informations exactes et à jour, mais ne peut garantir l'exactitude, la 
            complétude ou l'actualité des informations diffusées sur le site.
          </p>
          <p className="text-gray-700 mb-6">
            Notre responsabilité ne peut être engagée en cas de dysfonctionnement, d'indisponibilité temporaire ou de problèmes 
            techniques liés à l'utilisation du site.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">10. Modification des CGU</h2>
          <p className="text-gray-700 mb-4">
            Nous nous réservons le droit de modifier les présentes CGU à tout moment. Les modifications entrent en vigueur dès 
            leur publication sur le site.
          </p>
          <p className="text-gray-700 mb-6">
            Il est de votre responsabilité de consulter régulièrement les CGU pour prendre connaissance des éventuelles modifications.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">11. Droit applicable et juridiction</h2>
          <p className="text-gray-700 mb-4">
            Les présentes CGU sont régies par le droit français. En cas de litige, les tribunaux français seront seuls compétents.
          </p>
          <p className="text-gray-700 mb-6">
            Avant toute action judiciaire, nous encourageons la résolution amiable des différends par voie de médiation.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">12. Contact</h2>
          <p className="text-gray-700">
            Pour toute question relative aux présentes CGU, vous pouvez nous contacter à l'adresse : 
            <a href="mailto:legal@billeterie.com" className="text-blue-600 hover:underline ml-1">legal@billeterie.com</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;