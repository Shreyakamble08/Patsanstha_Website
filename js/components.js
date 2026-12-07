/* Loads shared header and footer. Root path comes from <html data-root="../">. */
(function () {
  var root = document.documentElement.dataset.root || './';
  function asset(tag, attrs) {
    return new Promise(function (res, rej) {
      var el = document.createElement(tag);
      Object.assign(el, attrs); el.onload = res; el.onerror = rej; document.head.appendChild(el);
    });
  }
  function load(name) {
    var slot = document.getElementById('site-' + name);
    if (!slot || slot.dataset.loaded) return Promise.resolve();
    slot.dataset.loaded = '1';
    var base = root + 'components/' + name + '/' + name;
    return Promise.all([
      fetch(base + '.html').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }),
      asset('link', { rel: 'stylesheet', href: base + '.css' })
    ]).then(function (out) {
      slot.innerHTML = out[0].split('{{root}}').join(root);
      window.applyConfig(slot);
      return asset('script', { src: base + '.js' });
    }).then(function () {
      window.SiteComponents[name](slot);
    }).catch(function (err) {
      console.error('Component failed: ' + name, err);
      slot.innerHTML = '<p class="component-error">The site ' + name + ' could not be loaded. <a href="' + root + 'index.html">Home</a> · <a href="' + root + 'pages/contact.html">Contact</a></p>';
      throw err;
    });
  }
  window.SiteComponents = window.SiteComponents || {};
  Promise.all([load('header'), load('footer')]).then(function () {
    document.dispatchEvent(new CustomEvent('components:loaded'));
  }).catch(function () {});
})();
