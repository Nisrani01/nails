(() => {
  // Personalize back links when opened from a specific client's exclusive portfolio
  const clientMap = {
    emili: { name: 'Emili Gleice', path: '../emili-gleice/index.html' },
    andressa: { name: 'Andressa Conceição', path: '../andressa-conceicao/index.html' },
    hanni: { name: 'Hanni Beauty', path: '../hanni-beauty/index.html' }
  };
  const clienteKey = new URLSearchParams(window.location.search).get('cliente');
  if (clienteKey && clientMap[clienteKey]) {
    const info = clientMap[clienteKey];
    const backLink = document.getElementById('backToPortfolio');
    const tierCta = document.getElementById('tierEssencialCta');
    const footerLinks = document.getElementById('funcFooterLinks');
    const footerText = document.getElementById('funcFooterText');
    if (backLink) {
      backLink.href = info.path;
      backLink.textContent = `← Voltar aos 3 Estilos de ${info.name}`;
    }
    if (tierCta) {
      tierCta.href = info.path;
      tierCta.textContent = `Ver os 3 Estilos de ${info.name} →`;
    }
    if (footerText) {
      footerText.innerHTML = `<strong>NFCS Dev</strong> — Demonstração exclusiva para <strong>${info.name}</strong>`;
    }
    if (footerLinks) {
      footerLinks.innerHTML = `<a href="${info.path}">Voltar aos 3 Estilos de ${info.name}</a>`;
    }
  }

  const days = ['Hoje', 'Amanhã', 'Sexta', 'Sábado'];
  const baseSlots = ['09:00', '10:30', '13:30', '15:00', '16:30', '18:00', '19:30'];

  const bookings = [
    { day: 'Hoje', time: '09:00', client: 'Beatriz Lima', service: 'Alongamento em Gel', price: 150, pixPaid: true, isNew: false },
    { day: 'Hoje', time: '13:30', client: 'Larissa Souza', service: 'Postiça Realista', price: 95, pixPaid: true, isNew: false },
    { day: 'Amanhã', time: '10:30', client: 'Fernanda Costa', service: 'Manutenção / Retorno', price: 100, pixPaid: true, isNew: false }
  ];

  let selectedService = { name: 'Alongamento em Gel', price: 150, duration: '2h00' };
  let selectedDay = 'Hoje';
  let selectedTime = '15:00';

  const serviceBtns = document.querySelectorAll('.svc-btn');
  const dayPillsEl = document.getElementById('dayPills');
  const timeGridEl = document.getElementById('timeGrid');
  const requirePixEl = document.getElementById('requirePix');
  const pixSummaryEl = document.getElementById('pixSummary');
  const confirmBtn = document.getElementById('confirmBookingBtn');
  const toastEl = document.getElementById('bookingToast');
  const nameInput = document.getElementById('demoClientName');

  const kpiCountEl = document.getElementById('kpiCount');
  const kpiRevenueEl = document.getElementById('kpiRevenue');
  const kpiPixEl = document.getElementById('kpiPix');
  const agendaListEl = document.getElementById('agendaList');
  const waBubbleEl = document.getElementById('waBubble');

  function isSlotBooked(day, time) {
    return bookings.some((b) => b.day === day && b.time === time);
  }

  function renderDays() {
    dayPillsEl.innerHTML = '';
    days.forEach((day) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `day-pill${day === selectedDay ? ' active' : ''}`;
      btn.textContent = day;
      btn.addEventListener('click', () => {
        selectedDay = day;
        selectedTime = baseSlots.find((t) => !isSlotBooked(selectedDay, t)) || '';
        renderDays();
        renderTimes();
        renderAdmin();
      });
      dayPillsEl.appendChild(btn);
    });
  }

  function renderTimes() {
    timeGridEl.innerHTML = '';
    baseSlots.forEach((time) => {
      const booked = isSlotBooked(selectedDay, time);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `time-btn${booked ? ' booked' : ''}${time === selectedTime && !booked ? ' active' : ''}`;
      btn.textContent = time;
      btn.disabled = booked;
      btn.addEventListener('click', () => {
        selectedTime = time;
        renderTimes();
        updateWhatsAppPreview();
      });
      timeGridEl.appendChild(btn);
    });
  }

  function updatePixSummary() {
    const signal = Math.round(selectedService.price * 0.3);
    const rest = selectedService.price - signal;
    if (requirePixEl.checked) {
      pixSummaryEl.textContent = `Sinal Pix para reserva: R$ ${signal},00 (30%) • Restante no atendimento: R$ ${rest},00`;
    } else {
      pixSummaryEl.textContent = `Agendamento sem sinal antecipado • Valor no atendimento: R$ ${selectedService.price},00`;
    }
    updateWhatsAppPreview();
  }

  function updateWhatsAppPreview() {
    const client = nameInput.value.trim() || 'Cliente';
    const signal = Math.round(selectedService.price * 0.3);
    const pixLine = requirePixEl.checked
      ? `\n💸 Sinal Pix (30%): R$ ${signal},00 — Confirmado`
      : '';
    waBubbleEl.textContent =
      `Olá ${client}! ✨ Seu horário foi reservado com sucesso:\n` +
      `💅 Serviço: ${selectedService.name} (${selectedService.duration})\n` +
      `🗓️ Data: ${selectedDay} às ${selectedTime || '—'}${pixLine}\n` +
      `🔔 Enviaremos um lembrete automático 24h antes!`;
  }

  function renderAdmin() {
    const dayBookings = bookings.filter((b) => b.day === selectedDay);
    const totalRev = dayBookings.reduce((sum, b) => sum + b.price, 0);
    const totalPix = dayBookings.reduce((sum, b) => sum + (b.pixPaid ? Math.round(b.price * 0.3) : 0), 0);

    kpiCountEl.textContent = String(dayBookings.length);
    kpiRevenueEl.textContent = `R$ ${totalRev}`;
    kpiPixEl.textContent = `R$ ${totalPix}`;

    agendaListEl.innerHTML = '';
    if (!dayBookings.length) {
      agendaListEl.innerHTML = '<p style="color:#a6a19b;font-size:0.85rem;">Nenhum horário agendado para este dia ainda. Faça um teste ao lado!</p>';
    } else {
      dayBookings
        .slice()
        .sort((a, b) => a.time.localeCompare(b.time))
        .forEach((item) => {
          const div = document.createElement('div');
          div.className = `agenda-item${item.isNew ? ' is-new' : ''}`;
          div.innerHTML = `
            <div class="agenda-meta">
              <strong>${item.time} • ${item.client}</strong>
              <span>${item.service} — R$ ${item.price}</span>
            </div>
            <span class="status-pill">${item.pixPaid ? 'Pix Confirmado' : 'Reservado'}</span>
          `;
          agendaListEl.appendChild(div);
        });
    }
    updateWhatsAppPreview();
  }

  serviceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      serviceBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedService = {
        name: btn.dataset.name,
        price: Number(btn.dataset.price),
        duration: btn.dataset.duration
      };
      updatePixSummary();
    });
  });

  requirePixEl.addEventListener('change', updatePixSummary);
  nameInput.addEventListener('input', updateWhatsAppPreview);

  confirmBtn.addEventListener('click', () => {
    if (!selectedTime || isSlotBooked(selectedDay, selectedTime)) {
      toastEl.textContent = 'Selecione um horário disponível para testar o agendamento.';
      toastEl.classList.remove('hidden');
      return;
    }

    const client = nameInput.value.trim() || 'Nova Cliente';
    bookings.push({
      day: selectedDay,
      time: selectedTime,
      client,
      service: selectedService.name,
      price: selectedService.price,
      pixPaid: requirePixEl.checked,
      isNew: true
    });

    toastEl.textContent = `✓ Horário ${selectedDay} às ${selectedTime} bloqueado automaticamente e adicionado ao Painel da Profissional!`;
    toastEl.classList.remove('hidden');

    selectedTime = baseSlots.find((t) => !isSlotBooked(selectedDay, t)) || '';
    renderTimes();
    renderAdmin();
  });

  renderDays();
  renderTimes();
  updatePixSummary();
  renderAdmin();

  // --- Studio Pro Interactive Tabs ---
  const proTabs = document.querySelectorAll('.pro-tab');
  const proPanes = document.querySelectorAll('.pro-pane');

  proTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      proTabs.forEach((t) => t.classList.remove('active'));
      proPanes.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
    });
  });

  // 1. Controle de Retorno (15-21 dias)
  const returnClients = [
    { name: 'Ana Paula', service: 'Alongamento em Gel', daysAgo: 19, invited: false },
    { name: 'Camila Ferreira', service: 'Postiça Realista', daysAgo: 16, invited: false },
    { name: 'Tainá Oliveira', service: 'Alongamento + Nail Art 3D', daysAgo: 21, invited: false }
  ];

  const returnListEl = document.getElementById('returnList');
  const returnWaBubbleEl = document.getElementById('returnWaBubble');

  function renderReturns() {
    returnListEl.innerHTML = '';
    returnClients.forEach((c, idx) => {
      const div = document.createElement('div');
      div.className = 'return-item';
      div.innerHTML = `
        <div class="return-meta">
          <strong>${c.name}</strong>
          <span>${c.service}</span>
          <span class="days-badge">⏱ Há ${c.daysAgo} dias • Hora da manutenção</span>
        </div>
        <button type="button" class="btn-invite${c.invited ? ' sent' : ''}" data-idx="${idx}">
          ${c.invited ? 'Convite enviado ✓' : 'Enviar Convite'}
        </button>
      `;
      div.querySelector('.btn-invite').addEventListener('click', () => {
        c.invited = true;
        returnWaBubbleEl.textContent =
          `Oi ${c.name}! 💅✨ Tudo bem?\n` +
          `Vi aqui no nosso sistema que já faz ${c.daysAgo} dias do seu ${c.service}.\n` +
          `Esse é o momento ideal para fazermos a manutenção e manter suas unhas impecáveis! Quer que eu separe um horário para você essa semana?`;
        renderReturns();
      });
      returnListEl.appendChild(div);
    });
  }
  renderReturns();

  // 2. Cartão Fidelidade & Cupons
  let stamps = 3;
  const maxStamps = 5;
  const stampsRowEl = document.getElementById('stampsRow');
  const loyaltyCountEl = document.getElementById('loyaltyCount');
  const loyaltyHintEl = document.getElementById('loyaltyHint');
  const couponBoxEl = document.getElementById('couponBox');
  const couponStatusEl = document.getElementById('couponStatus');
  const addStampBtn = document.getElementById('addStampBtn');
  const resetStampBtn = document.getElementById('resetStampBtn');

  function renderLoyalty() {
    stampsRowEl.innerHTML = '';
    for (let i = 1; i <= maxStamps; i++) {
      const s = document.createElement('div');
      s.className = `stamp${i <= stamps ? ' filled' : ''}`;
      s.textContent = i <= stamps ? '✦' : String(i);
      stampsRowEl.appendChild(s);
    }
    loyaltyCountEl.textContent = `${stamps} / ${maxStamps}`;
    const remaining = maxStamps - stamps;
    if (remaining > 0) {
      loyaltyHintEl.textContent = `Faltam apenas ${remaining} atendimento${remaining > 1 ? 's' : ''} para liberar 20% OFF na próxima Nail Art ou Manutenção!`;
      couponBoxEl.classList.remove('unlocked');
      couponStatusEl.textContent = `🔒 Complete ${maxStamps} carimbos para desbloquear`;
    } else {
      loyaltyHintEl.textContent = '🎉 Cartão completo! Cupom VIP desbloqueado automaticamente para a cliente.';
      couponBoxEl.classList.add('unlocked');
      couponStatusEl.textContent = '🔓 CUPOM DESBLOQUEADO — PRONTO PARA USAR';
    }
  }

  addStampBtn.addEventListener('click', () => {
    if (stamps < maxStamps) {
      stamps += 1;
      renderLoyalty();
    }
  });

  resetStampBtn.addEventListener('click', () => {
    stamps = 3;
    renderLoyalty();
  });
  renderLoyalty();

  // 3. Cursos & Pré-Inscrição
  let spotsLeft = 4;
  const students = [
    { name: 'Rafaela Dias', level: 'Iniciante do zero', status: 'Pré-inscrita' },
    { name: 'Bianca Rocha', level: 'Aperfeiçoamento em Gel', status: 'Sinal Pago' }
  ];

  const courseSpotsEl = document.getElementById('courseSpots');
  const studentListEl = document.getElementById('studentList');
  const studentNameEl = document.getElementById('studentName');
  const studentLevelEl = document.getElementById('studentLevel');
  const enrollBtn = document.getElementById('enrollBtn');
  const courseToastEl = document.getElementById('courseToast');

  function renderStudents() {
    courseSpotsEl.textContent = spotsLeft > 0 ? `${spotsLeft} vaga${spotsLeft > 1 ? 's' : ''}` : 'Turma Lotada';
    studentListEl.innerHTML = '';
    students.forEach((st) => {
      const div = document.createElement('div');
      div.className = `agenda-item${st.isNew ? ' is-new' : ''}`;
      div.innerHTML = `
        <div class="agenda-meta">
          <strong>${st.name}</strong>
          <span>${st.level}</span>
        </div>
        <span class="status-pill">${st.status}</span>
      `;
      studentListEl.appendChild(div);
    });
  }

  enrollBtn.addEventListener('click', () => {
    const name = studentNameEl.value.trim() || 'Nova Aluna';
    if (spotsLeft > 0) spotsLeft -= 1;
    students.unshift({
      name,
      level: studentLevelEl.value,
      status: 'Nova Pré-inscrição',
      isNew: true
    });
    courseToastEl.textContent = `✓ ${name} registrada na lista da turma! Vagas atualizadas automaticamente.`;
    courseToastEl.classList.remove('hidden');
    renderStudents();
  });
  renderStudents();
})();
