const fs = require('fs');

function generateFile(fileName, size) {
    let text = '';
    for (let i = 0; i < size; i++) {
        text += 'Atividade Una EaD 2026.1.2 UC Sistemas Distribuídos e Mobile, aluna Maria Eduarda Xavier Vidigal - Algoritmo de word count';
    }
    fs.writeFileSync(`dataset/${fileName}.txt`, text);
    console.log(`${fileName}.txt gerado com sucesso.`);
}

if (!fs.existsSync('dataset')) {
    fs.mkdirSync('dataset');
}

generateFile('small - 1MB', 10000);
generateFile('medium - 10MB', 100000);
generateFile('large - 100MB', 1000000);
