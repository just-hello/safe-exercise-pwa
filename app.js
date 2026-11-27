(function () {
  'use strict';

  const STORAGE_KEY = 'safeExerciseUserData_v1';
  const THEME_KEY = 'safeExerciseTheme_v1';
  const VALID_RISKS = new Set(['rehab', 'safe', 'caution', 'avoid']);
  const MAX_IMPORT_BYTES = 512 * 1024;
  const MAX_NOTE_LENGTH = 2000;

  const exercises = window.EXERCISES_DATA || [];
  const muscleLabels = window.MUSCLE_LABELS || {};
  const riskMeta = window.RISK_META || {};
  const routines = window.ROUTINE_TEMPLATES || [];
  const guidelines = window.SAFETY_GUIDELINES || [];

  const exerciseMap = new Map(exercises.map((ex) => [ex.id, ex]));

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function safeStorageRemove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  }

  function normalizeRisk(value, fallback = 'safe') {
    if (typeof value === 'string' && VALID_RISKS.has(value)) {
      return value;
    }
    return typeof fallback === 'string' && VALID_RISKS.has(fallback) ? fallback : 'safe';
  }

  function getRiskMeta(riskKey) {
    const safeKey = normalizeRisk(riskKey, 'safe');
    if (Object.prototype.hasOwnProperty.call(riskMeta, safeKey)) {
      return riskMeta[safeKey];
    }
    return riskMeta.safe || { label: '低风险友好', short: '友好', icon: '🟢', level: 1 };
  }

  function sanitizeUserData(raw) {
    const clean = {
      favorites: [],
      overrides: Object.create(null)
    };
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return clean;
    }

    if (Array.isArray(raw.favorites)) {
      const seen = new Set();
      for (const id of raw.favorites) {
        if (typeof id === 'string' && exerciseMap.has(id) && !seen.has(id)) {
          seen.add(id);
          clean.favorites.push(id);
        }
      }
    }

    if (raw.overrides && typeof raw.overrides === 'object' && !Array.isArray(raw.overrides)) {
      for (const [id, ov] of Object.entries(raw.overrides)) {
        if (!exerciseMap.has(id) || !ov || typeof ov !== 'object' || Array.isArray(ov)) {
          continue;
        }
        const entry = {};
        if (typeof ov.lumbarRisk === 'string' && VALID_RISKS.has(ov.lumbarRisk)) {
          entry.lumbarRisk = ov.lumbarRisk;
        }
        if (typeof ov.meniscusRisk === 'string' && VALID_RISKS.has(ov.meniscusRisk)) {
          entry.meniscusRisk = ov.meniscusRisk;
        }
        if (typeof ov.note === 'string') {
          const trimmed = ov.note.trim().slice(0, MAX_NOTE_LENGTH);
          if (trimmed) entry.note = trimmed;
        }
        if (Object.keys(entry).length > 0) {
          clean.overrides[id] = entry;
        }
      }
    }

    return clean;
  }

  // 用户本地数据：收藏、按医嘱自定义腰膝评级与个人笔记
  let userData = loadUserData();

  const state = {
    tab: 'all',
    preset: 'all',
    search: '',
    lumbar: 'all',
    meniscus: 'all',
    equipment: 'all',
    activeDetailId: null
  };

  // DOM 引用
  const els = {
    sceneTabs: document.getElementById('sceneTabs'),
    filterPanel: document.getElementById('filterPanel'),
    searchInput: document.getElementById('searchInput'),
    btnClearSearch: document.getElementById('btnClearSearch'),
    quickChips: document.getElementById('quickChips'),
    lumbarFilter: document.getElementById('lumbarFilter'),
    meniscusFilter: document.getElementById('meniscusFilter'),
    equipmentFilter: document.getElementById('equipmentFilter'),
    resultCount: document.getElementById('resultCount'),
    btnResetFilters: document.getElementById('btnResetFilters'),
    exerciseGrid: document.getElementById('exerciseGrid'),
    routinesView: document.getElementById('routinesView'),

    detailBackdrop: document.getElementById('detailBackdrop'),
    detailTitle: document.getElementById('detailTitle'),
    detailEnName: document.getElementById('detailEnName'),
    detailBody: document.getElementById('detailBody'),
    btnDetailFav: document.getElementById('btnDetailFav'),
    btnCloseDetail: document.getElementById('btnCloseDetail'),

    safetyBackdrop: document.getElementById('safetyBackdrop'),
    safetyModalBody: document.getElementById('safetyModalBody'),
    btnSafety: document.getElementById('btnSafety'),
    btnOpenSafetyDetail: document.getElementById('btnOpenSafetyDetail'),

    backupBackdrop: document.getElementById('backupBackdrop'),
    btnBackup: document.getElementById('btnBackup'),
    btnExportData: document.getElementById('btnExportData'),
    importFileInput: document.getElementById('importFileInput'),
    btnClearAllData: document.getElementById('btnClearAllData'),
    backupStatus: document.getElementById('backupStatus'),

    btnTheme: document.getElementById('btnTheme')
  };

  function loadUserData() {
    try {
      const raw = safeStorageGet(STORAGE_KEY);
      if (!raw) return sanitizeUserData(null);
      return sanitizeUserData(JSON.parse(raw));
    } catch {
      return sanitizeUserData(null);
    }
  }

  function saveUserData() {
    try {
      return safeStorageSet(STORAGE_KEY, JSON.stringify(userData));
    } catch {
      return false;
    }
  }

  function getEffectiveExercise(ex) {
    const ov = Object.prototype.hasOwnProperty.call(userData.overrides, ex.id)
      ? userData.overrides[ex.id]
      : {};
    const defaultLumbar = normalizeRisk(ex.lumbarRisk, 'safe');
    const defaultMeniscus = normalizeRisk(ex.meniscusRisk, 'safe');
    const lumbarRisk = normalizeRisk(ov.lumbarRisk, defaultLumbar);
    const meniscusRisk = normalizeRisk(ov.meniscusRisk, defaultMeniscus);
    const userNote = typeof ov.note === 'string' ? ov.note : '';
    const isCustomized = Boolean(
      (ov.lumbarRisk && ov.lumbarRisk !== defaultLumbar) ||
      (ov.meniscusRisk && ov.meniscusRisk !== defaultMeniscus) ||
      userNote.trim()
    );
    return {
      ...ex,
      lumbarRisk,
      meniscusRisk,
      userNote,
      isCustomized
    };
  }

  function isFav(id) {
    return userData.favorites.includes(id);
  }

  function toggleFav(id) {
    const idx = userData.favorites.indexOf(id);
    if (idx >= 0) {
      userData.favorites.splice(idx, 1);
    } else {
      userData.favorites.push(id);
    }
    saveUserData();
    render();
    if (state.activeDetailId === id) {
      updateDetailFavBtn(id);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sceneLabel(ex) {
    const sceneText = ex.scene === 'gym' ? '健身房' : ex.scene === 'both' ? '健身房/居家' : '居家';
    return `${sceneText} · ${ex.equipment}`;
  }

  function renderRiskBadge(organName, riskKey) {
    const safeKey = normalizeRisk(riskKey, 'safe');
    const m = getRiskMeta(safeKey);
    return `
      <div class="risk-badge risk-${safeKey}">
        <span class="risk-organ">${escapeHtml(organName)}</span>
        <span>${escapeHtml(m.icon)} ${escapeHtml(m.short)}</span>
      </div>
    `;
  }

  function filterExercises() {
    const q = state.search.trim().toLowerCase();

    return exercises
      .map(getEffectiveExercise)
      .filter((ex) => {
        // 1. 顶部场景 Tab
        if (state.tab === 'gym-back' && ex.bodyPart !== 'back') return false;
        if (state.tab === 'home-chest' && ex.bodyPart !== 'chest') return false;
        if (state.tab === 'home-legs' && ex.bodyPart !== 'legs') return false;
        if (state.tab === 'rehab' && !(ex.bodyPart === 'rehab' || ex.lumbarRisk === 'rehab' || ex.meniscusRisk === 'rehab')) return false;
        if (state.tab === 'avoid' && !(ex.lumbarRisk === 'avoid' || ex.meniscusRisk === 'avoid')) return false;

        // 2. 快捷筛选预设
        if (state.preset === 'both-safe') {
          const ok = ['rehab', 'safe'];
          if (!ok.includes(ex.lumbarRisk) || !ok.includes(ex.meniscusRisk)) return false;
        } else if (state.preset === 'rehab-only') {
          if (ex.lumbarRisk !== 'rehab' && ex.meniscusRisk !== 'rehab') return false;
        } else if (state.preset === 'hip-mobility') {
          if (!(ex.tags || []).includes('髋关节活动度')) return false;
        } else if (state.preset === 'band') {
          if (ex.equipment !== '弹力带') return false;
        } else if (state.preset === 'isometric') {
          if (!(ex.tags || []).includes('等长收缩')) return false;
        } else if (state.preset === 'caution-only') {
          if (ex.lumbarRisk !== 'caution' && ex.meniscusRisk !== 'caution') return false;
        } else if (state.preset === 'favorites') {
          if (!isFav(ex.id)) return false;
        }

        // 3. 精细下拉筛选
        if (state.lumbar !== 'all' && ex.lumbarRisk !== state.lumbar) return false;
        if (state.meniscus !== 'all' && ex.meniscusRisk !== state.meniscus) return false;
        if (state.equipment !== 'all' && ex.equipment !== state.equipment) return false;

        // 4. 关键词搜索
        if (q) {
          const primaryText = ex.primaryMuscles.map((id) => muscleLabels[id] || id).join(' ');
          const secondaryText = ex.secondaryMuscles.map((id) => muscleLabels[id] || id).join(' ');
          const haystack = [
            ex.name,
            ex.enName,
            ex.equipment,
            ex.summary,
            primaryText,
            secondaryText,
            (ex.tags || []).join(' '),
            ex.userNote
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        // 默认排序：康复与双友好靠前，高危避坑靠后（除非专门在避坑页）
        const score = (item) => {
          const l = getRiskMeta(item.lumbarRisk).level ?? 1;
          const m = getRiskMeta(item.meniscusRisk).level ?? 1;
          return Math.max(l, m) * 10 + (l + m);
        };
        return score(a) - score(b);
      });
  }

  function hasActiveFilters() {
    return (
      state.preset !== 'all' ||
      state.search.trim() !== '' ||
      state.lumbar !== 'all' ||
      state.meniscus !== 'all' ||
      state.equipment !== 'all'
    );
  }

  function renderExerciseCards() {
    const list = filterExercises();
    els.resultCount.textContent = `共 ${list.length} 个动作`;
    els.btnResetFilters.classList.toggle('hidden', !hasActiveFilters());

    if (list.length === 0) {
      els.exerciseGrid.innerHTML = `
        <div class="empty-state">
          <p class="empty-state-title">没有符合当前条件的动作</p>
          <p class="empty-state-sub">可以尝试清空搜索词或点击“重置筛选”。</p>
        </div>
      `;
      return;
    }

    els.exerciseGrid.innerHTML = list
      .map((ex) => {
        const isAvoid = ex.lumbarRisk === 'avoid' || ex.meniscusRisk === 'avoid';
        const isRehab = !isAvoid && (ex.lumbarRisk === 'rehab' || ex.meniscusRisk === 'rehab');
        const cardClass = isAvoid ? 'is-avoid-card' : isRehab ? 'is-rehab-card' : '';
        const fav = isFav(ex.id);
        const safeId = escapeHtml(ex.id);
        const primaryTags = ex.primaryMuscles
          .map((m) => `<span class="muscle-tag">${escapeHtml(muscleLabels[m] || m)}</span>`)
          .join('');

        return `
          <article class="exercise-card ${cardClass}" data-id="${safeId}">
            <div class="card-top">
              <div>
                <h3 class="card-title">${escapeHtml(ex.name)}</h3>
                <div class="card-meta-line">
                  <span class="meta-pill">${escapeHtml(sceneLabel(ex))}</span>
                  <span class="meta-pill">${escapeHtml(ex.difficulty)}</span>
                  ${ex.isCustomized ? '<span class="meta-pill custom-pill">✏️ 已自定义</span>' : ''}
                </div>
              </div>
              <button class="fav-mini-btn ${fav ? 'active' : ''}" data-fav="${safeId}" title="收藏" aria-label="收藏动作">
                ${fav ? '★' : '☆'}
              </button>
            </div>

            <div class="risk-row">
              ${renderRiskBadge('腰椎', ex.lumbarRisk)}
              ${renderRiskBadge('半月板', ex.meniscusRisk)}
            </div>

            <p class="card-summary">${escapeHtml(ex.summary)}</p>

            <div class="card-muscles">${primaryTags}</div>
          </article>
        `;
      })
      .join('');
  }

  function renderRoutines() {
    els.routinesView.innerHTML = routines
      .map((tpl) => {
        const itemsHtml = tpl.exerciseIds
          .map((id, idx) => {
            const raw = exerciseMap.get(id);
            if (!raw) return '';
            const ex = getEffectiveExercise(raw);
            const lm = getRiskMeta(ex.lumbarRisk);
            const mm = getRiskMeta(ex.meniscusRisk);
            return `
              <button class="routine-item" data-open-id="${escapeHtml(ex.id)}">
                <span class="routine-item-left">
                  <span class="routine-num">${idx + 1}</span>
                  <span class="routine-name">${escapeHtml(ex.name)}</span>
                </span>
                <span class="routine-mini-badges" title="腰椎 / 半月板等级">
                  <span>腰${escapeHtml(lm.icon)}</span>
                  <span>膝${escapeHtml(mm.icon)}</span>
                </span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="routine-card">
            <div class="routine-head">
              <div>
                <h3>${escapeHtml(tpl.title)}</h3>
                <p class="routine-sub">${escapeHtml(tpl.subtitle)}</p>
              </div>
              <span class="meta-pill">${escapeHtml(tpl.badge)} · ${escapeHtml(tpl.duration)}</span>
            </div>
            <div class="routine-list">${itemsHtml}</div>
          </div>
        `;
      })
      .join('');
  }

  function render() {
    const isRoutineTab = state.tab === 'routines';
    els.filterPanel.classList.toggle('hidden', isRoutineTab);
    els.exerciseGrid.classList.toggle('hidden', isRoutineTab);
    els.routinesView.classList.toggle('hidden', !isRoutineTab);

    if (isRoutineTab) {
      renderRoutines();
    } else {
      renderExerciseCards();
    }
  }

  function updateDetailFavBtn(id) {
    const fav = isFav(id);
    els.btnDetailFav.textContent = fav ? '★' : '☆';
    els.btnDetailFav.classList.toggle('is-fav', fav);
  }

  function openDetail(id) {
    const raw = exerciseMap.get(id);
    if (!raw) return;
    const ex = getEffectiveExercise(raw);
    state.activeDetailId = id;

    els.detailTitle.textContent = ex.name;
    els.detailEnName.textContent = `${ex.enName} · ${sceneLabel(ex)}`;
    updateDetailFavBtn(id);

    const safeLumbar = normalizeRisk(ex.lumbarRisk, 'safe');
    const safeMeniscus = normalizeRisk(ex.meniscusRisk, 'safe');
    const lm = getRiskMeta(safeLumbar);
    const mm = getRiskMeta(safeMeniscus);
    const primaryNames = ex.primaryMuscles.map((m) => muscleLabels[m] || m).join('、');
    const secondaryNames = ex.secondaryMuscles.map((m) => muscleLabels[m] || m).join('、') || '无';

    const altsHtml = (ex.alternatives || [])
      .map((altId) => exerciseMap.get(altId))
      .filter(Boolean)
      .map(
        (alt) =>
          `<button class="alt-btn" data-jump-id="${escapeHtml(alt.id)}">🔄 改做：${escapeHtml(alt.name)}</button>`
      )
      .join('');

    const videoKeyword = encodeURIComponent(
      `${ex.name} ${ex.bodyPart === 'rehab' ? '康复标准动作' : '标准动作教学'}`
    );

    const riskOptions = (selected) =>
      ['rehab', 'safe', 'caution', 'avoid']
        .map((k) => {
          const meta = getRiskMeta(k);
          return `<option value="${k}" ${selected === k ? 'selected' : ''}>${escapeHtml(meta.icon)} ${escapeHtml(meta.label)}</option>`;
        })
        .join('');

    els.detailBody.innerHTML = `
      ${window.renderPoseSection ? window.renderPoseSection(ex.id) : ''}
      ${window.renderAnatomySVG(ex.primaryMuscles, ex.secondaryMuscles)}

      <div class="detail-section">
        <h3>🎯 锻炼部位</h3>
        <div class="info-kv">
          <div><strong>主要肌群：</strong>${escapeHtml(primaryNames)}</div>
          <div><strong>协同稳定：</strong>${escapeHtml(secondaryNames)}</div>
          <div><strong>恢复期建议组次：</strong>${escapeHtml(ex.dosage)}</div>
        </div>
      </div>

      <div class="detail-section">
        <h3>🩺 双伤病生物力学评估</h3>
        <div class="assessment-grid">
          <div class="assessment-box risk-${safeLumbar}">
            <div class="assessment-head">
              <span>腰椎间盘突出评估</span>
              <span>${escapeHtml(lm.icon)} ${escapeHtml(lm.label)}</span>
            </div>
            <p>${escapeHtml(ex.lumbarNote)}</p>
          </div>
          <div class="assessment-box risk-${safeMeniscus}">
            <div class="assessment-head">
              <span>半月板损伤评估</span>
              <span>${escapeHtml(mm.icon)} ${escapeHtml(mm.label)}</span>
            </div>
            <p>${escapeHtml(ex.meniscusNote)}</p>
          </div>
        </div>
      </div>

      ${
        ex.userNote
          ? `
        <div class="detail-section">
          <div class="user-note-banner">
            <strong>📝 我的个人笔记：</strong>${escapeHtml(ex.userNote)}
          </div>
        </div>`
          : ''
      }

      ${
        altsHtml
          ? `
        <div class="detail-section">
          <h3>🛡️ 推荐更安全替代动作</h3>
          <div class="alt-chips">${altsHtml}</div>
        </div>`
          : ''
      }

      <div class="detail-section">
        <h3>📋 动作执行步骤</h3>
        <ol class="step-list">
          ${ex.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ol>
        <div class="info-kv mt-8">
          <div><strong>🌬️ 呼吸与核心节奏：</strong>${escapeHtml(ex.breathing)}</div>
        </div>
      </div>

      <div class="detail-section">
        <h3>⚠️ 常见错误与红线警示</h3>
        <ul class="mistake-list">
          ${ex.mistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
        </ul>
      </div>

      <div class="detail-section">
        <h3>🎬 真人视频示范检索</h3>
        <div class="video-links">
          <a class="video-btn" href="https://search.bilibili.com/all?keyword=${videoKeyword}" target="_blank" rel="noopener noreferrer">
            📺 去 B站 看「${escapeHtml(ex.name)}」教学
          </a>
        </div>
      </div>

      <div class="detail-section">
        <h3>✏️ 按医嘱 / 自身体感微调（仅存本机）</h3>
        <div class="personal-editor">
          <div class="editor-grid">
            <label class="select-wrap">
              <span>我的腰椎评级</span>
              <select id="editLumbarRisk">${riskOptions(safeLumbar)}</select>
            </label>
            <label class="select-wrap">
              <span>我的半月板评级</span>
              <select id="editMeniscusRisk">${riskOptions(safeMeniscus)}</select>
            </label>
          </div>
          <textarea id="editUserNote" maxlength="${MAX_NOTE_LENGTH}" placeholder="记下你的专属安全参数，例如：靠墙静蹲目前 35° 无痛；高位下拉用 25kg 感觉最稳...">${escapeHtml(ex.userNote)}</textarea>
          <div class="editor-actions">
            <div>
              <button id="btnSaveOverride" class="btn-primary">保存我的记录</button>
              ${ex.isCustomized ? '<button id="btnClearOverride" class="btn-secondary ml-6">恢复默认</button>' : ''}
            </div>
            <span id="saveHint" class="save-hint"></span>
          </div>
        </div>
      </div>
    `;

    els.detailBackdrop.classList.remove('hidden');
    els.detailBody.scrollTop = 0;
    document.body.classList.add('modal-open');

    if (window.initPoseControls) {
      window.initPoseControls(els.detailBody, ex.id);
    }

    // 绑定替代动作跳转
    els.detailBody.querySelectorAll('[data-jump-id]').forEach((btn) => {
      btn.addEventListener('click', () => openDetail(btn.dataset.jumpId));
    });

    // 绑定个人编辑保存
    const btnSave = document.getElementById('btnSaveOverride');
    const btnClear = document.getElementById('btnClearOverride');

    btnSave?.addEventListener('click', () => {
      const newLumbar = normalizeRisk(document.getElementById('editLumbarRisk').value, raw.lumbarRisk);
      const newMeniscus = normalizeRisk(document.getElementById('editMeniscusRisk').value, raw.meniscusRisk);
      const newNote = document.getElementById('editUserNote').value.trim().slice(0, MAX_NOTE_LENGTH);

      if (newLumbar === raw.lumbarRisk && newMeniscus === raw.meniscusRisk && !newNote) {
        delete userData.overrides[id];
      } else {
        userData.overrides[id] = {
          lumbarRisk: newLumbar,
          meniscusRisk: newMeniscus,
          note: newNote
        };
      }
      const saved = saveUserData();
      render();
      openDetail(id);
      const hintAfter = document.getElementById('saveHint');
      if (hintAfter) {
        hintAfter.textContent = saved ? '✓ 已保存' : '⚠️ 当前浏览器禁止持久存储，仅本次浏览有效';
      }
    });

    btnClear?.addEventListener('click', () => {
      delete userData.overrides[id];
      const saved = saveUserData();
      render();
      openDetail(id);
      const hintAfter = document.getElementById('saveHint');
      if (hintAfter) {
        hintAfter.textContent = saved ? '✓ 已恢复默认' : '⚠️ 已恢复默认（本机存储受限）';
      }
    });
  }

  function closeModal(backdropEl) {
    backdropEl.classList.add('hidden');
    if (backdropEl === els.detailBackdrop) {
      state.activeDetailId = null;
      if (window.stopPoseAnimation) window.stopPoseAnimation();
    }
    const anyOpen = [els.detailBackdrop, els.safetyBackdrop, els.backupBackdrop].some(
      (el) => !el.classList.contains('hidden')
    );
    if (!anyOpen) {
      document.body.classList.remove('modal-open');
    }
  }

  function renderSafetyModal() {
    els.safetyModalBody.innerHTML =
      guidelines
        .map(
          (g) => `
          <div class="guideline-card">
            <h4>${escapeHtml(g.title)}</h4>
            <p>${escapeHtml(g.text)}</p>
          </div>`
        )
        .join('') +
      `<p class="muted-text mt-12">本应用内容整理自常见运动生物力学与物理治疗公开原则，仅用于动作速查与日常自我记录，不构成医疗诊断。复诊时可直接把你的“常练清单”拿给康复师确认。</p>`;
  }

  // 主题切换
  function initTheme() {
    const saved = safeStorageGet(THEME_KEY);
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      els.btnTheme.textContent = '☀️';
    }
    els.btnTheme.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        safeStorageSet(THEME_KEY, 'light');
        els.btnTheme.textContent = '🌙';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        safeStorageSet(THEME_KEY, 'dark');
        els.btnTheme.textContent = '☀️';
      }
    });
  }

  // 事件绑定
  function bindEvents() {
    // 场景 Tab
    els.sceneTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.scene-tab');
      if (!btn) return;
      state.tab = btn.dataset.tab;
      els.sceneTabs.querySelectorAll('.scene-tab').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });

    // 快捷预设 Chips
    els.quickChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      state.preset = btn.dataset.preset;
      els.quickChips.querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });

    // 搜索
    els.searchInput.addEventListener('input', () => {
      state.search = els.searchInput.value;
      els.btnClearSearch.classList.toggle('hidden', !state.search);
      render();
    });

    els.btnClearSearch.addEventListener('click', () => {
      els.searchInput.value = '';
      state.search = '';
      els.btnClearSearch.classList.add('hidden');
      render();
      els.searchInput.focus();
    });

    // 下拉筛选
    els.lumbarFilter.addEventListener('change', () => {
      state.lumbar = els.lumbarFilter.value;
      render();
    });
    els.meniscusFilter.addEventListener('change', () => {
      state.meniscus = els.meniscusFilter.value;
      render();
    });
    els.equipmentFilter.addEventListener('change', () => {
      state.equipment = els.equipmentFilter.value;
      render();
    });

    // 重置筛选
    els.btnResetFilters.addEventListener('click', () => {
      state.preset = 'all';
      state.search = '';
      state.lumbar = 'all';
      state.meniscus = 'all';
      state.equipment = 'all';
      els.searchInput.value = '';
      els.btnClearSearch.classList.add('hidden');
      els.lumbarFilter.value = 'all';
      els.meniscusFilter.value = 'all';
      els.equipmentFilter.value = 'all';
      els.quickChips.querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b.dataset.preset === 'all'));
      render();
    });

    // 卡片点击与收藏
    els.exerciseGrid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-fav]');
      if (favBtn) {
        e.stopPropagation();
        toggleFav(favBtn.dataset.fav);
        return;
      }
      const card = e.target.closest('.exercise-card');
      if (card) {
        openDetail(card.dataset.id);
      }
    });

    // 训练日模板点击
    els.routinesView.addEventListener('click', (e) => {
      const item = e.target.closest('[data-open-id]');
      if (item) {
        openDetail(item.dataset.openId);
      }
    });

    // 详情弹窗关闭与收藏
    els.btnCloseDetail.addEventListener('click', () => closeModal(els.detailBackdrop));
    els.detailBackdrop.addEventListener('click', (e) => {
      if (e.target === els.detailBackdrop) closeModal(els.detailBackdrop);
    });
    els.btnDetailFav.addEventListener('click', () => {
      if (state.activeDetailId) toggleFav(state.activeDetailId);
    });

    // 安全原则弹窗
    const openSafety = () => {
      renderSafetyModal();
      els.safetyBackdrop.classList.remove('hidden');
      document.body.classList.add('modal-open');
    };
    els.btnSafety.addEventListener('click', openSafety);
    els.btnOpenSafetyDetail.addEventListener('click', openSafety);

    // 备份弹窗
    let clearArmed = false;
    const resetClearBtn = () => {
      clearArmed = false;
      if (els.btnClearAllData) {
        els.btnClearAllData.textContent = '清空本机个人记录';
        els.btnClearAllData.classList.remove('is-armed');
      }
    };

    els.btnBackup.addEventListener('click', () => {
      els.backupStatus.textContent = '';
      resetClearBtn();
      els.backupBackdrop.classList.remove('hidden');
      document.body.classList.add('modal-open');
    });

    els.btnExportData.addEventListener('click', () => {
      const payload = JSON.stringify(
        {
          schemaVersion: 1,
          exportedAt: new Date().toISOString(),
          favorites: userData.favorites,
          overrides: userData.overrides
        },
        null,
        2
      );
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `safe-exercise-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      els.backupStatus.textContent = '✓ 备份文件已导出！';
    });

    els.importFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      resetClearBtn();

      if (file.size > MAX_IMPORT_BYTES) {
        els.backupStatus.textContent = '✕ 备份文件过大（超过 512 KB 上限），已拒绝导入。';
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => {
        els.backupStatus.textContent = '✕ 读取备份文件失败，请重试。';
      };
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const hasValidShape =
            parsed &&
            typeof parsed === 'object' &&
            !Array.isArray(parsed) &&
            (Array.isArray(parsed.favorites) ||
              (parsed.overrides && typeof parsed.overrides === 'object' && !Array.isArray(parsed.overrides)));

          if (!hasValidShape) {
            els.backupStatus.textContent = '✕ 文件结构无效，请选择本应用导出的 JSON 备份。';
            return;
          }

          const sanitized = sanitizeUserData(parsed);
          userData = sanitized;
          const saved = saveUserData();
          render();
          els.backupStatus.textContent = saved
            ? '✓ 已通过校验并成功恢复你的收藏与个人评级记录！'
            : '⚠️ 已恢复到当前会话，但浏览器禁止持久存储（刷新后将丢失）。';
        } catch {
          els.backupStatus.textContent = '✕ 文件格式无效，请选择本应用导出的 JSON 备份。';
        }
      };
      reader.readAsText(file);
    });

    els.btnClearAllData?.addEventListener('click', () => {
      if (!clearArmed) {
        clearArmed = true;
        els.btnClearAllData.textContent = '再次点击确认清空';
        els.btnClearAllData.classList.add('is-armed');
        els.backupStatus.textContent = '⚠️ 将清除本机全部收藏与个人笔记，请先确认已导出备份。';
        return;
      }
      userData = sanitizeUserData(null);
      safeStorageRemove(STORAGE_KEY);
      render();
      resetClearBtn();
      els.backupStatus.textContent = '✓ 已清空本机所有个人收藏与自定义笔记。';
    });

    // 通用关闭弹窗
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.close);
        if (target) closeModal(target);
      });
    });

    [els.safetyBackdrop, els.backupBackdrop].forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target === el) closeModal(el);
      });
    });

    // ESC 快捷键关闭弹窗
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        [els.detailBackdrop, els.safetyBackdrop, els.backupBackdrop].forEach((el) => {
          if (!el.classList.contains('hidden')) closeModal(el);
        });
      }
    });
  }

  // 注册 PWA Service Worker（仅在 http/https 下生效，file:// 下自动跳过）
  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  initTheme();
  bindEvents();
  render();
  registerSW();
})();
