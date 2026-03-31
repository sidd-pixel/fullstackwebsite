import express from 'express';

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send("hello world")
})

app.get('/api/jokes', (req, res) => {
    const jokes = [
        { id: 1, title: "joke1", content: "joke1" },
        { id: 2, title: "joke2", content: "joke2" },
        { id: 3, title: "joke3", content: "joke3" }
    ]
    res.send(jokes)
})

app.listen(PORT, () => {
    console.log(`serve at http://localhost:${PORT}`)
})