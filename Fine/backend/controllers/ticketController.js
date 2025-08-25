const Ticket = require('../models/Ticket');
const Event = require('../models/Event');
const { v4: uuidv4 } = require('uuid'); // pour générer un QR code unique

// 🎟️ Créer un ticket après achat
exports.createTicket = async (req, res) => {
  try {
    const { userId, eventId } = req.body;

    // Vérifie que l'événement existe
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Événement introuvable' });

    // Génère un code unique
    const qrCode = uuidv4();

    const ticket = new Ticket({
      userId,
      eventId,
      qrCode
    });

    await ticket.save();

    res.status(201).json({ message: 'Ticket créé avec succès', ticket });
  } catch (err) {
    console.error('Erreur création ticket :', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// 👤 Récupérer tous les tickets d’un utilisateur
exports.getUserTickets = async (req, res) => {
  try {
    const { userId } = req.params;

    const tickets = await Ticket.find({ userId }).populate('eventId');

    const formatted = tickets.map(ticket => ({
      _id: ticket._id,
      qrCode: ticket.qrCode,
      status: ticket.status,
      createdAt: ticket.createdAt,
      event: {
        title: ticket.eventId.title,
        date: ticket.eventId.date,
        time: ticket.eventId.time,
        location: ticket.eventId.location,
        image: `${req.protocol}://${req.get('host')}/uploads/${ticket.eventId.image}`
      }
    }));

    res.status(200).json(formatted);
  } catch (err) {
    console.error('Erreur récupération tickets :', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// ✅ Valider un ticket via QR code
exports.validateTicket = async (req, res) => {
  try {
    const { qrCode } = req.body;

    const ticket = await Ticket.findOne({ qrCode });

    if (!ticket) return res.status(404).json({ message: 'Ticket invalide' });
    if (ticket.status !== 'valide') return res.status(400).json({ message: 'Ticket déjà utilisé ou annulé' });

    ticket.status = 'utilisé';
    await ticket.save();

    res.status(200).json({ message: 'Ticket validé', ticket });
  } catch (err) {
    console.error('Erreur validation ticket :', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
