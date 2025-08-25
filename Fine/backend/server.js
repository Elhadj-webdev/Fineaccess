require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const eventRoutes = require('./routes/eventRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const notificationRoutes = require('./routes/notification');
const ticketRoutes = require('./routes/ticketRoutes');


// Connexion MongoDB
connectDB();

app.use(express.json());
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // accès aux images
app.use(express.urlencoded({ extended: true }));


// Routes
app.use('/api', authRoutes);
app.use('/api', eventRoutes);
app.use('/api', notificationRoutes);
app.use('/api', ticketRoutes);
app.use('/api/tickets', ticketRoutes);










// // UPDATE EVENT
// app.put('/api/events/:id', upload.single('image'), (req, res) => {
//   const { title, date, time, location, description, price, category, totalTickets } = req.body;

//   let image = null;
//   if (req.file) {
//     image = `/uploads/${req.file.filename}`;
//   }

//   const availableTickets = totalTickets;
//   const query = `
//     UPDATE events 
//     SET title=?, date=?, time=?, location=?, description=?, price=?, image=COALESCE(?, image), category=?, totalTickets=?, availableTickets=?
//     WHERE id=?
//   `;
//   const values = [
//     title, date, time, location, description, price, image, category, totalTickets, availableTickets, req.params.id
//   ];

//   db.query(query, values, (err) => {
//     if (err) {
//       console.error('Erreur update événement :', err);
//       return res.status(500).json({ error: 'Erreur modification' });
//     }

//     res.status(200).json({
//       id: req.params.id,
//       title, date, time, location, description, price, category, totalTickets, availableTickets, image
//     });
//   });
// });

// // DELETE EVENT
// app.delete('/api/events/:id', (req, res) => {
//   db.query('DELETE FROM events WHERE id = ?', [req.params.id], (err) => {
//     if (err) {
//       console.error('Erreur suppression événement :', err);
//       return res.status(500).json({ error: 'Erreur suppression' });
//     }
//     res.sendStatus(204);
//   });
// });





app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
