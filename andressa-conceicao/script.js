(() => {
  const toggles = document.querySelectorAll('.toggle-btn');
  const waName = document.getElementById('waName');
  const waDetail = document.getElementById('waDetail');
  const waSendBtn = document.getElementById('waSendBtn');

  let currentMode = 'Atendimento de Unhas';

  function updateWhatsAppLink() {
    const name = waName.value.trim();
    const detail = waDetail.value.trim();
    const intro = name ? `Olá Andressa! Me chamo ${name}.` : 'Olá Andressa!';
    const topicText =
      currentMode === 'Informações sobre o Curso'
        ? 'Gostaria de saber mais informações sobre o seu curso de Nail Designer.'
        : `Gostaria de agendar um horário para ${currentMode}.`;
    const extra = detail ? ` Detalhes: ${detail}` : '';
    const text = encodeURIComponent(`${intro} ${topicText}${extra} 💅🏽✨`);
    waSendBtn.href = `https://wa.me/5571981864036?text=${text}`;
  }

  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      toggles.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;
      updateWhatsAppLink();
    });
  });

  document.querySelectorAll('.link-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentMode = btn.dataset.topic;
      toggles[0].classList.add('active');
      toggles[1].classList.remove('active');
      waDetail.value = btn.dataset.topic;
      updateWhatsAppLink();
      document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
    });
  });

  waName.addEventListener('input', updateWhatsAppLink);
  waDetail.addEventListener('input', updateWhatsAppLink);
  updateWhatsAppLink();
})();
