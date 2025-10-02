const express = require('express');
const session = require('express-session');
const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

app.use(session({
    secret: 'meusegredo',
    resave: false,
    saveUninitialized: true,
    cookie: {
        secure: false,
        maxAge: 60 * 1000 // 1 minuto
    }
}));

// "Banco de dados" em memória (só enquanto servidor roda)
let usuarios = [];

// Cadastro
app.post('/cadastro', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).send("Preencha usuário e senha.");
    }

    const jaExiste = usuarios.find(u => u.username === username);
    if (jaExiste) {
        return res.status(400).send("Usuário já existe!");
    }

    usuarios.push({ username, password });
    res.send("Cadastro realizado com sucesso!");
});

// Login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    const usuario = usuarios.find(u => u.username === username && u.password === password);

    if (usuario) {
        req.session.usuario = usuario.username;
        res.send("Login bem sucedido");
    } else {
        res.status(401).send("Usuário ou senha incorretos");
    }
});

// Perfil
app.get('/perfil', (req, res) => {
    if (req.session.usuario) {
        res.send(`Bem-vindo ao seu perfil, ${req.session.usuario}`);
    } else {
        res.status(401).send("Faça o login primeiro");
    }
});

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.send("Erro ao sair.");
        res.send("Logout realizado.");
    });
});

// Rotas de status HTTP (como no trabalho)
app.get('/sucesso', (req, res) => res.status(200).send("200 - Sucesso!"));
app.get('/nao-autorizado', (req, res) => res.status(401).send("401 - Não autorizado!"));
app.get('/proibido', (req, res) => res.status(403).send("403 - Proibido!"));
app.get('/nao-encontrado', (req, res) => res.status(404).send("404 - Página não encontrada."));
app.get('/metodo-nao-permitido', (req, res) => res.status(405).send("405 - Método não permitido."));

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
