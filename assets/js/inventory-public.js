(() => {
  const cfg = window.SITE_CONFIG;
  const $ = (s, root = document) => root.querySelector(s);
  let allProperties = [];

  // Khởi tạo Supabase client
  const supabase = window.supabase?.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);

  // 1. Tải dữ liệu bảng hàng từ view public_properties
  async function loadInventory() {
    const statusEl = $('#inventory-public-status');
    if (!supabase) {
      if (statusEl) statusEl.textContent = 'Chưa cấu hình Supabase kết nối bảng hàng.';
      return;
    }

    try {
      if (statusEl) statusEl.textContent = 'Đang tải dữ liệu quỹ căn...';
      const { data, error } = await supabase
        .from('public_properties')
        .select('*')
        .order('product_code', { ascending: true });

      if (error) throw error;

      allProperties = data || [];
      if (statusEl) {
        statusEl.textContent = allProperties.length 
          ? `Hiển thị ${allProperties.length} sản phẩm đang mở tư vấn.` 
          : 'Hiện chưa có sản phẩm nào được công bố.';
      }

      setupProjectFilter();
      applyFilters();
    } catch (err) {
      if (statusEl) statusEl.textContent = 'Không thể tải bảng hàng: ' + err.message;
    }
  }

  // 2. Điền danh sách dự án vào Dropdown lọc
  function setupProjectFilter() {
    const projectFilter = $('#project-filter');
    if (!projectFilter) return;

    const projects = [...new Set(allProperties.map(p => p.project_slug).filter(Boolean))];
    const currentVal = projectFilter.value;
    
    projectFilter.innerHTML = '<option value="">Tất cả dự án</option>' + 
      projects.map(slug => `<option value="${escapeHtml(slug)}">${getProjectName(slug)}</option>`).join('');

    if (currentVal) projectFilter.value = currentVal;
  }

  function getProjectName(slug) {
    const matched = cfg?.projects?.find(p => p.slug === slug);
    return matched ? matched.name : slug;
  }

  // 3. Xử lý Lọc dữ liệu đa tiêu chí
  function applyFilters() {
    const project = $('#project-filter')?.value || '';
    const type = $('#type-filter')?.value || '';
    const direction = $('#direction-filter')?.value || '';
    const priceRange = $('#price-range-filter')?.value || '';
    const status = $('#status-filter')?.value || '';
    const search = $('#search-filter')?.value.toLowerCase().trim() || '';

    const filtered = allProperties.filter(item => {
      if (project && item.project_slug !== project) return false;
      if (type && item.product_type !== type) return false;
      if (direction && item.direction !== direction) return false;
      if (status && item.status !== status) return false;

      if (priceRange) {
        const pNum = parseFloat(item.price_display) || 0;
        if (pNum > 0) {
          if (priceRange === 'under_10' && pNum >= 10) return false;
          if (priceRange === '10_15' && (pNum < 10 || pNum > 15)) return false;
          if (priceRange === '15_25' && (pNum < 15 || pNum > 25)) return false;
          if (priceRange === 'over_25' && pNum <= 25) return false;
        }
      }

      if (search) {
        const text = `${item.product_code || ''} ${item.zone || ''} ${item.public_note || ''}`.toLowerCase();
        if (!text.includes(search)) return false;
      }

      return true;
    });

    renderCards(filtered);
    renderInteractiveMap(filtered);
  }

  // 4. Render danh sách thẻ sản phẩm
  function renderCards(list) {
    const container = $('#inventory-cards');
    if (!container) return;

    if (!list.length) {
      container.innerHTML = '<p class="admin-message" style="grid-column:1/-1;text-align:center;">Không tìm thấy căn phù hợp với tiêu chí lọc.</p>';
      return;
    }

    container.innerHTML = list.map(item => {
      const badgeClass = item.status === 'available' ? 'badge-available' : (item.status === 'reserved' ? 'badge-reserved' : 'badge-sold');
      const badgeText = item.status === 'available' ? 'Đang mở bán' : (item.status === 'reserved' ? 'Đang giữ chỗ' : 'Đã giao dịch');
      const projectName = getProjectName(item.project_slug);
      const zaloMsg = encodeURIComponent(`Chào Tuấn Sinh, tôi muốn nhận tài liệu và bài toán dòng tiền căn ${item.product_code} (${item.product_type} - ${item.zone}) tại dự án ${projectName}.`);

      return `
        <article class="property-card" id="card-${escapeHtml(item.product_code)}">
          <div class="card-header">
            <span class="badge ${badgeClass}">${badgeText}</span>
            <span class="product-code">${escapeHtml(item.product_code)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(item.product_type || 'Liền kề / Biệt thự')} - ${escapeHtml(item.zone || '')}</h3>
          <div class="card-specs">
            <div><span>Diện tích đất:</span> <b>${item.area_m2 ? item.area_m2 + ' m²' : '—'}</b></div>
            <div><span>Mặt tiền / Tầng:</span> <b>${item.frontage ? item.frontage + 'm' : '—'} / ${item.floors ? item.floors + ' tầng' : '—'}</b></div>
            <div><span>Hướng nhà:</span> <b>${escapeHtml(item.direction || '—')}</b></div>
            <div><span>Vốn tự có (30%):</span> <b style="color:var(--gold,#c59b27)">${item.equity_required ? item.equity_required + ' tỷ' : 'Theo chính sách'}</b></div>
          </div>
          <p class="admin-message" style="margin: 0 0 12px; font-size: 11px;">${escapeHtml(item.public_note || '')}</p>
          <div class="card-footer">
            <div class="price-box">
              <small>Giá tham khảo</small>
              <strong>${escapeHtml(item.price_display || 'Liên hệ')}</strong>
            </div>
            <a class="btn btn-gold btn-sm" href="https://zalo.me/0865585389?text=${zaloMsg}" target="_blank" rel="noopener">Nhận phương án qua Zalo</a>
          </div>
        </article>
      `;
    }).join('');
  }

  // 5. Logic Render Pin Định Vị Trên Mặt Bằng
  function renderInteractiveMap(list) {
    const mapContainer = $('#public-map');
    const captionEl = $('#public-map-caption');
    if (!mapContainer) return;

    const itemWithMap = list.find(p => p.map_image_url);
    const mapUrl = itemWithMap?.map_image_url;

    if (!mapUrl) {
      mapContainer.className = 'public-map-empty';
      mapContainer.innerHTML = '<span>Chưa có sơ đồ mặt bằng cho danh mục này</span><small>Dữ liệu sơ đồ sẽ xuất hiện khi chọn phân khu có ảnh mặt bằng.</small>';
      if (captionEl) captionEl.textContent = 'Bản đồ sẽ hiển thị khi bảng hàng có ảnh mặt bằng và tọa độ đã được xác minh.';
      return;
    }

    if (captionEl) captionEl.textContent = 'Nhấp vào chấm tròn trên mặt bằng để cuộn nhanh tới căn tương ứng:';
    mapContainer.className = 'interactive-map-container';

    let pinsHtml = `<img class="interactive-map-img" src="${escapeHtml(mapUrl)}" alt="Sơ đồ phân khu">`;

    list.forEach(item => {
      const x = Number(item.map_x);
      const y = Number(item.map_y);

      if (!isNaN(x) && !isNaN(y) && x >= 0 && x <= 100 && y >= 0 && y <= 100) {
        const pinClass = item.status === 'available' ? 'pin-available' : (item.status === 'reserved' ? 'pin-reserved' : 'pin-sold');
        pinsHtml += `
          <div class="map-pin ${pinClass}" 
               style="left: ${x}%; top: ${y}%;" 
               onclick="window.focusPropertyCard('${escapeHtml(item.product_code)}')"
               title="${escapeHtml(item.product_code)}">
            <div class="pin-tooltip">
              <strong>${escapeHtml(item.product_code)}</strong> (${escapeHtml(item.product_type || '')})<br>
              DT: ${item.area_m2 || '—'}m² | Giá: ${escapeHtml(item.price_display || 'Liên hệ')}
            </div>
          </div>
        `;
      }
    });

    mapContainer.innerHTML = pinsHtml;
  }

  // 6. Focus vào thẻ căn khi nhấp pin
  window.focusPropertyCard = (code) => {
    const card = document.getElementById(`card-${code}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.style.borderColor = 'var(--gold, #d6b477)';
      card.style.boxShadow = '0 0 20px rgba(214, 180, 119, 0.4)';
      setTimeout(() => {
        card.style.borderColor = '';
        card.style.boxShadow = '';
      }, 2500);
    }
  };

  function setupFilterEvents() {
    ['#project-filter', '#type-filter', '#direction-filter', '#price-range-filter', '#status-filter'].forEach(sel => {
      $(sel)?.addEventListener('change', applyFilters);
    });
    $('#search-filter')?.addEventListener('input', applyFilters);
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupFilterEvents();
    loadInventory();
  });
})();
