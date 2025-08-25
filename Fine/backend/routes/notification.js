const express = require('express');
const router = express.Router();

// 📧 Route pour envoyer l'email de confirmation
router.post('/notify-purchase', async (req, res) => {
  const { to, orderId, total, date, items } = req.body;

  try {
    // Ici tu peux intégrer nodemailer ou un service externe
    console.log(`Envoi de l'email à ${to} pour la commande ${orderId}`);

    // Simule une réponse OK
    res.status(200).json({ message: 'Email envoyé avec succès' });
  } catch (error) {
    console.error('Erreur envoi email :', error);
    res.status(500).json({ error: 'Échec de l’envoi de l’email' });
  }
});

module.exports = router;
