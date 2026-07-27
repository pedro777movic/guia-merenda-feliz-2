// Scroll reveal — leve, sem dependências externas
(function () {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(function (el) { observer.observe(el); });
})();

// Notificações de prova social — exemplos ilustrativos em rotação
(function () {
  var toast = document.getElementById('social-toast');
  if (!toast) return;
  var nameEl = document.getElementById('social-toast-name');
  var metaEl = document.getElementById('social-toast-meta');
  var closeBtn = toast.querySelector('.social-toast-close');

  var entries = [
    ['Ana', 'Porto Alegre, RS', '15 minutos'],
    ['Camila', 'São Paulo, SP', '8 minutos'],
    ['Juliana', 'Belo Horizonte, MG', '22 minutos'],
    ['Fernanda', 'Curitiba, PR', '5 minutos'],
    ['Patrícia', 'Recife, PE', '31 minutos'],
    ['Aline', 'Fortaleza, CE', '12 minutos'],
    ['Luciana', 'Salvador, BA', '19 minutos'],
    ['Mariana', 'Rio de Janeiro, RJ', '3 minutos']
  ];

  var dismissed = false;
  var lastIndex = -1;
  var hideTimer = null;

  function showNext() {
    if (dismissed) return;
    var i;
    do { i = Math.floor(Math.random() * entries.length); } while (i === lastIndex && entries.length > 1);
    lastIndex = i;
    var e = entries[i];
    nameEl.textContent = e[0];
    metaEl.textContent = 'há ' + e[2] + ' \u00b7 ' + e[1];
    toast.classList.add('show');
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { toast.classList.remove('show'); }, 6000);
  }

  closeBtn.addEventListener('click', function () {
    dismissed = true;
    toast.classList.remove('show');
  });

  setTimeout(showNext, 4000);
  setInterval(function () { if (!dismissed) showNext(); }, 13000);
})();
