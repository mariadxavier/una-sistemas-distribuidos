const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const dir = path.join(__dirname, '..', 'dataset');
const entries = fs.readdirSync(dir, { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isFile()) continue;
  console.log('Arquivo:', entry.name);
  const fullPath = path.join(dir, entry.name);
  const text = fs.readFileSync(fullPath, 'utf8');
  const start = performance.now();
  const result = countWords(text);
  const end = performance.now();
  console.log('Tempo total:', (end - start).toFixed(2), 'ms');
  console.log('Resultado: ', result);
  console.log('Uso de memória:', process.memoryUsage().heapUsed / 1024 / 1024, 'MB');
}

function countWords(text) {
    const words = text.split(/\s+/);
    const count = {};
    for (const word of words) {
        count[word] = (count[word] || 0) + 1;
    }
    return count;
}
