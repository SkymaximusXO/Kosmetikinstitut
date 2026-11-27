// Mobiles Menü
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('hauptnav');
if (toggle && nav) {
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    document.querySelector('.site-header').classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Schließen' : 'Menü';
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
}

// Header bekommt beim Scrollen einen Hintergrund, WhatsApp-Leiste erscheint auf dem Handy
const header = document.querySelector('.site-header');
const cta = document.querySelector('.mobile-cta');
const onScroll = () => {
  const y = window.scrollY;
  header && header.classList.toggle('scrolled', y > 20);
  if (cta) {
    const nearEnd = window.innerHeight + y > document.body.scrollHeight - 700;
    cta.classList.toggle('show', y > 500 && !nearEnd);
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Aktuelle Seite in der Navigation markieren
const path = location.pathname;
document.querySelectorAll('.nav ul a').forEach(a => {
  if (path.startsWith(new URL(a.href).pathname)) a.setAttribute('aria-current', 'page');
});

// Jahreszahl im Footer
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
