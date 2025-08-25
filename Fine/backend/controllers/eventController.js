const Event = require('../models/Event');

// ✅ Ajouter un événement
exports.createEvent = async (req, res) => {
  const { title, date, time, location, description, price, category, totalTickets } = req.body;

  if (!title || !date || !time || !location || !price || !totalTickets) {
    return res.status(400).json({ message: 'Champs obligatoires manquants.' });
  }

  try {
    const image = req.file ? req.file.filename : null;

    const newEvent = new Event({
      title,
      date,
      time,
      location,
      description,
      price,
      category,
      image,
      totalTickets,
      availableTickets: totalTickets,
      soldTickets: 0
    });

    const savedEvent = await newEvent.save();

    // 🔁 Ajout du chemin complet pour image
    res.status(201).json({ ...savedEvent._doc, image: image ? `/uploads/${image}` : null });

  } catch (err) {
    console.error('Erreur création événement :', err);
    res.status(500).json({ message: "Erreur lors de l'ajout de l’événement." });
  }
};

// ✅ Obtenir tous les événements
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    const baseUrl = `${req.protocol}://${req.get('host')}`;

    // 🔁 Ajouter le chemin complet à chaque image
    const formatted = events.map(ev => ({
      ...ev._doc,
     image: ev.image ? `${baseUrl}/uploads/${ev.image}` : null 
       }));

    res.status(200).json(formatted);
  } catch (err) {
    console.error('Erreur récupération événements :', err);
    res.status(500).json({ message: "Erreur lors de la récupération des événements." });
  }
};

// ✅ Récupérer un événement par ID
exports.getEventById = async (req, res) => {
  try {
    const eventId = req.params.id;

    if (!eventId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'ID invalide' });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ error: 'Événement non trouvé' });
    }

    res.status(200).json({
      ...event._doc,
      image: event.image ? `/uploads/${event.image}` : null
    });

  } catch (error) {
    console.error('Erreur récupération événement :', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// ✅ Modifier un événement
exports.updateEvent = async (req, res) => {
  const { title, date, time, location, description, price, category, totalTickets } = req.body;

  try {
    const updatedData = {
      title,
      date,
      time,
      location,
      description,
      price,
      category,
      totalTickets,
      availableTickets: totalTickets,
    };

    if (req.file) {
      updatedData.image = req.file.filename;
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      { $set: updatedData },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({ error: 'Événement non trouvé' });
    }

    res.status(200).json({
      ...updatedEvent._doc,
      image: updatedEvent.image ? `/uploads/${updatedEvent.image}` : null
    });

  } catch (err) {
    console.error('Erreur mise à jour événement :', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// ✅ Supprimer un événement
exports.deleteEvent = async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);

    if (!deletedEvent) {
      return res.status(404).json({ error: "Événement non trouvé" });
    }

    res.status(200).json({ message: "Événement supprimé avec succès" });

  } catch (err) {
    console.error("Erreur suppression événement :", err);
    res.status(500).json({ error: "Erreur lors de la suppression" });
  }
};
