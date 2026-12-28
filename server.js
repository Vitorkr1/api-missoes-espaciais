const express = require("express");
const app = express()
require('./src/database/db')

app.use(express.json())

app.get('/', (req,res) => {
  res.status(200).json({message:"api funcionando!"})
})

app.listen(3000, () => {
  console.log("servidor rodando em http://localhost:3000");
  
})