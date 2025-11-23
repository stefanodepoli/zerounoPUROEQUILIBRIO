document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('main-nav');

  if (!hamburger || !nav) return;

  function closeNav() {
    nav.classList.remove('open');
    nav.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  function openNav() {
    nav.classList.add('open');
    nav.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  hamburger.addEventListener('click', function (e) {
    const isOpen = nav.classList.contains('open');
    if (isOpen) closeNav();
    else openNav();
  });

  // close when clicking outside (mobile)
  document.addEventListener('click', function (e) {
    if (!nav.classList.contains('open')) return;
    const target = e.target;
    if (!nav.contains(target) && !hamburger.contains(target)) {
      closeNav();
    }
  });

  // close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });
});