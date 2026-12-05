// Services page: search + filters over the server-rendered catalogue.
// Every card is already in the HTML (rendered from _data/services.yml), so
// without JS the full list still shows; this script only hides/shows cards.
// Follows the site's init/reset pattern so it keeps working after SPA navigation.
(function () {
  'use strict';

  var servicesInitialized = false;

  window.initializeServices = function () {
    if (servicesInitialized) return;

    var root = document.getElementById('svc-explorer');
    if (!root) return;
    servicesInitialized = true;

    var toolbar = document.getElementById('svc-toolbar');
    var qInput = document.getElementById('svc-q');
    var instSel = document.getElementById('svc-inst');
    var countEl = document.getElementById('svc-count');
    var emptyEl = document.getElementById('svc-empty');
    var clearBtn = document.getElementById('svc-clear');
    var cards = Array.prototype.slice.call(root.querySelectorAll('.svc-card'));
    var groups = Array.prototype.slice.call(root.querySelectorAll('.svc-group'));
    var segBtns = Array.prototype.slice.call(root.querySelectorAll('.svc-seg__btn'));
    var chips = Array.prototype.slice.call(root.querySelectorAll('.svc-chip'));
    var areaLinks = Array.prototype.slice.call(root.querySelectorAll('.svc-areas__link'));

    var state = { q: '', listing: 'all', types: [], inst: '' };

    // Restore state from the URL (?q=&listing=&type=a,b&inst=) so filtered views can be shared.
    var params = new URLSearchParams(window.location.search);
    state.q = params.get('q') || '';
    state.listing = params.get('listing') || 'all';
    state.types = (params.get('type') || '').split(',').filter(Boolean);
    state.inst = params.get('inst') || '';

    toolbar.hidden = false;
    qInput.value = state.q;
    instSel.value = state.inst;

    function isFiltered() {
      return state.q !== '' || state.listing !== 'all' || state.types.length > 0 || state.inst !== '';
    }

    function matches(card) {
      if (state.listing === 'europe' && card.dataset.listing !== 'europe') return false;
      if (state.listing === 'ireland' && card.dataset.listing !== 'ireland') return false;
      if (state.listing === 'new' && card.dataset.new !== '1') return false;
      if (state.types.length && state.types.indexOf(card.dataset.type) === -1) return false;
      if (state.inst && (' ' + card.dataset.inst + ' ').indexOf(' ' + state.inst + ' ') === -1) return false;
      if (state.q) {
        var hay = card.dataset.search || '';
        var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
        for (var i = 0; i < terms.length; i++) {
          if (hay.indexOf(terms[i]) === -1) return false;
        }
      }
      return true;
    }

    function writeUrl() {
      var p = new URLSearchParams();
      if (state.q) p.set('q', state.q);
      if (state.listing !== 'all') p.set('listing', state.listing);
      if (state.types.length) p.set('type', state.types.join(','));
      if (state.inst) p.set('inst', state.inst);
      var qs = p.toString();
      var url = window.location.pathname + (qs ? '?' + qs : '');
      if (url !== window.location.pathname + window.location.search) {
        history.replaceState(history.state, '', url);
      }
    }

    function render() {
      var shown = 0;
      cards.forEach(function (c) {
        var ok = matches(c);
        c.hidden = !ok;
        if (ok) shown++;
      });
      groups.forEach(function (g) {
        var visible = g.querySelectorAll('.svc-card:not([hidden])').length;
        g.hidden = visible === 0;
        var link = root.querySelector('.svc-areas__link[data-area="' + g.dataset.area + '"]');
        if (link) {
          link.classList.toggle('is-empty', visible === 0);
          var n = link.querySelector('.svc-areas__n');
          if (n) n.textContent = visible;
        }
      });

      segBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.listing === state.listing));
      });
      chips.forEach(function (ch) {
        ch.setAttribute('aria-pressed', String(state.types.indexOf(ch.dataset.type) !== -1));
      });

      var filtered = isFiltered();
      countEl.textContent = filtered
        ? 'Showing ' + shown + ' of ' + cards.length + ' services'
        : cards.length + ' services, grouped by research area';
      clearBtn.hidden = !filtered;
      emptyEl.hidden = shown !== 0;
      writeUrl();
    }

    function clearAll() {
      state = { q: '', listing: 'all', types: [], inst: '' };
      qInput.value = '';
      instSel.value = '';
      render();
    }

    var debounce;
    qInput.addEventListener('input', function () {
      clearTimeout(debounce);
      debounce = setTimeout(function () {
        state.q = qInput.value.trim();
        render();
      }, 120);
    });
    qInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { qInput.value = ''; state.q = ''; render(); }
    });

    segBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.listing = b.dataset.listing;
        render();
      });
    });

    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        var t = ch.dataset.type;
        var i = state.types.indexOf(t);
        if (i === -1) state.types.push(t); else state.types.splice(i, 1);
        render();
      });
    });

    instSel.addEventListener('change', function () {
      state.inst = instSel.value;
      render();
    });

    clearBtn.addEventListener('click', clearAll);
    root.querySelectorAll('[data-clear]').forEach(function (b) { b.addEventListener('click', clearAll); });

    // In-page jumps (featured tiles, area links) must not be treated as SPA page loads.
    function scrollToEl(el) {
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    root.querySelectorAll('.svc-tile[data-jump]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var card = document.getElementById('svc-' + a.dataset.jump);
        if (card && card.hidden) clearAll();
        scrollToEl(card);
        if (card) {
          card.classList.remove('is-flash');
          void card.offsetWidth; // restart the animation
          card.classList.add('is-flash');
        }
      });
    });

    areaLinks.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        scrollToEl(document.getElementById('area-' + a.dataset.area));
      });
    });

    render();

    // Deep link to one service, e.g. /services/#svc-cancergd
    if (window.location.hash && window.location.hash.indexOf('#svc-') === 0) {
      var target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        if (target.hidden) clearAll();
        setTimeout(function () { scrollToEl(target); target.classList.add('is-flash'); }, 150);
      }
    }
  };

  window.resetServices = function () {
    servicesInitialized = false;
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initializeServices);
  } else {
    window.initializeServices();
  }
})();
