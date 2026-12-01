//Configuração e dados 
const TAXA_ENTREGA = 690;     // R$ 6,90 de taxa fixa
const FRETE_GRATIS = 6000;    // pedidos a partir de R$ 60,00 não pagam entrega
const CHAVE_SACOLA = 'aurora-sacola';
const CHAVE_TEMA = 'aurora-tema';

const CATEGORIAS = {
  cafes:    { nome: 'Cafés',    cor: '#6B3E26', icone: 'xicara' },
  salgados: { nome: 'Salgados', cor: '#B45309', icone: 'pao' },
  doces:    { nome: 'Doces',    cor: '#BE185D', icone: 'bolo' },
  geladas:  { nome: 'Geladas',  cor: '#0E7490', icone: 'copo' },
};

const PRATOS = [
  { id: 1,  nome: 'Espresso da casa',        categoria: 'cafes',    preco: 690,  avaliacao: 4.8, descricao: 'Blend de grãos do Sul de Minas, notas de chocolate e caramelo.' },
  { id: 2,  nome: 'Cappuccino Aurora',        categoria: 'cafes',    preco: 1290, avaliacao: 4.9, descricao: 'Espresso, leite vaporizado, cacau e um toque de canela.' },
  { id: 3,  nome: 'Latte de baunilha',        categoria: 'cafes',    preco: 1490, avaliacao: 4.6, descricao: 'Espresso duplo com leite cremoso e xarope de baunilha natural.' },
  { id: 4,  nome: 'Pão de queijo (6 un.)',    categoria: 'salgados', preco: 1190, avaliacao: 4.9, descricao: 'Receita mineira com queijo canastra, crocante por fora.' },
  { id: 5,  nome: 'Croissant presunto e queijo', categoria: 'salgados', preco: 1690, avaliacao: 4.7, descricao: 'Massa folhada amanteigada recheada com presunto e queijo prato.' },
  { id: 6,  nome: 'Quiche de alho-poró',      categoria: 'salgados', preco: 1850, avaliacao: 4.5, descricao: 'Massa podre caseira, alho-poró refogado e creme de queijos.' },
  { id: 7,  nome: 'Focaccia caprese',         categoria: 'salgados', preco: 2490, avaliacao: 4.6, descricao: 'Fermentação natural, tomate, muçarela de búfala e pesto.' },
  { id: 8,  nome: 'Bolo de cenoura',          categoria: 'doces',    preco: 1250, avaliacao: 4.8, descricao: 'Fatia generosa com cobertura de brigadeiro de colher.' },
  { id: 9,  nome: 'Cheesecake frutas vermelhas', categoria: 'doces', preco: 1790, avaliacao: 4.7, descricao: 'Base de biscoito, creme de cream cheese e calda da casa.' },
  { id: 10, nome: 'Cookie meio amargo',       categoria: 'doces',    preco: 990,  avaliacao: 4.4, descricao: 'Massa amanteigada com gotas de chocolate 70% cacau.' },
  { id: 11, nome: 'Cold brew',                categoria: 'geladas',  preco: 1390, avaliacao: 4.6, descricao: 'Café extraído a frio por 18 horas, servido com gelo. 300 ml.' },
  { id: 12, nome: 'Suco de laranja',          categoria: 'geladas',  preco: 1090, avaliacao: 4.3, descricao: 'Laranja-pera espremida na hora, sem açúcar. 400 ml.' },
  { id: 13, nome: 'Iced matcha latte',        categoria: 'geladas',  preco: 1690, avaliacao: 4.5, descricao: 'Matcha japonês batido com leite e gelo. 400 ml.' },
];

// Item do banner
const COMBO = {
  id: 'combo', nome: 'Combo Café da manhã Aurora', categoria: 'cafes', preco: 3490, avaliacao: 5,
  descricao: 'Cappuccino + croissant + pão de queijo.',
};

const buscarItem = (id) => (id === 'combo' ? COMBO : PRATOS.find((p) => p.id === Number(id)));

//Utilitários
const formatoBRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const brl = (centavos) => formatoBRL.format(centavos / 100);
const $ = (seletor) => document.querySelector(seletor);

// Remove acentos e caixa para a busca ("pão" encontra "pao")
const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

function carregar(chave, padrao) {
  try {
    const valor = localStorage.getItem(chave);
    return valor ? JSON.parse(valor) : padrao;
  } catch {
    return padrao;
  }
}

function salvar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* armazenamento indisponível */ }
}

/* Imagens geradas em SVG: gradiente na cor da categoria + ícone desenhado */
const ICONES = {
  xicara: `
    <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55">
      <path d="M88 38c-7 8 7 13 0 22"/><path d="M104 32c-7 8 7 13 0 22"/><path d="M120 38c-7 8 7 13 0 22"/>
    </g>
    <path d="M70 70h70l-6 38a10 10 0 0 1-10 8H86a10 10 0 0 1-10-8z" fill="#fff"/>
    <path d="M140 78h6a12 12 0 0 1 0 24h-9" fill="none" stroke="#fff" stroke-width="6"/>
    <ellipse cx="105" cy="122" rx="48" ry="6" fill="#fff" opacity=".8"/>`,
  pao: `
    <path d="M52 112c-4-38 22-58 53-58s57 20 53 58z" fill="#fff"/>
    <g stroke="CAT" stroke-width="5" stroke-linecap="round" opacity=".55">
      <path d="M80 76l10 16"/><path d="M102 70l10 16"/><path d="M124 76l10 16"/>
    </g>`,
  bolo: `
    <path d="M58 116h92V84L58 98z" fill="#fff"/>
    <path d="M58 98l92-14v10L58 108z" fill="CAT" opacity=".45"/>
    <circle cx="140" cy="70" r="9" fill="#fff"/>
    <path d="M140 61c2-8 8-12 14-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  copo: `
    <path d="M78 52h48l-7 66H85z" fill="#fff"/>
    <path d="M112 52l12-26h12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="88" y="70" width="12" height="12" rx="2" fill="CAT" opacity=".4"/>
    <rect x="102" y="84" width="12" height="12" rx="2" fill="CAT" opacity=".4"/>`,
};

function imagemSVG(item) {
  const cat = CATEGORIAS[item.categoria];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 158">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${cat.cor}"/>
          <stop offset="1" stop-color="#1E1411"/>
        </linearGradient>
        <pattern id="p" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="#fff" opacity=".12"/>
        </pattern>
      </defs>
      <rect width="210" height="158" fill="url(#g)"/>
      <rect width="210" height="158" fill="url(#p)"/>
      ${ICONES[cat.icone].replaceAll('CAT', cat.cor)}
    </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function estrelas(nota) {
  const cheias = Math.round(nota);
  return '★'.repeat(cheias) + '☆'.repeat(5 - cheias);
}

//Estado
const estado = {
  categoria: 'todos',
  busca: '',
  ordem: 'destaques',
  sacola: carregar(CHAVE_SACOLA, []), // [{ id, qtd }]
};
// Descarta itens salvos que não existem mais no cardápio
estado.sacola = estado.sacola.filter((linha) => buscarItem(linha.id) && linha.qtd > 0);

//Cardápio
const grade = $('#grade');

function pratosVisiveis() {
  const termo = normalizar(estado.busca);
  const lista = PRATOS.filter((p) => {
    const naCategoria = estado.categoria === 'todos' || p.categoria === estado.categoria;
    const naBusca = !termo || normalizar(`${p.nome} ${p.descricao}`).includes(termo);
    return naCategoria && naBusca;
  });

  const ordenadores = {
    destaques: (a, b) => a.id - b.id,
    menor: (a, b) => a.preco - b.preco,
    maior: (a, b) => b.preco - a.preco,
    avaliacao: (a, b) => b.avaliacao - a.avaliacao,
  };
  return lista.sort(ordenadores[estado.ordem]);
}

function renderizarCardapio() {
  const lista = pratosVisiveis();

  grade.innerHTML = lista.map((p) => {
    const cat = CATEGORIAS[p.categoria];
    const nota = p.avaliacao.toLocaleString('pt-BR', { minimumFractionDigits: 1 });
    return `
      <article class="card">
        <img src="${imagemSVG(p)}" alt="Ilustração de ${p.nome}, categoria ${cat.nome}" width="210" height="158" loading="lazy">
        <div class="card-body">
          <span class="tag" style="background:${cat.cor}">${cat.nome}</span>
          <h3>${p.nome}</h3>
          <p class="card-desc">${p.descricao}</p>
          <p class="rating">
            <span class="stars" aria-hidden="true">${estrelas(p.avaliacao)}</span>
            <span class="visually-hidden">Avaliação</span> ${nota}<span class="visually-hidden"> de 5</span>
          </p>
          <div class="card-foot">
            <span class="price">${brl(p.preco)}</span>
            <button type="button" class="add-btn outline" data-add="${p.id}" aria-label="Adicionar ${p.nome} à sacola">Adicionar</button>
          </div>
        </div>
      </article>`;
  }).join('');

  const n = lista.length;
  $('#resultado').textContent = `${n} ${n === 1 ? 'item' : 'itens'}`;
  $('#vazio').hidden = n > 0;
}

function definirCategoria(cat) {
  estado.categoria = cat;
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.cat === cat));
  });
  renderizarCardapio();
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => definirCategoria(chip.dataset.cat));
});

document.querySelectorAll('.cat-nav a').forEach((link) => {
  link.addEventListener('click', () => definirCategoria(link.dataset.cat));
});

$('#busca').addEventListener('input', (e) => {
  estado.busca = e.target.value;
  renderizarCardapio();
});

$('#busca').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') $('#cardapio').scrollIntoView({ behavior: 'smooth' });
});

$('#ordem').addEventListener('change', (e) => {
  estado.ordem = e.target.value;
  renderizarCardapio();
});

grade.addEventListener('click', (e) => {
  const botao = e.target.closest('[data-add]');
  if (botao) adicionar(botao.dataset.add);
});

$('#btn-combo').addEventListener('click', () => adicionar('combo'));

//Sacola de pedido
const listaSacola = $('#lista-sacola');

function adicionar(id) {
  const chave = id === 'combo' ? 'combo' : Number(id);
  const linha = estado.sacola.find((l) => l.id === chave);
  if (linha) linha.qtd += 1;
  else estado.sacola.push({ id: chave, qtd: 1 });

  renderizarSacola();
  mostrarToast(`${buscarItem(chave).nome} adicionado à sacola`);
  const contador = $('#contador');
  contador.classList.remove('pulse');
  void contador.offsetWidth; // reinicia a animação
  contador.classList.add('pulse');
}

function alterarQuantidade(id, delta) {
  const linha = estado.sacola.find((l) => String(l.id) === String(id));
  if (!linha) return;
  linha.qtd += delta;
  if (linha.qtd <= 0) remover(id);
  else renderizarSacola();
}

function remover(id) {
  const item = buscarItem(id);
  estado.sacola = estado.sacola.filter((l) => String(l.id) !== String(id));
  renderizarSacola();
  if (item) mostrarToast(`${item.nome} removido da sacola`);
}

function calcularTotais() {
  const subtotal = estado.sacola.reduce((soma, l) => soma + buscarItem(l.id).preco * l.qtd, 0);
  const quantidade = estado.sacola.reduce((soma, l) => soma + l.qtd, 0);
  const taxa = subtotal === 0 || subtotal >= FRETE_GRATIS ? 0 : TAXA_ENTREGA;
  return { subtotal, taxa, total: subtotal + taxa, quantidade };
}

function renderizarSacola() {
  const { subtotal, taxa, total, quantidade } = calcularTotais();

  listaSacola.innerHTML = estado.sacola.map((l) => {
    const item = buscarItem(l.id);
    return `
      <li>
        <img src="${imagemSVG(item)}" alt="" width="56" height="56">
        <div>
          <p class="bag-item-name">${item.nome}</p>
          <p class="bag-item-unit">${brl(item.preco)} cada</p>
          <div class="qty">
            <button type="button" class="qty-btn secondary" data-acao="menos" data-id="${l.id}" aria-label="Diminuir quantidade de ${item.nome}">−</button>
            <output aria-live="polite">${l.qtd}</output>
            <button type="button" class="qty-btn secondary" data-acao="mais" data-id="${l.id}" aria-label="Aumentar quantidade de ${item.nome}">+</button>
          </div>
        </div>
        <div>
          <p class="bag-item-line">${brl(item.preco * l.qtd)}</p>
          <button type="button" class="remove-btn" data-acao="remover" data-id="${l.id}" aria-label="Remover ${item.nome} da sacola">Remover</button>
        </div>
      </li>`;
  }).join('');

  const vazia = estado.sacola.length === 0;
  $('#sacola-vazia').hidden = !vazia;
  $('#frete-box').hidden = vazia;

  // Totais
  $('#subtotal').textContent = brl(subtotal);
  $('#taxa').textContent = vazia ? brl(0) : (taxa === 0 ? 'Grátis' : brl(taxa));
  $('#total').textContent = brl(total);
  $('#finalizar').disabled = vazia;

  // Frete grátis progressivo
  const falta = FRETE_GRATIS - subtotal;
  const caixaFrete = $('#frete-box');
  $('#frete-barra').value = Math.min(100, Math.round((subtotal / FRETE_GRATIS) * 100));
  if (falta > 0) {
    $('#frete-msg').textContent = `Faltam ${brl(falta)} para o frete grátis.`;
    caixaFrete.classList.remove('gratis');
  } else {
    $('#frete-msg').textContent = 'Oba! Você ganhou frete grátis.';
    caixaFrete.classList.add('gratis');
  }

  // Contador no ícone
  const contador = $('#contador');
  contador.textContent = quantidade;
  contador.setAttribute('aria-label', `${quantidade} ${quantidade === 1 ? 'item' : 'itens'}`);

  salvar(CHAVE_SACOLA, estado.sacola);
}

listaSacola.addEventListener('click', (e) => {
  const botao = e.target.closest('[data-acao]');
  if (!botao) return;
  const { acao, id } = botao.dataset;
  if (acao === 'mais') alterarQuantidade(id, 1);
  if (acao === 'menos') alterarQuantidade(id, -1);
  if (acao === 'remover') remover(id);
});

//Painel lateral - drawer
const sacola = $('#sacola');
const overlay = $('#overlay');
const btnSacola = $('#btn-sacola');

function abrirSacola() {
  overlay.hidden = false;
  sacola.inert = false;
  sacola.setAttribute('aria-hidden', 'false');
  btnSacola.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => {
    overlay.classList.add('show');
    sacola.classList.add('open');
  });
  $('#fechar-sacola').focus();
}

function fecharSacola() {
  overlay.classList.remove('show');
  sacola.classList.remove('open');
  sacola.inert = true;
  sacola.setAttribute('aria-hidden', 'true');
  btnSacola.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  setTimeout(() => { overlay.hidden = true; }, 250);
  btnSacola.focus();
}

btnSacola.addEventListener('click', abrirSacola);
$('#fechar-sacola').addEventListener('click', fecharSacola);
overlay.addEventListener('click', fecharSacola);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sacola.classList.contains('open') && !dialogo.open) fecharSacola();
});

//Finalizar pedido
const dialogo = $('#dialogo-pedido');

$('#finalizar').addEventListener('click', () => {
  const { subtotal, taxa, total } = calcularTotais();
  const linhas = estado.sacola.map((l) => {
    const item = buscarItem(l.id);
    return `<li>${l.qtd}× ${item.nome} — ${brl(item.preco * l.qtd)}</li>`;
  });
  linhas.push(`<li>Subtotal — ${brl(subtotal)}</li>`);
  linhas.push(`<li>Entrega — ${taxa === 0 ? 'Grátis' : brl(taxa)}</li>`);
  $('#resumo-pedido').innerHTML = linhas.join('');
  $('#resumo-total').textContent = brl(total);
  dialogo.showModal();
});

$('#cancelar-pedido').addEventListener('click', () => dialogo.close());

$('#confirmar-pedido').addEventListener('click', () => {
  dialogo.close();
  estado.sacola = [];
  renderizarSacola();
  fecharSacola();
  mostrarToast('Pedido confirmado! Já estamos preparando tudo. ☕');
});

//Toast
let temporizadorToast;
function mostrarToast(mensagem) {
  const toast = $('#toast');
  toast.textContent = mensagem;
  toast.classList.add('show');
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => toast.classList.remove('show'), 2600);
}

//Status aberto/fechado pelo horário do navegador
// Dom (0): 8h–13h · Seg a sáb (1–6): 7h–20h  — horários em minutos
const HORARIOS = { 0: [8 * 60, 13 * 60] };
for (let dia = 1; dia <= 6; dia++) HORARIOS[dia] = [7 * 60, 20 * 60];

function atualizarStatus() {
  const agora = new Date();
  const minutos = agora.getHours() * 60 + agora.getMinutes();
  const [abre, fecha] = HORARIOS[agora.getDay()];
  const aberto = minutos >= abre && minutos < fecha;

  const selo = $('#status');
  selo.textContent = aberto ? 'Aberto agora' : 'Fechado';
  selo.classList.toggle('aberto', aberto);
  selo.classList.toggle('fechado', !aberto);
  selo.title = aberto
    ? `Aberto até ${Math.floor(fecha / 60)}h`
    : 'Pedidos feitos agora serão entregues na próxima abertura';
}

//Consulta de CEP com validação
const campoCep = $('#cep');
const msgCep = $('#cep-msg');

campoCep.addEventListener('input', () => {
  // Máscara 00000-000
  const digitos = campoCep.value.replace(/\D/g, '').slice(0, 8);
  campoCep.value = digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos;
  campoCep.removeAttribute('aria-invalid');
  msgCep.className = '';
  msgCep.textContent = 'Ex.: 13560-000';
});

$('#form-cep').addEventListener('submit', (e) => {
  e.preventDefault();
  const digitos = campoCep.value.replace(/\D/g, '');
  const valido = /^\d{8}$/.test(digitos) && !/^(\d)\1{7}$/.test(digitos);

  campoCep.setAttribute('aria-invalid', String(!valido));
  if (!valido) {
    msgCep.className = 'erro';
    msgCep.textContent = 'CEP inválido. Digite os 8 números, no formato 00000-000.';
    campoCep.focus();
    return;
  }
  msgCep.className = 'ok';
  msgCep.textContent = `Entregamos no CEP ${campoCep.value}! Taxa de ${brl(TAXA_ENTREGA)} (grátis acima de ${brl(FRETE_GRATIS)}), em 30–45 min.`;
});

//Tema claro/escuro
const btnTema = $('#btn-tema');

function aplicarTema(tema) {
  document.documentElement.dataset.theme = tema;
  btnTema.setAttribute('aria-label', tema === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
}

btnTema.addEventListener('click', () => {
  const novo = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  aplicarTema(novo);
  salvar(CHAVE_TEMA, novo);
});

//Inicialização
const temaSalvo = carregar(CHAVE_TEMA, null);
const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
aplicarTema(temaSalvo || (prefereEscuro ? 'dark' : 'light'));

renderizarCardapio();
renderizarSacola();
atualizarStatus();
setInterval(atualizarStatus, 60 * 1000);