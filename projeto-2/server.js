const express = require('express');
const app = express();

const PORT = 3002;

app.get('/calculadora', (req, res) => {
    const operacao = req.query.operacao;
    const numUm = Number(req.query.numUm);
    const numDois = Number(req.query.numDois);

    if (req.query.numUm === undefined ||
        req.query.numDois === undefined ||
        isNaN(numUm) || isNaN(numDois)) {
        return res.send('Digite números válidos');
    }

    let resultado;

    switch (operacao) {
        case 'soma':
            resultado = numUm + numDois;
            break;

        case 'subtracao':
            resultado = numUm - numDois;
            break;

        case 'multiplicacao':
            resultado = numUm * numDois;
            break;

        case 'divisao':
            if (numDois === 0) {
                return res.send('Não é possível dividir por zero');
            }
            resultado = numUm / numDois;
            break;

        default:
            return res.send('Operação inválida');
    }

    res.send(`Resultado: ${resultado}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});