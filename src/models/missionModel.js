const db = require('../database/db')

function createMission(mission,callback) {
  const {name, crew, spacecraft, destination, status, duration } = mission

   const sql = `
        INSERT INTO missions
        (name, crew, spacecraft, destination, status, duration)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    const params = [name, crew, spacecraft, destination, status, duration];

    db.run(sql, params, function (err) {
        if (err) {
            return callback(err);
        }

        callback(null, this.lastID);
    });
}

function getMissions(){
    return new Promise((resolve, reject) => {
        db.all(`SELECT * FROM missions`, (err,rows) => {
            if(err){
                return reject(err)
            }
            resolve(rows)
        })
    })    
}

function getMissionsById(id){
    return new Promise((resolve,reject) => {
        const sql =("SELECT * FROM missions WHERE id = ?")

        const params = [id]

        db.get(sql,params, function (err,row) {
            if(err){
                return reject(err)
            }
            resolve(row)

        })
        })
}
function updateMission(id, dados) {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE missions
            SET name = ?, crew = ?, spacecraft = ?,
                destination = ?, status = ?, duration = ?
            WHERE id = ?
        `

        const params = [
            dados.name,
            dados.crew,
            dados.spacecraft,
            dados.destination,
            dados.status,
            dados.duration,
            id
        ]

        db.run(sql, params, function (err) {
            if (err) {
                return reject(err)
            }

            resolve(this.changes)
        })
    })
}

function deleteMission(id) {
    return new Promise((resolve, reject) => {
        const sql = "DELETE FROM missions WHERE id = ?"

        db.run(sql, [id], function (err) {
            if (err) {
                return reject(err)
            }

            resolve(this.changes)
        })
    })
}

module.exports = { createMission , getMissions, getMissionsById, updateMission, deleteMission};
