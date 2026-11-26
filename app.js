(function () {
  'use strict';

  const STORAGE_KEY = 'safeExerciseUserData_v1';
  const THEME_KEY = 'safeExerciseTheme_v1';

  const exercises = window.EXERCISES_DATA || [];
  const muscleLabels = window.MUSCLE_LABELS || {};
  const riskMeta = window.RISK_META || {};
  const routines = window.ROUTINE_TEMPLATES || [];
  const guidelines = window.SAFETY_GUIDELINES || [];

  const exerciseMap = new Map(exercises.map((ex) => [ex.id, ex]));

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
    backupStatus: document.getElementById('backupStatus'),

    btnTheme: document.getElementById('btnTheme')
  };

  function loadUserData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { favorites: [], overrides: {} };
      const parsed = JSON.parse(raw);
      return {
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        overrides: parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {}
      };
    } catch {
      return { favorites: [], overrides: {} };
    }
  }

  function saveUserData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    } catch {
      // 忽略隐私模式下存储异常
    }
  }

  function getEffectiveExercise(ex) {
    const ov = userData.overrides[ex.id] || {};
    const lumbarRisk = ov.lumbarRisk || ex.lumbarRisk;
    const meniscusRisk = ov.meniscusRisk || ex.meniscusRisk;
    const userNote = ov.note || '';
    const isCustomized = Boolean(ov.lumbarRisk || ov.meniscusRisk || (ov.note && ov.note.trim()));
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
      .replace(/"/g, '&quot;');
  }

  function sceneLabel(ex) {
    const sceneText = ex.scene === 'gym' ? '健身房' : ex.scene === 'both' ? '健身房/居家' : '居家';
    return `${sceneText} · ${ex.equipment}`;
  }

  function renderRiskBadge(organName, riskKey) {
    const m = riskMeta[riskKey] || riskMeta.safe;
    return `
      <div class="risk-badge risk-${riskKey}">
        <span class="risk-organ">${organName}</span>
        <span>${m.icon} ${m.short}</span>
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
          const l = riskMeta[item.lumbarRisk]?.level ?? 1;
          const m = riskMeta[item.meniscusRisk]?.level ?? 1;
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
          <p style="font-size:15px;margin:0 0 6px;">没有符合当前条件的动作</p>
          <p style="font-size:12.5px;margin:0;">可以尝试清空搜索词或点击“重置筛选”。</p>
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
        const primaryTags = ex.primaryMuscles
          .map((m) => `<span class="muscle-tag">${escapeHtml(muscleLabels[m] || m)}</span>`)
          .join('');

        return `
          <article class="exercise-card ${cardClass}" data-id="${ex.id}">
            <div class="card-top">
              <div>
                <h3 class="card-title">${escapeHtml(ex.name)}</h3>
                <div class="card-meta-line">
                  <span class="meta-pill">${escapeHtml(sceneLabel(ex))}</span>
                  <span class="meta-pill">${escapeHtml(ex.difficulty)}</span>
                  ${ex.isCustomized ? '<span class="meta-pill custom-pill">✏️ 已自定义</span>' : ''}
                </div>
              </div>
              <button class="fav-mini-btn ${fav ? 'active' : ''}" data-fav="${ex.id}" title="收藏" aria-label="收藏动作">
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
            const lm = riskMeta[ex.lumbarRisk];
            const mm = riskMeta[ex.meniscusRisk];
            return `
              <button class="routine-item" data-open-id="${ex.id}">
                <span class="routine-item-left">
                  <span class="routine-num">${idx + 1}</span>
                  <span class="routine-name">${escapeHtml(ex.name)}</span>
                </span>
                <span class="routine-mini-badges" title="腰椎 / 半月板等级">
                  <span>腰${lm.icon}</span>
                  <span>膝${mm.icon}</span>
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
    els.btnDetailFav.style.color = fav ? '#f59e0b' : '';
  }

  function openDetail(id) {
    const raw = exerciseMap.get(id);
    if (!raw) return;
    const ex = getEffectiveExercise(raw);
    state.activeDetailId = id;

    els.detailTitle.textContent = ex.name;
    els.detailEnName.textContent = `${ex.enName} · ${sceneLabel(ex)}`;
    updateDetailFavBtn(id);

    const lm = riskMeta[ex.lumbarRisk];
    const mm = riskMeta[ex.meniscusRisk];
    const primaryNames = ex.primaryMuscles.map((m) => muscleLabels[m] || m).join('、');
    const secondaryNames = ex.secondaryMuscles.map((m) => muscleLabels[m] || m).join('、') || '无';

    const altsHtml = (ex.alternatives || [])
      .map((altId) => exerciseMap.get(altId))
      .filter(Boolean)
      .map(
        (alt) =>
          `<button class="alt-btn" data-jump-id="${alt.id}">🔄 改做：${escapeHtml(alt.name)}</button>`
      )
      .join('');

    const videoKeyword = encodeURIComponent(
      `${ex.name} ${ex.bodyPart === 'rehab' ? '康复标准动作' : '标准动作教学'}`
    );

    const riskOptions = (selected) =>
      ['rehab', 'safe', 'caution', 'avoid']
        .map(
          (k) =>
            `<option value="${k}" ${selected === k ? 'selected' : ''}>${riskMeta[k].icon} ${riskMeta[k].label}</option>`
        )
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
          <div class="assessment-box risk-${ex.lumbarRisk}">
            <div class="assessment-head">
              <span>腰椎间盘突出评估</span>
              <span>${lm.icon} ${lm.label}</span>
            </div>
            <p>${escapeHtml(ex.lumbarNote)}</p>
          </div>
          <div class="assessment-box risk-${ex.meniscusRisk}">
            <div class="assessment-head">
              <span>半月板损伤评估</span>
              <span>${mm.icon} ${mm.label}</span>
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
        <div class="info-kv" style="margin-top:8px;">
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
              <select id="editLumbarRisk">${riskOptions(ex.lumbarRisk)}</select>
            </label>
            <label class="select-wrap">
              <span>我的半月板评级</span>
              <select id="editMeniscusRisk">${riskOptions(ex.meniscusRisk)}</select>
            </label>
          </div>
          <textarea id="editUserNote" placeholder="记下你的专属安全参数，例如：靠墙静蹲目前 35° 无痛；高位下拉用 25kg 感觉最稳...">${escapeHtml(ex.userNote)}</textarea>
          <div class="editor-actions">
            <div>
              <button id="btnSaveOverride" class="btn-primary">保存我的记录</button>
              ${ex.isCustomized ? '<button id="btnClearOverride" class="btn-secondary" style="margin-left:6px;">恢复默认</button>' : ''}
            </div>
            <span id="saveHint" class="save-hint"></span>
          </div>
        </div>
      </div>
    `;

    els.detailBackdrop.classList.remove('hidden');
    els.detailBody.scrollTop = 0;
    document.body.style.overflow = 'hidden';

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
    const saveHint = document.getElementById('saveHint');

    btnSave?.addEventListener('click', () => {
      const newLumbar = document.getElementById('editLumbarRisk').value;
      const newMeniscus = document.getElementById('editMeniscusRisk').value;
      const newNote = document.getElementById('editUserNote').value.trim();

      if (newLumbar === raw.lumbarRisk && newMeniscus === raw.meniscusRisk && !newNote) {
        delete userData.overrides[id];
      } else {
        userData.overrides[id] = {
          lumbarRisk: newLumbar,
          meniscusRisk: newMeniscus,
          note: newNote
        };
      }
      saveUserData();
      render();
      openDetail(id);
      const hintAfter = document.getElementById('saveHint');
      if (hintAfter) hintAfter.textContent = '✓ 已保存';
    });

    btnClear?.addEventListener('click', () => {
      delete userData.overrides[id];
      saveUserData();
      render();
      openDetail(id);
      const hintAfter = document.getElementById('saveHint');
      if (hintAfter) hintAfter.textContent = '✓ 已恢复默认';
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
      document.body.style.overflow = '';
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
      `<p class="muted-text" style="margin-top:12px;">本应用内容整理自常见运动生物力学与物理治疗公开原则，仅用于动作速查与日常自我记录，不构成医疗诊断。复诊时可直接把你的“常练清单”拿给康复师确认。</p>`;
  }

  // 主题切换
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      els.btnTheme.textContent = '☀️';
    }
    els.btnTheme.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem(THEME_KEY, 'light');
        els.btnTheme.textContent = '🌙';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem(THEME_KEY, 'dark');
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
      document.body.style.overflow = 'hidden';
    };
    els.btnSafety.addEventListener('click', openSafety);
    els.btnOpenSafetyDetail.addEventListener('click', openSafety);

    // 备份弹窗
    els.btnBackup.addEventListener('click', () => {
      els.backupStatus.textContent = '';
      els.backupBackdrop.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });

    els.btnExportData.addEventListener('click', () => {
      const payload = JSON.stringify(
        { exportedAt: new Date().toISOString(), ...userData },
        null,
        2
      );
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `safe-exercise-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      els.backupStatus.textContent = '✓ 备份文件已导出！';
    });

    els.importFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          userData = {
            favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
            overrides: parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {}
          };
          saveUserData();
          render();
          els.backupStatus.textContent = '✓ 已成功恢复你的收藏与个人评级记录！';
        } catch {
          els.backupStatus.textContent = '✕ 文件格式无效，请选择本应用导出的 JSON 备份。';
        }
      };
      reader.readAsText(file);
      e.target.value = '';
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
