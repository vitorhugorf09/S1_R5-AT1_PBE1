const express = require('express');
const app = express();

const PORT = 3003;

app.get('/operacao/:tipo', (req, res) => {
    const tipo = req.params.tipo;
    const numUm = Number(req.query.numUm);
    const numDois = Number(req.query.numDois);

    if (req.query.numUm === undefined ||
        req.query.numDois === undefined ||
        isNaN(numUm) || isNaN(numDois)) {
        return res.send('Digite números válidos');
    }

    let resultado;

    switch (tipo) {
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