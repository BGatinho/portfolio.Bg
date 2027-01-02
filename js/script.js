/* Portfólio Breno Gatinho
   1. Entrada: a capa começa no escuro e o botão "Entrar" acende tudo.
   2. Carrossel dos projetos: passa com o dedo, arrastando o mouse, nas setas ou no teclado.
   3. Botão que abre e fecha os projetos no celular.
   4. Botão que copia o e-mail. */

const EMAIL = 'Brenogj2023@gmail.com';

/* ===== 1. Entrada ===== */

const raiz = document.documentElement;
const capa = document.getElementById('topo');
const botaoEntrar = document.getElementById('entrar');
const naCapa = (seletor) => capa.querySelector(seletor);

// Posição normal de uma parte da capa, sem contar o que a entrada mexe.
function lugar(e) {
  let x = 0;
  let y = 0;
  for (let n = e; n && n !== capa; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
  return { x, y, largura: e.offsetWidth, altura: e.offsetHeight };
}

function mover(e, x, y = 0) {
  e.style.setProperty('--x', x.toFixed(1) + 'px');
  e.style.setProperty('--y', y.toFixed(1) + 'px');
}

// Centraliza a capa e ajusta o tamanho, para o botão sempre caber na tela.
function montarCapa() {
  if (!raiz.classList.contains('desligado')) return;
  if (innerHeight < 450) return entrar(); // celular deitado

  // Guarda o lugar da barra de rolagem, para nada pular quando ela aparecer.
  raiz.classList.remove('desligado');
  const barra = innerWidth - raiz.clientWidth;
  raiz.classList.add('desligado');
  raiz.style.setProperty('--barra', barra + 'px');

  const meio = capa.offsetWidth / 2;
  const centro = (e) => meio - lugar(e).x - e.offsetWidth / 2;
  const foto = naCapa('.foto');
  const olho = naCapa('.olho');
  const frase = naCapa('.frase');
  const [breno, gatinho] = capa.querySelectorAll('h1 span');
  let desce = 0; // quanto a frase e o botão descem

  mover(naCapa('.mono'), centro(naCapa('.mono')));
  mover(foto, centro(foto));
  mover(naCapa('.luz'), centro(foto));

  if (innerWidth >= 700) {
    // Tela larga: o nome fica em uma linha só, na altura do peito.
    const f = lugar(foto);
    const a = lugar(breno);
    const b = lugar(gatinho);
    const altura = f.y + f.altura * 0.54;
    const vao = a.altura * 0.24;
    const comeco = meio - (a.largura + vao + b.largura) / 2;
    mover(breno, comeco - a.x, altura - a.y);
    mover(gatinho, comeco + a.largura + vao - b.x, altura - b.y);
    mover(olho, centro(olho), altura - olho.offsetHeight - lugar(olho).y);
    desce = altura + a.altura + 8 - lugar(frase).y;
  } else {
    [breno, gatinho, olho].forEach((e) => mover(e, centro(e)));
  }
  [...frase.children].forEach((e) => mover(e, centro(e), desce));
  mover(botaoEntrar, centro(botaoEntrar), desce);

  const fundo = lugar(botaoEntrar).y + desce + botaoEntrar.offsetHeight + 28;
  const largura = naCapa('.palco').offsetWidth + 110;
  const cabe = Math.min(innerHeight / fundo, Math.max(1, innerWidth / largura), 1.35);
  raiz.style.setProperty('--cabe', cabe.toFixed(3));
}

function entrar(e) {
  if (!raiz.classList.contains('desligado')) return;
  raiz.classList.replace('desligado', 'ligando');
  setTimeout(() => raiz.classList.remove('ligando'), 3300);
  // Quem usa o teclado continua do botão seguinte.
  if (e && e.type === 'click' && e.detail === 0) {
    setTimeout(() => naCapa('.acao a').focus({ preventScroll: true }), 1800);
  }
}

if (raiz.classList.contains('desligado')) {
  montarCapa();
  addEventListener('resize', montarCapa);
  document.fonts.ready.then(montarCapa);
  botaoEntrar.addEventListener('click', entrar);

  // Quem já tenta rolar a página também entra, para ninguém ficar preso na capa.
  let toque = 0;
  addEventListener('wheel', (e) => { if (e.deltaY > 0) entrar(); }, { passive: true });
  addEventListener('touchstart', (e) => { toque = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', (e) => { if (toque - e.touches[0].clientY > 30) entrar(); }, { passive: true });
  addEventListener('keydown', (e) => {
    if (['ArrowDown', 'PageDown', 'End'].includes(e.key)) entrar();
  });
}

/* ===== 2. Carrossel dos projetos ===== */

const trilho = document.getElementById('trilho');
const cartoes = [...trilho.children];
const botaoAnterior = document.getElementById('anterior');
const botaoProximo = document.getElementById('proximo');
const posicao = document.getElementById('posicao');
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Até onde o trilho rola, e onde cada cartão começa.
const fimDoTrilho = () => trilho.scrollWidth - trilho.clientWidth;
const inicios = () =>
  cartoes.map((c) => Math.min(c.offsetLeft - cartoes[0].offsetLeft, fimDoTrilho()));

// Qual cartão está mais perto de uma posição.
function maisPerto(x) {
  const lista = inicios();
  let melhor = 0;
  lista.forEach((inicio, i) => {
    if (Math.abs(inicio - x) < Math.abs(lista[melhor] - x) - 1) melhor = i;
  });
  return melhor;
}

function irPara(i) {
  const indice = Math.max(0, Math.min(cartoes.length - 1, i));
  trilho.scrollTo({
    left: inicios()[indice],
    behavior: semMovimento ? 'auto' : 'smooth',
  });
}

// Setas: toques rápidos se somam, por isso o destino fica guardado por um instante.
let destino = -1;
let esqueceDestino = 0;

function andar(passo) {
  const lista = inicios();
  const atual = destino < 0 ? maisPerto(trilho.scrollLeft) : destino;
  const novo = Math.max(0, Math.min(cartoes.length - 1, atual + passo));
  destino = maisPerto(lista[novo]);
  irPara(destino);
  clearTimeout(esqueceDestino);
  esqueceDestino = setTimeout(() => { destino = -1; }, 600);
}

botaoAnterior.addEventListener('click', () => andar(-1));
botaoProximo.addEventListener('click', () => andar(1));

trilho.addEventListener('keydown', (e) => {
  const passo = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (!passo) return;
  e.preventDefault();
  andar(passo);
});

// Barrinha de posição e setas apagadas no começo e no fim.
function atualizar() {
  if (!trilho.clientWidth) return; // fechado no celular
  const fim = fimDoTrilho();
  const largura = (trilho.clientWidth / trilho.scrollWidth) * 100;
  const parte = fim > 0 ? trilho.scrollLeft / fim : 0;
  posicao.style.width = largura + '%';
  posicao.style.marginLeft = parte * (100 - largura) + '%';
  botaoAnterior.disabled = trilho.scrollLeft < 4;
  botaoProximo.disabled = trilho.scrollLeft > fim - 4;
}

trilho.addEventListener('scroll', atualizar, { passive: true });
const observador = new ResizeObserver(atualizar);
observador.observe(trilho);
atualizar();

// Arrastar com o mouse. No celular o dedo já rola o trilho sozinho.
let inicioMouse = null;
let ultimoMouse = 0;
let inicioRolagem = 0;
let soltar = 0;

trilho.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse' || e.button) return;
  inicioMouse = ultimoMouse = e.clientX;
  inicioRolagem = trilho.scrollLeft;
});

addEventListener('pointermove', (e) => {
  if (inicioMouse === null) return;
  const distancia = e.clientX - inicioMouse;
  if (Math.abs(distancia) > 4) {
    clearTimeout(soltar);
    trilho.classList.add('puxa');
  }
  if (trilho.classList.contains('puxa')) {
    trilho.scrollLeft = inicioRolagem - distancia;
    ultimoMouse = e.clientX;
  }
});

function largar() {
  if (inicioMouse === null) return;
  const distancia = ultimoMouse - inicioMouse;
  inicioMouse = null;
  if (!trilho.classList.contains('puxa')) return;
  const antes = maisPerto(inicioRolagem);
  const agora = maisPerto(trilho.scrollLeft);
  const puxouPouco = agora === antes && Math.abs(distancia) > 40;
  irPara(puxouPouco ? antes - Math.sign(distancia) : agora);
  soltar = setTimeout(() => trilho.classList.remove('puxa'), 450);
}

addEventListener('pointerup', largar);
addEventListener('pointercancel', largar);

/* ===== 3. Visitar projetos (só no celular) ===== */

const projetos = document.getElementById('projetos');
const botaoVisitar = document.getElementById('visitar');

function abrirProjetos(abre) {
  projetos.classList.toggle('aberto', abre);
  botaoVisitar.setAttribute('aria-expanded', abre);
  botaoVisitar.textContent = abre ? 'Fechar projetos' : 'Visitar projetos';
}

botaoVisitar.addEventListener('click', () => {
  abrirProjetos(!projetos.classList.contains('aberto'));
  projetos.scrollIntoView();
});

// O botão "Ver projetos" do começo já chega com eles abertos.
document.querySelectorAll('a[href="#projetos"]').forEach((a) => {
  a.addEventListener('click', () => abrirProjetos(true));
});
if (location.hash === '#projetos') abrirProjetos(true);

/* ===== 4. Copiar e-mail ===== */

const botaoCopiar = document.getElementById('copiar');

botaoCopiar.addEventListener('click', async () => {
  let aviso = 'E-mail copiado';
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch {
    // Navegador sem permissão: seleciona o e-mail na tela e tenta do jeito antigo.
    getSelection().selectAllChildren(document.querySelector('#con a'));
    if (!document.execCommand('copy')) aviso = 'Não copiou';
  }
  botaoCopiar.textContent = aviso;
  setTimeout(() => { botaoCopiar.textContent = 'Copiar e-mail'; }, 1800);
});
