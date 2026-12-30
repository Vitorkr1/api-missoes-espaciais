const express = require('express');
const router = express.Router();

const missionController = require('../controllers/missionController');

router.post('/', missionController.createMission);
router.get('/', missionController.getMission);
router.get('/:id',missionController.getMissionById);
router.put('/:id', missionController.updateMission)

module.exports = router;