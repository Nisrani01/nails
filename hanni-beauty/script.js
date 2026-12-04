(() => {
  const hbService = document.getElementById('hbService');
  const hbPeriod = document.getElementById('hbPeriod');
  const hbName = document.getElementById('hbName');
  const hbWaBtn = document.getElementById('hbWaBtn');

  function updateLink() {
    const name = hbName.value.trim();
    const greeting = name ? `Olá Hanni! Me chamo ${name}.` : 'Olá Hanni!';
    const msg = `${greeting} Gostaria de agendar ${hbService.value} (preferência: ${hbPeriod.value}). Quais horários estão disponíveis? 🤍✨`;
    hbWaBtn.href = `https://wa.me/5571996728300?text=${encodeURIComponent(msg)}`;
  }

  document.querySelectorAll('.select-service').forEach((btn) => {
    btn.addEventListener('click', () => {
      hbService.value = btn.dataset.service;
      updateLink();
      document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
    });
  });

  hbService.addEventListener('change', updateLink);
  hbPeriod.addEventListener('change', updateLink);
  hbName.addEventListener('input', updateLink);
  updateLink();
})();
