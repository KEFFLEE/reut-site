// mobile menu
document.querySelector('.menu-btn')?.addEventListener('click', e => {
  const h = document.querySelector('.site-header');
  h.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', h.classList.contains('open'));
});
// slideshows
document.querySelectorAll('.slider').forEach(s => {
  const imgs = [...s.querySelectorAll('img')];
  if (imgs.length < 2) return;
  let i = 0, t;
  const go = n => { imgs[i].classList.remove('on'); i = (n + imgs.length) % imgs.length; imgs[i].classList.add('on'); };
  const auto = () => { clearInterval(t); t = setInterval(() => go(i + 1), 5000); };
  s.querySelector('.next').onclick = () => { go(i + 1); auto(); };
  s.querySelector('.prev').onclick = () => { go(i - 1); auto(); };
  auto();
});
