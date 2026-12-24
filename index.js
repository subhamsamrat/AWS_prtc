import express from 'express'

const app = express()
const PORT = process.env.PORT || 8000

app.get('/', (req, res) => {
    res.send('Hello from the server!')
})

app.get('/test', (req, res) => {
    res.json({ text: 'this is aws 1st project' })
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})