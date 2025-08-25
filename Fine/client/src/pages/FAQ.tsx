import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';

const FAQ: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqItems = [
    {
      category: 'Achat de billets',
      questions: [
        {
          question: 'Comment acheter des billets ?',
          answer: 'Pour acheter des billets, parcourez nos événements, sélectionnez celui qui vous intéresse, choisissez le nombre de billets souhaité et procédez au paiement sécurisé. Vous recevrez vos billets par email immédiatement après l\'achat.'
        },
        {
          question: 'Quels moyens de paiement acceptez-vous ?',
          answer: 'Nous acceptons les cartes de crédit (Visa, MasterCard, American Express), PayPal et les virements bancaires. Tous les paiements sont sécurisés par cryptage SSL.'
        },
        {
          question: 'Puis-je acheter plusieurs billets à la fois ?',
          answer: 'Oui, vous pouvez acheter jusqu\'à 10 billets par commande selon la disponibilité de l\'événement.'
        }
      ]
    },
    {
      category: 'Billets électroniques',
      questions: [
        {
          question: 'Comment recevoir mes billets ?',
          answer: 'Après votre achat, vous recevez immédiatement un email avec vos billets électroniques au format PDF et des codes QR. Vous pouvez également les télécharger depuis votre espace personnel.'
        },
        {
          question: 'Que faire si je n\'ai pas reçu mes billets ?',
          answer: 'Vérifiez d\'abord votre dossier spam. Si vous ne trouvez toujours pas vos billets, connectez-vous à votre compte ou contactez notre support à support@billeterie.com.'
        },
        {
          question: 'Puis-je présenter mes billets sur mon téléphone ?',
          answer: 'Oui, vous pouvez présenter vos billets directement sur votre smartphone. Assurez-vous que l\'écran soit suffisamment lumineux et que la batterie ne soit pas vide.'
        }
      ]
    },
    {
      category: 'Annulations et remboursements',
      questions: [
        {
          question: 'Puis-je annuler ma commande ?',
          answer: 'Oui, vous pouvez annuler votre commande jusqu\'à 48 heures avant l\'événement. Des frais de traitement de 5€ s\'appliquent. Contactez notre service client pour procéder à l\'annulation.'
        },
        {
          question: 'Que se passe-t-il si un événement est annulé ?',
          answer: 'Si un événement est annulé par l\'organisateur, vous serez remboursé intégralement dans les 5 à 10 jours ouvrables. Vous recevrez un email de confirmation du remboursement.'
        },
        {
          question: 'Puis-je échanger mes billets ?',
          answer: 'L\'échange de billets est possible selon la disponibilité et la politique de l\'événement. Contactez notre service client pour vérifier les possibilités d\'échange.'
        }
      ]
    },
    {
      category: 'Accès aux événements',
      questions: [
        {
          question: 'Quand arriver à l\'événement ?',
          answer: 'Nous recommandons d\'arriver 30 minutes avant le début de l\'événement pour éviter les files d\'attente. Les portes ouvrent généralement 30 à 60 minutes avant le spectacle.'
        },
        {
          question: 'Dois-je imprimer mes billets ?',
          answer: 'Non, il n\'est pas nécessaire d\'imprimer vos billets. Vous pouvez les présenter directement sur votre smartphone ou les imprimer selon votre préférence.'
        },
        {
          question: 'Que dois-je apporter le jour J ?',
          answer: 'Apportez votre billet (papier ou électronique) et une pièce d\'identité. Certains événements peuvent avoir des restrictions spécifiques mentionnées dans l\'email de confirmation.'
        }
      ]
    },
    {
      category: 'Compte utilisateur',
      questions: [
        {
          question: 'Dois-je créer un compte pour acheter ?',
          answer: 'Oui, la création d\'un compte est nécessaire pour acheter des billets. Cela vous permet de suivre vos commandes et de recevoir des informations importantes sur vos événements.'
        },
        {
          question: 'Comment modifier mes informations personnelles ?',
          answer: 'Connectez-vous à votre compte, accédez à la section "Mon Compte" et cliquez sur "Modifier" pour mettre à jour vos informations personnelles.'
        },
        {
          question: 'J\'ai oublié mon mot de passe ?',
          answer: 'Cliquez sur "Mot de passe oublié" sur la page de connexion et suivez les instructions pour réinitialiser votre mot de passe.'
        }
      ]
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const filteredItems = faqItems.map(category => ({
    ...category,
    questions: category.questions.filter(
      item => 
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Questions Fréquentes
          </h1>
          <p className="text-xl text-gray-600">
            Trouvez rapidement les réponses à vos questions
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher dans la FAQ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* FAQ Content */}
        <div className="space-y-8">
          {filteredItems.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-lg shadow-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">{category.category}</h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {category.questions.map((item, itemIndex) => {
                  const globalIndex = categoryIndex * 100 + itemIndex;
                  const isOpen = openItems.includes(globalIndex);
                  
                  return (
                    <div key={itemIndex}>
                      <button
                        onClick={() => toggleItem(globalIndex)}
                        className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                      >
                        <span className="font-medium text-gray-900">{item.question}</span>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              Aucune question trouvée pour votre recherche.
            </p>
          </div>
        )}

        {/* Contact Section */}
        <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Vous ne trouvez pas la réponse à votre question ?
          </h2>
          <p className="text-gray-600 mb-6">
            Notre équipe support est là pour vous aider
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Nous contacter
            </a>
            <a
              href="mailto:support@billeterie.com"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg border border-blue-600 hover:bg-blue-50 transition-colors"
            >
              support@billeterie.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;