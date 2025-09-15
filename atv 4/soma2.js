const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.use(express.json());

// rota POST /soma
app.post("/soma", (req, res) => {
    const { numeros } = req.body;

    // verifica se o body veio correto
    if (!Array.isArray(numeros)) {
        return res.status(400).json({ erro: "Envie um array de números no campo 'numeros'" });
    }
                                            
    // filtra apenas valores numéricos
    const numerosValidos = numeros.filter(num => typeof num === "number");

    // realiza a soma usando reduce
    const soma = numerosValidos.reduce((acumulador, valor) => acumulador + valor, 0);

    res.json({
        soma,
        ignorados: numeros.length - numerosValidos.length
    });
});

// SEMPRE NA ÚLTIMA LINHA

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

