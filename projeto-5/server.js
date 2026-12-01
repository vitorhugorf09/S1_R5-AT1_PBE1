const express = require('express');
const app = express();

const PORT = 3005;

app.get('/saudacao/:nome', (req, res) => {
    const nome = req.params.nome;
    const hora = Number(req.query.hora);

    if (req.query.hora === undefined ||
        !Number.isInteger(hora) || hora < 0 || hora > 23) {
        return res.send('Digite uma hora válida entre 0 e 23');
    }

    let saudacao;

    if (hora >= 5 && hora < 12) {
        saudacao = 'Bom dia';
    } else if (hora >= 12 && hora < 18) {
        saudacao = 'Boa tarde';
    } else {
        saudacao = 'Boa noite';
    }

    res.send(`${saudacao}, ${nome}!`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});