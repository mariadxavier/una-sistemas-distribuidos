const express = require('express');

const app = express();

app.use(express.json({ limit: '200mb' }));

function countWords(text) {
    const words = text.split(/\s+/);
    const count = {};
    for (const word of words) {
        count[word] = (count[word] || 0) + 1;
    }
    return count;
}

app.post('/process', (req, res) => {
    const result = countWords(req.body.chunk);
    res.json(result);
});

app.listen(3003, () => {
    console.log('Worker 3 rodando na porta 3003');
});