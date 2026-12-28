const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./missions.db', (err) => {
  if(err){
    console.error("erro na conexão", err.message);
  }else{
    console.log("banco conectado!");
    
  }
})

db.run(`CREATE TABLE IF NOT EXISTS missions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  crew TEXT NOT NULL,
  spacecraft TEXT NOT NULL,
  destination TEXT NOT NULL,
  status TEXT NOT NULL,
  duration INTEGER NOT NULL)`, (err) => {
    if(err){
      console.error("erro ao criar tabela ", err.message);
    }else{
      console.log("Tabela missions inicializada!");
      
    }
  })

module.exports = db;