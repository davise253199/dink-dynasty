(function () {
  const cfg = window.DINK_DYNASTY_CONFIG || {};

  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config');
    if (cfg[key]) el.textContent = cfg[key];
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  const contact = document.getElementById('contact-link');
  if (cfg.contactEmail) {
    contact.href = `mailto:${cfg.contactEmail}`;
    contact.hidden = false;
  }

  const announcement = document.getElementById('announcement');
  if (cfg.announcement) {
    announcement.textContent = cfg.announcement;
    announcement.hidden = false;
  }

  const calLink = String(cfg.calLink || '').trim();
  const configured = calLink && !calLink.includes('YOUR-CAL-USERNAME');
  const setupState = document.getElementById('setup-state');
  const embed = document.getElementById('cal-embed');
  const directBookingLink = document.getElementById('direct-booking-link');

  if (configured && directBookingLink) {
    directBookingLink.href = `https://cal.com/${calLink}`;
  }

  if (!configured) {
    embed.hidden = true;
    setupState.hidden = false;
    return;
  }

  // Official Cal.com embed loader.
  (function (C, A, L) {
    let p = function (a, ar) { a.q.push(ar); };
    let d = C.document;
    C.Cal = C.Cal || function () {
      let cal = C.Cal;
      let ar = arguments;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        d.head.appendChild(d.createElement('script')).src = A;
        cal.loaded = true;
      }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); };
        const namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === 'string') {
          cal.ns[namespace] = cal.ns[namespace] || api;
          p(cal.ns[namespace], ar);
          p(cal, ['initNamespace', namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');

  Cal('init', { origin: 'https://cal.com' });
  Cal('inline', { elementOrSelector: '#cal-embed', calLink });
  Cal('ui', {
    hideEventTypeDetails: false,
    styles: {
      body: { background: '#09090a' },
      eventTypeListItem: { background: '#111113' }
    },
    cssVarsPerTheme: {
      dark: {
        'cal-brand': '#f0f0ee',
        'cal-brand-emphasis': '#ffffff',
        'cal-brand-text': '#080808',
        'cal-brand-subtle': '#b9babd',
        'cal-text': '#d6d6d7',
        'cal-text-emphasis': '#ffffff',
        'cal-text-subtle': '#9a9b9f',
        'cal-text-muted': '#67686c',
        'cal-bg': '#09090a',
        'cal-bg-emphasis': '#171719',
        'cal-border': '#2b2c2f'
      },
      light: {
        'cal-brand': '#111113',
        'cal-brand-emphasis': '#000000',
        'cal-brand-text': '#ffffff'
      }
    }
  });
})();
