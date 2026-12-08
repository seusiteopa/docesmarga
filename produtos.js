// Edite aqui: nome, preço, categoria, imagem e disponibilidade (disponivel: false desativa o botão).
const CATEGORIAS = [
 {id:"pote",nome:"Bolos de pote",img:"01-bolos-de-pote"},
 {id:"mousses",nome:"Mousses",img:"02-mousses"},
 {id:"sobremesas",nome:"Sobremesas",img:"03-sobremesas"},
 {id:"simples",nome:"Bolos simples",img:"04-bolos-simples"},
 {id:"especiais",nome:"Bolos especiais",img:"05-bolos-especiais"},
 {id:"tortas",nome:"Tortas",img:"06-tortas"}
];
// [id, categoria, nome no cardápio, preço, nome no pedido, sabores]
const PRODUTOS = [
 ["pg","pote","Grande",25,"Bolo de pote grande"],["pp","pote","Pequeno",15,"Bolo de pote pequeno"],
 ["mf","mousses","Tamanho família",50,"Mousse tamanho família"],["mg","mousses","Grande",25,"Mousse grande"],["mp","mousses","Pequeno",15,"Mousse pequeno"],
 ["pave","sobremesas","Pavê de 1 litro",50],["banoffee","sobremesas","Banoffee de 1 litro",50],["pudim","sobremesas","Pudim",50],
 ["trufado","sobremesas","Trufado",60,"Trufado",["Maracujá","Morango","Chocolate"]],
 ["sfuba","simples","Fubá",25,"Bolo de fubá"],["scoco","simples","Coco",25,"Bolo de coco"],["sform","simples","Formigueiro",25,"Bolo formigueiro"],
 ["egoiaba","especiais","Fubá com goiabada",30,"Bolo de fubá com goiabada"],["echoc","especiais","Chocolate",30,"Bolo de chocolate"],["ebrig","especiais","Brigadeiro",30,"Bolo de brigadeiro"],["ecrem","especiais","Fubá cremoso",30,"Bolo de fubá cremoso"],["bolodim","especiais","Bolodim (bolo com pudim)",40,"Bolodim (bolo com pudim)"],
 ["tlim","tortas","Limão",35,"Torta de limão"],["tmar","tortas","Maracujá",35,"Torta de maracujá"],["tmor","tortas","Morango",35,"Torta de morango"],["taba","tortas","Abacaxi",35,"Torta de abacaxi"]
].map(([id,categoria,nome,preco,pedido,sabores])=>({id,categoria,nome,preco,pedido:pedido||nome,sabores,disponivel:true}));
