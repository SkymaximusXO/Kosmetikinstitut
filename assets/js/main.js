// Mobiles Menü
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('hauptnav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Schließen' : 'Menü';
  });
}

// Aktuelle Seite in der Navigation markieren
const path = location.pathname.replace(/index\.html$/, '');
document.querySelectorAll('.nav ul a').forEach(a => {
  const href = new URL(a.href).pathname;
  if (path.startsWith(href)) a.setAttribute('aria-current', 'page');
});

// Jahreszahl im Footer
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
