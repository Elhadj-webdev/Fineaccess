import React, { useEffect, useState } from 'react';
import { User, Mail, Phone, Calendar, Edit2, Save, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';

interface TicketData {
  _id: string;
  event: {
    title: string;
    date: string;
    time: string;
    location: string;
  };
  quantity: number;
  totalPrice: number;
  purchaseDate: string;
  status: 'valid' | 'used' | 'cancelled';
  qrCode?: string;
}

const Account: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);
  const [tickets, setTickets] = useState<TicketData[]>([]);

  useEffect(() => {
    if (user && user._id && !user.isAdmin) {
      fetch(`http://localhost:5000/api/tickets/user/${user._id}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setTickets(data);
          } else {
            console.error('Format inattendu des billets:', data);
            setTickets([]);
          }
        })
        .catch(err => console.error('Erreur récupération billets:', err));
    }
  }, [user]);

  const handleSave = () => {
    // Appel API pour sauvegarder les modifications utilisateur
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  if (!user) return <div>Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Mon Compte</h1>

        {user.isAdmin ? (
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h2 className="text-xl font-semibold mb-4">Bienvenue, Admin</h2>
            <p className="mb-6 text-gray-600">Vous avez accès au tableau de bord d'administration.</p>
            <Link to="/admin" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
              Accéder au Dashboard Admin
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profil utilisateur */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Mes informations</h2>
                {!isEditing ? (
                  <button onClick={() => setIsEditing(true)} className="text-blue-600">
                    <Edit2 size={18} />
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button onClick={handleSave} className="text-green-600"><Save size={18} /></button>
                    <button onClick={handleCancel} className="text-red-600"><X size={18} /></button>
                  </div>
                )}
              </div>

              <div className="space-y-4 text-gray-700">
                <div className="flex items-center space-x-3">
                  <User size={18} />
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedUser?.firstName || ''}
                      onChange={(e) => setEditedUser(prev => prev ? { ...prev, firstName: e.target.value } : null)}
                      className="border rounded px-2 py-1 w-full"
                      placeholder="Prénom"
                    />
                  ) : (
                    <span>{user.firstName}</span>
                  )}
                </div>
                <div className="flex items-center space-x-3">
                  <User size={18} />
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedUser?.lastName || ''}
                      onChange={(e) => setEditedUser(prev => prev ? { ...prev, lastName: e.target.value } : null)}
                      className="border rounded px-2 py-1 w-full"
                      placeholder="Nom"
                    />
                  ) : (
                    <span>{user.lastName}</span>
                  )}
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} />
                  {isEditing ? (
                    <input
                      type="email"
                      value={editedUser?.email || ''}
                      onChange={(e) => setEditedUser(prev => prev ? { ...prev, email: e.target.value } : null)}
                      className="border rounded px-2 py-1 w-full"
                      placeholder="Email"
                    />
                  ) : (
                    <span>{user.email}</span>
                  )}
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={18} />
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedUser?.phone || ''}
                      onChange={(e) => setEditedUser(prev => prev ? { ...prev, phone: e.target.value } : null)}
                      className="border rounded px-2 py-1 w-full"
                      placeholder="Téléphone"
                    />
                  ) : (
                    <span>{user.phone || 'Non renseigné'}</span>
                  )}
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar size={18} />
                  <span>Membre depuis Janvier 2025</span>
                </div>
              </div>
            </div>

            {/* Billets */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Mes Billets</h2>
              {tickets.length === 0 ? (
                <p className="text-gray-500">Aucun billet acheté pour l’instant.</p>
              ) : (
                <div className="space-y-4">
                  {tickets.map(ticket => (
                    <div key={ticket._id} className="border p-4 rounded hover:shadow-md transition-shadow space-y-2">
                      <h3 className="font-semibold text-lg">{ticket.event.title}</h3>
                      <p className="text-sm text-gray-600">
                        📅 {new Date(ticket.event.date).toLocaleDateString('fr-FR')} à {ticket.event.time}
                      </p>
                      <p className="text-sm text-gray-600">📍 {ticket.event.location}</p>
                      <p className="text-sm text-gray-600">🎫 {ticket.quantity} billet(s) - {ticket.totalPrice} GNF</p>
                      <p className="text-xs text-gray-400">Acheté le {new Date(ticket.purchaseDate).toLocaleDateString('fr-FR')}</p>

                      {/* QR Code */}
                      {ticket.qrCode ? (
                        <img
                          src={ticket.qrCode}
                          alt="QR Code"
                          className="h-24 w-24 object-contain border rounded"
                        />
                      ) : (
                        <QRCodeCanvas value={ticket._id} size={100} />
                      )}

                      {/* Bouton de téléchargement */}
                      <a
                        href={`http://localhost:5000/api/tickets/download/${ticket._id}`}
                        download
                        className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                      >
                        Télécharger mon billet
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Account;
