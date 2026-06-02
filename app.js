/* ============================================================
   FINVIEW — app.js
   Personal Finance Dashboard — Full Logic
   ============================================================ */

// ── STATE ─────────────────────────────────────────────────
const INCOME = 50000;

const BUDGETS = {
  Food:          { limit: 8000,  emoji: '🍔', color: '#c9a84c' },
  Transport:     { limit: 3000,  emoji: '🚌', color: '#4ecdc4' },
  Entertainment: { limit: 4000,  emoji: '🎬', color: '#9b72e8' },
  Shopping:      { limit: 6000,  emoji: '🛍️', color: '#e05c5c' },
  Health:        { limit: 2000,  emoji: '💊', color: '#5ce07a' },
  Education:     { limit: 3000,  emoji: '📚', color: '#f4a261' },
  Utilities:     { limit: 2500,  emoji: '⚡', color: '#48cae4' },
  Other:         { limit: 2000,  emoji: '📦', color: '#adb5bd' },
};

const CATEGORY_COLORS = Object.fromEntries(Object.entries(BUDGETS).map(([k,v]) => [k, v.color]));

let transactions = JSON.parse(localStorage.getItem('fv_txns') || '[]');
let currentFilter = 'all';
let currentMonthOffset = 0;  // 0 = current month

// ── HELPERS ───────────────────────────────────────────────
function saveData() { localStorage.setItem('fv_txns', JSON.stringify(transactions)); }

function getMonthDate(offset = 0) {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + offset);
  return d;
}

function getMonthLabel(offset = 0) {
  return getMonthDate(offset).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

function isInMonth(dateStr, offset = 0) {
  const d = getMonthDate(offset);
  const t = new Date(dateStr);
  return t.getMonth() === d.getMonth() && t.getFullYear() === d.getFullYear();
}

function fmt(n) {
  return '₹' + Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function getMonthTxns(offset = currentMonthOffset) {
  return transactions.filter(t => isInMonth(t.date, offset));
}

function getTotalSpent(txns) { return txns.reduce((s, t) => s + t.amount, 0); }

function getCategoryTotals(txns) {
  const map = {};
  txns.forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount; });
  return map;
}

function catEmoji(cat) { return BUDGETS[cat]?.emoji || '📦'; }
function catColor(cat) { return CATEGORY_COLORS[cat] || '#adb5bd'; }

function formatDate(str) {
  return new Date(str).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ── SEED DATA (first load) ─────────────────────────────────
function seedData() {
  if (transactions.length > 0) return;
  const now = new Date();
  const seeds = [
    { desc: 'Lunch at Cafe Coffee Day', cat: 'Food',          amt: 380  },
    { desc: 'Metro card recharge',       cat: 'Transport',     amt: 500  },
    { desc: 'Netflix subscription',      cat: 'Entertainment', amt: 649  },
    { desc: 'Grocery — Big Bazaar',      cat: 'Food',          amt: 1240 },
    { desc: 'Amazon — Stationery',       cat: 'Shopping',      amt: 870  },
    { desc: 'Pharmacy',                  cat: 'Health',        amt: 320  },
    { desc: 'Electricity bill',          cat: 'Utilities',     amt: 1100 },
    { desc: 'Udemy course',              cat: 'Education',     amt: 499  },
    { desc: 'Dominos pizza',             cat: 'Food',          amt: 560  },
    { desc: 'Ola cab',                   cat: 'Transport',     amt: 180  },
    { desc: 'Swiggy Instamart',          cat: 'Food',          amt: 450  },
    { desc: 'Movie ticket — PVR',        cat: 'Entertainment', amt: 400  },
    { desc: 'Books — Flipkart',          cat: 'Shopping',      amt: 650  },
    { desc: 'Gym membership',            cat: 'Health',        amt: 800  },
    { desc: 'Miscellaneous',             cat: 'Other',         amt: 300  },
  ];
  seeds.forEach((s, i) => {
    const d = new Date(now);
    d.setDate(1 + i);
    transactions.push({ id: Date.now() + i, desc: s.desc, amount: s.amt, category: s.cat, date: d.toISOString().split('T')[0] });
  });
  saveData();
}

// ── INIT ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  seedData();
  initNav();
  initModal();
  initFilters();
  initMonthNav();
  initSearch();
  renderAll();
});

// ── NAVIGATION ───────────────────────────────────────────
function initNav() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      const page = item.dataset.page;
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById('page-' + page).classList.add('active');
      document.getElementById('pageHeading').textContent = page.charAt(0).toUpperCase() + page.slice(1);
      if (page === 'budget') renderBudget();
      if (page === 'analytics') renderAnalytics();
      if (page === 'expenses') renderAllTxns();
      closeSidebar();
    });
  });

  document.getElementById('hamburger').addEventListener('click', () => {
    document.querySelector('.sidebar').classList.toggle('open');
  });
}

function closeSidebar() {
  document.querySelector('.sidebar').classList.remove('open');
}

// ── MONTH NAV ────────────────────────────────────────────
function initMonthNav() {
  document.getElementById('prevMonth').addEventListener('click', () => { currentMonthOffset--; updateMonthDisplay(); renderAll(); });
  document.getElementById('nextMonth').addEventListener('click', () => { currentMonthOffset++; updateMonthDisplay(); renderAll(); });
}

function updateMonthDisplay() {
  document.getElementById('currentMonth').textContent = getMonthLabel(currentMonthOffset);
  document.getElementById('pageSubtitle').textContent = getMonthLabel(currentMonthOffset) + ' · Personal Finance Overview';
}

// ── MODAL ────────────────────────────────────────────────
function initModal() {
  document.getElementById('openModal').addEventListener('click', () => openModal());
  document.getElementById('closeModal').addEventListener('click', () => closeModal());
  document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
  document.getElementById('submitExp').addEventListener('click', submitExpense);

  // Default date = today
  document.getElementById('expDate').value = new Date().toISOString().split('T')[0];
}

function openModal() { document.getElementById('modalOverlay').classList.add('open'); }
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); clearForm(); }

function clearForm() {
  document.getElementById('expDesc').value = '';
  document.getElementById('expAmount').value = '';
  document.getElementById('expCategory').value = 'Food';
  document.getElementById('expDate').value = new Date().toISOString().split('T')[0];
}

function submitExpense() {
  const desc   = document.getElementById('expDesc').value.trim();
  const amount = parseFloat(document.getElementById('expAmount').value);
  const cat    = document.getElementById('expCategory').value;
  const date   = document.getElementById('expDate').value;

  if (!desc || !amount || amount <= 0 || !date) {
    shakeModal(); return;
  }

  transactions.unshift({ id: Date.now(), desc, amount, category: cat, date });
  saveData();
  closeModal();
  renderAll();
  renderAllTxns();
}

function shakeModal() {
  const m = document.querySelector('.modal');
  m.style.animation = 'none';
  m.offsetHeight; // reflow
  m.style.animation = 'shake 0.4s ease';
}

// inject shake keyframes once
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `@keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }`;
document.head.appendChild(shakeStyle);

// ── FILTERS ──────────────────────────────────────────────
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTxnList();
    });
  });
}

// ── SEARCH ───────────────────────────────────────────────
function initSearch() {
  const s = document.getElementById('searchInput');
  if (s) s.addEventListener('input', renderAllTxns);
}

// ── RENDER ALL ───────────────────────────────────────────
function renderAll() {
  renderKPIs();
  renderTxnList();
  renderDonut();
  renderTrend();
}

// ── KPIs ─────────────────────────────────────────────────
function renderKPIs() {
  const txns = getMonthTxns();
  const spent = getTotalSpent(txns);
  const savings = INCOME - spent;
  const spentPct = Math.min(100, (spent / INCOME * 100));
  const savePct  = Math.max(0, savings / INCOME * 100);

  document.getElementById('kpi-income').textContent   = fmt(INCOME);
  document.getElementById('kpi-spent').textContent    = fmt(spent);
  document.getElementById('kpi-savings').textContent  = fmt(Math.max(0, savings));
  document.getElementById('kpi-txns').textContent     = txns.length;

  document.getElementById('kpi-spent-pct').textContent   = spentPct.toFixed(0) + '% of income';
  document.getElementById('kpi-savings-pct').textContent = savePct.toFixed(0) + '% saved';

  document.getElementById('spent-bar').style.width   = spentPct + '%';
  document.getElementById('savings-bar').style.width = savePct + '%';
}

// ── TRANSACTION LIST ─────────────────────────────────────
function renderTxnList() {
  const container = document.getElementById('txnList');
  let txns = getMonthTxns();
  if (currentFilter !== 'all') txns = txns.filter(t => t.category === currentFilter);
  txns = txns.slice(0, 20);
  renderTxnItems(container, txns);
}

function renderAllTxns() {
  const container = document.getElementById('allTxnList');
  if (!container) return;
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase();
  let txns = [...transactions];
  if (q) txns = txns.filter(t => t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  renderTxnItems(container, txns);
}

function renderTxnItems(container, txns) {
  if (!container) return;
  if (!txns.length) {
    container.innerHTML = '<div class="empty-state">No transactions found.</div>'; return;
  }
  container.innerHTML = txns.map(t => `
    <div class="txn-item" data-id="${t.id}">
      <div class="txn-emoji" style="background:${hexAlpha(catColor(t.category), 0.15)}">${catEmoji(t.category)}</div>
      <div class="txn-info">
        <div class="txn-desc">${t.desc}</div>
        <div class="txn-meta">${t.category} · ${formatDate(t.date)}</div>
      </div>
      <div class="txn-amount">−${fmt(t.amount)}</div>
      <button class="txn-delete" data-id="${t.id}" title="Delete">✕</button>
    </div>
  `).join('');

  container.querySelectorAll('.txn-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      transactions = transactions.filter(t => t.id != btn.dataset.id);
      saveData(); renderAll(); renderAllTxns(); renderBudget();
    });
  });
}

function hexAlpha(hex, a) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}

// ── DONUT CHART ──────────────────────────────────────────
let donutAnimFrame;

function renderDonut() {
  const canvas = document.getElementById('donutChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const txns = getMonthTxns();
  const catTotals = getCategoryTotals(txns);
  const total = Object.values(catTotals).reduce((a,b) => a+b, 0);

  document.getElementById('donut-total').textContent = fmt(total);

  const cats = Object.keys(catTotals);
  const vals = cats.map(c => catTotals[c]);
  const colors = cats.map(c => catColor(c));

  const W = canvas.width, H = canvas.height;
  const cx = W/2, cy = H/2, r = W*0.38, inner = r * 0.62;

  // Render legend
  const legend = document.getElementById('legend');
  legend.innerHTML = cats.map((c,i) => `
    <div class="legend-item">
      <div class="legend-dot-label">
        <div class="legend-dot" style="background:${colors[i]}"></div>
        <span class="legend-name">${c}</span>
      </div>
      <span class="legend-val">${fmt(vals[i])}</span>
    </div>
  `).join('');

  // Animate draw
  let progress = 0;
  cancelAnimationFrame(donutAnimFrame);

  function drawDonut(prog) {
    ctx.clearRect(0, 0, W, H);
    if (!total) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI*2);
      ctx.arc(cx, cy, inner, 0, Math.PI*2, true);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--border').trim() || '#2a2a35';
      ctx.fill('evenodd');
      return;
    }

    let start = -Math.PI/2;
    vals.forEach((v, i) => {
      const slice = (v/total) * Math.PI * 2 * prog;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + slice);
      ctx.closePath();
      ctx.fillStyle = colors[i];
      ctx.fill();
      start += slice;
    });

    // Donut hole
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI*2);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg2') || '#111118';
    ctx.fill();

    // Segment gaps
    start = -Math.PI/2;
    vals.forEach(v => {
      const slice = (v/total) * Math.PI * 2 * prog;
      ctx.beginPath();
      ctx.moveTo(cx + inner * Math.cos(start), cy + inner * Math.sin(start));
      ctx.lineTo(cx + r * Math.cos(start), cy + r * Math.sin(start));
      ctx.strokeStyle = '#111118';
      ctx.lineWidth = 2;
      ctx.stroke();
      start += slice;
    });
  }

  function animate() {
    progress += 0.04;
    if (progress >= 1) { progress = 1; drawDonut(1); return; }
    drawDonut(progress);
    donutAnimFrame = requestAnimationFrame(animate);
  }
  animate();
}

// ── TREND CHART ──────────────────────────────────────────
function renderTrend() {
  const canvas = document.getElementById('trendChart');
  if (!canvas) return;
  canvas.width = canvas.parentElement.clientWidth - 44;

  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pad = { t: 20, r: 20, b: 40, l: 60 };

  // Last 6 months
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = getMonthDate(-i);
    const label = d.toLocaleDateString('en-IN', { month: 'short' });
    const txns = transactions.filter(t => {
      const td = new Date(t.date);
      return td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear();
    });
    months.push({ label, spent: getTotalSpent(txns) });
  }

  const maxVal = Math.max(...months.map(m => m.spent), 1000);
  const gW = W - pad.l - pad.r;
  const gH = H - pad.t - pad.b;

  ctx.clearRect(0,0,W,H);

  // Grid lines
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + gH - (i/4)*gH;
    ctx.beginPath();
    ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#6e6e82';
    ctx.font = '10px DM Mono, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('₹' + Math.round((i/4)*maxVal/1000) + 'k', pad.l - 8, y + 4);
  }

  const pts = months.map((m, i) => ({
    x: pad.l + (i / (months.length - 1)) * gW,
    y: pad.t + gH - (m.spent / maxVal) * gH
  }));

  // Area fill
  const grad = ctx.createLinearGradient(0, pad.t, 0, H - pad.b);
  grad.addColorStop(0, 'rgba(201,168,76,0.25)');
  grad.addColorStop(1, 'rgba(201,168,76,0)');

  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const cp1x = (pts[i-1].x + pts[i].x) / 2;
    ctx.bezierCurveTo(cp1x, pts[i-1].y, cp1x, pts[i].y, pts[i].x, pts[i].y);
  }
  ctx.lineTo(pts[pts.length-1].x, H - pad.b);
  ctx.lineTo(pts[0].x, H - pad.b);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const cp1x = (pts[i-1].x + pts[i].x) / 2;
    ctx.bezierCurveTo(cp1x, pts[i-1].y, cp1x, pts[i].y, pts[i].x, pts[i].y);
  }
  ctx.strokeStyle = '#c9a84c';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Dots + labels
  pts.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI*2);
    ctx.fillStyle = '#c9a84c';
    ctx.fill();
    ctx.strokeStyle = '#111118';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#6e6e82';
    ctx.font = '10px DM Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(months[i].label, p.x, H - pad.b + 16);
  });
}

// ── BUDGET PAGE ──────────────────────────────────────────
function renderBudget() {
  const container = document.getElementById('budgetGrid');
  if (!container) return;
  const txns = getMonthTxns();
  const catTotals = getCategoryTotals(txns);

  container.innerHTML = Object.entries(BUDGETS).map(([cat, b]) => {
    const spent = catTotals[cat] || 0;
    const pct = Math.min(100, (spent / b.limit) * 100);
    const color = pct > 90 ? '#e05c5c' : pct > 65 ? '#c9a84c' : b.color;
    return `
      <div class="budget-card">
        <div class="budget-top">
          <div class="budget-cat">
            <span class="budget-emoji">${b.emoji}</span>
            <span class="budget-name">${cat}</span>
          </div>
        </div>
        <div class="ring-wrap">
          <canvas class="ring-canvas" width="80" height="80" data-spent="${spent}" data-limit="${b.limit}" data-color="${color}"></canvas>
          <div class="ring-stats">
            <span class="ring-label">Spent</span>
            <span class="ring-val" style="color:${color}">${fmt(spent)}</span>
            <span class="ring-pct">${fmt(b.limit)} limit · ${pct.toFixed(0)}%</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Draw ring canvases
  container.querySelectorAll('.ring-canvas').forEach(canvas => {
    drawRing(canvas, +canvas.dataset.spent, +canvas.dataset.limit, canvas.dataset.color);
  });
}

function drawRing(canvas, spent, limit, color) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W/2, cy = H/2, r = W*0.38;
  const pct = Math.min(1, spent/limit);

  ctx.clearRect(0,0,W,H);

  // Track
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI*2);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Fill
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI/2, -Math.PI/2 + pct * Math.PI*2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Pct text
  ctx.fillStyle = color;
  ctx.font = 'bold 13px DM Mono, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(Math.round(pct*100) + '%', cx, cy);
}

// ── ANALYTICS PAGE ───────────────────────────────────────
function renderAnalytics() {
  renderWeekChart();
  renderBarChart();
  renderHeatmap();
}

function renderWeekChart() {
  const canvas = document.getElementById('weekChart');
  if (!canvas) return;
  canvas.width = canvas.parentElement.clientWidth - 44;

  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const totals = Array(7).fill(0);
  transactions.forEach(t => {
    const d = new Date(t.date);
    totals[d.getDay()] += t.amount;
  });

  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pad = { t: 16, r: 16, b: 36, l: 20 };
  const gW = W - pad.l - pad.r;
  const gH = H - pad.t - pad.b;
  const max = Math.max(...totals, 1);
  const barW = gW / 7 * 0.55;

  ctx.clearRect(0,0,W,H);

  totals.forEach((v, i) => {
    const x = pad.l + (i + 0.5) / 7 * gW - barW/2;
    const bH = (v/max) * gH;
    const y = pad.t + gH - bH;

    const grad = ctx.createLinearGradient(0, y, 0, y + bH);
    grad.addColorStop(0, '#4ecdc4');
    grad.addColorStop(1, 'rgba(78,205,196,0.2)');

    ctx.beginPath();
    ctx.roundRect(x, y, barW, bH, [4,4,0,0]);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.fillStyle = '#6e6e82';
    ctx.font = '10px DM Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(days[i], x + barW/2, H - pad.b + 16);
  });
}

function renderBarChart() {
  const canvas = document.getElementById('barChart');
  if (!canvas) return;
  canvas.width = canvas.parentElement.clientWidth - 44;

  const txns = getMonthTxns();
  const catTotals = getCategoryTotals(txns);
  const sorted = Object.entries(catTotals).sort((a,b) => b[1]-a[1]).slice(0,6);
  if (!sorted.length) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pad = { t: 10, r: 80, b: 10, l: 100 };
  const gW = W - pad.l - pad.r;
  const gH = H - pad.t - pad.b;
  const max = sorted[0][1];
  const barH = gH / sorted.length * 0.55;

  ctx.clearRect(0,0,W,H);

  sorted.forEach(([cat, val], i) => {
    const y = pad.t + (i + 0.5) / sorted.length * gH - barH/2;
    const bW = (val/max) * gW;
    const color = catColor(cat);

    ctx.fillStyle = hexAlpha(color, 0.12);
    ctx.beginPath();
    ctx.roundRect(pad.l, y, gW, barH, 4);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(pad.l, y, bW, barH, 4);
    ctx.fill();

    ctx.fillStyle = '#f0ece4';
    ctx.font = '11px Syne, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(cat, pad.l - 8, y + barH/2);

    ctx.fillStyle = '#6e6e82';
    ctx.font = '10px DM Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(fmt(val), pad.l + bW + 8, y + barH/2);
  });
}

function renderHeatmap() {
  const container = document.getElementById('heatmap');
  if (!container) return;

  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth()+1, 0).getDate();
  const spendByDay = {};
  getMonthTxns(0).forEach(t => {
    const d = new Date(t.date).getDate();
    spendByDay[d] = (spendByDay[d] || 0) + t.amount;
  });

  const max = Math.max(...Object.values(spendByDay), 1);

  container.innerHTML = '';
  for (let d = 1; d <= 35; d++) {
    const cell = document.createElement('div');
    cell.className = 'heat-cell';
    if (d <= daysInMonth) {
      const amt = spendByDay[d] || 0;
      const intensity = amt / max;
      cell.style.background = amt > 0
        ? `rgba(201,168,76,${0.1 + intensity * 0.85})`
        : 'rgba(255,255,255,0.04)';
      cell.title = `Day ${d}: ${fmt(amt)}`;
    } else {
      cell.style.opacity = '0';
    }
    container.appendChild(cell);
  }
}

// ── WINDOW RESIZE ────────────────────────────────────────
window.addEventListener('resize', () => {
  renderTrend();
  const activePage = document.querySelector('.page.active')?.id;
  if (activePage === 'page-analytics') renderAnalytics();
});
