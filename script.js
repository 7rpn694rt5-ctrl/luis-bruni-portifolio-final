/* O HTML mantém os links disponíveis mesmo com JavaScript desativado. */
const menu = document.querySelector('#menu-principal');
const toggle = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 47rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = mobile.matches && !open;
}

function syncMenu() {
  const focusWasInMenu = menu.contains(document.activeElement);
  toggle.hidden = !mobile.matches;
  setMenu(false);
  if (mobile.matches && focusWasInMenu) toggle.focus();
}

document.body.classList.add('menu-ready');
syncMenu();
mobile.addEventListener('change', syncMenu);

toggle.addEventListener('click', () => setMenu(menu.hidden));

menu.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!mobile.matches || !link) return;

  const section = document.querySelector(link.hash);
  if (section) {
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  }
  setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

/* Preserva a proporção da capa e informa quando o arquivo falha. */
for (const image of document.querySelectorAll('.media img')) {
  function showPlaceholder() {
    image.hidden = true;
    image.previousElementSibling.hidden = false;
  }

  image.addEventListener('error', showPlaceholder);
  if (image.complete && image.naturalWidth === 0) showPlaceholder();
}

/* Os dados de contato ficam no HTML, junto ao conteúdo que será publicado. */
const email = document.querySelector('.contact-details').dataset.email.trim();
if (email) {
  const emailButton = document.querySelector('#send-email');
  document.querySelector('#email-status').textContent = email;
  emailButton.href = `mailto:${email}`;
  emailButton.removeAttribute('aria-disabled');
  emailButton.removeAttribute('role');
}
