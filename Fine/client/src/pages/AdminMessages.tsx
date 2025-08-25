import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';  // ✅ corrigé le chemin relatif
import { Message } from '../types';
import { Mail, User, MessageCircle, Trash, Reply } from 'lucide-react';

const AdminMessages: React.FC = () => {
  const { user, fetchMessages } = useAuth();  // ✅ utilise fetchMessages du context
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    const data = await fetchMessages();
    setMessages(data);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Supprimer ce message ?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/messages/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erreur suppression');

      setMessages(messages.filter(msg => msg.id !== id));
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la suppression');
    }
  };

  if (!user?.isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl text-red-500">Accès refusé. Réservé aux administrateurs.</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Messages reçus</h1>

      <div className="grid gap-4">
        {messages.map((msg) => (
          <div key={msg.id} className="bg-white p-4 rounded shadow space-y-2">
            <div className="flex items-center space-x-2 text-gray-700">
              <User className="h-4 w-4" />
              <span className="font-semibold">{msg.name}</span>
              <Mail className="h-4 w-4 ml-4" />
              <span>{msg.email}</span>
            </div>

            <div className="text-gray-600">
              <span className="font-semibold">Sujet :</span> {msg.subject}
            </div>

            <div className="text-gray-800">
              <MessageCircle className="inline h-4 w-4 mr-1" />
              {msg.message}
            </div>

            <div className="flex space-x-3 pt-2">
              <a
                href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm"
              >
                <Reply className="h-4 w-4 mr-1" /> Répondre
              </a>

              <button
                onClick={() => handleDelete(msg.id)}
                className="inline-flex items-center text-red-600 hover:text-red-800 text-sm"
              >
                <Trash className="h-4 w-4 mr-1" /> Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      {messages.length === 0 && (
        <p className="text-gray-500 mt-4">Aucun message pour le moment.</p>
      )}
    </div>
  );
};

export default AdminMessages;
