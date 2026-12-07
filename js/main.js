(function () {
  var S = window.SITE;
  function applyConfig(scope) {
    scope.querySelectorAll('[data-config]').forEach(function (el) { el.textContent = S[el.dataset.config] || ''; });
    scope.querySelectorAll('[data-tel]').forEach(function (el) { el.href = 'tel:' + S[el.dataset.tel].replace(/[^\d+]/g, ''); });
    scope.querySelectorAll('[data-mail]').forEach(function (el) { el.href = 'mailto:' + S.email; });
    scope.querySelectorAll('[data-whatsapp]').forEach(function (el) {
      if (S.whatsapp) { el.href = 'https://wa.me/' + S.whatsapp; el.hidden = false; }
    });
    scope.querySelectorAll('[data-map]').forEach(function (el) {
      el.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(S[el.dataset.map]) + '&output=embed';
    });
  }
  window.applyConfig = applyConfig;
  applyConfig(document);
  document.title = document.title.replace('NEW BRAND NAME', S.brandName);

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { el.classList.add('pre'); io.observe(el); });
  }

  var top = document.createElement('button');
  top.type = 'button'; top.className = 'to-top'; top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
  top.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.body.appendChild(top);
  addEventListener('scroll', function () { top.classList.toggle('show', scrollY > 500); }, { passive: true });

  var filters = document.querySelectorAll('[data-filter]'), items = [].slice.call(document.querySelectorAll('[data-category]'));
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      filters.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      items.forEach(function (i) { i.hidden = b.dataset.filter !== 'all' && i.dataset.category !== b.dataset.filter; });
    });
  });
  var box = document.getElementById('lightbox');
  if (box) {
    var img = box.querySelector('img'), cap = box.querySelector('figcaption'), current;
    var show = function (i) {
      current = i; var t = i.querySelector('img'); img.src = t.src; img.alt = t.alt; cap.textContent = i.dataset.caption;
    };
    var step = function (d) {
      var v = items.filter(function (i) { return !i.hidden; });
      show(v[(v.indexOf(current) + d + v.length) % v.length]);
    };
    items.forEach(function (i) { i.addEventListener('click', function () { show(i); box.showModal(); }); });
    box.querySelector('[data-close]').onclick = function () { box.close(); };
    box.querySelector('[data-prev]').onclick = function () { step(-1); };
    box.querySelector('[data-next]').onclick = function () { step(1); };
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
  }
})();
