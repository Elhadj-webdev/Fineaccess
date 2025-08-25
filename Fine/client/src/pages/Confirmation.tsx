import { useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Mail } from 'lucide-react';

const Confirmation = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const orderDetails = location.state?.orderDetails;

  useEffect(() => {
    const controller = new AbortController();

    if (!orderDetails || !user?.email || !Array.isArray(orderDetails.items)) {
      console.warn('Détails de commande invalides, redirection...');
      navigate('/events');
      return;
    }

    // 📧 Envoi de l’email de confirmation
    fetch('http://localhost:5000/api/notify-purchase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: user.email,
        orderId: orderDetails.orderId,
        total: orderDetails.total,
        date: orderDetails.purchaseDate,
        items: orderDetails.items
      }),
      signal: controller.signal
    })
      .then(res => {
        if (!res.ok) throw new Error('Erreur serveur');
        console.log('Email de confirmation envoyé ✅');
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error('Erreur envoi email ❌', err);
        }
      });

    // 🎟️ Création des tickets
    orderDetails.items.forEach(item => {
      if (!item.eventId) return;

      fetch('http://localhost:5000/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user._id,
          eventId: item.eventId
        }),
        signal: controller.signal
      })
        .then(res => res.json())
        .then(data => console.log('Ticket enregistré ✅', data))
        .catch(err => {
          if (err.name !== 'AbortError') {
            console.error('Erreur création ticket ❌', err);
          }
        });
    });

    return () => controller.abort();
  }, [orderDetails, user, navigate]);

  if (!orderDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-4">
          <h2 className="text-xl font-bold text-red-600">Aucune commande trouvée</h2>
          <button
            onClick={() => navigate('/events')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Retour aux événements
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg space-y-6 max-w-md w-full">
        <h2 className="text-xl font-bold text-gray-900">Merci pour votre achat !</h2>
        <p className="text-gray-700">
          Votre commande <strong>#{orderDetails.orderId}</strong> a été confirmée.
        </p>

        {/* Bouton pour télécharger les billets */}
        <a
          href={`http://localhost:5000/api/tickets/download/${orderDetails.orderId}`}
          download
          className="block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Télécharger mes billets
        </a>

        {/* Bouton pour voir les billets dans le compte */}
        <button
          onClick={() => navigate('/account')}
          className="w-full flex items-center justify-center space-x-2 bg-gray-600 text-white px-6 py-3 rounded hover:bg-gray-700"
        >
          <Mail className="h-5 w-5" />
          <span>Voir mes billets</span>
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
