const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#navigation');
const language = document.querySelector('[data-language]');
const wide = matchMedia('(min-width: 901px)');

function closeMenu(restoreFocus = false) {
  menu.setAttribute('aria-expanded', 'false');
  if (restoreFocus) menu.focus();
}

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu(!wide.matches);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
});

wide.addEventListener('change', () => closeMenu());

function updateLanguageLink() {
  language.hash = window.location.hash;
}

updateLanguageLink();
window.addEventListener('hashchange', updateLanguageLink);
