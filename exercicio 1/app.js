const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());

app.post('/usuarios/novo', (req, res) => { 
    try {
        const {nome, email, senha } = req.body;
        
        if (!nome || nome.length < 3) {
            return res.status(400).json({ error: "O usuario deve conter pelo menos 3 caracteres."});
        }
        if (!email || !email.includes('@')) {
            return res.status(400).json({ error: "O email deve conter @."});
        }
        if (!senha || senha.length < 4) {
            return res.status(400).json({ error: "A senha deve conter pelo menos 4 caracteres."});
        }
        
        let usuarios = [];
        
        if (fs.existsSync('usuarios.json')) {
            const data = fs.readFileSync('usuarios.json', 'utf-8');
            usuarios = JSON.parse(data);
            if (!Array.isArray(usuarios)) {
                usuarios = [usuarios];
            }
        } else {
            usuarios = [];
        }

        const usuarioCriado = {nome, email, senha };
        usuarios.push(usuarioCriado);

        fs.writeFileSync('usuarios.json', JSON.stringify(usuarios, null, 2));
        res.status(201).json({ mensagem: "Usuário criado com sucesso", usuario: usuarioCriado });

    } catch (error) {
        console.error("Erro ao procesar a requisição:", error);
        res.status(500).send("Erro interno do servidor");
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});
