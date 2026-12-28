const missionModel = require('../models/missionModel');

function createMission(req, res) {
    const mission = req.body;

    const { name, crew, spacecraft, destination, status, duration } = mission;

    if (!name || !crew || !spacecraft || !destination || !status ||
        !Number.isInteger(duration) || duration <= 0) {
        return res.status(400).json({
            message: 'Preencha todos os campos corretamente'
        });
    }

    missionModel.createMission(mission, (err, id) => {
        if (err) {
            return res.status(500).json({
                message: 'Erro ao criar missão'
            });
        }

        return res.status(201).json({
            message: 'Missão criada com sucesso!',
            id
        });
    });
}

module.exports = { createMission };