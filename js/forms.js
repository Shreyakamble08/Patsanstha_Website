/* Validation + submission. Nothing is stored in the browser. */
document.querySelectorAll('form[data-form]').forEach(function (form) {
  var status = form.querySelector('.form-status'), button = form.querySelector('[type=submit]'), label = button.innerHTML;
  function message(field) {
    var v = field.value.trim();
    if (field.type === 'checkbox') return field.required && !field.checked ? 'Please tick this box to continue.' : '';
    if (field.type === 'file') {
      var f = field.files[0];
      if (!f) return field.required ? 'Please attach your resume.' : '';
      if (!/\.(pdf|docx?)$/i.test(f.name)) return 'Upload a PDF, DOC or DOCX file.';
      return f.size > 5 * 1024 * 1024 ? 'File must be 5 MB or smaller.' : '';
    }
    if (field.required && !v) return 'This field is required.';
    if (v && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address.';
    if (v && field.type === 'tel' && !/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''))) return 'Enter a valid 10-digit Indian mobile number.';
    return '';
  }
  function check(field) {
    var m = message(field), out = form.querySelector('#' + field.id + '-error');
    field.setAttribute('aria-invalid', !!m); if (out) out.textContent = m;
    return !m;
  }
  var fields = [].slice.call(form.querySelectorAll('input:not([name=website]),select,textarea'));
  fields.forEach(function (f) {
    f.addEventListener(f.type === 'file' || f.type === 'checkbox' ? 'change' : 'blur', function () { check(f); });
  });
  function say(type, text) { status.className = 'form-status ' + type; status.textContent = text; }
  var product = new URLSearchParams(location.search).get('product'), select = form.querySelector('[name=interest]');
  if (product && select) [].forEach.call(select.options, function (o) { if (o.text === product) select.value = o.value; });

  form.addEventListener('submit', function (e) {
    e.preventDefault(); say('', '');
    var bad = fields.filter(function (f) { return !check(f); });
    if (bad.length) { bad[0].focus(); say('error', 'Please correct the highlighted fields.'); return; }
    if (form.website.value) return; /* honeypot */
    if (!window.SITE.formEndpoint) {
      say('error', 'Not sent: online submission is not active yet. Please call ' + window.SITE.phone + ' or email ' + window.SITE.email + '.');
      return;
    }
    button.disabled = true; button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending…';
    var abort = new AbortController(), timer = setTimeout(function () { abort.abort(); }, 20000);
    fetch(window.SITE.formEndpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: abort.signal })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('success', 'Thank you. Your submission has been received.'); })
      .catch(function () { say('error', 'Your submission could not be sent. Please try again or call us.'); })
      .finally(function () { clearTimeout(timer); button.disabled = false; button.innerHTML = label; });
  });
});
