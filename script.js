const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
const items = {
  perfume: ['Хош иіс', 'CHANEL N°5 — сән үйінің ең танымал хош иістерінің бірі.'],
  fashion: ['Сән', 'Классикалық силуэттер, әсем бөлшектер және дара стиль.'],
  beauty: ['Сұлулық', 'Макияж бен тері күтімі арқылы өз сұлулығыңызды айқындаңыз.']
};
const dialog = document.querySelector('#details');
document.querySelectorAll('[data-item]').forEach(button => button.addEventListener('click', () => {
  const [title, text] = items[button.dataset.item];
  document.querySelector('#detail-title').textContent = title;
  document.querySelector('#detail-text').textContent = text;
  dialog.showModal();
}));
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
