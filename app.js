const express = require('express');
const session = require('express-session');
const send = require('send');
const app = express();
const PORT = 3000;

app.use(express.static('public'));


app.use(session({

    secret: 'meusegredo',
    resave: false,  
    saveUninitialized: true,//não renovar a sessao a cada req

    cookie: {
        secure: false,
        maxAge: 60 * 1000 // 1 minuto
    }
}));

//middleware para ler o corpo da req

app.use(express.json());

app.get('/', (req, res)=>{


    if(req.session.usuario){

        if (req.session.visitas) {
    
            req.session.visitas ++ 

        }else{
            req.session.visitas = 1
        }
        res.send(`Olá ${req.session.usuario}, voce visitou esta pagina ${req.session.visitas} vezes.`);

    }else{
        res.send('Voce visitou está pagina 1 vez. Faça o login!!')
    }
});

//rota para logar

app.post('/login', (req, res)=>{
    const usuarios = [
        {username: 'Francisco', password: '1234'},
        {username: 'Ivy', password: '1235'}
    ];
    const {username, password} = req.body;

    const usuario = usuarios.find(u => u.username === username && u.password === password);

    if (usuario) {
        req.session.usuario = username;
        res.send("Login bem sucedido");

    }else{
        res.send('Senha ou usuario incorreto');
    }
});

app.get('/perfil', (req, res)=>{

    if (req.session.usuario) {
        
        res.send(`Bem vindo(a) ao seu perfil, ${req.session.usuario}`);
    } else {
        res.send('Faça o Login primeiro');
    }
});

app.get('/logout', (req, res)=>{
    req.session.destroy((err)=>{

        if (err) {
            return res.send('Erro ao sair.');
        }

        res.send('logout realizado.')
    })
});

app.get('/sucesso', (req, res) => {
    res.status(200).send('200 - Sucesso, a requisição foi bem-sucedida.');
});

app.get('/nao-autorizado', (req, res) => {
    res.status(401).send('401 - Não autorizado, você precisa fazer login.');
});

app.get('/proibido', (req, res) => {
    res.status(403).send('403 - Proibido, você não tem permissão para acessar.');
});

app.get('/nao-encontrado', (req, res) => {
    res.status(404).send('404 - Página não encontrada.');
});

app.get('/metodo-nao-permitido', (req, res) => {
    res.status(405).send('405 - Método não permitido.');
});


app.listen(PORT, ()=>{
    console.log(`Servidor rodando http://localhost:${PORT}`);
})