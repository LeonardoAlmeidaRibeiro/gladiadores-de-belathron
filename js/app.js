/* ══════════════════════════════════════════
   BELATHRON — App Logic
   ══════════════════════════════════════════ */

/* ── Nav: mark current page as active ─────── */
(function markActiveNav() {
  const file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === file) a.classList.add('active');
  });
})();

/* ── Render: action card HTML ──────────────── */
function renderCard(ab, heroColor) {
  const cfg = CARD_TYPES[ab.type] || CARD_TYPES.standard;
  const tags = (ab.tags || []).map(t => `<span class="card-tag">${t}</span>`).join('');
  const movLabel = ab.type === 'passive' ? 'PASSIVO' : `MOV ${ab.mov}`;
  return `
  <div class="action-card ${cfg.cls}" onclick="openModal(this)">
    <div class="card-header">
      <span class="card-type">${cfg.label}</span>
      <span class="card-mov">${movLabel}</span>
    </div>
    <div class="card-art" style="background:linear-gradient(135deg,${heroColor}33,${heroColor}11)">
      <span class="card-art-icon">${ab.icon}</span>
    </div>
    <div class="card-body">
      <div class="card-name">${ab.name}</div>
      <div class="card-desc">${ab.desc}</div>
    </div>
    <div class="card-footer">${tags}</div>
  </div>`;
}

/* ── Render: power card HTML ───────────────── */
function renderPowerCard(pw) {
  const ppCls  = pw.pp === 1 ? 'pp1' : 'pp2';
  const ppLabel = pw.pp === 1 ? '1 PP' : '2 PP';
  const typeLbl = pw.active ? 'Ativo' : 'Passivo';
  return `
  <div class="power-card ${ppCls}">
    <div class="power-card-header">
      <span style="font-size:.8rem;font-weight:700;color:rgba(255,255,255,.8)">${pw.name}</span>
      <span class="power-pp">${ppLabel}</span>
    </div>
    <div class="power-card-art" style="background:${pw.art}">
      <span style="position:relative;z-index:1;font-size:1.8rem">${pw.icon}</span>
    </div>
    <div class="power-card-body">
      <span class="power-type-badge">${typeLbl}</span>
      <div class="power-desc">${pw.desc}</div>
    </div>
  </div>`;
}

/* ── Render: stat bar ──────────────────────── */
function statBar(val, max, color) {
  const pct = Math.min(100, (val / max) * 100);
  return `<div class="stat-bar"><div class="stat-bar-fill" style="width:${pct}%;background:${color}"></div></div>`;
}

/* ── Build: hero gallery ───────────────────── */
function buildGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = HEROES.map(h => `
    <div class="hero-thumb" onclick="showHeroPage('${h.id}')">
      <img src="${h.img}" alt="${h.name}" loading="lazy">
      <div class="hero-thumb-label">
        <div class="hero-thumb-name">${h.name}</div>
        <div class="hero-thumb-sub">${h.title} · ${h.race}</div>
      </div>
      <div class="hero-thumb-role ${ROLE_CSS[h.role]}">${h.roleLabel}</div>
    </div>`).join('');
}

/* ── Build: individual hero pages ─────────── */
function buildHeroPages() {
  const container = document.getElementById('hero-pages');
  if (!container) return;
  container.innerHTML = HEROES.map(h => {
    const cards  = h.abilities.map(ab => renderCard(ab, h.color)).join('');
    const powers = h.powers.map(pw => renderPowerCard(pw)).join('');
    const sp     = h.special
      ? `<div class="special-rule">⚡ ${h.special}</div>` : '';
    return `
    <div class="hero-page" id="page-${h.id}">
      <button class="back-btn" onclick="backToGallery()">← Todos os Heróis</button>

      <div class="hero-banner" style="border-color:${h.color}55">
        <img src="${h.img}" alt="${h.name}">
        <div class="hero-banner-gradient"
             style="background:linear-gradient(0deg,rgba(4,6,14,.97) 0%,rgba(4,6,14,.45) 40%,transparent 70%)">
        </div>
        <div class="hero-banner-content">
          <div class="hero-banner-name"
               style="color:${h.color};text-shadow:0 0 40px ${h.color}55">${h.name}</div>
          <div class="hero-banner-sub">${h.title} &nbsp;·&nbsp; ${h.race}</div>
          <div class="hero-banner-badges">
            <span class="role-badge ${ROLE_CSS[h.role]}">${h.roleLabel}</span>
            ${h.special ? '<span class="special-rule" style="margin:0;padding:3px 10px;font-size:.72rem">⚡ Regra especial</span>' : ''}
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-val" style="color:#e74c3c">${h.stats.vida}</div>
          <div class="stat-lbl">Vida</div>
          ${statBar(h.stats.vida, 12, '#e74c3c')}
        </div>
        <div class="stat-box">
          <div class="stat-val" style="color:#e67e22">${h.stats.fisico}</div>
          <div class="stat-lbl">Físico</div>
          ${statBar(h.stats.fisico, 5, '#e67e22')}
        </div>
        <div class="stat-box">
          <div class="stat-val" style="color:#3498db">${h.stats.armadura}</div>
          <div class="stat-lbl">Armadura</div>
          ${statBar(h.stats.armadura, 5, '#3498db')}
        </div>
        <div class="stat-box">
          <div class="stat-val" style="color:#9b59b6">${h.stats.magia}</div>
          <div class="stat-lbl">Magia</div>
          ${statBar(h.stats.magia, 5, '#9b59b6')}
        </div>
        <div class="stat-box">
          <div class="stat-val" style="color:#1abc9c">${h.stats.resistencia}</div>
          <div class="stat-lbl">Resistência</div>
          ${statBar(h.stats.resistencia, 5, '#1abc9c')}
        </div>
      </div>

      <div class="hero-body">
        <div class="hero-quote">${h.quote}</div>
        <div class="hero-lore">${h.lore}</div>
      </div>
      ${sp}

      <hr class="divider">
      <h3 style="color:${h.color}">Cartas de Ação</h3>
      <p style="color:var(--muted);font-size:.82rem;margin-bottom:12px">
        Clique em uma carta para ampliar. Cartas Padrão: 3 cópias no baralho.
        Habilidades desbloqueadas ao subir de nível (1 por nível, a partir do Nível 2).
      </p>
      <div class="cards-row">${cards}</div>

      <hr class="divider">
      <h3 style="color:${h.color}">Poderes</h3>
      <p style="color:var(--muted);font-size:.82rem;margin-bottom:12px">
        Ganhos com Pontos de Poder (PP) ao subir de nível. Máximo 3 poderes simultaneamente.
      </p>
      <div class="powers-grid">${powers}</div>
    </div>`;
  }).join('');
}

/* ── Build: powers overview ────────────────── */
function buildPowersOverview() {
  const el = document.getElementById('powers-all');
  if (!el) return;
  el.innerHTML = HEROES.map(h => `
    <h3 style="color:${h.color};margin-top:28px;cursor:pointer"
        onclick="location.href='heroes.html#${h.id}'"
    >${h.name} — ${h.title}
      <span style="font-size:.75rem;color:var(--muted)">↗ Ver herói</span>
    </h3>
    <div class="powers-grid">${h.powers.map(pw => renderPowerCard(pw)).join('')}</div>
  `).join('');
}

/* ── Hero page navigation ──────────────────── */
function showHeroPage(id) {
  document.getElementById('hero-gallery').style.display = 'none';
  document.querySelectorAll('.hero-page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + id);
  if (page) { page.classList.add('active'); window.scrollTo(0, 0); }
}

function backToGallery() {
  document.querySelectorAll('.hero-page').forEach(p => p.classList.remove('active'));
  document.getElementById('hero-gallery').style.display = 'block';
  window.scrollTo(0, 0);
}

/* ── Handle deep-link via hash ─────────────── */
function handleHash() {
  const id = location.hash.replace('#', '');
  if (id && document.getElementById('page-' + id)) showHeroPage(id);
}

/* ── Modal ─────────────────────────────────── */
function openModal(cardEl) {
  const overlay = document.getElementById('modal-overlay');
  const mc = document.getElementById('modal-card');
  mc.innerHTML = cardEl.outerHTML.replace('onclick="openModal(this)"', '');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Init ──────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildGallery();
  buildHeroPages();
  buildPowersOverview();
  handleHash();

  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});
