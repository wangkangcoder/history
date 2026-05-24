// ============================================================
// charts.js — ECharts 图表初始化与渲染
// ============================================================

// 全局图表实例
const charts = {
  map: null,
  graph: null,
};

// Loading 控制
function showLoading(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const loading = container.querySelector('.chart-loading');
  if (loading) {
    loading.classList.remove('fade-out');
    loading.style.display = 'flex';
  }
}

function hideLoading(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const loading = container.querySelector('.chart-loading');
  if (loading) {
    loading.classList.add('fade-out');
    setTimeout(() => { loading.style.display = 'none'; }, 300);
  }
}

// ============================================================
// 工具函数
// ============================================================

function getEnterprisesForYear(year) {
  return enterprises.filter(e => e.founded <= year && e.closed >= year);
}

function getEnterpriseColor(enterprise) {
  return industryColors[enterprise.industry] || '#8D6E63';
}

function getAffectedEnterpriseIds(policyEventId) {
  const ids = new Set();
  enterprises.forEach(e => {
    if (e.affectedBy && e.affectedBy.includes(policyEventId)) ids.add(e.id);
  });
  return ids;
}

// ============================================================
// 地图
// ============================================================

let hunanMapData = null;

async function loadHunanGeoJSON() {
  if (hunanMapData) return hunanMapData;
  const response = await fetch('js/hunan.json');
  hunanMapData = await response.json();
  return hunanMapData;
}

async function initMap() {
  const dom = document.getElementById('hunan-map');
  if (!dom) return;
  if (charts.map) charts.map.dispose();

  try {
    const geoJSON = await loadHunanGeoJSON();
    echarts.registerMap('hunan', geoJSON);
  } catch (e) {
    console.error('加载湖南省地图数据失败:', e);
  }

  charts.map = echarts.init(dom);
  renderMap();
  hideLoading('map-container');
}

function renderMap() {
  if (!charts.map) return;

  const year = state.currentYear;
  let enterprisesInYear = getEnterprisesForYear(year);

  if (state.activeIndustryFilter) {
    enterprisesInYear = enterprisesInYear.filter(e => e.industry === state.activeIndustryFilter);
  }

  const normalData = [];
  const highlightData = [];

  enterprisesInYear.forEach(e => {
    const point = {
      name: e.name,
      value: [e.coord[0], e.coord[1], e.id],
      itemStyle: { color: getEnterpriseColor(e) },
    };
    if (state.highlightedIds.has(e.id)) {
      highlightData.push(point);
    } else {
      normalData.push(point);
    }
  });

  const cityLabelsForYear = getCityLabels(year);

  const option = {
    backgroundColor: '#F5F0E8',
    tooltip: {
      trigger: 'item',
      formatter(params) {
        if (params.seriesType === 'scatter' || params.seriesType === 'effectScatter') {
          const e = enterprises.find(en => en.id === params.value[2]);
          if (!e) return params.name;
          const cityName = getCityHistoricalName(e.city, year);
          return `<strong style="font-size:14px;">${e.name}</strong><br/>
            <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${getEnterpriseColor(e)};margin-right:4px;"></span>${e.industry}<br/>
            成立：${e.founded}年 | 地点：${cityName}<br/>
            创始人：${e.founder}<br/>
            <span style="color:#A0522D;">点击查看详情 →</span>`;
        }
        return params.name;
      },
    },
    geo: {
      map: 'hunan',
      roam: true,
      center: [111.8, 27.5],
      zoom: 1.3,
      scaleLimit: { min: 1, max: 5 },
      itemStyle: {
        areaColor: '#F0E8D8',
        borderColor: '#8D6E63',
        borderWidth: 1.5,
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowBlur: 5,
      },
      emphasis: {
        itemStyle: { areaColor: '#E8DCC8', borderColor: '#5D4037' },
        label: { show: true, color: '#5D4037', fontSize: 12 },
      },
      label: { show: false },
    },
    series: [
      {
        type: 'scatter',
        coordinateSystem: 'geo',
        data: cityLabelsForYear.map(c => ({
          name: c.label,
          value: [c.coord[0], c.coord[1]],
          itemStyle: { color: 'transparent' },
          label: {
            show: true,
            formatter: c.label,
            color: c.isNew ? '#2471A3' : '#8D6E63',
            fontSize: c.isNew ? 10 : 9,
            fontWeight: c.isNew ? 'bold' : 'normal',
            position: 'right',
            distance: 3,
          },
        })),
        symbolSize: 2,
        silent: true,
        zlevel: 0,
      },
      {
        type: 'scatter',
        coordinateSystem: 'geo',
        data: normalData,
        symbolSize: 16,
        symbol: 'pin',
        zlevel: 1,
      },
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        data: highlightData,
        symbolSize: 18,
        showEffectOn: 'render',
        rippleEffect: { brushType: 'stroke', scale: 3, period: 3 },
        zlevel: 2,
      },
    ],
  };

  charts.map.setOption(option, true);

  const watermark = document.getElementById('year-watermark');
  if (watermark) watermark.textContent = state.currentYear;

  charts.map.off('click');
  charts.map.on('click', params => {
    if (params.seriesType === 'scatter' || params.seriesType === 'effectScatter') {
      if (params.value && params.value.length >= 3) {
        showEnterpriseDetail(params.value[2]);
      }
    }
  });
}

// ============================================================
// 企业关系图谱（精细关系类型）
// ============================================================

function initEnterpriseGraph() {
  const dom = document.getElementById('enterprise-graph');
  if (!dom) return;
  if (charts.graph) charts.graph.dispose();
  charts.graph = echarts.init(dom, { renderer: 'canvas' });
  showLoading('page-enterprise');

  const industryList = Object.keys(industryColors);
  const nodes = [];
  const links = [];

  industryList.forEach((industry, groupIdx) => {
    const groupEnterprises = enterprises.filter(e => e.industry === industry);
    const angleStep = (2 * Math.PI) / industryList.length;
    const groupAngle = angleStep * groupIdx - Math.PI / 2;
    const groupRadius = 280;
    const cx = 50 + groupRadius * Math.cos(groupAngle) / 4;
    const cy = 50 + groupRadius * Math.sin(groupAngle) / 4;

    groupEnterprises.forEach((e, i) => {
      const duration = e.closed - e.founded;
      const subAngle = (2 * Math.PI / groupEnterprises.length) * i;
      const subRadius = 8 + groupEnterprises.length * 2;
      nodes.push({
        id: e.id,
        name: e.name,
        x: cx + subRadius * Math.cos(subAngle),
        y: cy + subRadius * Math.sin(subAngle),
        symbolSize: Math.max(16, 12 + duration * 0.2),
        category: groupIdx,
        itemStyle: { color: getEnterpriseColor(e) },
        label: { show: false },
      });
    });

    // 同行业背景连线
    for (let i = 0; i < groupEnterprises.length; i++) {
      for (let j = i + 1; j < groupEnterprises.length; j++) {
        links.push({
          source: groupEnterprises[i].id,
          target: groupEnterprises[j].id,
          lineStyle: { color: industryColors[industry], opacity: 0.18, width: 0.7 },
        });
      }
    }
  });

  // 同城背景连线
  const cityGroups = {};
  enterprises.forEach(e => {
    if (!cityGroups[e.city]) cityGroups[e.city] = [];
    cityGroups[e.city].push(e);
  });
  Object.values(cityGroups).forEach(group => {
    if (group.length <= 1) return;
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        if (group[i].industry !== group[j].industry) {
          links.push({
            source: group[i].id,
            target: group[j].id,
            lineStyle: { color: '#C4A882', opacity: 0.1, width: 0.5 },
          });
        }
      }
    }
  });

  // 精细关系连线
  enterpriseRelations.forEach(rel => {
    const style = relationStyles[rel.type] || relationStyles.same;
    links.push({
      source: rel.from,
      target: rel.to,
      label: { show: true, formatter: rel.label, fontSize: 7, color: style.color, distance: 5 },
      lineStyle: { color: style.color, width: style.width, type: style.type, opacity: 0.7 },
    });
  });

  const categories = industryList.map(name => ({ name, itemStyle: { color: industryColors[name] } }));

  charts.graph.setOption({
    backgroundColor: '#FAF6F0',
    animation: false,
    title: {
      text: '湖南近代工商业企业关系图谱',
      subtext: '🔴师徒  🟡合伙  🟣家族  🟢上下游  🟠并购  灰色=同城/同行',
      left: 'center', top: 10,
      textStyle: { color: '#5D4037', fontSize: 18 },
      subtextStyle: { color: '#8D6E63', fontSize: 10 },
    },
    tooltip: {
      trigger: 'item',
      formatter(p) {
        if (p.dataType === 'node') {
          const e = enterprises.find(en => en.id === p.data.id);
          if (!e) return '';
          const relatedRels = enterpriseRelations.filter(r => r.from === e.id || r.to === e.id);
          let relText = '';
          if (relatedRels.length) {
            relText = '<br/><br/>📎 关联关系：<br/>' + relatedRels.map(r => {
              const otherId = r.from === e.id ? r.to : r.from;
              const other = enterprises.find(x => x.id === otherId);
              return `<span style="color:${relationStyles[r.type].color};">${relationStyles[r.type].label}:</span> ${other ? other.name : ''}`;
            }).join('<br/>');
          }
          return `<strong>${e.name}</strong><br/>行业：${e.industry}<br/>${e.founded}-${e.closed} · ${e.city}<br/>创始人：${e.founder}${relText}`;
        }
        if (p.dataType === 'edge' && p.data.label) {
          return `<span style="font-size:12px;">${p.data.label.formatter}</span>`;
        }
        return '';
      },
    },
    legend: {
      bottom: 10,
      data: categories.map(c => c.name),
      textStyle: { color: '#5D4037', fontSize: 11 },
      type: 'scroll',
    },
    series: [{
      type: 'graph',
      layout: 'none',
      data: nodes,
      links: links,
      categories: categories,
      roam: true,
      draggable: false,
      emphasis: { focus: 'adjacency', lineStyle: { width: 2 } },
      lineStyle: { opacity: 0.2 },
      label: {
        show: true,
        position: 'bottom',
        fontSize: 9,
        color: '#5D4037',
        formatter: p => p.name.length > 5 ? p.name.slice(0, 5) + '…' : p.name,
      },
    }],
  });

  charts.graph.on('click', params => {
    if (params.dataType === 'node' && params.data.id) {
      showEnterpriseDetail(params.data.id);
    }
  });

  hideLoading('page-enterprise');
}

// ============================================================
// 窗口 resize
// ============================================================

window.addEventListener('resize', () => {
  if (charts.map) charts.map.resize();
  if (charts.graph) charts.graph.resize();

  if (typeof transformCharts !== 'undefined') {
    if (transformCharts.progress) transformCharts.progress.resize();
    if (transformCharts.industry) transformCharts.industry.resize();
  }
  if (typeof dashboardCharts !== 'undefined') {
    Object.values(dashboardCharts).forEach(c => { if (c && c.resize) c.resize(); });
  }
});
