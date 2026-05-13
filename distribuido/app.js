const fs = require('fs');
const axios = require('axios');
const { performance } = require('perf_hooks');
const path = require('path');

const workers = [
    'http://localhost:3001/process',
    'http://localhost:3002/process',
    'http://localhost:3003/process'
];

const dir = path.join(__dirname, '..', 'dataset');
const entries = fs.readdirSync(dir, { withFileTypes: true });

function splitText(text, parts) {
    const size = Math.ceil(text.length / parts);
    const chunks = [];
    for (let i = 0; i < parts; i++) {
        chunks.push(text.slice(i * size, (i + 1) * size));
    }
    return chunks;
}

function mergeResults(results) {
    const final = {};
    for (const result of results) {
        for (const word in result) {
            final[word] = (final[word] || 0) + result[word];
        }
    }
    return final;
}

(async () => {
  for (const entry of entries) {
  if (!entry.isFile()) continue;
  console.log('Arquivo:', entry.name);
  const fullPath = path.join(dir, entry.name);
  const text = fs.readFileSync(fullPath, 'utf8');
  const chunks = splitText(text, workers.length);
  const start = performance.now();
  const promises = workers.map((worker, index) => {
      return axios.post(worker, {
        chunk: chunks[index]
      });
    });

    const results = await Promise.all(promises);
    const finalResult = mergeResults(results.map(r => r.data));
    const end = performance.now();
    console.log('Workers distribuídos:', workers.length);
    console.log('Tempo total:', (end - start).toFixed(2), 'ms');
    console.log('Resultado:', finalResult);
    console.log('Uso de memória:', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');
}
})()
