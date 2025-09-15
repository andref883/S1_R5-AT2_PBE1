const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.use(express.json()); 

// Rota POST 
app.post("/soma", (req, res) => {
    try {
        const { numeros } = req.body;

        if (!Array.isArray(numeros)) {
            return res.status(400).json({ erro: "Envie um array de números no campo 'numeros'." });
        }

        // Verifica se todos são números
        const saoNumeros = numeros.every(num => typeof num === "number");

        if (!saoNumeros) {
            return res.status(400).json({ erro: "Todos os valores devem ser numéricos." });
        }

        // Soma usando reduce
        const soma = numeros.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);

        return res.status(200).json({ numeros, soma });
    } catch (err) {
        return res.status(500).json({ erro: "Erro interno no servidor." });
    }
});

// SEMPRE NA ÚLTIMA LINHA

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
