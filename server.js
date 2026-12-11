const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/sobre', (req, res) => {
  res.render('sobre');
});

app.get('/projetos', (req, res) => {
  res.render('projetos');
});

app.get('/contato', (req, res) => {
  res.render('contato');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
