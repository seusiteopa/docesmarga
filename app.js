const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const brl=v=>"R$ "+v.toFixed(2).replace(".",",");
const prod=id=>PRODUTOS.find(p=>p.id===id);
const limite=n=>Math.min(99,Math.max(1,parseInt(n,10)||1));
const CHAVE="marga-carrinho";
let carrinho=[];
try{carrinho=JSON.parse(localStorage.getItem(CHAVE)||"[]").filter(i=>{const p=prod(i.id);return p&&p.disponivel&&(!p.sabores||p.sabores.includes(i.sabor))}).map(i=>({id:i.id,sabor:i.sabor||"",qtd:limite(i.qtd)}))}catch{}

$("#nav").innerHTML=CATEGORIAS.map(c=>`<a href="#${c.id}">${c.nome}</a>`).join("");
$("#cardapio").innerHTML=CATEGORIAS.map(c=>`<section class="cat" id="${c.id}"><h2>${c.nome}</h2>
<img class="foto" src="img/${c.img}.webp" alt="${c.nome}" width="800" height="1434" loading="lazy"><p class="nota">Imagem de referência da categoria. <a href="img/${c.img}.jpg" target="_blank">Ver foto inteira</a></p><div class="grade">${PRODUTOS.filter(p=>p.categoria===c.id).map(p=>`<article class="item" data-id="${p.id}"><img src="img/${c.img}.webp" alt="" loading="lazy"><div><h3>${p.nome}</h3><span class="preco">${brl(p.preco)}</span></div><div class="acoes">
${p.sabores?`<select aria-label="Sabor do ${p.nome}"><option value="">Escolha o sabor</option>${p.sabores.map(s=>`<option>${s}</option>`).join("")}</select>`:""}
<input type="number" value="1" min="1" max="99" aria-label="Quantidade"><button class="btn add" ${p.disponivel?"":"disabled"}>${p.disponivel?"Adicionar ao carrinho":"Indisponível"}</button></div></article>`).join("")}</div></section>`).join("");

const nomeItem=i=>prod(i.id).pedido+(i.sabor?` (${i.sabor})`:"");
const total=()=>carrinho.reduce((t,i)=>t+prod(i.id).preco*i.qtd,0);
function render(){
 try{localStorage.setItem(CHAVE,JSON.stringify(carrinho))}catch{}
 $$(".cont").forEach(e=>e.textContent=carrinho.reduce((t,i)=>t+i.qtd,0));
 $$(".tot").forEach(e=>e.textContent=brl(total()));
 $("#itens").innerHTML=carrinho.map((i,n)=>`<li data-n="${n}"><strong>${nomeItem(i)}</strong><br>Subtotal: ${brl(prod(i.id).preco*i.qtd)}<br><button data-d="-1" aria-label="Diminuir">−</button> ${i.qtd} <button data-d="1" aria-label="Aumentar">+</button> <button class="link" data-r>Remover</button></li>`).join("")||"<li>Seu carrinho está vazio. Escolha um doce no cardápio.</li>";
 $("#finalizar").disabled=!carrinho.length;
}
let timer;
function aviso(t){$("#aviso").textContent=t;clearTimeout(timer);timer=setTimeout(()=>$("#aviso").textContent="",2500)}
function mensagem(nome,obs){
 return `Olá! Gostaria de fazer uma encomenda na Doces da Marga.\n\nMEU PEDIDO:\n\n${carrinho.map(i=>`${i.qtd}x ${nomeItem(i)}\nValor: ${brl(prod(i.id).preco*i.qtd)}`).join("\n\n")}\n\nTOTAL: ${brl(total())}\n\nCliente: ${nome}\n\nObservações: ${obs||"Nenhuma"}\n\nAguardo a confirmação da encomenda. Obrigado!`;
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.matches(".add")){
  const card=b.closest(".item"),id=card.dataset.id,s=card.querySelector("select"),q=card.querySelector("input");
  if(s&&!s.value){aviso("Escolha o sabor do Trufado.");s.focus();return}
  const sabor=s?s.value:"",qtd=limite(q.value),ja=carrinho.find(i=>i.id===id&&i.sabor===sabor);
  ja?ja.qtd=limite(ja.qtd+qtd):carrinho.push({id,sabor,qtd});
  q.value=1;card.classList.remove("ok");void card.offsetWidth;card.classList.add("ok");
  render();aviso("Adicionado ao carrinho!");
 }
 if(b.hasAttribute("data-abrir"))$("#carrinho").showModal();
 if(b.hasAttribute("data-fechar"))b.closest("dialog").close();
 const li=b.closest("#itens li");
 if(li){const n=+li.dataset.n;b.hasAttribute("data-r")?carrinho.splice(n,1):carrinho[n].qtd=limite(carrinho[n].qtd+ +b.dataset.d);render()}
});
$("#finalizar").onclick=()=>{$("#carrinho").close();$("#reserva").hidden=true;$("#dados").showModal()};
$("#form").onsubmit=e=>{
 e.preventDefault();const f=e.target.elements,nome=f.nome.value.trim();
 if(!nome){f.nome.value="";f.nome.reportValidity();return}
 const url="https://wa.me/5519982488823?text="+encodeURIComponent(mensagem(nome,f.obs.value.trim()));
 $("#reserva").href=url;$("#reserva").hidden=false;window.open(url,"_blank","noopener");
};
$("#share").onclick=async()=>{
 const url=location.origin+location.pathname;
 try{if(navigator.share)await navigator.share({title:document.title,url});else{await navigator.clipboard.writeText(url);aviso("Link copiado!")}}
 catch(e){if(e.name!=="AbortError")prompt("Copie o link:",url)}
};
render();
