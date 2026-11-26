// Mobiles Menü
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('hauptnav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Schließen' : 'Menü';
    document.body.style.overflow = open ? 'hidden' : '';
  });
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
