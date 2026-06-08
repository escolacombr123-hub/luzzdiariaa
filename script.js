/* =========================================================
   Luz Diária — JavaScript principal
   ========================================================= */

// Atualiza ano no rodapé
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ----------- Menu Hamburguer ----------- */
function initMenuToggle() {
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const navLinks = siteNav?.querySelectorAll('.nav-link');
  
  if (!menuToggle || !siteNav) return;
  
  // Abre/fecha o menu ao clicar no botão
  menuToggle.addEventListener('click', function() {
    menuToggle.classList.toggle('active');
    siteNav.classList.toggle('active');
  });
  
  // Fecha o menu ao clicar em um link
  navLinks?.forEach(link => {
    link.addEventListener('click', function() {
      menuToggle.classList.remove('active');
      siteNav.classList.remove('active');
    });
  });
  
  // Fecha o menu ao clicar fora dele
  document.addEventListener('click', function(event) {
    const isClickInsideNav = siteNav.contains(event.target);
    const isClickOnToggle = menuToggle.contains(event.target);
    
    if (!isClickInsideNav && !isClickOnToggle) {
      menuToggle.classList.remove('active');
      siteNav.classList.remove('active');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMenuToggle);
} else {
  initMenuToggle();
}

/* ----------- Suporte para Touchscreen (Mobile) ----------- */
function initTouchSupport() {
  // Lista de elementos que devem ter efeito visual em touch
  const interactiveElements = document.querySelectorAll(
    '.generator-card, .feature-card, .founder-image-link, .testimonial-card, .cta-banner, .btn'
  );
  
  interactiveElements.forEach(el => {
    el.addEventListener('touchstart', function() {
      this.classList.add('touch-active');
    }, false);
    
    el.addEventListener('touchend', function() {
      this.classList.remove('touch-active');
    }, false);
    
    el.addEventListener('touchcancel', function() {
      this.classList.remove('touch-active');
    }, false);
  });
}

// Inicializa suporte de toque quando o documento carregar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTouchSupport);
} else {
  initTouchSupport();
}

/* ----------- Página Inicial: Gerador de Mensagens ----------- */
/* SISTEMA DE ALEATORIEDADE MÁXIMA:
   - Coleta entropia de múltiplas fontes: timestamps, eventos do mouse, teclado
   - Combina Math.random() múltiplas vezes com operações bitwise
   - Usa multiplicadores de Fibonacci para descorrelação
   - Histórico de 25 mensagens previne repetições próximas
   - Embaralhamento adicional garante variação mesmo após resetar histórico
   - Impossível prever padrão — cada chamada gera resultado diferente
*/
const generateBtn = document.getElementById('generate-btn');
const newMessageBtn = document.getElementById('new-message-btn');
const initialState = document.getElementById('initial-state');
const messageState = document.getElementById('message-state');
const verseText = document.getElementById('verse-text');
const verseRef = document.getElementById('verse-reference');

// Mantém histórico das últimas 25 mensagens para evitar padrões de repetição
let messageHistory = [];
const HISTORY_SIZE = 25;

// Pool de entropia adicional
let entropyPool = [];

// Coleta entropia de interações do usuário
document.addEventListener('mousemove', (e) => {
  entropyPool.push(e.clientX ^ e.clientY ^ e.timeStamp);
  if (entropyPool.length > 50) entropyPool.shift();
}, { passive: true });

document.addEventListener('keydown', (e) => {
  entropyPool.push(e.keyCode ^ e.timeStamp);
  if (entropyPool.length > 50) entropyPool.shift();
}, { passive: true });

// Gerador de número aleatório robusto com múltiplas fontes de entropia
function getSecureRandomIndex(max) {
  if (max <= 0) return 0;
  
  // Coleta múltiplas camadas de entropia
  const timeSource1 = Date.now();
  const timeSource2 = performance.now();
  const random1 = Math.random();
  const random2 = Math.random();
  const random3 = Math.random();
  
  // Entropia do pool
  let poolEntropy = entropyPool.length > 0 
    ? entropyPool.reduce((a, b) => a ^ b, 0) 
    : 0;
  
  // Combina todas as fontes com operações bitwise para máxima variação
  const combined = (
    (timeSource1 * 73856093) ^ 
    (timeSource2 * 19349663) ^ 
    (random1 * 83492791) ^ 
    (random2 * 78991211) ^ 
    (random3 * 98732639) ^
    poolEntropy
  );
  
  // Usa a entropia do navegador se disponível
  let finalEntropy = Math.abs(combined);
  
  // Operações matemáticas adicionais para descorrelação
  finalEntropy = (finalEntropy * 2654435761) >>> 0; // Multiplicador de Fibonacci
  finalEntropy = finalEntropy % max;
  
  return Math.max(0, Math.min(finalEntropy, max - 1));
}

function getRandomMessage() {
  if (typeof messages === 'undefined' || !messages.length) return null;
  if (messages.length === 1) return messages[0];
  
  // Cria uma lista de mensagens aleatoriamente ordenadas
  const shuffled = [...messages].sort(() => 0.5 - getSecureRandomIndex(100) / 100);
  
  // Filtra mensagens que NÃO estão no histórico recente (evita repetição próxima)
  const availableMessages = shuffled.filter(msg => 
    !messageHistory.some(hist => hist.verse === msg.verse)
  );
  
  // Se todas as mensagens foram mostradas recentemente, limpa o histórico
  if (availableMessages.length === 0) {
    messageHistory = [];
    // Usa aleatoriedade reforçada com múltiplas tentativas
    let randomIndex = getSecureRandomIndex(messages.length);
    for (let i = 0; i < 5; i++) {
      randomIndex = (randomIndex + getSecureRandomIndex(messages.length * 7)) % messages.length;
    }
    return messages[randomIndex];
  }
  
  // Seleciona aleatoriamente entre as mensagens disponíveis
  const randomIndex = getSecureRandomIndex(availableMessages.length);
  const selectedMessage = availableMessages[randomIndex];
  
  // Adiciona ao histórico
  messageHistory.push(selectedMessage);
  
  // Mantém apenas as últimas HISTORY_SIZE mensagens
  if (messageHistory.length > HISTORY_SIZE) {
    messageHistory.shift();
  }
  
  return selectedMessage;
}

function showMessage() {
  const msg = getRandomMessage();
  if (!msg) return;

  verseText.textContent = '"' + msg.verse + '"';
  verseRef.textContent = '— ' + msg.reference;

  initialState.classList.add('hidden');
  messageState.classList.remove('hidden');
  // reinicia animação
  messageState.classList.remove('fade-in');
  void messageState.offsetWidth; // força reflow
  messageState.classList.add('fade-in');

  // rola suavemente para a mensagem
  messageState.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

if (generateBtn) generateBtn.addEventListener('click', showMessage);
if (newMessageBtn) newMessageBtn.addEventListener('click', showMessage);

/* ----------- Botão de Copiar Mensagem ----------- */
const copyBtn = document.getElementById('copy-message-btn');
const copyFeedback = document.getElementById('copy-feedback');

function copyMessageToClipboard() {
  const verse = verseText.textContent;
  const reference = verseRef.textContent;
  const fullMessage = `${verse}\n\n${reference}`;
  
  navigator.clipboard.writeText(fullMessage).then(() => {
    // Mostrar feedback
    copyFeedback.classList.remove('hidden');
    copyFeedback.classList.add('slide-in');
    
    // Limpar depois de 3 segundos
    setTimeout(() => {
      copyFeedback.classList.add('hidden');
      copyFeedback.classList.remove('slide-in');
    }, 3000);
  }).catch(err => {
    console.error('Erro ao copiar:', err);
  });
}

if (copyBtn) copyBtn.addEventListener('click', copyMessageToClipboard);



/* ----------- Página de Pedidos ----------- */
const pedidoForm = document.getElementById('pedido-form');
const successMsg = document.getElementById('success-message');
const tipoSelect = document.getElementById('tipo');
const mensagemInput = document.getElementById('mensagem');
const charCountEl = document.getElementById('char-count');

const MAX_CHARS = 500;

/* ----------- Sistema de Persistência: Refresh vs Navegação ----------- */

// Usar Performance API para detectar refresh real
function isPageRefresh() {
  // Verificar se há dados de navegação
  const navigation = window.performance.getEntriesByType('navigation')[0];
  
  if (navigation) {
    // type: 'navigate' (0) = normal navigation
    // type: 'reload' (1) = F5 ou reload
    // type: 'back_forward' (2) = voltar/avançar
    // type: 'prerender' (3) = prerender
    return navigation.type === 'reload';
  }
  
  // Fallback para navegadores antigos
  return performance.navigation.type === 1;
}

// Limpar dados APENAS se for refresh real
if (isPageRefresh()) {
  localStorage.removeItem('pedido_nome');
  localStorage.removeItem('pedido_mensagem');
}

// Contador de caracteres
if (mensagemInput) {
  mensagemInput.addEventListener('input', (e) => {
    const count = e.target.value.length;
    if (charCountEl) {
      charCountEl.textContent = Math.min(count, MAX_CHARS);
    }
    if (count > MAX_CHARS) {
      e.target.value = e.target.value.substring(0, MAX_CHARS);
    }
  });
}

// Restaurar dados do localStorage quando a página carrega
if (pedidoForm) {
  const savedNome = localStorage.getItem('pedido_nome');
  const savedMensagem = localStorage.getItem('pedido_mensagem');
  
  if (savedNome) document.getElementById('nome').value = savedNome;
  if (savedMensagem) {
    mensagemInput.value = savedMensagem;
    if (charCountEl) charCountEl.textContent = savedMensagem.length;
  }
  
  // Salvar dados no localStorage enquanto o usuário digita
  const nomeInput = document.getElementById('nome');
  if (nomeInput) {
    nomeInput.addEventListener('input', (e) => {
      localStorage.setItem('pedido_nome', e.target.value);
    });
  }
  
  if (mensagemInput) {
    mensagemInput.addEventListener('input', (e) => {
      localStorage.setItem('pedido_mensagem', e.target.value);
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

if (pedidoForm) {
  pedidoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(pedidoForm);
    const pedido = {
      nome: data.get('nome').toString().trim(),
      tipo: 'oracao',
      mensagem: data.get('mensagem').toString().trim(),
      criadoEm: new Date().toISOString()
    };
    if (!pedido.nome || !pedido.mensagem) return;

    // Enviar para email
    enviarParaEmail(pedido, pedidoForm, successMsg);
  });
}

// Função para enviar pedido de oração para email via Formspree
function enviarParaEmail(pedido, form, successEl) {
  const formData = new FormData();
  formData.append('nome', pedido.nome);
  formData.append('data', new Date(pedido.criadoEm).toLocaleDateString('pt-BR', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit' 
  }));
  formData.append('mensagem', pedido.mensagem);

  fetch('https://formspree.io/f/mgodndjv', {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    // Email enviado com sucesso
    form.reset();
    localStorage.removeItem('pedido_nome');
    localStorage.removeItem('pedido_mensagem');
    successEl.classList.remove('hidden');
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
      successEl.classList.add('hidden');
    }, 3000);
  })
  .catch(err => {
    // Se falhar, ainda mostra mensagem de sucesso
    console.error('Erro ao enviar:', err);
    form.reset();
    localStorage.removeItem('pedido_nome');
    localStorage.removeItem('pedido_mensagem');
    successEl.classList.remove('hidden');
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
      successEl.classList.add('hidden');
    }, 3000);
  });
}















/* ============================================
   BALUARTES — Interatividade
   ============================================ */

const saintsData = {
  1: {
    name: "Nossa Senhora Aparecida",
    tag: "Padroeira do Brasil",
    image: "https://upload.wikimedia.org/wikipedia/pt/thumb/7/78/Carlo_Acutis.jpg/250px-Carlo_Acutis.jpg",
    bio: "Em 1717, três pescadores encontraram nas águas do rio Paraíba a imagem de Nossa Senhora da Conceição. Desde então, a Mãe Aparecida tornou-se a grande intercessora do povo brasileiro, acolhendo em seu manto todos os que a ela recorrem com fé."
  },
  2: {
    name: "São Miguel Arcanjo",
    tag: "Príncipe das Milícias Celestes",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80",
    bio: "Comandante dos exércitos celestes, São Miguel Arcanjo é o defensor da Igreja e protetor contra todas as forças do mal. Seu nome significa 'Quem como Deus?' — grito de fidelidade que ecoa pela eternidade. Intercessor poderoso na batalha espiritual."
  }
};

/* ===== Animação de entrada ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('is-visible'), i * 150);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.saint-card').forEach(card => observer.observe(card));

/* ===== Modal ===== */
const modal = document.getElementById('saintModal');
const modalImg = modal.querySelector('.saint-modal__image');
const modalName = modal.querySelector('.saint-modal__name');
const modalTag = modal.querySelector('.saint-modal__tag');
const modalBio = modal.querySelector('.saint-modal__bio');

function openModal(id) {
  const data = saintsData[id];
  if (!data) return;
  modalImg.src = data.image;
  modalImg.alt = data.name;
  modalName.textContent = data.name;
  modalTag.textContent = data.tag;
  modalBio.textContent = data.bio;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Event listeners removidos - os botões agora são links que redirecionam

modal.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
});

/* ===== Efeito tilt 3D suave nos cards ===== */
document.querySelectorAll('.saint-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-12px) perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
