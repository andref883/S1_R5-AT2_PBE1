const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.use(express.json())

app.post("/usuarios", (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        
        console.log(nome, email, typeof(senha));

        if (!nome || nome.length < 3) {
            return res.status(400).json({ erro: "O nome deve ter no minimo 3 letras" });
        }
        if (!email || !email.includes("@")) {
            return res.status(400).json({ erro: "Email inválido" });
        }
        if (!senha || senha.includes < 4) {
            return res.status(400).json({ erro: "A senha deve ter no minimo 4 numeros" });
        }

        let usuarios = [];
        if (fs.existsSync("usuarios.json")) {
            usuarios = JSON.parse(fs.readFileSync("usuarios.json"));
            usuarios.push({ nome, email, senha });
            fs.writeFileSync("usuarios.json", JSON.stringify(usuarios), 'utf-8');
        }
        else {
            usuarios.push({ nome, email, senha });
            fs.writeFileSync("usuarios.json", JSON.stringify(usuarios), 'utf-8');
        }
        res.status(201).json({message: "Usuário cadastrado com sucesso"});

    } catch (error) {
        console.log(error);

        res.status(500).json({errorMessage: "ocorreu um erro ao processar"});
    }

});

// SEMPRE NA ÚLTIMA LINHA
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
