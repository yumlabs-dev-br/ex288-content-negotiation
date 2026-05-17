const express = require('express');
const app = express();
app.use(express.json());

const produtos = [
  { id: 1, nome: 'Notebook', preco: 3500, categoria: 'eletronicos' },
  { id: 2, nome: 'Mesa', preco: 800, categoria: 'moveis' },
  { id: 3, nome: 'Camisa', preco: 120, categoria: 'roupas' },
];

// TODO: implementar content negotiation
// Quando Accept: text/csv → retornar CSV com header id,nome,preco,categoria
// Quando Accept: application/json (ou padrão) → retornar JSON
// Atualmente só retorna JSON independente do Accept

app.get('/produtos', (req, res) => {
  res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const p = produtos.find(p => p.id === +req.params.id);
  if (!p) return res.status(404).json({ erro: 'Não encontrado' });
  res.json(p);
});

app.listen(3000);
