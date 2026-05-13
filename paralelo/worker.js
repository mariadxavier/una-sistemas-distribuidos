const { parentPort, workerData } = require('worker_threads');

function countWords(text) {
    const words = text.split(/\s+/);
    const count = {};
    for (const word of words) {
        count[word] = (count[word] || 0) + 1;
    }
    return count;
}

const result = countWords(workerData);

parentPort.postMessage(result);