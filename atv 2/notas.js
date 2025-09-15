const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

// Rota POST 
app.post("/notas", (req, res) => {
    try {
        const { nome, notas } = req.body;

        if (!nome || !Array.isArray(notas)) {
            return res.status(400).json({ erro: "Formato inválido. Envie nome e notas." });
        }

        // Calcula média
        const soma = notas.reduce((acc, n) => acc + n, 0);
        const media = soma / notas.length;

        // Situação
        const situacao = media > 6 ? "APROVADO" : "REPROVADO";

        return res.status(200).json({
            nome,
            media: media.toFixed(2),
            situacao
        });
    } catch (err) {
        return res.status(500).json({ erro: "Erro no servidor." });
    }
});

// SEMPRE NA ÚLTIMA LINHA
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
