(() => {
  const cfg = window.CLIENT_CONFIG;
  if (!cfg) return;

  const validThemes = ['artistico', 'boutique', 'luxuoso'];
  const params = new URLSearchParams(window.location.search);
  let activeTheme = validThemes.includes(params.get('estilo'))
    ? params.get('estilo')
    : cfg.defaultTheme || 'artistico';

  function applyTheme(theme) {
    activeTheme = theme;
    document.body.className = `theme-${theme}`;
    document.querySelectorAll('.style-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
    const url = new URL(window.location.href);
    url.searchParams.set('estilo', theme);
    window.history.replaceState({}, '', url.toString());
  }

  // Render static content from CLIENT_CONFIG
  document.title = `${cfg.name} | ${cfg.role} — Salvador, BA`;
  document.getElementById('monogram').textContent = cfg.monogram;
  document.getElementById('brandName').textContent = cfg.name;
  document.getElementById('brandSub').textContent = cfg.role.toUpperCase();
  document.getElementById('heroEyebrow').textContent = `${cfg.location} • ${cfg.handle}`;
  document.getElementById('heroHeadline').innerHTML = cfg.headlineHtml;
  document.getElementById('heroLead').innerHTML = cfg.leadHtml;
  document.getElementById('heroImg').src = cfg.photos[0].src;
  document.getElementById('heroImg').alt = cfg.photos[0].alt;
  document.getElementById('heroBadgeKicker').textContent = cfg.badgeKicker;
  document.getElementById('heroBadgeTitle').textContent = cfg.badgeTitle;

  const metricsEl = document.getElementById('heroMetrics');
  metricsEl.innerHTML = cfg.metrics
    .map((m) => `<div><strong>${m.value}</strong><span>${m.label}</span></div>`)
    .join('');

  const servicesEl = document.getElementById('servicesGrid');
  servicesEl.innerHTML = cfg.services
    .map(
      (s, i) => `
      <article class="service-card">
        <span class="service-num">0${i + 1}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <button type="button" class="service-btn" data-service="${s.title}">Agendar este serviço →</button>
      </article>`
    )
    .join('');

  const galleryEl = document.getElementById('galleryGrid');
  galleryEl.innerHTML = cfg.photos
    .map(
      (p) => `
      <figure class="gallery-card">
        <img src="${p.src}" alt="${p.alt}" />
        <figcaption>
          <small>${p.tag}</small>
          <strong>${p.title}</strong>
        </figcaption>
      </figure>`
    )
    .join('');

  document.getElementById('pillarsKicker').textContent = cfg.pillarsKicker;
  document.getElementById('pillarsTitle').innerHTML = cfg.pillarsTitleHtml;
  document.getElementById('pillarsGrid').innerHTML = cfg.pillars
    .map(
      (p) => `
      <article class="pillar-card">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </article>`
    )
    .join('');

  document.getElementById('bookingTitle').innerHTML = cfg.bookingTitleHtml;
  document.getElementById('bookingLead').textContent = cfg.bookingLead;
  document.getElementById('bookingMeta').innerHTML = `
    <span>📍 ${cfg.location}</span>
    <span>📸 Instagram: ${cfg.handle}</span>
    <span>${cfg.whatsapp ? `📲 WhatsApp direto conectado` : `💬 Agendamento rápido via Instagram / WhatsApp`}</span>
  `;

  const serviceSelect = document.getElementById('bookingService');
  serviceSelect.innerHTML = cfg.services
    .map((s) => `<option value="${s.title}">${s.title}</option>`)
    .join('');

  const nameInput = document.getElementById('bookingName');
  const bookingBtn = document.getElementById('bookingSubmit');
  bookingBtn.textContent = cfg.whatsapp ? 'Agendar pelo WhatsApp →' : 'Copiar Mensagem & Abrir Instagram →';

  function buildMessage() {
    const client = nameInput.value.trim();
    const greet = client ? `Olá ${cfg.shortName}! Me chamo ${client}.` : `Olá ${cfg.shortName}!`;
    return `${greet} Gostaria de agendar ${serviceSelect.value}. Quais horários você tem disponíveis? ✨`;
  }

  function updateBookingAction() {
    const msg = buildMessage();
    if (cfg.whatsapp) {
      bookingBtn.href = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(msg)}`;
    } else {
      bookingBtn.href = cfg.instagramUrl;
    }
  }

  if (!cfg.whatsapp) {
    bookingBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildMessage());
      } catch {}
    });
  }

  document.querySelectorAll('.service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      serviceSelect.value = btn.dataset.service;
      updateBookingAction();
      document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
    });
  });

  serviceSelect.addEventListener('change', updateBookingAction);
  nameInput.addEventListener('input', updateBookingAction);

  document.getElementById('footerBrand').innerHTML = `<strong>${cfg.name}</strong> • ${cfg.location} • ${cfg.handle}`;
  document.getElementById('headerCta').href = '#agendar';

  document.querySelectorAll('.style-pill').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
  });

  updateBookingAction();
  applyTheme(activeTheme);
})();
