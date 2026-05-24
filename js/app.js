// ============================================================
// app.js — 页面交互逻辑
// ============================================================

// ============================================================
// 全局状态
// ============================================================

const state = {
  currentYear: 1900,
  currentPage: 'home',
  highlightedIds: new Set(),

  activeIndustryFilter: null,
};

// 改造专题图表实例
const transformCharts = {};

// ============================================================
// 行业筛选
// ============================================================

function initIndustryChips() {
  const container = document.getElementById('industry-chips');
  if (!container) return;
  const industries = Object.keys(industryColors);
  let html = `<div class="industry-chip active" data-industry="" onclick="filterByIndustry(null)" style="background:#5D4037; color:#fff;">全部</div>`;
  industries.forEach(ind => {
    html += `<div class="industry-chip" data-industry="${ind}" onclick="filterByIndustry('${ind}')" style="background:${industryColors[ind]}22; color:${industryColors[ind]}; border-color:${industryColors[ind]};">${ind}</div>`;
  });
  container.innerHTML = html;
}

function filterByIndustry(industry) {
  state.activeIndustryFilter = industry;
  document.querySelectorAll('#industry-chips .industry-chip').forEach(chip => {
    const ind = chip.dataset.industry;
    const isMatch = (industry === null && ind === '') || ind === industry;
    chip.classList.toggle('active', isMatch);
    chip.classList.toggle('dimmed', !isMatch && industry !== null);
  });
  renderMap();
  updateYearStats();
}

// ============================================================
// 年份更新
// ============================================================

function updateYear(year) {
  state.currentYear = year;
  state.highlightedIds.clear();
  // 同步UI
  document.getElementById('current-year-display').textContent = year;
  const barYear = document.getElementById('year-display-bar');
  if (barYear) barYear.textContent = year;
  const slider = document.getElementById('year-slider');
  if (slider) slider.value = year;

  // 年份背景描述
  const contextEl = document.getElementById('year-context-text');
  if (contextEl) contextEl.textContent = getYearContext(year);

  // 年份水印
  const watermark = document.getElementById('year-watermark');
  if (watermark) watermark.textContent = year;

  updateTimelineDots();

  updateYearStats();
  renderMap();
}

function updateYearStats() {
  const year = state.currentYear;
  let list = getEnterprisesForYear(year);
  if (state.activeIndustryFilter) {
    list = list.filter(e => e.industry === state.activeIndustryFilter);
  }
  const industries = new Set(list.map(e => e.industry));
  const cities = new Set(list.map(e => e.city));

  const countEl = document.getElementById('stat-enterprise-count');
  const indEl = document.getElementById('stat-industry-count');
  const cityEl = document.getElementById('stat-city-count');
  if (countEl) countEl.textContent = list.length;
  if (indEl) indEl.textContent = industries.size;
  if (cityEl) cityEl.textContent = cities.size;
}

// ============================================================
// 时间轴
// ============================================================

function initTimeline() {
  const track = document.getElementById('timeline-track');
  if (!track) return;
  const startYear = 1840;
  const endYear = 1950;
  const step = 10;
  let html = '';
  for (let y = startYear; y <= endYear; y += step) {
    const pct = ((y - startYear) / (endYear - startYear)) * 100;
    html += `
      <div style="position:absolute; top:${pct}%; left:50%; transform:translate(-50%,-50%); display:flex; flex-direction:column; align-items:center;">
        <div class="timeline-dot" data-year="${y}" onclick="updateYear(${y})" title="${y}年"></div>
        <span class="timeline-label">${y}</span>
      </div>`;
  }
  track.innerHTML = html;
  updateTimelineDots();
}

function updateTimelineDots() {
  document.querySelectorAll('.timeline-dot').forEach(dot => {
    const dotYear = parseInt(dot.dataset.year);
    const isActive = dotYear === state.currentYear;
    dot.classList.toggle('active', isActive);
    if (isActive) {
      const label = dot.parentElement.querySelector('.timeline-label');
      if (label) {
        label.style.color = '#A0522D';
        label.style.fontWeight = 'bold';
        label.style.fontSize = '13px';
      }
    } else {
      const label = dot.parentElement.querySelector('.timeline-label');
      if (label) {
        const isMajor = dotYear % 50 === 0 || dotYear === 1956;
        label.style.color = isMajor ? '#5D4037' : '#8D6E63';
        label.style.fontWeight = isMajor ? 'bold' : '500';
        label.style.fontSize = isMajor ? '12px' : '11px';
      }
    }
  });
}



// ============================================================
// 弹窗
// ============================================================

function showEnterpriseDetail(enterpriseId) {
  const e = enterprises.find(en => en.id === enterpriseId);
  if (!e) return;

  const modal = document.getElementById('enterprise-modal');
  const content = document.getElementById('modal-content');

  const historyHtml = e.history.map(h =>
    `<div class="history-item">
      <span style="font-weight:bold; color:#A0522D;">${h.year}年</span>
      <span style="color:#5D4037;">${h.text}</span>
    </div>`
  ).join('');

  // 查找关联人物
  const relatedFigures = figures.filter(f => f.related && f.related.includes(e.id));

  content.innerHTML = `
    <h2 style="color:#3E2723; font-size:22px; margin-bottom:6px;">${e.name}</h2>
    <div style="margin-bottom:18px;">
      <span class="industry-tag" style="background:${getEnterpriseColor(e)};">${e.industry}</span>
      <span style="color:#8D6E63; font-size:13px; margin-left:10px;">📍 ${e.city}</span>
      <span style="color:#8D6E63; font-size:13px; margin-left:6px;">📅 ${e.founded} - ${e.closed}</span>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px;">
      <div style="background:#F5F0E8; border-radius:6px; padding:12px;">
        <div style="font-size:11px; color:#8D6E63;">创始人</div>
        <div style="font-size:15px; color:#3E2723; font-weight:bold;">${e.founder}</div>
      </div>
      <div style="background:#F5F0E8; border-radius:6px; padding:12px;">
        <div style="font-size:11px; color:#8D6E63;">主要产品</div>
        <div style="font-size:14px; color:#3E2723;">${e.products}</div>
      </div>
    </div>

    <div style="background:#F5F0E8; border-radius:6px; padding:14px; margin-bottom:16px;">
      <div style="font-size:11px; color:#8D6E63; margin-bottom:4px;">企业简介</div>
      <div style="font-size:14px; color:#5D4037; line-height:1.6;">${e.description}</div>
    </div>

    ${relatedFigures.length > 0 ? `
      <div style="margin-bottom:14px; font-size:12px; color:#8D6E63;">
        关联人物：${relatedFigures.map(f => `<span style="color:#A0522D; font-weight:bold;">${f.name}</span>`).join('、')}
      </div>` : ''}

    ${e.image ? `
      <div style="border-radius:8px; overflow:hidden; margin-bottom:16px; border:1px solid #C4A882; max-height:200px;">
        <img src="${e.image}" alt="${e.name}" style="width:100%; height:200px; object-fit:cover; display:block;" onerror="this.parentNode.innerHTML='<div style=\\'padding:36px;text-align:center;background:#E8DCC8;\\'><span style=\\'font-size:44px;\\'>🏛️</span><p style=\\'color:#8D6E63;font-size:12px;margin-top:8px;\\'>${e.name}</p></div>'">
      </div>` : ''}

    <h3 style="color:#5D4037; font-size:16px; margin-bottom:10px; padding-bottom:6px; border-bottom:1px solid #C4A882;">📜 兴衰历程</h3>
    <div class="history-timeline">${historyHtml}</div>`;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (event && event.target !== document.getElementById('enterprise-modal')) return;
  document.getElementById('enterprise-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

// ============================================================
// 企业详情侧滑面板（图谱页专用）
// ============================================================

function openEnterprisePanel(enterpriseId) {
  const e = enterprises.find(en => en.id === enterpriseId);
  if (!e) return;

  const panel = document.getElementById('enterprise-detail-panel');
  const overlay = document.getElementById('enterprise-detail-overlay');
  const content = document.getElementById('enterprise-panel-content');
  if (!panel || !content) return;

  const color = getEnterpriseColor(e);
  const duration = e.closed - e.founded;
  const isLegacy = e.legacy && e.legacy.length > 2;

  const historyHtml = e.history.map(h =>
    `<div style="display:flex; gap:8px; padding:6px 0; border-bottom:1px solid #E8DCC8;">
      <span style="font-weight:bold; color:#A0522D; min-width:48px;">${h.year}年</span>
      <span style="color:#5D4037; font-size:13px;">${h.text}</span>
    </div>`
  ).join('');

  const relatedFigures = figures.filter(f => f.related && f.related.includes(e.id));
  const relatedRels = enterpriseRelations.filter(r => r.from === e.id || r.to === e.id);

  content.innerHTML = `
    <div style="height:6px; background:${color}; border-radius:3px; margin-bottom:16px;"></div>
    <h2 style="color:#3E2723; font-size:20px; margin-bottom:4px; padding-right:30px;">${e.name}</h2>
    ${e.image ? `<div style="border-radius:8px; overflow:hidden; margin-bottom:14px; border:1px solid #E0D6C4;"><img src="${e.image}" alt="${e.name}" style="width:100%; height:160px; object-fit:cover; display:block;" onerror="this.parentNode.style.display='none'"></div>` : ''}
    <div style="margin-bottom:14px; display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
      <span class="enterprise-mini-tag" style="background:${color}20; color:${color}; font-size:12px; padding:2px 10px;">${e.industry}</span>
      <span style="color:#8D6E63; font-size:12px;">📍 ${e.city}</span>
      <span style="color:#8D6E63; font-size:12px;">📅 ${e.founded}–${e.closed}（${duration}年）</span>
      ${isLegacy ? '<span class="enterprise-mini-tag" style="background:#E8F5E9; color:#2E7D32; font-size:12px;">存续至今</span>' : ''}
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:14px;">
      <div style="background:#F5F0E8; border-radius:6px; padding:10px;">
        <div style="font-size:10px; color:#8D6E63;">创始人</div>
        <div style="font-size:14px; color:#3E2723; font-weight:bold;">${e.founder}</div>
      </div>
      <div style="background:#F5F0E8; border-radius:6px; padding:10px;">
        <div style="font-size:10px; color:#8D6E63;">主要产品</div>
        <div style="font-size:13px; color:#3E2723;">${e.products}</div>
      </div>
    </div>

    <div style="background:#F5F0E8; border-radius:6px; padding:12px; margin-bottom:14px;">
      <div style="font-size:10px; color:#8D6E63; margin-bottom:4px;">企业简介</div>
      <div style="font-size:13px; color:#5D4037; line-height:1.7;">${e.description}</div>
    </div>

    ${relatedFigures.length > 0 ? `
      <div style="margin-bottom:12px; padding:8px 12px; background:#FFF8F0; border:1px solid #E8DCC8; border-radius:6px;">
        <div style="font-size:10px; color:#8D6E63; margin-bottom:4px;">👤 关联人物</div>
        <div style="font-size:13px;">${relatedFigures.map(f => `<span style="color:#A0522D; font-weight:bold;">${f.name}</span>`).join('、')}</div>
      </div>` : ''}

    ${relatedRels.length > 0 ? `
      <div style="margin-bottom:12px; padding:8px 12px; background:#FFF8F0; border:1px solid #E8DCC8; border-radius:6px;">
        <div style="font-size:10px; color:#8D6E63; margin-bottom:4px;">🔗 关联企业</div>
        ${relatedRels.map(r => {
          const otherId = r.from === e.id ? r.to : r.from;
          const other = enterprises.find(x => x.id === otherId);
          const style = relationStyles[r.type] || relationStyles.same;
          return `<div style="font-size:12px; padding:2px 0;">
            <span style="color:${style.color};">${style.label}：</span>
            <span style="color:#A0522D; cursor:pointer; text-decoration:underline;" onclick="openEnterprisePanel(${otherId})">${other ? other.name : ''}</span>
          </div>`;
        }).join('')}
      </div>` : ''}

    <h3 style="color:#5D4037; font-size:14px; margin:14px 0 8px; padding-bottom:4px; border-bottom:1px solid #C4A882;">📜 兴衰历程</h3>
    <div>${historyHtml}</div>

    <div style="margin-top:14px; text-align:center;">
      <button onclick="closeEnterprisePanel(); navigateTo('home'); updateYear(${e.founded}); setTimeout(function(){ showEnterpriseDetail(${e.id}); }, 400);" style="font-size:12px; padding:6px 16px; background:#A0522D; color:#fff; border:none; border-radius:4px; cursor:pointer;">在地图中查看</button>
    </div>`;

  panel.classList.add('visible');
  if (overlay) overlay.classList.add('visible');
}

function closeEnterprisePanel() {
  const panel = document.getElementById('enterprise-detail-panel');
  const overlay = document.getElementById('enterprise-detail-overlay');
  if (panel) panel.classList.remove('visible');
  if (overlay) overlay.classList.remove('visible');
}

// ============================================================
// 搜索
// ============================================================

let searchTimeout;

function handleSearch(query) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => doSearch(query), 200);
}

function doSearch(query) {
  const resultsDiv = document.getElementById('search-results');
  if (!query || query.trim().length < 1) {
    resultsDiv.classList.add('hidden');
    return;
  }
  const q = query.trim().toLowerCase();

  const matchedEnterprises = enterprises.filter(e =>
    e.name.toLowerCase().includes(q) ||
    e.founder.toLowerCase().includes(q) ||
    e.industry.includes(q) || e.city.includes(q) ||
    e.products.toLowerCase().includes(q)
  );

  const matchedFigures = figures.filter(f =>
    f.name.toLowerCase().includes(q) ||
    f.role.includes(q) || f.bio.includes(q) ||
    f.years.includes(q)
  );

  if (matchedEnterprises.length === 0 && matchedFigures.length === 0) {
    resultsDiv.innerHTML = '<div style="padding:12px; color:#8D6E63; font-size:13px; text-align:center;">未找到匹配结果</div>';
    resultsDiv.classList.remove('hidden');
    return;
  }

  let html = '';
  if (matchedEnterprises.length > 0) {
    html += `<div style="padding:6px 14px; font-size:11px; color:#8D6E63; background:#F5F0E8; font-weight:bold;">🏭 企业 (${matchedEnterprises.length})</div>`;
    matchedEnterprises.slice(0, 6).forEach(e => {
      html += `
        <div style="padding:9px 14px; cursor:pointer; border-bottom:1px solid #F0E8D8; display:flex; align-items:center; gap:10px; transition:background 0.2s;"
             onmouseover="this.style.background='#F5F0E8'" onmouseout="this.style.background=''"
             onclick="navigateTo('home'); updateYear(${e.founded}); setTimeout(function(){ showEnterpriseDetail(${e.id}); }, 400); document.getElementById('search-results').classList.add('hidden'); document.getElementById('search-input').value='';">
          <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${getEnterpriseColor(e)};flex-shrink:0;"></span>
          <div style="flex:1;">
            <div style="font-size:14px; color:#3E2723;">${e.name}</div>
            <div style="font-size:11px; color:#8D6E63;">${e.city} · ${e.founded}年 · ${e.industry}</div>
          </div>
          <span style="font-size:10px; color:#C4A882;">查看→</span>
        </div>`;
    });
    if (matchedEnterprises.length > 6) {
      html += `<div style="padding:6px 14px; font-size:11px; color:#8D6E63; text-align:center;">...还有 ${matchedEnterprises.length - 6} 条结果</div>`;
    }
  }
  if (matchedFigures.length > 0) {
    html += `<div style="padding:6px 14px; font-size:11px; color:#8D6E63; background:#F5F0E8; font-weight:bold;">👤 人物 (${matchedFigures.length})</div>`;
    matchedFigures.slice(0, 4).forEach(f => {
      html += `
        <div style="padding:9px 14px; cursor:pointer; border-bottom:1px solid #F0E8D8; transition:background 0.2s;"
             onmouseover="this.style.background='#F5F0E8'" onmouseout="this.style.background=''"
             onclick="navigateTo('figures'); document.getElementById('search-results').classList.add('hidden'); document.getElementById('search-input').value=''; setTimeout(function(){ var el=document.getElementById('figure-${f.id}'); if(el){ el.scrollIntoView({behavior:'smooth'}); el.style.animation='pulse-glow 1s ease 3'; } }, 300);">
          <div style="font-size:14px; color:#3E2723;">${f.name}</div>
          <div style="font-size:11px; color:#8D6E63;">${f.role} · ${f.years}</div>
        </div>`;
    });
  }

  resultsDiv.innerHTML = html;
  resultsDiv.classList.remove('hidden');
}

// 点击外部关闭搜索结果
document.addEventListener('click', e => {
  const resultsDiv = document.getElementById('search-results');
  const searchInput = document.getElementById('search-input');
  const searchBar = document.querySelector('.search-bar');
  if (searchBar && !searchBar.contains(e.target)) {
    resultsDiv.classList.add('hidden');
  }
});

// ============================================================
// 页面导航
// ============================================================

function navigateTo(page) {
  state.currentPage = page;

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  document.querySelectorAll('.page-content').forEach(el => {
    if (el.id === `page-${page}`) {
      el.classList.remove('hidden');
      el.style.display = (page === 'home') ? 'flex' : 'block';
    } else {
      el.classList.add('hidden');
      el.style.display = 'none';
    }
  });

  // 移动端关闭导航菜单
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) navLinks.classList.remove('open');

  setTimeout(() => {
    switch (page) {
      case 'home':
        initMap();
        updateYearStats();
        break;
      case 'enterprise':
        initEnterpriseGraph();
        initEnterpriseCards();
        break;

      case 'transformation':
        initTransformationPage();
        break;
      case 'dashboard':
        initDashboardPage();
        break;
    }
  }, 120);
}

// ============================================================
// 汉堡菜单
// ============================================================

function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) navLinks.classList.toggle('open');
}

// ============================================================
// 企业卡片列表
// ============================================================

function initEnterpriseCards() {
  const indSelect = document.getElementById('enterprise-filter-industry');
  if (indSelect && indSelect.options.length <= 1) {
    const industries = [...new Set(enterprises.map(e => e.industry))].sort();
    industries.forEach(ind => {
      const opt = document.createElement('option');
      opt.value = ind;
      opt.textContent = ind;
      indSelect.appendChild(opt);
    });
  }
  renderEnterpriseCards();
}

function renderEnterpriseCards() {
  const grid = document.getElementById('enterprise-cards-grid');
  if (!grid) return;
  const indFilter = (document.getElementById('enterprise-filter-industry') || {}).value || '';

  let filtered = [...enterprises];
  if (indFilter) filtered = filtered.filter(e => e.industry === indFilter);
  filtered.sort((a, b) => a.founded - b.founded);

  const label = document.getElementById('enterprise-count-label');
  if (label) label.textContent = filtered.length + '家';

  let html = '';
  filtered.forEach(e => {
    const color = industryColors[e.industry] || '#8D6E63';
    const duration = e.closed - e.founded;
    const isLegacy = e.legacy && e.legacy.length > 2;
    const thumbHtml = e.image
      ? `<div style="width:100%;height:100%;background:linear-gradient(135deg, ${color}20, ${color}35);display:flex;align-items:center;justify-content:center;"><img src="${e.image}" alt="${e.name}" style="width:100%;height:100%;object-fit:cover;" loading="lazy" onerror="this.parentNode.innerHTML='<span style=\\'font-size:20px;color:${color};\\'>${e.name[0]}</span>'"></div>`
      : `<span style="font-size:20px;color:${color};">${e.name[0]}</span>`;
    html += `
      <div class="enterprise-mini-card" data-eid="${e.id}" style="border-left-color:${color};">
        <div class="enterprise-mini-thumb" style="background:linear-gradient(135deg, ${color}20, ${color}35);">
          ${thumbHtml}
        </div>
        <div class="enterprise-mini-info">
          <div class="enterprise-mini-name">${e.name}</div>
          <div class="enterprise-mini-meta">
            <span class="enterprise-mini-tag" style="background:${color}15; color:${color};">${e.industry}</span>
            <span class="enterprise-mini-tag" style="background:#5D403710; color:#5D4037;">${e.city}</span>
            ${isLegacy ? '<span class="enterprise-mini-tag" style="background:#E8F5E9; color:#2E7D32;">存续至今</span>' : ''}
            <br/>${e.founded}–${e.closed}（${duration}年）· 创办人：${e.founder}
          </div>
        </div>
      </div>`;
  });

  grid.innerHTML = html;

  grid.onclick = function(ev) {
    const card = ev.target.closest('.enterprise-mini-card');
    if (!card) return;
    const eid = parseInt(card.dataset.eid);
    if (eid) openEnterprisePanel(eid);
  };
}

// ============================================================
// 人物志
// ============================================================

function initFiguresPage() {
  const grid = document.getElementById('figures-grid');
  if (!grid) return;
  const catLabels = { promoter: '🏛️ 政府推动者', entrepreneur: '🏭 创办企业家', patriot: '🇨🇳 实业救国志士', reformer: '🔀 改造代表人物' };
  const catColors = { promoter: '#5D4037', entrepreneur: '#A0522D', patriot: '#2471A3', reformer: '#27AE60' };

  const cats = Object.keys(catLabels);
  let html = '';
  cats.forEach(cat => {
    const items = figures.filter(f => f.category === cat);
    if (items.length === 0) return;
    html += `<div style="margin-bottom:28px;">
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px; padding:8px 14px; background:${catColors[cat]}10; border-left:3px solid ${catColors[cat]}; border-radius:0 6px 6px 0;">
        <span style="font-size:16px; color:${catColors[cat]}; font-weight:bold;">${catLabels[cat]}</span>
        <span style="font-size:11px; color:#8D6E63;">${items.length}人</span>
      </div>
      <div class="figures-small-grid">`;

    items.forEach(f => {
      const relatedEnts = (f.related || [])
        .map(rid => enterprises.find(e => e.id === rid))
        .filter(Boolean);
      const relatedEvts = (f.relatedEvents || [])
        .map(eid => policyEvents.find(pe => pe.id === eid))
        .filter(Boolean);

      let detailHtml = `<p style="font-size:13px; color:#5D4037; line-height:1.8; margin:12px 0 10px;">${f.bio}</p>`;
      if (relatedEnts.length > 0) {
        detailHtml += `<div style="margin-top:8px; padding-top:8px; border-top:1px solid #E8DCC8; font-size:12px; color:#8D6E63;">
          🏭 关联企业：${relatedEnts.map(ent =>
            `<span style="color:#A0522D; cursor:pointer; text-decoration:underline;" onclick="event.stopPropagation(); navigateTo('home'); updateYear(${ent.founded}); setTimeout(function(){ showEnterpriseDetail(${ent.id}); }, 400);">${ent.name}</span>`
          ).join('、')}
        </div>`;
      }
      if (relatedEvts.length > 0) {
        detailHtml += `<div style="margin-top:4px; font-size:12px; color:#8D6E63;">
          📜 关联事件：${relatedEvts.map(pe =>
            `<span style="color:#5D6D7E;">${pe.name}</span>`
          ).join('、')}
        </div>`;
      }

      const avatarHtml = f.image
        ? `<img src="${f.image}" alt="${f.name}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`
        : f.name[0];

      html += `
        <div class="figure-mini-card" onclick="this.classList.toggle('expanded')" style="border-left:3px solid ${catColors[cat]};">
          <div class="figure-mini-header">
            <div class="figure-mini-avatar" style="background:linear-gradient(135deg, ${catColors[cat]}20, ${catColors[cat]}35); border:2px solid ${catColors[cat]}; color:${catColors[cat]}; overflow:hidden;">
              ${avatarHtml}
            </div>
            <div class="figure-mini-info">
              <h4 style="font-size:15px; color:#3E2723; font-weight:bold; margin:0;">${f.name}</h4>
              <p style="font-size:11px; color:#8D6E63; margin:2px 0 0;">${f.years}</p>
            </div>
            <span class="figure-expand-icon">▸</span>
          </div>
          <div class="figure-mini-role" style="background:${catColors[cat]}10; color:${catColors[cat]};">${f.role}</div>
          <div class="figure-mini-detail">
            ${detailHtml}
          </div>
        </div>`;
    });

    html += `</div></div>`;
  });

  grid.innerHTML = html;
}

// ============================================================
// 数据统计看板
// ============================================================

const dashboardCharts = {};

function initDashboardPage() {
  renderDashboardOverview();
  renderDashboardIndustry();
  renderDashboardCity();
  renderDashboardEra();
  renderDashboardNational();
  renderDashboardTransformCompare();
  generateConclusions();
  renderSources();
}

function renderSources() {
  const container = document.getElementById('sources-content');
  if (!container) return;
  const entries = Object.entries(dataSources);
  container.innerHTML = entries.map(([key, d]) =>
    `<div style="margin-bottom:4px;">
      <span style="color:#A0522D;">▪</span> <strong>${d.source}</strong>：${d.detail}
    </div>`
  ).join('');
}

function renderDashboardOverview() {
  const container = document.getElementById('dashboard-overview');
  if (!container) return;
  const total = enterprises.length;
  const cities = new Set(enterprises.map(e => e.city)).size;
  const industries = new Set(enterprises.map(e => e.industry)).size;
  const avgLife = Math.round(enterprises.reduce((s, e) => s + (e.closed - e.founded), 0) / total);

  const cards = [
    { label: '收录企业', value: total + '家', icon: '🏭', sub: '精选47家湖南近代工矿企业' },
    { label: '分布城市', value: cities + '座', icon: '📍', sub: '覆盖全省主要工商城镇' },
    { label: '涉及行业', value: industries + '个', icon: '🏷️', sub: '矿冶·纺织·机械·化工·电力等' },
    { label: '企业平均存续', value: avgLife + '年', icon: '📅', sub: '最长61年（矿冶为主）' },
    { label: '1949年全省', value: '1376家', icon: '🏗️', sub: '私营企业（省统计局）' },
    { label: '1949年产值', value: '3.18亿', icon: '💰', sub: '工业总产值（省统计局）' },
  ];
  container.innerHTML = cards.map(c => `
    <div class="stat-card" style="padding:13px 10px;">
      <div style="font-size:20px; margin-bottom:2px;">${c.icon}</div>
      <div class="stat-value" style="font-size:16px;">${c.value}</div>
      <div class="stat-label">${c.label}</div>
      <div style="font-size:8px; color:#C4A882; margin-top:2px;">${c.sub}</div>
    </div>
  `).join('');
}

function renderDashboardIndustry() {
  const dom = document.getElementById('dashboard-industry-chart');
  if (!dom) return;
  if (dashboardCharts.industry) dashboardCharts.industry.dispose();
  dashboardCharts.industry = echarts.init(dom);

  const industryCount = {};
  enterprises.forEach(e => {
    industryCount[e.industry] = (industryCount[e.industry] || 0) + 1;
  });
  const sorted = Object.entries(industryCount).sort((a, b) => b[1] - a[1]);
  const data = sorted.map(([name, count]) => ({
    name,
    value: count,
    itemStyle: { color: industryColors[name] || '#8D6E63' },
  }));

  dashboardCharts.industry.setOption({
    backgroundColor: '#FAF6F0',
    title: { text: '行业分布（收录数据）', left: 'center', top: 10, textStyle: { color: '#5D4037', fontSize: 14 } },
    tooltip: { trigger: 'item', formatter: '{b}: {c}家 ({d}%)' },
    legend: { bottom: 5, textStyle: { color: '#5D4037', fontSize: 11 } },
    series: [{
      type: 'pie',
      radius: ['35%', '65%'],
      center: ['50%', '50%'],
      label: { formatter: '{b}\n{c}家', fontSize: 11 },
      itemStyle: { borderRadius: 4, borderColor: '#FAF6F0', borderWidth: 3 },
      data,
    }],
  });
}

function renderDashboardCity() {
  const dom = document.getElementById('dashboard-city-chart');
  if (!dom) return;
  if (dashboardCharts.city) dashboardCharts.city.dispose();
  dashboardCharts.city = echarts.init(dom);

  const cityCount = {};
  enterprises.forEach(e => {
    cityCount[e.city] = (cityCount[e.city] || 0) + 1;
  });
  const total = enterprises.length;
  const sorted = Object.entries(cityCount)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count, share: Math.round(count / total * 100) }));

  dashboardCharts.city.setOption({
    backgroundColor: '#FAF6F0',
    title: { text: '城市分布（收录数据）', left: 'center', top: 10, textStyle: { color: '#5D4037', fontSize: 14 } },
    tooltip: { trigger: 'axis', formatter: p => `<strong>${p[0].name}</strong><br/>企业：${p[0].value}家<br/>占比：${sorted[p[0].dataIndex].share}%` },
    grid: { left: 50, right: 30, top: 45, bottom: 50 },
    xAxis: { type: 'category', data: sorted.map(c => c.name), axisLabel: { color: '#5D4037', fontSize: 11, fontWeight: 'bold', rotate: 30 }, axisLine: { lineStyle: { color: '#C4A882' } } },
    yAxis: { type: 'value', name: '企业数', axisLabel: { color: '#8D6E63' }, splitLine: { lineStyle: { color: '#E8DCC8' } } },
    series: [{
      type: 'bar',
      data: sorted.map((c, i) => ({ value: c.count, itemStyle: { color: i === 0 ? '#A0522D' : (i < 3 ? '#8D6E63' : '#C4A882') } })),
      barWidth: '60%',
      label: { show: true, position: 'top', color: '#5D4037', fontSize: 11, formatter: '{c}家' },
      itemStyle: { borderRadius: [4, 4, 0, 0] },
    }],
  });
}

function renderDashboardEra() {
  const dom = document.getElementById('dashboard-era-chart');
  if (!dom) return;
  if (dashboardCharts.era) dashboardCharts.era.dispose();
  dashboardCharts.era = echarts.init(dom);

  const eraDef = [
    { label: '萌芽起步(1895-1911)', start: 1895, end: 1911, color: '#C4A882' },
    { label: '黄金时代(1912-1936)', start: 1912, end: 1936, color: '#A0522D' },
    { label: '烽火重整(1937-1949)', start: 1937, end: 1949, color: '#5D6D7E' },
    { label: '社会主义改造(1950-1956)', start: 1950, end: 1956, color: '#2471A3' },
  ];
  const eraData = eraDef.map(era => {
    const count = enterprises.filter(e => e.founded >= era.start && e.founded <= era.end).length;
    const duration = era.end - era.start + 1;
    return { ...era, count, avgPerYear: (count / duration).toFixed(1) + '家' };
  });

  dashboardCharts.era.setOption({
    backgroundColor: '#FAF6F0',
    title: { text: '年代阶段统计（收录数据）', left: 'center', top: 10, textStyle: { color: '#5D4037', fontSize: 14 } },
    tooltip: { trigger: 'axis', formatter: p => `<strong>${p[0].name}</strong><br/>创办企业：${p[0].value}家<br/>年均：${eraData[p[0].dataIndex].avgPerYear}` },
    grid: { left: 65, right: 30, top: 45, bottom: 50 },
    xAxis: { type: 'category', data: eraData.map(e => e.label), axisLabel: { color: '#5D4037', fontSize: 11, rotate: 15, fontWeight: 'bold' }, axisLine: { lineStyle: { color: '#C4A882' } } },
    yAxis: { type: 'value', name: '企业数', axisLabel: { color: '#8D6E63' }, splitLine: { lineStyle: { color: '#E8DCC8' } } },
    series: [{
      type: 'bar',
      data: eraData.map(e => ({
        value: e.count,
        itemStyle: { color: e.color },
      })),
      barWidth: '50%',
      label: { show: true, position: 'top', color: '#5D4037', fontSize: 11, formatter: '{c}家' },
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      markLine: { silent: true, symbol: 'none', lineStyle: { color: '#8D6E63', type: 'dashed' }, label: { fontSize: 10, color: '#8D6E63' }, data: [{ type: 'average', name: '平均水平' }] },
    }],
  });
}

function renderDashboardNational() {
  const dom = document.getElementById('dashboard-national-chart');
  if (!dom) return;
  if (dashboardCharts.national) dashboardCharts.national.dispose();
  dashboardCharts.national = echarts.init(dom);

  const summary = nationalComparison.summary;

  dashboardCharts.national.setOption({
    backgroundColor: '#FAF6F0',
    title: { text: '湖南近代工业发展里程碑（外部数据）', left: 'center', top: 8, textStyle: { color: '#5D4037', fontSize: 14 } },
    tooltip: {
      trigger: 'item',
      formatter: p => {
        const d = p.data;
        return `<strong>${d.name}</strong><br/>年份：${d.value[0]}<br/>企业数量：${d.value[1]}家<br/>${d.detail || ''}`;
      }
    },
    grid: { left: 80, right: 50, top: 50, bottom: 50 },
    xAxis: {
      type: 'value',
      name: '年份',
      min: 1900,
      max: 1960,
      axisLabel: { color: '#5D4037', fontSize: 10, fontWeight: 'bold' },
      axisLine: { lineStyle: { color: '#C4A882' } },
      splitLine: { show: true, lineStyle: { color: '#E8DCC8', type: 'dashed' } }
    },
    yAxis: {
      type: 'value',
      name: '企业数量',
      axisLabel: { color: '#5D4037', fontSize: 10, fontWeight: 'bold' },
      axisLine: { lineStyle: { color: '#C4A882' } },
      splitLine: { lineStyle: { color: '#E8DCC8', type: 'dashed' } }
    },
    series: [{
      type: 'scatter',
      symbolSize: val => Math.max(20, Math.min(val[1] / 5, 50)),
      data: [
        { name: '至1919年', value: [1919, 26], detail: summary.hunanIndustry1919, itemStyle: { color: '#C4A882' } },
        { name: '1933年全国', value: [1933, 200], detail: summary.nationalIndustry1933, itemStyle: { color: '#5D6D7E' } },
        { name: '1937年湖南', value: [1937, 55], detail: summary.hunanIndustry1937, itemStyle: { color: '#A0522D' } },
        { name: '1940年内迁', value: [1940, 121], detail: summary.hunanRelocation1940, itemStyle: { color: '#C0392B' } },
        { name: '1945年战后', value: [1945, 236], detail: summary.hunanMachinery1945, itemStyle: { color: '#2471A3' } },
        { name: '1949年建国', value: [1949, 1400], detail: summary.hunanIndustry1949, itemStyle: { color: '#8E44AD' } },
      ],
      label: {
        show: true,
        formatter: p => p.data.name,
        position: 'top',
        fontSize: 10,
        color: '#5D4037'
      },
      emphasis: { label: { fontSize: 12, fontWeight: 'bold' } },
    }],
  });
}

function renderDashboardTransformCompare() {
  const dom = document.getElementById('dashboard-transform-compare');
  if (!dom) return;
  if (dashboardCharts.transformCompare) dashboardCharts.transformCompare.dispose();
  dashboardCharts.transformCompare = echarts.init(dom);

  const data = nationalComparison.transformationComparison;

  dashboardCharts.transformCompare.setOption({
    backgroundColor: '#FAF6F0',
    title: { text: '湖南 vs 全国 改造完成率对比', left: 'center', top: 10, textStyle: { color: '#5D4037', fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    legend: { bottom: 5, data: ['湖南(%)', '全国(%)'], textStyle: { color: '#5D4037', fontSize: 11 } },
    grid: { left: 40, right: 30, top: 50, bottom: 40 },
    xAxis: { type: 'category', data: data.map(d => d.year + '年'), axisLabel: { color: '#5D4037', fontSize: 11, fontWeight: 'bold' }, axisLine: { lineStyle: { color: '#C4A882' } } },
    yAxis: { type: 'value', name: '完成率(%)', min: 0, max: 100, axisLabel: { color: '#8D6E63' }, splitLine: { lineStyle: { color: '#E8DCC8' } } },
    series: [
      { name: '湖南(%)', type: 'line', data: data.map(d => d.hunan), lineStyle: { color: '#A0522D', width: 2.5 }, itemStyle: { color: '#A0522D' }, symbol: 'circle', symbolSize: 7, label: { show: true, fontSize: 10, color: '#A0522D', formatter: '{c}%' }, smooth: 0.3 },
      { name: '全国(%)', type: 'line', data: data.map(d => d.national), lineStyle: { color: '#5D6D7E', width: 2.5, type: 'dashed' }, itemStyle: { color: '#5D6D7E' }, symbol: 'diamond', symbolSize: 7, label: { show: true, fontSize: 10, color: '#5D6D7E', formatter: '{c}%' }, smooth: 0.3 },
    ],
  });
}

function generateConclusions() {
  const container = document.getElementById('conclusions-content');
  if (!container) return;

  const totalEnterprises = enterprises.length;
  const cityCount = {};
  enterprises.forEach(e => { cityCount[e.city] = (cityCount[e.city] || 0) + 1; });
  const changshaCount = cityCount['长沙'] || 0;
  const changshaShare = Math.round(changshaCount / totalEnterprises * 100);

  const miningCount = enterprises.filter(e => e.industry === '矿业').length;
  const gdEra = enterprises.filter(e => e.founded >= 1912 && e.founded <= 1936).length;
  const gdShare = Math.round(gdEra / totalEnterprises * 100);

  const hunanTransform = 98;
  const nationalTransform = 95;

  const conclusions = [
    {
      icon: '🏙️',
      text: `民国中期（约1936年），长沙活跃工商业企业占全省收录企业的<b>${changshaShare}%</b>（${changshaCount}家/${totalEnterprises}家），为湘省绝对经济核心。据湖南省统计局记载，1949年湖南全省仅有官营企业24家、私营1376家、个体手工业19万户，工业总产值仅3.18亿元。`,
      source: '湖南省统计局《湖南经济社会发展60年》',
    },
    {
      icon: '⛏️',
      text: `湖南近代工业以<b>矿业为绝对主导</b>，收录矿冶企业${miningCount}家。尤其以锑、铅锌、钨最具战略地位——"世界锑都"锡矿山产锑一度占全球60%以上，水口山铅锌矿被誉为"中国铅锌工业的摇篮"。`,
      source: '任放《近代两湖地区的矿业》',
    },
    {
      icon: '📈',
      text: `民族资本"黄金时代"（1912-1936）是湖南近代企业创办最活跃时期，${gdEra}家企业在此期间诞生，占收录总数的<b>${gdShare}%</b>。至1919年全省近代工厂26家，30年代上半期已有50多个机械厂和12个电器厂。`,
      source: '湖南省人民政府官网《湖湘实业风云录》',
    },
    {
      icon: '🔥',
      text: `抗战时期湖南工业格局剧变。据《中华民国史》记载，1937-1940年内迁厂矿448家，<b>湖南接收121家，占29.21%</b>，仅次于四川。抗战结束时湖南机器厂达236家，全国第二。但1944年豫湘桂战役后遭日军毁灭性破坏。`,
      source: '《中华民国史》/ 刘国武《抗战时期湖南的工矿业》',
    },
    {
      icon: '🔀',
      text: `社会主义改造方面，湖南进度<b>略快于全国平均</b>：1956年湖南完成率达${hunanTransform}%，高于全国${nationalTransform}%。据湖南省档案馆记载，全省公私合营工商业者共计54673人，定股资金2838万元。长沙在1956年1月率先完成改造。`,
      source: '蒋慎仪《我省对资本主义工商业社会主义改造若干事件的回顾》',
    },
    {
      icon: '💡',
      text: `综合来看，湖南近代工商业呈现"<b>矿业驱动、战时跃升、省城集聚、改造迅速</b>"四大特征。从1895年湘裕炼锑公司起步，到1956年社会主义改造完成，61年间湖南完成了从传统手工业到近代工业体系的历史性转变。1937年仅占全国工厂数的1.39%，到抗战结束时机器厂数跃居全国第二，工业地位发生质的飞跃。`,
      source: '综合多源数据',
    },
  ];

  container.innerHTML = conclusions.map((c, i) => `
    <div style="display:flex; gap:14px; margin-bottom:14px; padding:12px 14px; background:${i % 2 === 0 ? '#F5F0E8' : 'transparent'}; border-radius:6px; border-left:3px solid #A0522D;">
      <span style="font-size:22px; flex-shrink:0;">${c.icon}</span>
      <div style="flex:1;">
        <p style="font-size:13px; color:#5D4037; line-height:1.8; margin:0;">${c.text}</p>
        <p style="font-size:9px; color:#C4A882; margin-top:4px;">📖 ${c.source}</p>
      </div>
    </div>
  `).join('');
}

// ============================================================
// 改造专题馆
// ============================================================

function initTransformationPage() {
  renderTransformationOverview();
  renderTransformationProgress();
  renderTransformationTable();
  renderTransformationPolicyFlow();
  renderTransformationIndustryChart();
}

function renderTransformationOverview() {
  const container = document.getElementById('transformation-overview');
  if (!container) return;
  const s = transformationStats.overview;
  const cards = [
    { label: '改造企业总数', value: '约1.2万家', icon: '🏭' },
    { label: '手工业合作社', value: '约18万人', icon: '🤝' },
    { label: '完成高峰', value: '1956年1月', icon: '📅' },
    { label: '改造历时', value: '1949-1956', icon: '⏳' },
  ];
  container.innerHTML = cards.map(c => `
    <div class="stat-card" style="padding:14px;">
      <div style="font-size:24px; margin-bottom:4px;">${c.icon}</div>
      <div class="stat-value" style="font-size:18px;">${c.value}</div>
      <div class="stat-label">${c.label}</div>
    </div>
  `).join('');
}

function renderTransformationProgress() {
  const dom = document.getElementById('transformation-progress-chart');
  if (!dom) return;
  if (transformCharts.progress) transformCharts.progress.dispose();
  transformCharts.progress = echarts.init(dom);

  const data = transformationStats.yearlyProgress;
  transformCharts.progress.setOption({
    backgroundColor: '#FAF6F0',
    title: {
      text: '湖南工商业社会主义改造进度（1949-1956）',
      left: 'center', top: 8,
      textStyle: { color: '#5D4037', fontSize: 14 },
    },
    tooltip: { trigger: 'axis', formatter: p => `<strong>${p[0].axisValue}年</strong><br/>改造完成率：${p[0].value}%<br/>${data[p[0].dataIndex].note}` },
    grid: { left: 40, right: 40, top: 50, bottom: 35 },
    xAxis: { type: 'category', data: data.map(d => d.year + '年'), axisLabel: { color: '#5D4037', fontSize: 11, fontWeight: 'bold' }, axisLine: { lineStyle: { color: '#C4A882' } } },
    yAxis: { type: 'value', name: '完成率(%)', min: 0, max: 100, axisLabel: { color: '#8D6E63' }, splitLine: { lineStyle: { color: '#E8DCC8' } } },
    series: [{
      type: 'bar',
      data: data.map(d => d.rate),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#A0522D' }, { offset: 1, color: '#C4A882' },
        ]),
        borderRadius: [4, 4, 0, 0],
      },
      label: { show: true, position: 'top', color: '#A0522D', fontSize: 11, formatter: '{c}%' },
    }],
  });
}

function renderTransformationTable() {
  const container = document.getElementById('transformation-table');
  if (!container) return;

  const headerStyle = 'border:1px solid #C4A882; padding:10px 8px; background:#5D4037; color:#FAF6F0; font-size:13px; text-align:center; font-weight:bold;';
  const cellStyle = 'border:1px solid #C4A882; padding:10px 8px; vertical-align:top; font-size:12px; line-height:1.5;';
  const labelCellStyle = 'border:1px solid #C4A882; padding:10px 8px; background:#F0E8D8; color:#5D4037; font-weight:bold; font-size:12px; text-align:center; min-width:70px;';

  let html = `<thead><tr>
    <th style="${headerStyle}">企业</th>
    <th style="${headerStyle}">维度</th>
    <th style="${headerStyle}">改造前</th>
    <th style="${headerStyle}">改造后</th>
    <th style="${headerStyle}">备注</th>
  </tr></thead><tbody>`;

  transformationCases.forEach((c, idx) => {
    const bg = idx % 2 === 0 ? '#FAF6F0' : '#FFF';
    const dims = [
      { label: '产权', before: c.before.ownership, after: c.after.ownership },
      { label: '经营', before: c.before.operation, after: c.after.operation },
      { label: '规模', before: c.before.scale, after: c.after.scale },
      { label: '用工', before: c.before.workers, after: c.after.workers },
    ];
    dims.forEach((dim, di) => {
      html += `<tr style="background:${bg};">
        ${di === 0 ? `<td style="${cellStyle} color:#3E2723; text-align:center; font-weight:bold;" rowspan="4"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${industryColors[c.industry]};margin-right:4px;"></span>${c.name}<br/><span style="font-size:10px; color:#8D6E63;">${c.city} · ${c.year}年</span></td>` : ''}
        <td style="${labelCellStyle}">${dim.label}</td>
        <td style="${cellStyle} color:#5D4037;">${dim.before}</td>
        <td style="${cellStyle} color:#A0522D;">${dim.after}</td>
        ${di === 0 ? `<td style="${cellStyle} color:#8D6E63; font-size:11px;" rowspan="4">${c.note}</td>` : ''}
      </tr>`;
    });
  });

  html += '</tbody>';
  container.innerHTML = html;
}

function renderTransformationPolicyFlow() {
  const container = document.getElementById('policy-flow');
  if (!container) return;

  let html = '';
  transformationStages.forEach((stage, idx) => {
    html += `
      <div style="display:flex; gap:14px; margin-bottom:20px; position:relative;">
        <div style="flex-shrink:0; width:44px; height:44px; border-radius:50%; background:${idx === 0 ? '#A0522D' : idx === transformationStages.length - 1 ? '#27AE60' : '#5D4037'}; color:#FFF; display:flex; align-items:center; justify-content:center; font-size:20px;">
          ${stage.icon}
        </div>
        ${idx < transformationStages.length - 1 ? `<div style="position:absolute; left:21px; top:44px; width:2px; height:calc(100% - 24px); background:#C4A882;"></div>` : ''}
        <div style="flex:1; background:#FAF6F0; border:1px solid #C4A882; border-radius:8px; padding:14px; margin-bottom:10px;">
          <div style="display:flex; align-items:baseline; gap:10px; margin-bottom:6px;">
            <span style="font-size:18px; font-weight:bold; color:#A0522D;">${stage.year}年</span>
            <span style="font-size:15px; color:#5D4037; font-weight:bold;">${stage.title}</span>
          </div>
          <p style="font-size:13px; color:#5D4037; line-height:1.6; margin-bottom:6px;">${stage.desc}</p>
          <p style="font-size:12px; color:#8D6E63; line-height:1.5; padding:8px 10px; background:#F5F0E8; border-radius:4px;">${stage.detail}</p>
        </div>
      </div>`;
  });
  container.innerHTML = html;
}

function renderTransformationIndustryChart() {
  const dom = document.getElementById('transformation-industry-chart');
  if (!dom) return;
  if (transformCharts.industry) transformCharts.industry.dispose();
  transformCharts.industry = echarts.init(dom);

  const data = transformationStats.byIndustry;
  transformCharts.industry.setOption({
    backgroundColor: '#FAF6F0',
    title: {
      text: '各行业改造概况（来源：湖南文史第46辑）',
      subtext: '点击可查看细节',
      left: 'center', top: 8,
      textStyle: { color: '#5D4037', fontSize: 14 },
      subtextStyle: { color: '#8D6E63', fontSize: 10 },
    },
    tooltip: {
      trigger: 'item',
      formatter(p) {
        const d = data[p.dataIndex];
        return `<strong>${d.name}</strong><br/>
          规模：${d.enterprises}<br/>
          改造前：${d['合营前']}<br/>
          改造后：${d['合营后']}<br/>
          <span style="color:#8D6E63;">${d.note}</span>`;
      },
    },
    grid: { left: 120, right: 30, top: 50, bottom: 15 },
    xAxis: { type: 'value', show: false },
    yAxis: {
      type: 'category',
      inverse: true,
      data: data.map(d => d.name),
      axisLabel: { color: '#5D4037', fontSize: 11, fontWeight: 'bold' },
      axisLine: { lineStyle: { color: '#C4A882' } },
    },
    series: [{
      type: 'bar',
      data: data.map((d, i) => ({
        value: i + 1,
        itemStyle: {
          color: ['#5D6D7E', '#C0392B', '#2471A3', '#E67E22', '#E91E63', '#27AE60', '#1ABC9C', '#8E44AD'][i],
          borderRadius: [0, 6, 6, 0],
        },
      })),
      barWidth: '60%',
      label: {
        show: true,
        formatter(p) { const d = data[p.dataIndex]; return d.enterprises; },
        position: 'right',
        fontSize: 11,
        color: '#A0522D',
      },
    }],
  });
}

// ============================================================
// 键盘事件
// ============================================================

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    return;
  }
  if (state.currentPage !== 'home') return;
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    updateYear(Math.max(1840, state.currentYear - 1));
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    updateYear(Math.min(1956, state.currentYear + 1));
  }
});

// ============================================================
// 启动
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initTimeline();
  initIndustryChips();
  initFiguresPage();
  initMap();
  updateYear(1900);
});
