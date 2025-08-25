const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent
} = require('../controllers/eventController');

router.post('/events', upload.single('image'), createEvent);

// 🔄 Rendu cohérent avec le frontend
router.get('/events', getEvents);
router.get('/events/:id', getEventById);
router.put('/events/:id', upload.single('image'), updateEvent);

// 🛠️ Correction du chemin DELETE
router.delete('/events/:id', deleteEvent);

module.exports = router;
