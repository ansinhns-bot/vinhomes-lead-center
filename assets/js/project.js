(() => {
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
  const cta = document.querySelector('#project-cta');
  cta.href = '../index.html?project=' + encodeURIComponent(p.slug) + '#tu-van';
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = 'Tìm hiểu ' + p.name + ' và gửi yêu cầu tư vấn với Nguyễn Tuấn Sinh.';
})();
