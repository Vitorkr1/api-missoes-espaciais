const express = require('express');
const router = express.Router();

const missionController = require('../controllers/missionController');

router.post('/', missionController.createMission);

module.exports = router;