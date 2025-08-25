const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  location: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image: { type: String },
  category: { type: String },
  totalTickets: { type: Number, required: true },
  availableTickets: { type: Number, default: 0 },
  soldTickets: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
