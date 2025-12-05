const express = require('express');
const router = express.Router();
const controller = require('../controllers/inventoryController');

router.get('/inventory', controller.getAll);
router.get('/inventory/:id', controller.getOne);
router.post('/inventory', controller.create);
// Route de test pour la fonction pluck
router.get('/names', controller.getNames);

module.exports = router;
