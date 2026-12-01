(() => {
  const cfg = window.SITE_CONFIG;
  const $ = (s, root=document) => root.querySelector(s);
  const grid = $('#project-grid');
  if (grid) grid.innerHTML = cfg.projects.map(p => `
    <article class="project-card">
      <a class="project-image ${p.image ? '' : 'image-empty'}" href="projects/${p.slug}.html" aria-label="Xem ${p.name}">
        ${p.image ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy">` : `<span class="image-label">ẢNH DỰ ÁN<br><small>Thay bằng tư liệu được phép sử dụng</small></span>`}
        <span class="project-tag">${escapeHtml(p.label)}</span>
      </a>
      <div class="project-body"><div class="project-meta"><span>${escapeHtml(p.place)}</span><span>${escapeHtml(p.priority)}</span></div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.desc)}</p><a class="text-link" href="projects/${p.slug}.html">Xem thông tin & nhận tư vấn →</a></div>
    </article>`).join('');
  document.querySelectorAll('.menu-toggle').forEach(btn => btn.addEventListener('click', () => $('.main-nav')?.classList.toggle('is-open')));
  $('#year') && ($('#year').textContent = new Date().getFullYear());
  const form = $('#lead-form');
  const requestedProject = new URLSearchParams(location.search).get('project');
  if (requestedProject && form?.elements.project) { const aliases = {'ha-long-xanh':'Vinhomes Hạ Long Xanh','hai-van-bay':'Vinhomes Hải Vân Bay','king-park':'Vinhomes King Park','global-gate':'Vinhomes Global Gate'}; const target = aliases[requestedProject] || requestedProject; const option = [...form.elements.project.options].find(o => o.text.toLowerCase().includes(target.toLowerCase()) || o.value.toLowerCase().includes(target.toLowerCase())); if (option) form.elements.project.value = option.value; }
  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const status = $('#form-status'); const button = form.querySelector('button[type="submit"]');
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.consent) return;
    data.source = new URLSearchParams(location.search).get('utm_source') || 'direct';
    data.medium = new URLSearchParams(location.search).get('utm_medium') || '';
    data.campaign = new URLSearchParams(location.search).get('utm_campaign') || '';
    data.landing_page = location.href; data.referrer = document.referrer || '';
    data.consent = true; data.created_at = new Date().toISOString();
    button.disabled = true; button.textContent = 'ĐANG GỬI...'; status.textContent = '';
    try {
      if (!cfg.leadEndpoint) throw new Error('Hệ thống nhận thông tin chưa được cấu hình. Vui lòng gọi trực tiếp hoặc nhắn Zalo.');
      const response = await fetch(cfg.leadEndpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || 'Chưa gửi được thông tin. Vui lòng thử lại hoặc gọi trực tiếp.');
      form.reset(); status.textContent = 'Cảm ơn bạn. Yêu cầu đã được ghi nhận, tôi sẽ liên hệ xác nhận.'; status.className = 'form-status success';
      window.dataLayer = window.dataLayer || []; window.dataLayer.push({event:'lead_submit',project:data.project,source:data.source});
    } catch (err) { status.textContent = err.message; status.className = 'form-status error'; }
    finally { button.disabled = false; button.innerHTML = 'GỬI YÊU CẦU TƯ VẤN <span>→</span>'; }
  });
  const price=$('#calc-price'), equity=$('#calc-equity'), rate=$('#calc-rate'), years=$('#calc-years');
  function calc(){ if(!price||!equity||!rate||!years)return; const p=Math.max(0,Number(price.value)||0), e=Math.max(0,Number(equity.value)||0), r=Math.max(0,Number(rate.value)||0)/1200, n=Math.max(1,Number(years.value)||1)*12, loan=Math.max(0,p-e); const pay=r===0?loan/n:loan*r/(1-Math.pow(1+r,-n)); $('#calc-loan').textContent=loan.toLocaleString('vi-VN',{maximumFractionDigits:2})+' tỷ đồng'; $('#calc-monthly').textContent='Trả góp ước tính: '+(pay*1e9).toLocaleString('vi-VN',{maximumFractionDigits:0})+' đồng/tháng'; }
  [price,equity,rate,years].forEach(el=>el?.addEventListener('input',calc)); calc();
  function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
