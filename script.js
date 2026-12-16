(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  // Menu mobile
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });

  // Apparition au scroll
  var items = document.querySelectorAll('.svc li, .steps li, .price li, .grid3 .ph');
  items.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Formulaire de devis
  var form = document.getElementById('devis');
  var status = document.getElementById('form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = '';
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (f) {
      var bad = !f.value.trim();
      f.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) {
      status.textContent = 'Merci de remplir les champs obligatoires.';
      status.className = 'err';
      return;
    }
    if (form.action.indexOf('TODO') !== -1) {
      status.textContent = 'Formulaire non configuré : appelez ou écrivez-moi directement.';
      status.className = 'err';
      return;
    }
    status.textContent = 'Envoi en cours…';
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (r) {
      if (!r.ok) throw new Error();
      form.reset();
      status.textContent = 'Merci ! Votre demande est bien envoyée, je vous réponds vite.';
      status.className = 'ok';
    }).catch(function () {
      status.textContent = "Échec de l'envoi. Merci de réessayer ou de m'appeler.";
      status.className = 'err';
    });
  });
})();
