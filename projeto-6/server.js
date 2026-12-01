const express = require('express');
const app = express();

const PORT = 3006;

app.get('/imc', (req, res) => {
    const peso = Number(req.query.peso);
    const altura = Number(req.query.altura);

    if (req.query.peso === undefined ||
        req.query.altura === undefined ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 || altura <= 0) {
        return res.send('Digite um peso e uma altura válidos');
    }

    const imc = peso / (altura * altura);

    let classificacao;

    if (imc < 18.5) {
        classificacao = 'Baixo peso';
    } else if (imc < 25) {
        classificacao = 'Peso normal';
    } else if (imc < 30) {
        classificacao = 'Sobrepeso';
    } else {
        classificacao = 'Obesidade';
    }

    res.send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});