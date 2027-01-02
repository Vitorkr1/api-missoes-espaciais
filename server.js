const express = require("express");
const app = express()

require('./src/database/db')
const missionRoutes = require('./src/routes/missionRouters');

app.use(express.json())
app.use(express.static("public"))

app.use('/missions', missionRoutes);

app.get('/health', (req,res) => {
  res.status(200).json({message:"api funcionando!"})
})

app.listen(3000, () => {
  console.log("servidor rodando em http://localhost:3000");
  
})