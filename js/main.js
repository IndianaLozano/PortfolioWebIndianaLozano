(function () {
  var t = document.querySelector('.nav-toggle'), m = document.getElementById('menu');
  t.addEventListener('click', function () {
    var open = m.classList.toggle('open');
    t.setAttribute('aria-expanded', open);
  });
  m.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { m.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); }
  });
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.card, .timeline li, .road li').forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
