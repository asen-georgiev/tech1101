
document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');

navToggle.addEventListener('click', () => {
  menu.classList.toggle('open');
  const expanded = menu.classList.contains('open');
  navToggle.setAttribute('aria-expanded', expanded);
});

menu.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-link]');
  if (!link) return;
  menu.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
});


const links = Array.from(document.querySelectorAll('a[data-link]'));
const sections = Array.from(document.querySelectorAll('[data-section]'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in-view');
    const id = entry.target.getAttribute('id');
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
  });
}, { threshold: 0.4 });

sections.forEach(section => observer.observe(section));

document.addEventListener('click', async (e) => {
  const btn = e.target.closest('.copy');
  if (!btn) return;
  const codeEl = btn.previousElementSibling?.querySelector('code');
  const text = codeEl ? codeEl.innerText : '';
  try {
    await navigator.clipboard.writeText(text);
    const old = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => (btn.textContent = old), 1000);
  } catch {
    alert('Clipboard unavailable');
  }
});
