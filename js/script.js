/* Portfólio Breno Gatinho
   1. Carrossel dos projetos: passa com o dedo, arrastando o mouse, nas setas ou no teclado.
   2. Botão que copia o e-mail. */

const EMAIL = 'Brenogj2023@gmail.com';

/* ===== 1. Carrossel dos projetos ===== */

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

/* ===== 2. Copiar e-mail ===== */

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
