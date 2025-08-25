import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Event } from '../../types';

const AdminPanel: React.FC = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    price: '',
    imageFile: null as File | null,
    category: 'concert' as Event['category'],
    totalTickets: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error('Erreur chargement événements :', err));
  }, []);

  const resetForm = () => {
    setFormData({
      title: '',
      date: '',
      time: '',
      location: '',
      description: '',
      price: '',
      imageFile: null,
      category: 'concert',
      totalTickets: ''
    });
    setEditingEvent(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, imageFile: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formPayload = new FormData();
    formPayload.append('title', formData.title);
    formPayload.append('date', formData.date);
    formPayload.append('time', formData.time);
    formPayload.append('location', formData.location);
    formPayload.append('description', formData.description);
    formPayload.append('price', formData.price);
    formPayload.append('category', formData.category);
    formPayload.append('totalTickets', formData.totalTickets);
    if (formData.imageFile) {
      formPayload.append('image', formData.imageFile);
    }

    try {
      const url = editingEvent
        ? `http://localhost:5000/api/events/${editingEvent._id}`
        : 'http://localhost:5000/api/events';
      const method = editingEvent ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        body: formPayload
      });

      if (!res.ok) throw new Error('Erreur lors de la sauvegarde');
      const event = await res.json();

      if (editingEvent) {
        setEvents(events.map(ev => (ev._id === editingEvent._id ? event : ev)));
      } else {
          // Supprime tout doublon avant d'ajouter
         setEvents(prev => [...prev.filter(ev => ev._id !== event._id), event]);
      }

      resetForm();
      setShowForm(false);
    } catch (error) {
      alert(error);
    }
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      description: event.description,
      price: event.price.toString(),
      imageFile: null,
      category: event.category,
      totalTickets: event.totalTickets.toString()
    });
    setShowForm(true);
  };

  const handleDelete = async (_id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/events/${_id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erreur suppression');
      setEvents(events.filter(ev => ev._id !== _id));
    } catch (error) {
      alert(error);
    }
  };

  if (!user?.isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Accès refusé</h1>
          <p className="text-gray-600">Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Administration</h1>
          <button
            onClick={() => { resetForm(); setShowForm(true); }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Ajouter un événement</span>
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingEvent ? 'Modifier l\'événement' : 'Ajouter un événement'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-2 text-sm">
                <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="Titre" required className="w-full border p-1 rounded" />
                <input type="date" name="date" value={formData.date} onChange={handleInputChange} required className="w-full border p-1 rounded" />
                <input type="time" name="time" value={formData.time} onChange={handleInputChange} required className="w-full border p-1 rounded" />
                <input type="text" name="location" value={formData.location} onChange={handleInputChange} placeholder="Lieu" required className="w-full border p-1 rounded" />
                <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Description" required className="w-full border p-1 rounded"></textarea>
                <input type="number" name="price" value={formData.price} onChange={handleInputChange} placeholder="Prix" required className="w-full border p-1 rounded" />

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="w-full border p-1 rounded"
                >
                  <option value="concert">Concert</option>
                  <option value="theatre">Théâtre</option>
                  <option value="humour">Humour</option>
                  <option value="sport">Sport</option>
                  <option value="autre">Autre</option>
                </select>

                <input type="number" name="totalTickets" value={formData.totalTickets} onChange={handleInputChange} placeholder="Billets Total" required className="w-full border p-1 rounded" />
                <input type="file" name="image" onChange={handleImageChange} className="w-full border p-1 rounded" />

                <div className="flex justify-end space-x-2 mt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="bg-gray-300 px-3 py-1 rounded">Annuler</button>
                  <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">{editingEvent ? 'Modifier' : 'Ajouter'}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-2 py-2">Image</th>
                <th className="px-2 py-2">Titre</th>
                <th className="px-2 py-2">Date</th>
                <th className="px-2 py-2">Heure</th>
                <th className="px-2 py-2">Lieu</th>
                <th className="px-2 py-2">Description</th>
                <th className="px-2 py-2">Prix</th>
                <th className="px-2 py-2">Billets</th>
                <th className="px-2 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map(event => (
                <tr key={event._id} className="border-t">
                  <td className="p-2">
                    {event.image && (
                      <img src={`http://localhost:5000${event.image}`} alt={event.title} className="h-10 w-10 object-cover rounded" />
                    )}
                  </td>
                  <td className="p-2">{event.title}</td>
                  <td className="p-2">{event.date}</td>
                  <td className="p-2">{event.time}</td>
                  <td className="p-2">{event.location}</td>
                  <td className="p-2">{event.description}</td>
                  <td className="p-2">{Number(event.price).toLocaleString('fr-GN', { style: 'currency', currency: 'GNF' })}</td>
                  <td className="p-2">{event.totalTickets}</td>
                  <td className="p-2 space-x-1">
                    <button onClick={() => handleEdit(event)} className="text-blue-600 hover:text-blue-800"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(event._id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
