// Catálogo Doces da Marga — atualizado em 2026-12-20 conforme a Marga.
// disponivel: false desativa o botão de adicionar.
const CATEGORIAS = [
  { id: "pote",     nome: "Bolos de pote",  img: "01-bolos-de-pote",  desc: "No pote, pra comer de colher. PROMOÇÃO: 1 por R$ 15,00 · 2 por R$ 25,00 (o desconto entra sozinho no carrinho)." },
  { id: "mousses",  nome: "Mousses",        img: "02-mousses",        desc: "Leves, geladinhos e cremosos. Sabores: limão, abacaxi, morango e ninho." },
  { id: "simples",  nome: "Bolos simples",  img: "03-bolos-simples",  desc: "Bolo caseiro sem recheio, perfeito pro café da tarde: fubá, coco, cenoura e milho." },
  { id: "caseiros", nome: "Bolos caseiros", img: "04-bolos-caseiros", desc: "Os queridinhos da casa: chocolate, fubá cremoso e fubá com goiabada." },
  { id: "trufas",   nome: "Trufas",         img: "05-trufas",         desc: "Trufa caseira enrolada no papel colorido: abacaxi com coco ou brigadeiro." },
  { id: "pudim",    nome: "Pudim",          img: "06-pudim",          desc: "Pudim caseiro douradinho, feito na forma, do jeitinho de sempre." },
  { id: "tortas",   nome: "Tortas",         img: "07-tortas",         desc: "Tortas de frutas fresquinhas: limão, maracujá, morango e abacaxi." }
];

// [id, categoria, nome no cardápio, preço, nome no pedido, sabores]
const PRODUTOS = [
  ["pote", "pote", "Bolo de pote", 15, "Bolo de pote",
    ["Morango", "Sensação (morango com chocolate)", "Abacaxi com coco", "Maracujá"]],
  ["mp", "mousses", "Pequeno", 15, "Mousse pequeno", ["Limão", "Abacaxi", "Morango", "Ninho"]],
  ["mg", "mousses", "Grande", 25, "Mousse grande", ["Limão", "Abacaxi", "Morango", "Ninho"]],
  ["mf", "mousses", "Tamanho família", 50, "Mousse tamanho família", ["Limão", "Abacaxi", "Morango", "Ninho"]],
  ["sfuba", "simples", "Fubá", 25, "Bolo simples de fubá"],
  ["scoco", "simples", "Coco", 25, "Bolo simples de coco"],
  ["scenoura", "simples", "Cenoura", 25, "Bolo simples de cenoura"],
  ["smilho", "simples", "Milho", 25, "Bolo simples de milho"],
  ["cchoc", "caseiros", "Chocolate", 30, "Bolo de chocolate"],
  ["ccrem", "caseiros", "Fubá cremoso", 30, "Bolo de fubá cremoso"],
  ["cgoiaba", "caseiros", "Fubá com goiabada", 30, "Bolo de fubá com goiabada"],
  ["trufa", "trufas", "Trufa", 3, "Trufa", ["Abacaxi com coco", "Brigadeiro"]],
  ["pudim", "pudim", "Pudim", 50, "Pudim"],
  ["tlim", "tortas", "Limão", 35, "Torta de limão"],
  ["tmar", "tortas", "Maracujá", 35, "Torta de maracujá"],
  ["tmor", "tortas", "Morango", 35, "Torta de morango"],
  ["taba", "tortas", "Abacaxi", 35, "Torta de abacaxi"]
].map(([id, categoria, nome, preco, pedido, sabores]) =>
  ({ id, categoria, nome, preco, pedido: pedido || nome, sabores, disponivel: true }));
