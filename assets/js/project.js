(() => {
  if (!document.querySelector('link[href*="Be+Vietnam+Pro"]')) {
    const f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://googleapis.com';
    document.head.appendChild(f);
  }
  const slug = location.pathname.split('/').pop().replace('.html', '');
  const p = window.SITE_CONFIG.projects.find(x => x.slug === slug);
  if (!p) return;

  document.title = p.name + ' | Nguyễn Tuấn Sinh';
  document.querySelector('#project-title').textContent = p.name;
  document.querySelector('#project-desc').textContent = p.desc;

  if (p.image) {
    const imgSrc = p.image.startsWith('http') || p.image.startsWith('../') ? p.image : '../' + p.image;
    const art = document.querySelector('#project-art');
    art.style.cssText = 'padding:0;overflow:hidden;border:none;background:transparent;aspect-ratio:16/10;border-radius:16px;box-shadow:0 20px 40px rgba(0,0,0,0.35);';
    art.innerHTML = `<img src="${imgSrc}" alt="${p.alt}" style="width:100%;height:100%;object-fit:cover;display:block;">`;
  }

  const content = document.querySelector('.project-content');
  if (content && p.specs && p.specs.length) {
    const rows = p.specs.map(([k, v]) => `
      <div style="display:flex;justify-content:space-between;gap:16px;padding:12px 16px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap;">
        <span style="color:#64748b;font-weight:500;">${k}</span>
        <strong style="color:#0f172a;text-align:right;max-width:65%;">${v}</strong>
      </div>`).join('');
    const box = document.createElement('div');
    box.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:32px;overflow:hidden;';
    box.innerHTML = `<div style="background:#14283b;color:#fff;padding:14px 16px;font-weight:600;letter-spacing:0.5px;">THÔNG SỐ TỔNG QUAN DỰ ÁN</div>${rows}` +
      (p.highlights ? `<div style="padding:16px;background:#fff;border-top:1px solid #e2e8f0;"><b style="display:block;margin-bottom:8px;color:#14283b;">Điểm nhấn đầu tư & An cư:</b><p style="margin:0;line-height:1.6;">${p.highlights}</p></div>` : '');
    content.insertBefore(box, content.firstChild);
  }

  const cta = document.querySelector('#project-cta');
  cta.href = '../index.html?project=' + encodeURIComponent(p.slug) + '#tu-van';
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = 'Tìm hiểu ' + p.name + ' và gửi yêu cầu tư vấn với Nguyễn Tuấn Sinh.';
})();
