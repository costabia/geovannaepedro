const navbar = document.querySelector('.navbar');
const toggle = document.querySelector('.menu-toggle');
const introScreen = document.querySelector('#intro-screen');
const enterButton = document.querySelector('#enter-button');
const heroVideo = document.querySelector('#hero-video');
const videoLoader = document.querySelector('#video-loader');
const lodgingOpen = document.querySelector('#lodging-open');
const lodgingDialog = document.querySelector('#lodging-dialog');
const lodgingClose = document.querySelector('.lodging-close');
const beautyOpen = document.querySelector('#beauty-open');
const beautyDialog = document.querySelector('#beauty-dialog');
const beautyClose = document.querySelector('.beauty-close');
const giftGrid = document.querySelector('#gift-grid');
const giftDialog = document.querySelector('#gift-dialog');
const giftDialogClose = document.querySelector('#gift-dialog-close');
const giftDialogName = document.querySelector('#gift-dialog-name');
const giftDialogAmount = document.querySelector('#gift-dialog-amount');
const giftRecipient = document.querySelector('#gift-recipient');
const giftPayload = document.querySelector('#gift-payload');
const giftModalCopy = document.querySelector('#gift-modal-copy');
const giftModalFeedback = document.querySelector('#gift-modal-feedback');
const countdownDays = document.querySelector('[data-countdown-days]');
const countdownHours = document.querySelector('[data-countdown-hours]');
const countdownMinutes = document.querySelector('[data-countdown-minutes]');
const countdownSeconds = document.querySelector('[data-countdown-seconds]');

const pixRecipient = {
  key: '+5521995421608',
  name: 'GEOVANNA DE MORAIS LOPES',
  displayName: 'Geovanna de Morais Lopes',
  city: 'SAO PAULO'
};

const giftIdeas = [
  ['Um café da manhã especial para os recém-casados', 100, 0],
  ['Uma plantinha para o nosso novo lar', 150, 1],
  ['Um vasinho de flores para a casa', 180, 2],
  ['Primeiro cafezinho a dois na casa nova', 200, 3],
  ['Um mimo para deixar a sala mais aconchegante', 250, 22],
  ['Ajuda para comprar tupperware e nunca mais achar a tampa', 300, 17],
  ['Noite de pizza depois da mudança', 350, 6],
  ['Uma sobremesa para celebrar cada mês juntos', 400, 7],
  ['Livros de receitas para nossas aventuras na cozinha', 450, 8],
  ['Cota “Deus me livre casar e não ter air fryer”', 500, 26],
  ['Uma noite de cinema e pipoca', 600, 9],
  ['Ajuda para a primeira compra do mercado', 650, 10],
  ['Um jantar feito a quatro mãos', 750, 11],
  ['Ajuda para o marido aceitar as almofadas decorativas', 770, 16],
  ['Pix para comprar arroz, carne, feijão e fingir que sabemos fazer comida', 800, 17],
  ['Ajuda para comprar temperos além de sal e alho', 850, 15],
  ['Contribuição para a nossa lua de mel', 900, 12],
  ['Ajuda para a primeira conta de luz do casal', 1000, 21],
  ['Pix para a primeira faxina pós-casamento', 1100, 27],
  ['Um cantinho verde para a casa', 1200, 13],
  ['Jogo de panela', 1300, 25],
  ['Cota “ela viu no Pinterest e agora precisa”', 1500, 19],
  ['Pix para jantar chique sem olhar o preço', 1700, 11],
  ['Ajuda para comprar coisas que ninguém sabe o nome, mas a casa precisa', 2000, 18],
  ['Cota “acabou o dinheiro, mas sobrou amor”', 2200, 28],
  ['Pix para a lua de mel não virar passeio no shopping', 2500, 12],
  ['Cota “café, oração e boleto”', 3000, 23],
  ['Pix para o casal nunca mais trabalhar', 5000, 28],
  ['Ajuda para montar a casa sem surtar', 4000, 18],
  ['Pix para pagar o susto do orçamento do casamento', 4500, 23],
  ['Pix para o noivo não comer só miojo', 4800, 24],
  ['Cota “primeira comprinha de mercado e já deu R$700”', 700, 17]
];

const formatBRL = (amount) => new Intl.NumberFormat('pt-BR', {
  style: 'currency', currency: 'BRL'
}).format(amount);

function pixField(id, value) {
  const text = String(value);
  return `${id}${String(text.length).padStart(2, '0')}${text}`;
}

function crc16Pix(value) {
  let crc = 0xffff;
  for (const character of value) {
    crc ^= character.charCodeAt(0) << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function createPixPayload(amount) {
  const merchantAccount = pixField('00', 'BR.GOV.BCB.PIX') + pixField('01', pixRecipient.key);
  const payload = [
    pixField('00', '01'),
    pixField('01', '11'),
    pixField('26', merchantAccount),
    pixField('52', '0000'),
    pixField('53', '986'),
    pixField('54', amount.toFixed(2)),
    pixField('58', 'BR'),
    pixField('59', pixRecipient.name),
    pixField('60', pixRecipient.city),
    pixField('62', pixField('05', '***')),
    '6304'
  ].join('');
  return payload + crc16Pix(payload);
}

giftIdeas.sort((a, b) => a[1] - b[1]).forEach(([title, amount, photoIndex]) => {
  const card = document.createElement('article');
  card.className = 'gift-card';
  const photo = document.createElement('div');
  photo.className = 'gift-photo';
  photo.setAttribute('role', 'img');
  photo.setAttribute('aria-label', `Foto minimalista: ${title}`);
  photo.style.setProperty('--gift-photo-x', `${(photoIndex % 4) * (100 / 3)}%`);
  photo.style.setProperty('--gift-photo-y', `${Math.floor(photoIndex / 4) * (100 / 7)}%`);
  const name = document.createElement('h3');
  name.textContent = title;
  const price = document.createElement('p');
  price.className = 'gift-price';
  price.textContent = formatBRL(amount);
  const button = document.createElement('button');
  button.className = 'gift-copy';
  button.type = 'button';
  button.textContent = 'Escolher presente';
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    giftDialogName.textContent = title;
    giftDialogAmount.textContent = formatBRL(amount);
    giftRecipient.textContent = `Recebedor: ${pixRecipient.displayName}`;
    giftPayload.value = createPixPayload(amount);
    giftModalFeedback.textContent = '';
    giftModalCopy.textContent = 'Copiar Pix';
    giftDialog.showModal();
  });
  card.append(photo, name, price, button);
  giftGrid.append(card);
});

giftDialogClose.addEventListener('click', () => giftDialog.close());
giftDialog.addEventListener('click', (event) => {
  if (event.target === giftDialog) giftDialog.close();
});
giftModalCopy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(giftPayload.value);
    giftModalFeedback.textContent = 'Pix copiado. Agora é só colar no app do seu banco.';
    giftModalCopy.textContent = 'Pix copiado';
  } catch {
    giftPayload.focus();
    giftPayload.select();
    giftModalFeedback.textContent = 'Selecione e copie o código para colar no app do seu banco.';
  }
});

const weddingDate = new Date('2027-04-21T15:30:00-03:00').getTime();
function updateCountdown() {
  const remaining = Math.max(0, weddingDate - Date.now());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  countdownDays.textContent = String(days).padStart(2, '0');
  countdownHours.textContent = String(hours).padStart(2, '0');
  countdownMinutes.textContent = String(minutes).padStart(2, '0');
  countdownSeconds.textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

function revealIntroCover() {
  if (!document.body.classList.contains('video-loading')) return;
  document.body.classList.remove('video-loading');
  window.clearTimeout(videoReadyFallback);
  introScreen.addEventListener('transitionend', (event) => {
    if (event.target !== introScreen || event.propertyName !== 'opacity') return;
    videoLoader.classList.add('is-done');
    window.setTimeout(() => videoLoader.remove(), 350);
  }, { once: true });
}

const videoReadyFallback = window.setTimeout(revealIntroCover, 8000);
if (heroVideo.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
  revealIntroCover();
} else {
  heroVideo.addEventListener('loadeddata', revealIntroCover, { once: true });
  heroVideo.addEventListener('canplay', revealIntroCover, { once: true });
  heroVideo.addEventListener('error', revealIntroCover, { once: true });
  heroVideo.load();
}

enterButton.addEventListener('click', async () => {
  heroVideo.currentTime = 0;
  enterButton.disabled = true;
  try {
    await heroVideo.play();
  } catch {
    enterButton.disabled = false;
    enterButton.textContent = 'Toque para reproduzir';
    return;
  }
  document.body.classList.remove('site-locked');
  introScreen.classList.add('is-leaving');
  window.setTimeout(() => introScreen.remove(), 950);
});

toggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('menu-open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => {
  navbar.classList.remove('menu-open');
  toggle.setAttribute('aria-expanded', 'false');
}));

lodgingOpen.addEventListener('click', () => lodgingDialog.showModal());
lodgingClose.addEventListener('click', () => lodgingDialog.close());
lodgingDialog.addEventListener('click', (event) => {
  if (event.target === lodgingDialog) lodgingDialog.close();
});
beautyOpen.addEventListener('click', () => beautyDialog.showModal());
beautyClose.addEventListener('click', () => beautyDialog.close());
beautyDialog.addEventListener('click', (event) => {
  if (event.target === beautyDialog) beautyDialog.close();
});
