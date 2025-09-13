// ebillingController.js
const express = require('express');
const router = express.Router();
const EbillingService = require('./EbillingService');

// Route pour créer une facture Ebilling
router.post('/ebilling', async (req, res) => {
  console.log('Requête Ebilling reçue:', req.body);
  try {
    const billData = req.body;
    const result = await EbillingService.createBill(billData);
    if (result.error) {
      console.error('Erreur Ebilling:', result.error);
      return res.status(400).json({ error: result.error });
    }
    res.status(201).json(result);
  } catch (err) {
    console.error('Exception Ebilling:', err);
    res.status(500).json({ error: err.message || 'Erreur serveur Ebilling' });
  }
});

// Route pour recevoir les notifications Ebilling
router.post('/ebilling/notification', async (req, res) => {
  console.log('Notification Ebilling reçue:', req.body);
  // Ici tu peux ajouter le traitement de la notification (mise à jour BDD, logs, etc.)...
  res.status(200).json({ success: true });
});

module.exports = router;
