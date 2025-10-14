import express from "express"
const app = express()

app.get('/', (req, res) => {
    res.send("Você está na págona principal")
})


app.listen(3333, () => {
    console.log("Servidor rodando na porta http://localhost:3333")
} )