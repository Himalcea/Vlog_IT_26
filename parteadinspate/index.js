import express from "express"

const app = express()
const PORT = 6769

app.use(express.json())

app.get('/banana', async (req, res) => {
    console.log("Hello world")

    console.log(req.body)

    res.send('see you on the other side')
})

app.listen(PORT, () => {
    console.log("Hellow from the other side")
})
