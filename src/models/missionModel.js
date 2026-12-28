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

module.exports = { createMission };
