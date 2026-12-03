(() => {
  const cfg = window.SITE_CONFIG;
  const $ = (s, root = document) => root.querySelector(s);

  // 1. Render danh sách dự án
  const grid = $('#project-grid');
  if (grid && cfg?.projects) {
    grid.innerHTML = cfg.projects.map(p => `
      <article class="project-card">
        <a class="project-image ${p.image ? '' : 'image-empty'}" href="projects/${p.slug}.html" aria-label="Xem ${p.name}">
          ${p.image ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt || p.name)}" loading="lazy">` : `<span class="image-label">ẢNH DỰ ÁN<br><small>Thay bằng tư liệu được phép sử dụng</small></span>`}
          <span class="project-tag">${escapeHtml(p.label || 'Vinhomes')}</span>
        </a>
        <div class="project-body">
          <div class="project-meta"><span>${escapeHtml(p.place || '')}</span><span>${escapeHtml(p.priority || '')}</span></div>
          <h3>${escapeHtml(p.name)}</h3>
          <p>${escapeHtml(p.desc || '')}</p>
          <a class="text-link" href="projects/${p.slug}.html">Xem thông tin & nhận tư vấn →</a>
        </div>
      </article>`).join('');
  }

  // 2. Menu mobile & Năm bản quyền
  document.querySelectorAll('.menu-toggle').forEach(btn => 
    btn.addEventListener('click', () => $('.main-nav')?.classList.toggle('is-open'))
  );
  $('#year') && ($('#year').textContent = new Date().getFullYear());

  // 3. Xử lý pre-fill dự án từ URL (?project=...)
  const form = $('#lead-form');
  const requestedProject = new URLSearchParams(location.search).get('project');
  if (requestedProject && form?.elements.project) {
    const aliases = {
      'ha-long-xanh': 'Vinhomes Hạ Long Xanh',
      'hai-van-bay': 'Vinhomes Hải Vân Bay',
      'king-park': 'Vinhomes King Park',
      'pho-hien': 'Vinhomes Phố Hiến',
      'global-gate': 'Vinhomes Phố Hiến'
    };
    const target = aliases[requestedProject] || requestedProject;
    const option = [...form.elements.project.options].find(o => 
      o.text.toLowerCase().includes(target.toLowerCase()) || o.value.toLowerCase().includes(target.toLowerCase())
    );
    if (option) form.elements.project.value = option.value;
  }

  // 4. Luồng gửi Form Lead (Supabase + Google Sheets)
  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const status = $('#form-status');
    const button = form.querySelector('button[type="submit"]');
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.consent) return;

    data.source = new URLSearchParams(location.search).get('utm_source') || 'direct';
    data.medium = new URLSearchParams(location.search).get('utm_medium') || '';
    data.campaign = new URLSearchParams(location.search).get('utm_campaign') || '';
    data.landing_page = location.href;
    data.referrer = document.referrer || '';
    data.consent = true;
    data.created_at = new Date().toISOString();

    button.disabled = true;
    button.textContent = 'ĐANG GỬI...';
    status.textContent = '';

    try {
      if (!cfg.leadEndpoint) throw new Error('Hệ thống nhận thông tin chưa được cấu hình. Vui lòng gọi trực tiếp hoặc nhắn Zalo.');
      const response = await fetch(cfg.leadEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || 'Chưa gửi được thông tin. Vui lòng thử lại hoặc gọi trực tiếp.');

      form.reset();
      status.textContent = 'Cảm ơn bạn. Yêu cầu đã được ghi nhận, tôi sẽ liên hệ xác nhận.';
      status.className = 'form-status success';
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'lead_submit', project: data.project, source: data.source });
    } catch (err) {
      status.textContent = err.message;
      status.className = 'form-status error';
    } finally {
      button.disabled = false;
      button.innerHTML = 'GỬI YÊU CẦU TƯ VẤN <span>→</span>';
    }
  });

  // 5. Bộ tính Dòng tiền 3 Phương án Vinhomes mới
  const priceInput = $('#calc-price');
  const resultContainer = $('#calc-breakdown');

  function updateCashflow() {
    if (!priceInput || !resultContainer) return;
    const price = Math.max(0, Number(priceInput.value) || 0);
    const selectedRadio = $('input[name="payment-method"]:checked');
    const method = selectedRadio ? selectedRadio.value : 'htls';

    if (method === 'htls') {
      const equity = price * 0.3;
      const loan = price * 0.7;
      resultContainer.innerHTML = `
        <small>Vốn tự có ban đầu (30%):</small>
        <strong id="calc-loan" style="color:var(--gold,#c59b27);font-size:24px">${equity.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ VNĐ</strong>
        <div style="margin-top:8px;font-size:14px;color:#cbd5e1;line-height:1.6">
          ● Ngân hàng hỗ trợ 70%: <b>${loan.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ VNĐ</b><br>
          ● Ân hạn nợ gốc & hỗ trợ lãi suất 0%: <b>18 – 24 tháng</b><br>
          ● Áp lực thanh toán trong thời gian hỗ trợ: <b>0 VNĐ</b>
        </div>
      `;
    } else if (method === 'early') {
      const discount = price * 0.10;
      const finalPrice = Math.max(0, price - discount);
      resultContainer.innerHTML = `
        <small>Giá thanh toán sau chiết khấu (10%):</small>
        <strong id="calc-loan" style="color:var(--gold,#c59b27);font-size:24px">${finalPrice.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ VNĐ</strong>
        <div style="margin-top:8px;font-size:14px;color:#cbd5e1;line-height:1.6">
          ● Tiết kiệm ngay dòng tiền: <b>${discount.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ VNĐ</b><br>
          ● Phù hợp khách hàng có sẵn dòng vốn nhàn rỗi thanh toán sớm.
        </div>
      `;
    } else {
      const discount = price * 0.03;
      const finalPrice = Math.max(0, price - discount);
      const perPeriod = finalPrice > 0 ? (finalPrice / 8) : 0;
      resultContainer.innerHTML = `
        <small>Giá sau chiết khấu tiến độ chuẩn (3%):</small>
        <strong id="calc-loan" style="color:var(--gold,#c59b27);font-size:24px">${finalPrice.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ VNĐ</strong>
        <div style="margin-top:8px;font-size:14px;color:#cbd5e1;line-height:1.6">
          ● Chia nhỏ thành 7 – 9 đợt thanh toán theo tiến độ xây dựng.<br>
          ● Trung bình mỗi đợt: <b>${perPeriod.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ / 2–3 tháng</b>.
        </div>
      `;
    }
  }

  // Bắt sự kiện thay đổi giá trị và radio
  if (priceInput) {
    priceInput.addEventListener('input', updateCashflow);
    document.querySelectorAll('input[name="payment-method"]').forEach(r => r.addEventListener('change', updateCashflow));
    updateCashflow();
  }

  // 6. Gửi kịch bản dòng tiền trực tiếp qua Zalo
  window.sendCashflowPlanToZalo = () => {
    const priceVal = priceInput ? priceInput.value : '12';
    const selectedRadio = $('input[name="payment-method"]:checked');
    const method = selectedRadio ? selectedRadio.value : 'htls';
    const mapMethod = {
      htls: 'Vay ngân hàng 70% (HTLS 0% & Ân hạn nợ gốc)',
      early: 'Thanh toán sớm nhận chiết khấu 10%',
      standard: 'Thanh toán theo tiến độ chuẩn'
    };
    const msg = `Chào Tuấn Sinh, tôi muốn nhận file tiến độ và bảng tính dòng tiền chi tiết cho căn ${priceVal} tỷ VNĐ theo phương án: ${mapMethod[method] || 'Tư vấn phương án tối ưu'}.`;
    window.open(`https://zalo.me/0865585389?text=${encodeURIComponent(msg)}`, '_blank');
  };

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }
})();
