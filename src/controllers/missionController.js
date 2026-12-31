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

async function getMission(req,res){
 try{
   const rows = await missionModel.getMissions();
   return res.status(200).json(rows)

 }  catch(err){
    return res.status(500).json({message:"error no servidor!!"})
 }

}

async function getMissionById(req,res) {
    try{
        const {id} = req.params
        const row = await missionModel.getMissionsById(id)

        if(!row){
            return res.status(404).json({message:"Not found"})
        }
        res.status(200).json(row)

    }catch(error){
        return res.status(500).json({message:"erro no servidor"})
    }
    
  

    
}

async function updateMission(req, res) {
    try {
        const id = Number(req.params.id)

        const {
            name,
            crew,
            spacecraft,
            destination,
            status,
            duration
        } = req.body

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID inválido"
            })
        }

        if (
            ![name, crew, spacecraft, destination, status]
                .every(valor =>
                    typeof valor === 'string' && valor.trim()
                ) ||
            !Number.isInteger(duration) ||
            duration < 0
        ) {
            return res.status(400).json({
                message: "Dados inválidos"
            })
        }

        const mission = await missionModel.getMissionsById(id)

        if (!mission) {
            return res.status(404).json({
                message: "Missão não encontrada"
            })
        }

        const changes = await missionModel.updateMission(id, {
            name,
            crew,
            spacecraft,
            destination,
            status,
            duration
        })

        if (changes === 0) {
            return res.status(404).json({
                message: "Missão não encontrada"
            })
        }

        const atualizada = await missionModel.getMissionsById(id)

        return res.status(200).json(atualizada)

    } catch (error) {
        return res.status(500).json({
            message: "Erro interno no servidor"
        })
    }
}

async function deleteMission(req, res) {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID inválido"
            })
        }

        const deleted = await missionModel.deleteMission(id)

        if (!deleted) {
            return res.status(404).json({
                message: "Missão não encontrada"
            })
        }

        return res.status(200).json({
            message: "Missão excluída com sucesso"
        })

    } catch (error) {
        return res.status(500).json({
            message: "Erro interno no servidor"
        })
    }
}

module.exports = { createMission, getMission,getMissionById ,updateMission,deleteMission};