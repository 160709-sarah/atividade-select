import express from "express"
const app = express()
app.use(express.json())

const usuarios = []

app.get('/usuario', (req, res) => {
    res.json(usuarios)
})

app.post('/usuario', (req, res) => { 
    const {nome, idade} = req.body
    console.log(nome, idade)
    res.send("Você está na págona principal usando post")
    usuarios.push({nome, idade})
})

app.listen(3333, () => {
    console.log("Servidor rodando na porta http://localhost:3333")
} )