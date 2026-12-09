window.initNavigation = function (slot) {
  var header = slot.querySelector('.site-header'), drawer = slot.querySelector('#drawer'),
    overlay = slot.querySelector('#overlay'), openBtn = slot.querySelector('#menu-open'),
    drops = [].slice.call(slot.querySelectorAll('.drop'));

  var onScroll = function () { header.classList.toggle('scrolled', scrollY > 10); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function setDrop(d, open) { d.classList.toggle('open', open); d.querySelector('button').setAttribute('aria-expanded', open); }
  function closeDrops(except) { drops.forEach(function (d) { if (d !== except) setDrop(d, false); }); }
  drops.forEach(function (d) {
    var btn = d.querySelector('button');
    btn.addEventListener('click', function () { var o = !d.classList.contains('open'); closeDrops(d); setDrop(d, o); });
    d.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { closeDrops(d); setDrop(d, true); } });
    d.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') setDrop(d, false); });
    d.addEventListener('focusout', function (e) { if (!d.contains(e.relatedTarget)) setDrop(d, false); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setDrop(d, true); setTimeout(function () { d.querySelector('a').focus(); }, 30); }
    });
  });

  function menu(open) {
    drawer.classList.toggle('open', open); overlay.classList.toggle('open', open);
    drawer.inert = !open; openBtn.setAttribute('aria-expanded', open);
    document.body.classList.toggle('menu-open', open);
    if (open) slot.querySelector('#menu-close').focus();
  }
  drawer.inert = true;
  openBtn.onclick = function () { menu(true); };
  slot.querySelector('#menu-close').onclick = function () { menu(false); openBtn.focus(); };
  overlay.onclick = function () { menu(false); };
  drawer.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  matchMedia('(min-width:1280px)').addEventListener('change', function (e) { if (e.matches) menu(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.drop')) closeDrops(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var d = slot.querySelector('.drop.open');
    if (d) { setDrop(d, false); d.querySelector('button').focus(); }
    if (drawer.classList.contains('open')) { menu(false); openBtn.focus(); }
  });

  // Active navigation state (supports dynamic product hash URLs)

  var clean = function (path) {
    return path.replace(/index\.html$/, '').replace(/\.html$/, '');
  };

  function updateActiveNavigation() {

    var here = clean(location.pathname);
    var hash = decodeURIComponent(location.hash.replace(/^#/, ''));

    var isCategoryPage = /\/(deposits|loans|services)\/$/.test(here);

    var navLinks = slot.querySelectorAll('a[data-nav]');

    // Clear previous active states
    navLinks.forEach(function (a) {
      a.removeAttribute('aria-current');

      var parent = a.closest('.drop, details');

      if (parent) {
        parent.classList.remove('current');
      }
    });

    navLinks.forEach(function (a) {

      var linkPath = clean(new URL(a.href).pathname);
      var isActive = false;

      // Normal page matching
      if (linkPath === here) {
        isActive = !isCategoryPage || !hash ||
          hash === 'deposit-overview' ||
          hash === 'loan-overview' ||
          hash === 'service-overview';
      }

      // Dynamic product matching using URL hash
      if (!isActive && isCategoryPage && hash) {

        if (linkPath.indexOf(here) === 0) {

          var productSlug = linkPath.slice(here.length);

          isActive = productSlug === hash;
        }
      }

      if (isActive) {

        a.setAttribute('aria-current', 'page');

        var parent = a.closest('.drop, details');

        if (parent) {
          parent.classList.add('current');

          if (parent.tagName === 'DETAILS') {
            parent.open = true;
          }
        }
      }

    });
  }

  // Set active state on page load
  updateActiveNavigation();

  // Update when URL changes
  window.addEventListener('hashchange', updateActiveNavigation);
  window.addEventListener('popstate', updateActiveNavigation);

  // Update after clicking navigation links
  document.addEventListener('click', function () {
    setTimeout(updateActiveNavigation, 0);
  });
};
