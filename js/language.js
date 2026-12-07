/* English (default) / Marathi using the Google website translation widget.
   The Google script is requested only after a visitor chooses Marathi. */
(function () {
  function pref() { try { return localStorage.getItem('lang') || 'en'; } catch (e) { return 'en'; } }
  function cookie(value) {
    var end = value ? '' : ';expires=Thu, 01 Jan 1970 00:00:00 GMT';
    var base = 'googtrans=' + value + ';path=/' + end;
    document.cookie = base;
    var parts = location.hostname.split('.');
    if (parts.length > 1) {
      document.cookie = base + ';domain=.' + location.hostname;
      document.cookie = base + ';domain=.' + parts.slice(-2).join('.');
    }
  }
  var lang = pref();
  cookie(lang === 'mr' ? '/en/mr' : '');
  if (lang === 'mr') {
    var holder = document.createElement('div'); holder.id = 'google_translate_element'; document.body.appendChild(holder);
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'en,mr', autoDisplay: false }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.onerror = function () { alert('Marathi translation could not be loaded. Showing English.'); };
    document.body.appendChild(s);
  }
  window.initLanguage = function (slot) {
    slot.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang);
      b.addEventListener('click', function () {
        try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
        cookie(b.dataset.lang === 'mr' ? '/en/mr' : '');
        location.reload();
      });
    });
    var note = slot.querySelector('#translate-note');
    if (note) note.hidden = lang !== 'mr';
  };
})();
