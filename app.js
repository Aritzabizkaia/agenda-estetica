(() => {
  const STORAGE_KEY = 'agenda_estetica_v1';
  const DEFAULT_WA_TEMPLATE = 'Hola {nombre} 😊 Te recuerdo tu cita de *{servicio}* el {dia} a las *{hora}*. Si necesitas cambiarla, avísame. ¡Te espero!';

  const SERVICES = [
    { name: 'Cejas y bigote', price: 9, duration: 15 },
    { name: 'Solo cejas', price: 7.5, duration: 15 },
    { name: 'Cejas + bigote + barbilla', price: 10.5, duration: 20 },
    { name: 'Cejas + bigote + tinte', price: 17, duration: 25 },
    { name: 'Ingles', price: 8.5, duration: 15 },
    { name: 'Ingles + cejas + bigote', price: 17, duration: 30 },
    { name: 'Axilas + cejas + bigote', price: 17, duration: 30 },
    { name: 'Medias piernas + ingles + axilas', price: 16, duration: 30 },
    { name: 'Piernas enteras + ingles', price: 18, duration: 35 },
    { name: 'Piernas enteras + axilas', price: 24, duration: 40 },
    { name: 'Piernas + cejas + bigote', price: 25.5, duration: 45 },
    { name: 'Piernas + axilas + brazos + cejas + bigote', price: 27, duration: 50 },
    { name: 'Lifting pestañas + tinte', price: 33, duration: 60 },
    { name: 'Masaje', price: 34, duration: 60 },
    { name: 'Limpieza de cutis', price: 39, duration: 90 },
    { name: 'Tratamiento facial', price: 59, duration: 60 },
    { name: 'Presoterapia (Bono)', price: 0, duration: 30, bono: true },
    { name: 'Horizon (Bono)', price: 0, duration: 30, bono: true },
    { name: 'Belaction (Bono)', price: 0, duration: 60, bono: true }
  ];

  const PRODUCTS = [
    { name: 'Pack Navidad', price: 69 },
    { name: 'Crema solar', price: 41 },
    { name: 'Exfoliante Vit. C', price: 35 },
    { name: 'Pastillas pelo', price: 35 },
    { name: 'Sérum hialurónico', price: 59 },
    { name: 'Limpiadora', price: 32.95 },
    { name: 'Aceite pestañas', price: 10 },
    { name: 'Tarjeta regalo', price: 24 }
  ];

  const pad = n => String(n).padStart(2, '0');
  const toISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (iso, delta) => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + delta);
    return toISO(dt);
  };
  const fmtMoney = v => `${Number(v || 0).toFixed(2).replace('.', ',')} €`;
  const uid = () => `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  const DAYS_ES = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const MONTHS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function fmtDateNice(iso) {
    const today = toISO(new Date());
    const tomorrow = addDays(today, 1);
    const yesterday = addDays(today, -1);
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const base = `${DAYS_ES[dt.getDay()]} ${d} ${MONTHS_ES[m - 1]}`;
    if (iso === today) return `Hoy · ${base}`;
    if (iso === tomorrow) return `Mañana · ${base}`;
    if (iso === yesterday) return `Ayer · ${base}`;
    return base;
  }

  function fmtDateShort(iso) {
    const today = toISO(new Date());
    const tomorrow = addDays(today, 1);
    if (iso === today) return 'hoy';
    if (iso === tomorrow) return 'mañana';
    const [, m, d] = iso.split('-').map(Number);
    return `el ${d}/${m}`;
  }

  function createDemoState() {
    const today = toISO(new Date());
    const tomorrow = addDays(today, 1);
    return {
      waTemplate: DEFAULT_WA_TEMPLATE,
      bonos: [
        {
          id: 'b_demo_1',
          client: 'Nerea G.',
          phone: '600000002',
          title: 'Bono 10 Presoterapia',
          totalSessions: 10,
          usedSessions: 7,
          priceTotal: 90,
          pricePaid: 90,
          notes: 'Bono prepagado (demo)'
        },
        {
          id: 'b_demo_2',
          client: 'Carmen P.',
          phone: '600000004',
          title: 'Oferta Noviembre · Horizon',
          totalSessions: 6,
          usedSessions: 2,
          priceTotal: 600,
          pricePaid: 300,
          notes: 'Falta 2.º pago de 300 € (demo)'
        },
        {
          id: 'b_demo_3',
          client: 'Ainhoa S.',
          phone: '600000005',
          title: 'Bono 5 Masajes',
          totalSessions: 5,
          usedSessions: 3,
          priceTotal: 150,
          pricePaid: 150,
          notes: 'Bono prepagado (demo)'
        }
      ],
      appointments: [
        {
          id: 'a_demo_1',
          date: today,
          time: '10:00',
          client: 'Laura M.',
          phone: '600000001',
          service: 'Cejas y bigote',
          duration: 15,
          price: 9,
          method: 'Efectivo',
          isBono: false,
          bonoId: '',
          overlap: false,
          tbai: true,
          waSent: true,
          notes: ''
        },
        {
          id: 'a_demo_2',
          date: today,
          time: '10:15',
          client: 'Nerea G.',
          phone: '600000002',
          service: 'Tratamiento facial + Presoterapia (Bono)',
          duration: 60,
          price: 59,
          method: 'Bizum',
          isBono: false,
          bonoId: 'b_demo_1',
          overlap: true,
          tbai: false,
          waSent: true,
          notes: 'Presoterapia en paralelo mientras actúa mascarilla'
        },
        {
          id: 'a_demo_3',
          date: today,
          time: '11:30',
          client: 'Marta R.',
          phone: '600000003',
          service: 'Lifting pestañas + tinte',
          duration: 60,
          price: 33,
          method: 'Tarjeta',
          isBono: false,
          bonoId: '',
          overlap: false,
          tbai: true,
          waSent: true,
          notes: ''
        },
        {
          id: 'a_demo_4',
          date: today,
          time: '16:30',
          client: 'Ainhoa S.',
          phone: '600000005',
          service: 'Masaje',
          duration: 60,
          price: 0,
          method: 'Bono',
          isBono: true,
          bonoId: 'b_demo_3',
          overlap: false,
          tbai: true,
          waSent: true,
          notes: 'Sellar sesión de bono'
        },
        {
          id: 'a_demo_5',
          date: tomorrow,
          time: '09:45',
          client: 'Sofía L.',
          phone: '600000006',
          service: 'Ingles + cejas + bigote',
          duration: 30,
          price: 17,
          method: 'Efectivo',
          isBono: false,
          bonoId: '',
          overlap: false,
          tbai: false,
          waSent: false,
          notes: ''
        },
        {
          id: 'a_demo_6',
          date: tomorrow,
          time: '11:00',
          client: 'Carmen P.',
          phone: '600000004',
          service: 'Horizon (Bono)',
          duration: 30,
          price: 0,
          method: 'Bono',
          isBono: true,
          bonoId: 'b_demo_2',
          overlap: false,
          tbai: false,
          waSent: false,
          notes: 'Recordar 2.º pago pendiente (300 €)'
        },
        {
          id: 'a_demo_7',
          date: tomorrow,
          time: '12:30',
          client: 'Paula D.',
          phone: '600000007',
          service: 'Piernas enteras + ingles',
          duration: 35,
          price: 18,
          method: 'Bizum',
          isBono: false,
          bonoId: '',
          overlap: false,
          tbai: false,
          waSent: false,
          notes: ''
        }
      ],
      sales: [
        {
          id: 's_demo_1',
          date: today,
          client: 'Laura M.',
          item: 'Pack Navidad',
          price: 69,
          method: 'Tarjeta',
          tbai: true
        },
        {
          id: 's_demo_2',
          date: today,
          client: 'Sin cita',
          item: 'Crema solar',
          price: 41,
          method: 'Bizum',
          tbai: false
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          waTemplate: parsed.waTemplate || DEFAULT_WA_TEMPLATE,
          appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
          sales: Array.isArray(parsed.sales) ? parsed.sales : [],
          bonos: Array.isArray(parsed.bonos) ? parsed.bonos : []
        };
      }
    } catch (_) {}
    return createDemoState();
  }

  let state = loadState();
  let selectedDate = toISO(new Date());
  let waDate = addDays(toISO(new Date()), 1);
  let activeView = 'agenda';

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast('No se pudo guardar en este navegador');
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function normalizePhone(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.length === 9 && /^[6789]/.test(digits)) digits = '34' + digits;
    return digits;
  }

  function buildWaUrl(appt) {
    const phone = normalizePhone(appt.phone);
    if (!phone) return '';
    const tpl = state.waTemplate || DEFAULT_WA_TEMPLATE;
    const text = tpl
      .replaceAll('{nombre}', (appt.client || '').split(' ')[0] || '')
      .replaceAll('{dia}', fmtDateShort(appt.date))
      .replaceAll('{hora}', appt.time || '')
      .replaceAll('{servicio}', appt.service || 'tu cita');
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  function findClientPhone(name) {
    const target = (name || '').trim().toLowerCase();
    if (!target) return '';
    const fromBono = state.bonos.find(b => b.client.trim().toLowerCase() === target && b.phone);
    if (fromBono) return fromBono.phone;
    const fromAppt = state.appointments.find(a => a.client.trim().toLowerCase() === target && a.phone);
    return fromAppt ? fromAppt.phone : '';
  }

  function refreshClientDatalist() {
    const names = new Set();
    state.bonos.forEach(b => b.client && names.add(b.client));
    state.appointments.forEach(a => a.client && names.add(a.client));
    const dl = document.getElementById('clientsDatalist');
    dl.innerHTML = [...names].sort().map(n => `<option value="${escapeHtml(n)}"></option>`).join('');
  }

  function dayTotal(iso) {
    const aSum = state.appointments.filter(a => a.date === iso).reduce((s, a) => s + Number(a.price || 0), 0);
    const sSum = state.sales.filter(x => x.date === iso).reduce((s, x) => s + Number(x.price || 0), 0);
    return aSum + sSum;
  }

  function pendingTbaiDay(iso) {
    const aCnt = state.appointments.filter(a => a.date === iso && Number(a.price || 0) > 0 && !a.tbai).length;
    const sCnt = state.sales.filter(x => x.date === iso && Number(x.price || 0) > 0 && !x.tbai).length;
    return aCnt + sCnt;
  }

  function renderDayStrip() {
    const strip = document.getElementById('dayStrip');
    const pills = [];
    for (let i = -2; i <= 5; i++) {
      const iso = addDays(selectedDate, i);
      const [y, m, d] = iso.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      const hasEvents = state.appointments.some(a => a.date === iso) || state.sales.some(s => s.date === iso);
      pills.push(`
        <button type="button" class="day-pill ${iso === selectedDate ? 'active' : ''}" data-iso="${iso}">
          <span>${DAYS_ES[dt.getDay()]}</span>
          <strong>${d}</strong>
          ${hasEvents ? '<span class="dot"></span>' : ''}
        </button>
      `);
    }
    strip.innerHTML = pills.join('');
    strip.querySelectorAll('.day-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDate = btn.dataset.iso;
        renderAll();
      });
    });
  }

  function renderAgenda() {
    document.getElementById('selectedDateLabel').textContent = fmtDateNice(selectedDate);
    document.getElementById('datePicker').value = selectedDate;
    const total = dayTotal(selectedDate);
    const appts = state.appointments
      .filter(a => a.date === selectedDate)
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    const sales = state.sales.filter(s => s.date === selectedDate);

    document.getElementById('headerDayTotal').textContent = fmtMoney(total);
    document.getElementById('sumApptCount').textContent = String(appts.length);
    document.getElementById('sumDayTotal').textContent = fmtMoney(total);
    document.getElementById('sumPendingTbai').textContent = String(pendingTbaiDay(selectedDate));

    renderDayStrip();

    const listEl = document.getElementById('appointmentsList');
    if (!appts.length) {
      listEl.innerHTML = `<div class="empty-state">No hay citas para este día. Pulsa <strong>+ Cita</strong> para añadir una.</div>`;
    } else {
      listEl.innerHTML = appts.map(a => {
        const waUrl = buildWaUrl(a);
        const cls = a.isBono ? 'is-bono' : (a.overlap ? 'is-overlap' : '');
        const needsTbai = Number(a.price || 0) > 0;
        return `
          <article class="appt-card ${cls}">
            <div class="appt-top">
              <div>
                <div class="appt-time-block">
                  <span class="appt-time">${escapeHtml(a.time)}</span>
                  <span class="appt-dur">${a.duration || 15} min</span>
                </div>
                <div class="appt-client">${escapeHtml(a.client)}</div>
                <div class="appt-service">${escapeHtml(a.service)}</div>
              </div>
              <div class="appt-price ${a.isBono || Number(a.price) === 0 ? 'free' : ''}">
                ${a.isBono ? 'Bono (0 €)' : fmtMoney(a.price)}
              </div>
            </div>
            ${a.notes ? `<div class="appt-notes">📝 ${escapeHtml(a.notes)}</div>` : ''}
            <div class="badge-row">
              <span class="badge ${a.isBono ? 'badge-bono' : 'badge-pay'}">${escapeHtml(a.method || 'Efectivo')}</span>
              ${a.overlap ? '<span class="badge badge-overlap">⚡ En paralelo</span>' : ''}
              ${a.waSent ? '<span class="badge badge-wa">WhatsApp ✓</span>' : ''}
            </div>
            <div class="appt-actions">
              ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener" class="mini-btn wa" data-wa-id="${a.id}">📲 WhatsApp</a>` : ''}
              ${needsTbai ? `<button type="button" class="mini-btn ${a.tbai ? 'tbai-done' : 'tbai-pending'}" data-tbai-appt="${a.id}">${a.tbai ? '✓ TicketBAI' : '○ TicketBAI'}</button>` : ''}
              <button type="button" class="mini-btn edit" data-edit-appt="${a.id}">Editar</button>
            </div>
          </article>
        `;
      }).join('');
    }

    listEl.querySelectorAll('[data-wa-id]').forEach(link => {
      link.addEventListener('click', () => {
        const appt = state.appointments.find(x => x.id === link.dataset.waId);
        if (appt) {
          appt.waSent = true;
          saveState();
          setTimeout(renderAll, 200);
        }
      });
    });

    listEl.querySelectorAll('[data-tbai-appt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const appt = state.appointments.find(x => x.id === btn.dataset.tbaiAppt);
        if (appt) {
          appt.tbai = !appt.tbai;
          saveState();
          renderAll();
          showToast(appt.tbai ? 'TicketBAI marcado ✓' : 'TicketBAI pendiente');
        }
      });
    });

    listEl.querySelectorAll('[data-edit-appt]').forEach(btn => {
      btn.addEventListener('click', () => openApptModal(btn.dataset.editAppt));
    });

    const salesEl = document.getElementById('salesList');
    if (!sales.length) {
      salesEl.innerHTML = `<div class="empty-state">Sin ventas sueltas hoy. Usa <strong>+ Venta</strong> para cremas, packs o tarjetas regalo.</div>`;
    } else {
      salesEl.innerHTML = sales.map(s => `
        <article class="appt-card" style="border-left-color: var(--accent);">
          <div class="appt-top">
            <div>
              <div class="appt-client">🛍️ ${escapeHtml(s.item)}</div>
              <div class="appt-service">${escapeHtml(s.client || 'Sin cita')}</div>
            </div>
            <div class="appt-price">${fmtMoney(s.price)}</div>
          </div>
          <div class="appt-actions">
            <span class="badge badge-pay">${escapeHtml(s.method)}</span>
            <button type="button" class="mini-btn ${s.tbai ? 'tbai-done' : 'tbai-pending'}" data-tbai-sale="${s.id}">${s.tbai ? '✓ TicketBAI' : '○ TicketBAI'}</button>
            <button type="button" class="mini-btn edit" data-edit-sale="${s.id}">Editar</button>
          </div>
        </article>
      `).join('');
    }

    salesEl.querySelectorAll('[data-tbai-sale]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sale = state.sales.find(x => x.id === btn.dataset.tbaiSale);
        if (sale) {
          sale.tbai = !sale.tbai;
          saveState();
          renderAll();
        }
      });
    });

    salesEl.querySelectorAll('[data-edit-sale]').forEach(btn => {
      btn.addEventListener('click', () => openSaleModal(btn.dataset.editSale));
    });
  }

  function renderWhatsApp() {
    const today = toISO(new Date());
    const tomorrow = addDays(today, 1);
    document.getElementById('waTodayBtn').classList.toggle('active', waDate === today);
    document.getElementById('waTomorrowBtn').classList.toggle('active', waDate === tomorrow);
    document.getElementById('waDatePicker').value = waDate;
    document.getElementById('waTemplate').value = state.waTemplate || DEFAULT_WA_TEMPLATE;
    document.getElementById('waQueueTitle').textContent = `Avisos · ${fmtDateNice(waDate)}`;

    const appts = state.appointments
      .filter(a => a.date === waDate)
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    document.getElementById('waQueueCount').textContent = `${appts.filter(a => a.waSent).length}/${appts.length} enviados`;

    const el = document.getElementById('waQueueList');
    if (!appts.length) {
      el.innerHTML = `<div class="empty-state">No hay citas para ${fmtDateNice(waDate)}.</div>`;
      return;
    }

    el.innerHTML = appts.map(a => {
      const url = buildWaUrl(a);
      return `
        <article class="appt-card" style="border-left-color: ${a.waSent ? 'var(--wa)' : 'var(--amber)'};">
          <div class="appt-top">
            <div>
              <div class="appt-time-block">
                <span class="appt-time">${escapeHtml(a.time)}</span>
                <span class="appt-dur">${escapeHtml(a.phone || 'Sin teléfono')}</span>
              </div>
              <div class="appt-client">${escapeHtml(a.client)}</div>
              <div class="appt-service">${escapeHtml(a.service)}</div>
            </div>
            <span class="badge ${a.waSent ? 'badge-wa' : 'badge-warn'}">${a.waSent ? 'Enviado ✓' : 'Pendiente'}</span>
          </div>
          <div class="appt-actions">
            ${url
              ? `<a href="${url}" target="_blank" rel="noopener" class="mini-btn wa" data-wa-queue-id="${a.id}">📲 Enviar WhatsApp</a>`
              : `<button type="button" class="mini-btn" data-edit-appt-wa="${a.id}">Añadir teléfono</button>`
            }
            <button type="button" class="mini-btn edit" data-toggle-wa="${a.id}">${a.waSent ? 'Marcar pendiente' : 'Marcar enviado'}</button>
          </div>
        </article>
      `;
    }).join('');

    el.querySelectorAll('[data-wa-queue-id]').forEach(link => {
      link.addEventListener('click', () => {
        const appt = state.appointments.find(x => x.id === link.dataset.waQueueId);
        if (appt) {
          appt.waSent = true;
          saveState();
          setTimeout(renderWhatsApp, 200);
        }
      });
    });
    el.querySelectorAll('[data-toggle-wa]').forEach(btn => {
      btn.addEventListener('click', () => {
        const appt = state.appointments.find(x => x.id === btn.dataset.toggleWa);
        if (appt) {
          appt.waSent = !appt.waSent;
          saveState();
          renderAll();
        }
      });
    });
    el.querySelectorAll('[data-edit-appt-wa]').forEach(btn => {
      btn.addEventListener('click', () => openApptModal(btn.dataset.editApptWa));
    });
  }

  function renderBonos() {
    const q = (document.getElementById('clientSearch').value || '').trim().toLowerCase();
    const list = state.bonos.filter(b => {
      if (!q) return true;
      return `${b.client} ${b.phone} ${b.title} ${b.notes}`.toLowerCase().includes(q);
    });
    const el = document.getElementById('bonosList');
    if (!list.length) {
      el.innerHTML = `<div class="empty-state">No hay bonos registrados. Pulsa <strong>+ Bono / Clienta</strong> para añadir uno.</div>`;
      return;
    }

    el.innerHTML = list.map(b => {
      const total = Math.max(1, Number(b.totalSessions || 1));
      const used = Math.min(total, Math.max(0, Number(b.usedSessions || 0)));
      const left = total - used;
      const pct = Math.round((used / total) * 100);
      const pendingPay = Math.max(0, Number(b.priceTotal || 0) - Number(b.pricePaid || 0));
      return `
        <article class="bono-card">
          <div class="bono-top">
            <div>
              <h3>${escapeHtml(b.client)} · ${escapeHtml(b.title)}</h3>
              <div class="bono-sub">📞 ${escapeHtml(b.phone || 'Sin teléfono')}${b.notes ? ' · ' + escapeHtml(b.notes) : ''}</div>
            </div>
            <span class="badge ${left === 0 ? 'badge-ok' : 'badge-bono'}">${left === 0 ? 'Completado' : `${left} libres`}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${left === 0 ? 'done' : ''}" style="width:${pct}%"></div>
          </div>
          <div class="bono-meta">
            <span>Sesiones: <strong>${used} / ${total}</strong></span>
            <span>Pago: <strong>${fmtMoney(b.pricePaid)} / ${fmtMoney(b.priceTotal)}</strong>${pendingPay > 0 ? ` <span style="color:var(--amber);font-weight:700;">(debe ${fmtMoney(pendingPay)})</span>` : ''}</span>
          </div>
          <div class="bono-actions">
            <button type="button" class="mini-btn tbai-done" data-stamp-bono="${b.id}" ${left === 0 ? 'disabled' : ''}>✓ Sellar sesión</button>
            ${pendingPay > 0 ? `<button type="button" class="mini-btn tbai-pending" data-pay-bono="${b.id}">💶 Saldar ${fmtMoney(pendingPay)}</button>` : ''}
            <button type="button" class="mini-btn edit" data-edit-bono="${b.id}">Editar</button>
          </div>
        </article>
      `;
    }).join('');

    el.querySelectorAll('[data-stamp-bono]').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = state.bonos.find(x => x.id === btn.dataset.stampBono);
        if (b && b.usedSessions < b.totalSessions) {
          b.usedSessions++;
          saveState();
          renderAll();
          showToast(`Sesión sellada (${b.usedSessions}/${b.totalSessions})`);
        }
      });
    });

    el.querySelectorAll('[data-pay-bono]').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = state.bonos.find(x => x.id === btn.dataset.payBono);
        if (b) {
          b.pricePaid = b.priceTotal;
          saveState();
          renderAll();
          showToast('Bono marcado como pagado ✓');
        }
      });
    });

    el.querySelectorAll('[data-edit-bono]').forEach(btn => {
      btn.addEventListener('click', () => openBonoModal(btn.dataset.editBono));
    });
  }

  function renderCaja() {
    const monthPrefix = selectedDate.slice(0, 7);
    const [y, m] = monthPrefix.split('-').map(Number);
    const mAppts = state.appointments.filter(a => (a.date || '').startsWith(monthPrefix));
    const mSales = state.sales.filter(s => (s.date || '').startsWith(monthPrefix));

    const svcTotal = mAppts.reduce((s, a) => s + Number(a.price || 0), 0);
    const prodTotal = mSales.reduce((s, x) => s + Number(x.price || 0), 0);

    document.getElementById('cajaDayTotal').textContent = fmtMoney(dayTotal(selectedDate));
    document.getElementById('cajaDayDate').textContent = fmtDateNice(selectedDate);
    document.getElementById('cajaMonthTotal').textContent = fmtMoney(svcTotal + prodTotal);
    document.getElementById('cajaMonthLabel').textContent = `${MONTHS_ES[m - 1]} ${y}`;
    document.getElementById('cajaServicesTotal').textContent = fmtMoney(svcTotal);
    document.getElementById('cajaSalesTotal').textContent = fmtMoney(prodTotal);

    const byMethod = { Efectivo: 0, Bizum: 0, Tarjeta: 0 };
    [...mAppts, ...mSales].forEach(item => {
      const val = Number(item.price || 0);
      if (val <= 0) return;
      const key = item.method && byMethod.hasOwnProperty(item.method) ? item.method : 'Efectivo';
      byMethod[key] += val;
    });
    document.getElementById('paymentBreakdown').innerHTML = Object.entries(byMethod)
      .map(([k, v]) => `<div class="breakdown-row"><span>${k}</span><strong>${fmtMoney(v)}</strong></div>`)
      .join('');

    const pending = [];
    state.appointments.forEach(a => {
      if (Number(a.price || 0) > 0 && !a.tbai) {
        pending.push({ type: 'appt', id: a.id, date: a.date, title: `${a.client} · ${a.service}`, sub: `${a.date} ${a.time} · ${a.method}`, price: a.price });
      }
    });
    state.sales.forEach(s => {
      if (Number(s.price || 0) > 0 && !s.tbai) {
        pending.push({ type: 'sale', id: s.id, date: s.date, title: `${s.item} (${s.client || 'Sin cita'})`, sub: `${s.date} · ${s.method}`, price: s.price });
      }
    });
    pending.sort((a, b) => a.date.localeCompare(b.date));

    document.getElementById('tbaiCountBadge').textContent = String(pending.length);
    const pendingEl = document.getElementById('tbaiPendingList');
    if (!pending.length) {
      pendingEl.innerHTML = `<div class="empty-state">¡Todo al día en TicketBAI! ✓</div>`;
    } else {
      pendingEl.innerHTML = pending.map(p => `
        <div class="tbai-item">
          <div>
            <strong>${escapeHtml(p.title)}</strong>
            <small>${escapeHtml(p.sub)} · ${fmtMoney(p.price)}</small>
          </div>
          <button type="button" class="mini-btn tbai-pending" data-mark-tbai="${p.type}:${p.id}">Marcar ✓</button>
        </div>
      `).join('');

      pendingEl.querySelectorAll('[data-mark-tbai]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [type, id] = btn.dataset.markTbai.split(':');
          const arr = type === 'appt' ? state.appointments : state.sales;
          const item = arr.find(x => x.id === id);
          if (item) {
            item.tbai = true;
            saveState();
            renderAll();
            showToast('Pasado a TicketBAI ✓');
          }
        });
      });
    }
  }

  function renderAll() {
    refreshClientDatalist();
    renderAgenda();
    renderWhatsApp();
    renderBonos();
    renderCaja();
  }

  /* === MODALS === */
  function openModal(id) {
    document.getElementById(id).hidden = false;
  }
  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', e => {
      if (e.target === bd) bd.hidden = true;
    });
  });

  function renderServiceChips() {
    const wrap = document.getElementById('serviceChips');
    wrap.innerHTML = SERVICES.map((s, idx) =>
      `<button type="button" class="svc-chip" data-svc-idx="${idx}">${escapeHtml(s.name)} · ${s.bono ? 'Bono' : fmtMoney(s.price)}</button>`
    ).join('');
    wrap.querySelectorAll('.svc-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = SERVICES[Number(btn.dataset.svcIdx)];
        const svcInput = document.getElementById('apptService');
        const priceInput = document.getElementById('apptPrice');
        const durInput = document.getElementById('apptDuration');
        const bonoCheck = document.getElementById('apptIsBono');
        const methodSel = document.getElementById('apptMethod');
        svcInput.value = s.name;
        priceInput.value = s.price;
        durInput.value = s.duration;
        bonoCheck.checked = Boolean(s.bono);
        if (s.bono) methodSel.value = 'Bono';
        else if (methodSel.value === 'Bono') methodSel.value = 'Efectivo';
        toggleBonoSelect();
      });
    });
  }

  function renderProductChips() {
    const wrap = document.getElementById('productChips');
    wrap.innerHTML = PRODUCTS.map((p, idx) =>
      `<button type="button" class="svc-chip" data-prod-idx="${idx}">${escapeHtml(p.name)} · ${fmtMoney(p.price)}</button>`
    ).join('');
    wrap.querySelectorAll('.svc-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = PRODUCTS[Number(btn.dataset.prodIdx)];
        document.getElementById('saleItem').value = p.name;
        document.getElementById('salePrice').value = p.price;
      });
    });
  }

  function toggleBonoSelect() {
    const isBono = document.getElementById('apptIsBono').checked;
    const wrap = document.getElementById('apptBonoSelectWrap');
    const sel = document.getElementById('apptBonoSelect');
    wrap.hidden = !isBono;
    if (isBono) {
      const client = (document.getElementById('apptClient').value || '').trim().toLowerCase();
      const sorted = [...state.bonos].sort((a, b) => {
        const am = a.client.toLowerCase() === client ? 0 : 1;
        const bm = b.client.toLowerCase() === client ? 0 : 1;
        return am - bm;
      });
      sel.innerHTML = `<option value="">Sin vincular</option>` + sorted.map(b => {
        const left = Math.max(0, b.totalSessions - b.usedSessions);
        return `<option value="${b.id}">${escapeHtml(b.client)} · ${escapeHtml(b.title)} (${left} libres)</option>`;
      }).join('');
      document.getElementById('apptPrice').value = 0;
      document.getElementById('apptMethod').value = 'Bono';
    }
  }

  document.getElementById('apptIsBono').addEventListener('change', toggleBonoSelect);
  document.getElementById('apptClient').addEventListener('change', () => {
    const phoneInput = document.getElementById('apptPhone');
    if (!phoneInput.value.trim()) {
      const found = findClientPhone(document.getElementById('apptClient').value);
      if (found) phoneInput.value = found;
    }
  });

  function openApptModal(id = '') {
    const form = document.getElementById('apptForm');
    form.reset();
    document.getElementById('apptId').value = id;
    const delBtn = document.getElementById('deleteApptBtn');
    if (id) {
      const a = state.appointments.find(x => x.id === id);
      if (!a) return;
      document.getElementById('apptModalTitle').textContent = 'Editar cita';
      document.getElementById('apptDate').value = a.date;
      document.getElementById('apptTime').value = a.time;
      document.getElementById('apptClient').value = a.client;
      document.getElementById('apptPhone').value = a.phone || '';
      document.getElementById('apptService').value = a.service;
      document.getElementById('apptDuration').value = a.duration || 15;
      document.getElementById('apptPrice').value = a.price;
      document.getElementById('apptMethod').value = a.method || 'Efectivo';
      document.getElementById('apptIsBono').checked = Boolean(a.isBono);
      document.getElementById('apptOverlap').checked = Boolean(a.overlap);
      document.getElementById('apptTbai').checked = Boolean(a.tbai);
      document.getElementById('apptNotes').value = a.notes || '';
      toggleBonoSelect();
      document.getElementById('apptBonoSelect').value = a.bonoId || '';
      delBtn.hidden = false;
    } else {
      document.getElementById('apptModalTitle').textContent = 'Nueva cita';
      document.getElementById('apptDate').value = selectedDate;
      document.getElementById('apptTime').value = '10:00';
      document.getElementById('apptDuration').value = 15;
      document.getElementById('apptPrice').value = 9;
      toggleBonoSelect();
      delBtn.hidden = true;
    }
    openModal('apptModal');
  }

  document.getElementById('apptForm').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('apptId').value;
    const isBono = document.getElementById('apptIsBono').checked;
    const bonoId = isBono ? document.getElementById('apptBonoSelect').value : '';
    const record = {
      id: id || uid(),
      date: document.getElementById('apptDate').value,
      time: document.getElementById('apptTime').value,
      client: document.getElementById('apptClient').value.trim(),
      phone: document.getElementById('apptPhone').value.trim(),
      service: document.getElementById('apptService').value.trim(),
      duration: Number(document.getElementById('apptDuration').value || 15),
      price: isBono ? 0 : Number(document.getElementById('apptPrice').value || 0),
      method: isBono ? 'Bono' : document.getElementById('apptMethod').value,
      isBono,
      bonoId,
      overlap: document.getElementById('apptOverlap').checked,
      tbai: document.getElementById('apptTbai').checked,
      waSent: false,
      notes: document.getElementById('apptNotes').value.trim()
    };

    if (id) {
      const idx = state.appointments.findIndex(x => x.id === id);
      if (idx >= 0) {
        record.waSent = state.appointments[idx].waSent;
        state.appointments[idx] = record;
      }
      showToast('Cita actualizada');
    } else {
      state.appointments.push(record);
      if (isBono && bonoId) {
        const b = state.bonos.find(x => x.id === bonoId);
        if (b && b.usedSessions < b.totalSessions) b.usedSessions++;
      }
      showToast('Cita guardada');
    }
    selectedDate = record.date;
    saveState();
    closeModal('apptModal');
    renderAll();
  });

  document.getElementById('deleteApptBtn').addEventListener('click', () => {
    const id = document.getElementById('apptId').value;
    if (!id || !confirm('¿Eliminar esta cita?')) return;
    state.appointments = state.appointments.filter(x => x.id !== id);
    saveState();
    closeModal('apptModal');
    renderAll();
    showToast('Cita eliminada');
  });

  function openSaleModal(id = '') {
    document.getElementById('saleForm').reset();
    document.getElementById('saleId').value = id;
    const delBtn = document.getElementById('deleteSaleBtn');
    if (id) {
      const s = state.sales.find(x => x.id === id);
      if (!s) return;
      document.getElementById('saleModalTitle').textContent = 'Editar venta';
      document.getElementById('saleDate').value = s.date;
      document.getElementById('saleClient').value = s.client || '';
      document.getElementById('saleItem').value = s.item;
      document.getElementById('salePrice').value = s.price;
      document.getElementById('saleMethod').value = s.method || 'Efectivo';
      document.getElementById('saleTbai').checked = Boolean(s.tbai);
      delBtn.hidden = false;
    } else {
      document.getElementById('saleModalTitle').textContent = 'Venta sin cita / Tarjeta regalo';
      document.getElementById('saleDate').value = selectedDate;
      delBtn.hidden = true;
    }
    openModal('saleModal');
  }

  document.getElementById('saleForm').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('saleId').value;
    const record = {
      id: id || uid(),
      date: document.getElementById('saleDate').value,
      client: document.getElementById('saleClient').value.trim() || 'Sin cita',
      item: document.getElementById('saleItem').value.trim(),
      price: Number(document.getElementById('salePrice').value || 0),
      method: document.getElementById('saleMethod').value,
      tbai: document.getElementById('saleTbai').checked
    };
    if (id) {
      const idx = state.sales.findIndex(x => x.id === id);
      if (idx >= 0) state.sales[idx] = record;
      showToast('Venta actualizada');
    } else {
      state.sales.push(record);
      showToast('Venta añadida');
    }
    selectedDate = record.date;
    saveState();
    closeModal('saleModal');
    renderAll();
  });

  document.getElementById('deleteSaleBtn').addEventListener('click', () => {
    const id = document.getElementById('saleId').value;
    if (!id || !confirm('¿Eliminar esta venta?')) return;
    state.sales = state.sales.filter(x => x.id !== id);
    saveState();
    closeModal('saleModal');
    renderAll();
    showToast('Venta eliminada');
  });

  function openBonoModal(id = '') {
    document.getElementById('bonoForm').reset();
    document.getElementById('bonoId').value = id;
    const delBtn = document.getElementById('deleteBonoBtn');
    if (id) {
      const b = state.bonos.find(x => x.id === id);
      if (!b) return;
      document.getElementById('bonoModalTitle').textContent = 'Editar bono';
      document.getElementById('bonoClient').value = b.client;
      document.getElementById('bonoPhone').value = b.phone || '';
      document.getElementById('bonoTitle').value = b.title;
      document.getElementById('bonoTotalSessions').value = b.totalSessions;
      document.getElementById('bonoUsedSessions').value = b.usedSessions;
      document.getElementById('bonoPriceTotal').value = b.priceTotal;
      document.getElementById('bonoPricePaid').value = b.pricePaid;
      document.getElementById('bonoNotes').value = b.notes || '';
      delBtn.hidden = false;
    } else {
      document.getElementById('bonoModalTitle').textContent = 'Nuevo bono / clienta';
      delBtn.hidden = true;
    }
    openModal('bonoModal');
  }

  document.getElementById('bonoForm').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('bonoId').value;
    const record = {
      id: id || uid(),
      client: document.getElementById('bonoClient').value.trim(),
      phone: document.getElementById('bonoPhone').value.trim(),
      title: document.getElementById('bonoTitle').value.trim(),
      totalSessions: Number(document.getElementById('bonoTotalSessions').value || 1),
      usedSessions: Number(document.getElementById('bonoUsedSessions').value || 0),
      priceTotal: Number(document.getElementById('bonoPriceTotal').value || 0),
      pricePaid: Number(document.getElementById('bonoPricePaid').value || 0),
      notes: document.getElementById('bonoNotes').value.trim()
    };
    if (id) {
      const idx = state.bonos.findIndex(x => x.id === id);
      if (idx >= 0) state.bonos[idx] = record;
      showToast('Bono actualizado');
    } else {
      state.bonos.push(record);
      showToast('Bono guardado');
    }
    saveState();
    closeModal('bonoModal');
    renderAll();
  });

  document.getElementById('deleteBonoBtn').addEventListener('click', () => {
    const id = document.getElementById('bonoId').value;
    if (!id || !confirm('¿Eliminar este bono?')) return;
    state.bonos = state.bonos.filter(x => x.id !== id);
    saveState();
    closeModal('bonoModal');
    renderAll();
    showToast('Bono eliminado');
  });

  /* === NAVIGATION & CONTROLS === */
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeView = btn.dataset.view;
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${activeView}`));
      document.getElementById('fabGroup').style.display = activeView === 'agenda' ? 'flex' : 'none';
      renderAll();
    });
  });

  document.getElementById('prevDayBtn').addEventListener('click', () => { selectedDate = addDays(selectedDate, -1); renderAll(); });
  document.getElementById('nextDayBtn').addEventListener('click', () => { selectedDate = addDays(selectedDate, 1); renderAll(); });
  document.getElementById('todayBtn').addEventListener('click', () => { selectedDate = toISO(new Date()); renderAll(); });
  document.getElementById('datePicker').addEventListener('change', e => {
    if (e.target.value) { selectedDate = e.target.value; renderAll(); }
  });

  document.getElementById('fabApptBtn').addEventListener('click', () => openApptModal());
  document.getElementById('quickAddApptBtn').addEventListener('click', () => openApptModal());
  document.getElementById('fabSaleBtn').addEventListener('click', () => openSaleModal());
  document.getElementById('quickAddSaleBtn').addEventListener('click', () => openSaleModal());
  document.getElementById('addBonoBtn').addEventListener('click', () => openBonoModal());

  document.getElementById('waTodayBtn').addEventListener('click', () => { waDate = toISO(new Date()); renderWhatsApp(); });
  document.getElementById('waTomorrowBtn').addEventListener('click', () => { waDate = addDays(toISO(new Date()), 1); renderWhatsApp(); });
  document.getElementById('waDatePicker').addEventListener('change', e => {
    if (e.target.value) { waDate = e.target.value; renderWhatsApp(); }
  });
  document.getElementById('waTemplate').addEventListener('input', e => {
    state.waTemplate = e.target.value;
    saveState();
  });
  document.getElementById('resetWaTemplateBtn').addEventListener('click', () => {
    state.waTemplate = DEFAULT_WA_TEMPLATE;
    saveState();
    renderWhatsApp();
    showToast('Plantilla restaurada');
  });

  document.getElementById('clientSearch').addEventListener('input', renderBonos);

  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `agenda-estetica-copia-${toISO(new Date())}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast('Copia descargada');
  });

  document.getElementById('importDataInput').addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        state = {
          waTemplate: parsed.waTemplate || DEFAULT_WA_TEMPLATE,
          appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
          sales: Array.isArray(parsed.sales) ? parsed.sales : [],
          bonos: Array.isArray(parsed.bonos) ? parsed.bonos : []
        };
        saveState();
        renderAll();
        showToast('Copia importada ✓');
      } catch (_) {
        showToast('Archivo JSON no válido');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('clearDemoBtn').addEventListener('click', () => {
    if (!confirm('¿Borrar todas las citas, ventas y bonos actuales para empezar de cero?')) return;
    state = { waTemplate: state.waTemplate || DEFAULT_WA_TEMPLATE, appointments: [], sales: [], bonos: [] };
    saveState();
    renderAll();
    showToast('Agenda limpia, lista para empezar');
  });

  /* === INIT === */
  renderServiceChips();
  renderProductChips();
  renderAll();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
