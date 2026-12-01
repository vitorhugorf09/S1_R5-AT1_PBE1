const express = require('express');
const app = express();

const PORT = 3004;

app.get('/ano/:ano', (req, res) => {
    const ano = Number(req.params.ano);

    if (!Number.isInteger(ano) || ano <= 0) {
        return res.send('Digite um ano válido');
    }

    if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
        res.send(`O ano ${ano} é bissexto`);
    } else {
        res.send(`O ano ${ano} não é bissexto`);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});