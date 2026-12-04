(() => {
  const pills = document.querySelectorAll('.filter-pills .pill');
  const items = document.querySelectorAll('.bento-gallery .gallery-item');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;
      items.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  const serviceSelect = document.getElementById('serviceSelect');
  const shapeChips = document.querySelectorAll('#shapeGroup .chip');
  const clientName = document.getElementById('clientName');
  const preview = document.getElementById('messagePreview');
  const copyBtn = document.getElementById('copyMsgBtn');

  let selectedShape = 'Almond';

  function buildMessage() {
    const name = clientName.value.trim();
    const greeting = name ? `Olá Emili! Me chamo ${name}.` : 'Olá Emili!';
    return `${greeting} Gostaria de agendar ${serviceSelect.value} no formato ${selectedShape}. Quais horários você tem disponíveis? ✨`;
  }

  function updatePreview() {
    preview.textContent = buildMessage();
  }

  shapeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      shapeChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedShape = chip.dataset.value;
      updatePreview();
    });
  });

  document.querySelectorAll('.btn-select').forEach((btn) => {
    btn.addEventListener('click', () => {
      serviceSelect.value = btn.dataset.service;
      updatePreview();
      document.getElementById('agendamento').scrollIntoView({ behavior: 'smooth' });
    });
  });

  serviceSelect.addEventListener('change', updatePreview);
  clientName.addEventListener('input', updatePreview);

  copyBtn.addEventListener('click', async () => {
    const msg = buildMessage();
    try {
      await navigator.clipboard.writeText(msg);
      copyBtn.textContent = 'Mensagem copiada! Abrindo @e.gleicee_nail...';
    } catch {
      copyBtn.textContent = 'Abrindo @e.gleicee_nail...';
    }
    setTimeout(() => {
      window.open('https://www.instagram.com/e.gleicee_nail', '_blank', 'noopener');
      copyBtn.textContent = 'Copiar Mensagem & Abrir Instagram';
    }, 650);
  });

  updatePreview();
})();
