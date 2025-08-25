const express = require('express');
const router = express.Router();
const {
  createTicket,
  getUserTickets,
  validateTicket
} = require('../controllers/ticketController');

router.post('/', createTicket); // création après achat
router.get('/user/:userId', getUserTickets); // tickets d’un utilisateur
router.post('/validate', validateTicket); // validation QR

module.exports = router;
