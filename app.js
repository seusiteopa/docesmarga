// Doces da Marga — cardápio, carrinho e encomenda pelo WhatsApp.
const WHATS = "5519982488823";
const CHAVE = "marga-carrinho";

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const brl = (v) => "R$ " + v.toFixed(2).replace(".", ",");
const produto = (id) => PRODUTOS.find((p) => p.id === id);
const limitarQtd = (n) => Math.min(99, Math.max(1, parseInt(n, 10) || 1));

// Eventos de medição: só disparam depois que o Google Analytics for ativado
// no index.html (propriedade Doces da Marga, G-0VY4XJC3YP).
function medir(evento, dados) {
  if (typeof window.gtag === "function") window.gtag("event", evento, dados || {});
}
$$("[data-whats]").forEach((a) =>
  a.addEventListener("click", () => medir("clique_whatsapp", { origem: "botao_site" })));

// ---------- monta navegação e cardápio ----------
$("#nav").innerHTML = CATEGORIAS.map((c) => `<a href="#${c.id}">${c.nome}</a>`).join("");

$("#cardapio").innerHTML = CATEGORIAS.map((c) => `
  <section class="cat reveal" id="${c.id}" aria-label="${c.nome}">
    <div class="cat-cabeca"><h2>${c.nome}</h2></div>
    <p class="cat-desc">${c.desc}</p>
    <figure class="cat-foto" style="margin-left:0;margin-right:0">
      <img src="img/${c.img}.jpg" alt="${c.nome} da Doces da Marga (imagem ilustrativa da categoria)" loading="lazy">
    </figure>
    <div class="grade">
      ${PRODUTOS.filter((p) => p.categoria === c.id).map((p) => `
        <article class="item" data-id="${p.id}">
          <div class="item-topo">
            <h3>${p.nome}</h3>
            <span class="preco">${brl(p.preco)}</span>
          </div>
          <div class="acoes">
            ${p.sabores ? `
              <select aria-label="Sabor do ${p.nome}">
                <option value="">Escolha o sabor</option>
                ${p.sabores.map((s) => `<option>${s}</option>`).join("")}
              </select>` : ""}
            <div class="acoes-linha">
              <input type="number" value="1" min="1" max="99" inputmode="numeric" aria-label="Quantidade de ${p.nome}">
              <button class="add" ${p.disponivel ? "" : "disabled"}>
                ${p.disponivel ? "Adicionar ao carrinho" : "Indisponível"}
              </button>
            </div>
          </div>
        </article>`).join("")}
    </div>
  </section>`).join("");

// ---------- carrinho ----------
let carrinho = [];
try {
  carrinho = JSON.parse(localStorage.getItem(CHAVE) || "[]")
    .filter((i) => {
      const p = produto(i.id);
      return p && p.disponivel && (!p.sabores || p.sabores.includes(i.sabor));
    })
    .map((i) => ({ id: i.id, sabor: i.sabor || "", qtd: limitarQtd(i.qtd) }));
} catch (e) { carrinho = []; }

const nomeItem = (i) => produto(i.id).pedido + (i.sabor ? ` (${i.sabor})` : "");
// Promoção bolo de pote: 1 por R$ 15, 2 por R$ 25 (R$ 5 de desconto a cada par).
const qtdPotes = () => carrinho.filter((i) => i.id === "pote").reduce((t, i) => t + i.qtd, 0);
const descontoPromo = () => Math.floor(qtdPotes() / 2) * 5;
const totalBruto = () => carrinho.reduce((t, i) => t + produto(i.id).preco * i.qtd, 0);
const totalCarrinho = () => totalBruto() - descontoPromo();
const totalItens = () => carrinho.reduce((t, i) => t + i.qtd, 0);

function renderizar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(carrinho)); } catch (e) {}
  $$(".cont").forEach((e) => (e.textContent = totalItens()));
  $$(".tot").forEach((e) => (e.textContent = brl(totalCarrinho())));
  const promo = descontoPromo();
  $("#itens").innerHTML = carrinho.length
    ? carrinho.map((i, n) => `
        <li data-n="${n}">
          <strong>${nomeItem(i)}</strong>
          <span class="subtotal">${brl(produto(i.id).preco)} cada · Subtotal: ${brl(produto(i.id).preco * i.qtd)}</span>
          <span class="linha-qtd">
            <button data-d="-1" aria-label="Diminuir quantidade de ${nomeItem(i)}">−</button>
            <span class="qtd">${i.qtd}</span>
            <button data-d="1" aria-label="Aumentar quantidade de ${nomeItem(i)}">+</button>
            <button class="link" data-r>Remover</button>
          </span>
        </li>`).join("")
      + (promo ? `<li class="promo"><strong>🎉 Promoção bolo de pote (2 por R$ 25,00)</strong><span class="subtotal">Desconto: −${brl(promo)}</span></li>` : "")
    : "<li>Seu carrinho está vazio. Escolha um doce no cardápio. 🍰</li>";
  $("#finalizar").disabled = !carrinho.length;
}

let avisoTimer;
function avisar(texto) {
  const el = $("#aviso");
  el.textContent = texto;
  el.classList.add("mostra");
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => el.classList.remove("mostra"), 2600);
}

function mensagemPedido(nome, obs) {
  const linhas = carrinho
    .map((i) => `${i.qtd}x ${nomeItem(i)}\nValor: ${brl(produto(i.id).preco * i.qtd)}`)
    .join("\n\n");
  const promo = descontoPromo();
  const linhaPromo = promo ? `\n\nPromoção bolo de pote (2 por R$ 25,00): −${brl(promo)}` : "";
  return `Olá! Gostaria de fazer uma encomenda na Doces da Marga.\n\nMEU PEDIDO:\n\n${linhas}${linhaPromo}\n\nTOTAL: ${brl(totalCarrinho())}\n\nCliente: ${nome}\n\nObservações: ${obs || "Nenhuma"}\n\nAguardo a confirmação da encomenda. Obrigado!`;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.classList.contains("add")) {
    const card = btn.closest(".item");
    const id = card.dataset.id;
    const select = card.querySelector("select");
    const input = card.querySelector("input[type=number]");
    if (select && !select.value) {
      avisar("Escolha o sabor primeiro. 🍰");
      select.focus();
      return;
    }
    const sabor = select ? select.value : "";
    const qtd = limitarQtd(input.value);
    const existente = carrinho.find((i) => i.id === id && i.sabor === sabor);
    if (existente) existente.qtd = limitarQtd(existente.qtd + qtd);
    else carrinho.push({ id, sabor, qtd });
    input.value = 1;
    card.classList.remove("ok");
    void card.offsetWidth;
    card.classList.add("ok");
    renderizar();
    avisar("Adicionado ao carrinho! 🧺");
    medir("adicionar_carrinho", {
      item: nomeItem({ id, sabor }),
      quantidade: qtd,
      valor: produto(id).preco * qtd
    });
    return;
  }

  if (btn.hasAttribute("data-abrir")) { $("#carrinho").showModal(); return; }
  if (btn.hasAttribute("data-fechar")) { btn.closest("dialog").close(); return; }

  const li = btn.closest("#itens li");
  if (li && carrinho[+li.dataset.n]) {
    const n = +li.dataset.n;
    if (btn.hasAttribute("data-r")) carrinho.splice(n, 1);
    else carrinho[n].qtd = limitarQtd(carrinho[n].qtd + (+btn.dataset.d));
    renderizar();
  }
});

$("#finalizar").addEventListener("click", () => {
  $("#carrinho").close();
  $("#reserva").hidden = true;
  $("#dados").showModal();
});

$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const campos = e.target.elements;
  const nome = campos.nome.value.trim();
  if (!nome) { campos.nome.value = ""; campos.nome.reportValidity(); return; }
  const url = `https://wa.me/${WHATS}?text=` +
    encodeURIComponent(mensagemPedido(nome, campos.obs.value.trim()));
  const reserva = $("#reserva");
  reserva.href = url;
  reserva.hidden = false;
  medir("clique_whatsapp", { origem: "finalizar_encomenda", valor: totalCarrinho() });
  window.open(url, "_blank", "noopener");
});

$("#share").addEventListener("click", async () => {
  const url = "https://docesmarga.netlify.app/";
  try {
    if (navigator.share) await navigator.share({ title: document.title, url });
    else { await navigator.clipboard.writeText(url); avisar("Link copiado! 🔗"); }
  } catch (err) {
    if (err.name !== "AbortError") prompt("Copie o link:", url);
  }
});

// ---------- movimento: reveal + parallax leve ----------
const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!semMovimento && "IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visivel"); observador.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => observador.observe(el));

  const fotoHero = $(".hero-foto");
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y < window.innerHeight) fotoHero.style.transform = `translateY(${y * 0.22}px)`;
      ticking = false;
    });
  }, { passive: true });
} else {
  $$(".reveal").forEach((el) => el.classList.add("visivel"));
  const video = $(".vitrine-video video");
  if (video) { video.removeAttribute("autoplay"); video.pause(); video.setAttribute("controls", ""); }
}

renderizar();
