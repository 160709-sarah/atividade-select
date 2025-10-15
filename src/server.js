import express from "express"
import { Database } from "./database.js"
const app = express()
app.use(express.json())

const database = new Database()

app.get('/usuario', (req, res) => {
    res.json(database.select("usuario"))
})

app.post('/usuario', (req, res) => {
    const { nome, idade, email } = req.body
    if (nome, idade, email) {
        database.insert("usuario", { nome, idade, email })
        return res.status(201).send("Usuário Criado")
    } else{
        return res.send("dados invalidos")
    }

    res.send("erro ao criar usuario" )
})


app.listen(3333, () => {
    console.log("Servidor rodando na porta http://localhost:3333")
} )