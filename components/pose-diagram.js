// 轻量级矢量 SVG 动作分步示意引擎（零外部图片、极低内存占用、支持关键帧插值动画）
(function () {
  'use strict';

  const FLOOR_Y = 132;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpPt(p1, p2, t) {
    if (!p1 && !p2) return null;
    if (!p1) return p2;
    if (!p2) return p1;
    return [lerp(p1[0], p2[0], t), lerp(p1[1], p2[1], t)];
  }

  function interpolatePose(p1, p2, t) {
    const keys = [
      'head', 'neck', 'sh', 'sh2', 'el', 'ha', 'el2', 'ha2',
      'hip', 'hip2', 'kn', 'an', 'ft', 'kn2', 'an2', 'ft2', 'spineCtrl'
    ];
    const out = {
      label: t < 0.5 ? p1.label : p2.label,
      view: p1.view || 'side',
      danger: p1.danger || p2.danger,
      props: t < 0.5 ? (p1.props || []) : (p2.props || []),
      arrows: t < 0.5 ? (p1.arrows || []) : (p2.arrows || []),
      warns: t < 0.5 ? (p1.warns || []) : (p2.warns || []),
      note: t < 0.5 ? (p1.note || '') : (p2.note || '')
    };
    for (const k of keys) {
      if (p1[k] || p2[k]) {
        out[k] = lerpPt(p1[k], p2[k], t);
      }
    }
    return out;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cssEscape(value) {
    const str = String(value);
    if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
      return CSS.escape(str);
    }
    return str.replace(/[^a-zA-Z0-9_-]/g, '\\$&');
  }

  function renderProps(props = [], pose) {
    return props.map((pr) => {
      switch (pr.t) {
        case 'mat':
          return `<rect x="${pr.x1}" y="${FLOOR_Y - 3}" width="${pr.x2 - pr.x1}" height="4" rx="2" class="pose-mat"/>`;
        case 'pad':
          return `<rect x="${pr.x - 14}" y="${(pr.y || FLOOR_Y) - 7}" width="28" height="7" rx="3" class="pose-pad"/>`;
        case 'pillow':
          return `<ellipse cx="${pr.x}" cy="${pr.y}" rx="${pr.rx || 12}" ry="${pr.ry || 6}" class="pose-pad"/>`;
        case 'wall':
          return `<rect x="${pr.x}" y="${pr.y1 || 14}" width="${pr.w || 8}" height="${(pr.y2 || FLOOR_Y) - (pr.y1 || 14)}" rx="2" class="pose-prop-solid"/>`;
        case 'bench': {
          const [x1, y1, x2, y2] = pr.pts;
          return `
            <line x1="${x1 + 8}" y1="${(y1 + y2) / 2 + 2}" x2="${x1 + 8}" y2="${FLOOR_Y}" class="pose-prop-leg"/>
            <line x1="${x2 - 8}" y1="${y2 + 2}" x2="${x2 - 8}" y2="${FLOOR_Y}" class="pose-prop-leg"/>
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="pose-bench"/>
          `;
        }
        case 'chair': {
          const x = pr.x;
          const y = pr.y || 92;
          const w = pr.w || 34;
          const backSide = pr.back === 'right' ? x + w : x;
          return `
            <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" class="pose-bench"/>
            <line x1="${x + 3}" y1="${y}" x2="${x + 3}" y2="${FLOOR_Y}" class="pose-prop-leg"/>
            <line x1="${x + w - 3}" y1="${y}" x2="${x + w - 3}" y2="${FLOOR_Y}" class="pose-prop-leg"/>
            ${pr.back !== 'none' ? `<line x1="${backSide}" y1="${y}" x2="${backSide}" y2="${y - 34}" class="pose-prop-leg"/>` : ''}
          `;
        }
        case 'table': {
          const x = pr.x;
          const y = pr.y || 82;
          const w = pr.w || 38;
          return `
            <rect x="${x}" y="${y}" width="${w}" height="6" rx="2" class="pose-prop-solid"/>
            <line x1="${x + 6}" y1="${y + 6}" x2="${x + 6}" y2="${FLOOR_Y}" class="pose-prop-leg"/>
            <line x1="${x + w - 6}" y1="${y + 6}" x2="${x + w - 6}" y2="${FLOOR_Y}" class="pose-prop-leg"/>
          `;
        }
        case 'box': {
          return `<rect x="${pr.x}" y="${pr.y}" width="${pr.w}" height="${FLOOR_Y - pr.y}" rx="3" class="pose-prop-solid"/>`;
        }
        case 'doorframe':
          return `
            <rect x="${pr.x1}" y="14" width="7" height="${FLOOR_Y - 14}" rx="2" class="pose-prop-solid"/>
            <rect x="${pr.x2}" y="14" width="7" height="${FLOOR_Y - 14}" rx="2" class="pose-prop-solid"/>
            <rect x="${pr.x1}" y="14" width="${pr.x2 - pr.x1 + 7}" height="6" rx="2" class="pose-prop-solid"/>
          `;
        case 'machinePad':
          return `
            <line x1="${pr.x}" y1="${pr.y1}" x2="${pr.x}" y2="${pr.y2}" class="pose-bench"/>
            <line x1="${pr.x}" y1="${pr.y2}" x2="${pr.x}" y2="${FLOOR_Y}" class="pose-prop-leg"/>
          `;
        case 'bar':
          return `
            <line x1="${pr.x1}" y1="${pr.y1}" x2="${pr.x2}" y2="${pr.y2}" class="pose-bar"/>
            ${pr.cableTo ? `<line x1="${(pr.x1 + pr.x2) / 2}" y1="${(pr.y1 + pr.y2) / 2}" x2="${pr.cableTo[0]}" y2="${pr.cableTo[1]}" class="pose-cable"/>` : ''}
          `;
        case 'cable': {
          const to = pr.to === 'ha' ? pose.ha : pr.to;
          if (!to) return '';
          return `
            <circle cx="${pr.from[0]}" cy="${pr.from[1]}" r="3.5" class="pose-prop-solid"/>
            <line x1="${pr.from[0]}" y1="${pr.from[1]}" x2="${to[0]}" y2="${to[1]}" class="pose-cable"/>
          `;
        }
        case 'band': {
          const from = pr.from === 'ha' ? pose.ha : pr.from === 'sh' ? pose.sh : pr.from === 'kn' ? pose.kn : pr.from;
          const to = pr.to === 'ha' ? pose.ha : pr.to === 'ha2' ? pose.ha2 : pr.to === 'an' ? pose.an : pr.to === 'kn2' ? pose.kn2 : pr.to;
          if (!from || !to) return '';
          return `<line x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" class="pose-band"/>`;
        }
        case 'db': {
          const p = pr.at === 'ha' ? pose.ha : pr.at === 'ha2' ? pose.ha2 : pr.at;
          if (!p) return '';
          return `
            <g class="pose-weight">
              <line x1="${p[0] - 7}" y1="${p[1]}" x2="${p[0] + 7}" y2="${p[1]}" stroke-width="2.5"/>
              <rect x="${p[0] - 10}" y="${p[1] - 4}" width="4" height="8" rx="1"/>
              <rect x="${p[0] + 6}" y="${p[1] - 4}" width="4" height="8" rx="1"/>
            </g>
          `;
        }
        case 'barbell': {
          const p = pr.at === 'ha' ? pose.ha : pr.at;
          if (!p) return '';
          return `
            <g class="pose-weight">
              <circle cx="${p[0]}" cy="${p[1]}" r="${pr.r || 11}" fill="none" stroke-width="3"/>
              <circle cx="${p[0]}" cy="${p[1]}" r="3"/>
            </g>
          `;
        }
        case 'orbit':
          return `<ellipse cx="${pr.cx}" cy="${pr.cy}" rx="${pr.rx}" ry="${pr.ry}" class="pose-orbit"/>`;
        case 'angle':
          return `
            <text x="${pr.x}" y="${pr.y}" class="pose-angle-text">${esc(pr.text)}</text>
          `;
        default:
          return '';
      }
    }).join('');
  }

  function renderArrows(arrows = []) {
    return arrows.map((a) => {
      const [x1, y1, x2, y2] = a.pts;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const ah = 5.5;
      const aw = 3.5;
      const p1x = x2 - ux * ah - uy * aw;
      const p1y = y2 - uy * ah + ux * aw;
      const p2x = x2 - ux * ah + uy * aw;
      const p2y = y2 - uy * ah - ux * aw;
      const cls = a.danger ? 'pose-arrow is-danger' : 'pose-arrow';
      return `
        <g class="${cls}">
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>
          <polygon points="${x2},${y2} ${p1x},${p1y} ${p2x},${p2y}"/>
        </g>
      `;
    }).join('');
  }

  function renderWarns(warns = []) {
    return warns.map((w) => `
      <g class="pose-warn">
        <circle cx="${w.x}" cy="${w.y}" r="11" class="pose-warn-ring"/>
        <text x="${w.x}" y="${w.y + 3.5}" text-anchor="middle" class="pose-warn-x">!</text>
      </g>
    `).join('');
  }

  function renderFigure(pose) {
    const sh = pose.sh;
    const sh2 = pose.sh2 || sh;
    const hip = pose.hip;
    const hip2 = pose.hip2 || hip;
    const dangerCls = pose.danger ? 'is-danger-body' : '';

    // 远侧腿 & 远侧臂（先绘制，弱化层次）
    let backLimbs = '';
    if (pose.kn2 && pose.an2) {
      backLimbs += `
        <polyline points="${hip2[0]},${hip2[1]} ${pose.kn2[0]},${pose.kn2[1]} ${pose.an2[0]},${pose.an2[1]}${pose.ft2 ? ` ${pose.ft2[0]},${pose.ft2[1]}` : ''}" class="pose-limb-back"/>
      `;
    }
    if (pose.el2 && pose.ha2) {
      backLimbs += `
        <polyline points="${sh2[0]},${sh2[1]} ${pose.el2[0]},${pose.el2[1]} ${pose.ha2[0]},${pose.ha2[1]}" class="pose-arm-back"/>
      `;
    }

    // 躯干（支持直脊柱或弯曲脊柱控制点）
    let torsoPath = '';
    if (pose.view === 'front' && pose.sh2 && pose.hip2) {
      torsoPath = `
        <polygon points="${sh[0]},${sh[1]} ${sh2[0]},${sh2[1]} ${hip2[0]},${hip2[1]} ${hip[0]},${hip[1]}" class="pose-torso-front ${dangerCls}"/>
      `;
    } else if (pose.spineCtrl) {
      torsoPath = `
        <path d="M ${sh[0]} ${sh[1]} Q ${pose.spineCtrl[0]} ${pose.spineCtrl[1]} ${hip[0]} ${hip[1]}" class="pose-torso ${dangerCls}"/>
      `;
    } else {
      torsoPath = `
        <line x1="${sh[0]}" y1="${sh[1]}" x2="${hip[0]}" y2="${hip[1]}" class="pose-torso ${dangerCls}"/>
      `;
    }

    // 颈部与头部
    const neckPt = pose.neck || [
      pose.view === 'front' ? (sh[0] + sh2[0]) / 2 : sh[0],
      pose.view === 'front' ? (sh[1] + sh2[1]) / 2 : sh[1]
    ];
    const headSvg = `
      <line x1="${neckPt[0]}" y1="${neckPt[1]}" x2="${pose.head[0]}" y2="${pose.head[1]}" class="pose-neck"/>
      <circle cx="${pose.head[0]}" cy="${pose.head[1]}" r="8.5" class="pose-head ${dangerCls}"/>
    `;

    // 近侧腿 & 近侧臂
    const frontLeg = pose.kn && pose.an
      ? `<polyline points="${hip[0]},${hip[1]} ${pose.kn[0]},${pose.kn[1]} ${pose.an[0]},${pose.an[1]}${pose.ft ? ` ${pose.ft[0]},${pose.ft[1]}` : ''}" class="pose-limb-front ${dangerCls}"/>`
      : '';
    const frontArm = pose.el && pose.ha
      ? `<polyline points="${sh[0]},${sh[1]} ${pose.el[0]},${pose.el[1]} ${pose.ha[0]},${pose.ha[1]}" class="pose-arm-front ${dangerCls}"/>`
      : '';

    // 关键关节点（肩、髋、膝）
    const joints = [sh, hip, pose.kn]
      .filter(Boolean)
      .map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" class="pose-joint"/>`)
      .join('');

    return `${backLimbs}${torsoPath}${headSvg}${frontLeg}${frontArm}${joints}`;
  }

  function renderPoseSVG(pose) {
    const notePill = pose.note
      ? `<g class="pose-note-pill">
           <rect x="8" y="8" width="${Math.min(204, pose.note.length * 10.5 + 16)}" height="18" rx="9"/>
           <text x="16" y="20.5">${esc(pose.note)}</text>
         </g>`
      : '';

    return `
      <svg viewBox="0 0 220 144" class="pose-svg" role="img" aria-label="${esc(pose.label || '动作示意')}">
        <line x1="8" y1="${FLOOR_Y}" x2="212" y2="${FLOOR_Y}" class="pose-floor"/>
        ${renderProps(pose.props, pose)}
        ${renderFigure(pose)}
        ${renderArrows(pose.arrows)}
        ${renderWarns(pose.warns)}
        ${notePill}
      </svg>
    `;
  }

  // =========================================================================
  // 全部 64 个动作的关键帧库（[起始位, 发力/顶峰位]）
  // =========================================================================
  const POSES = {
    // --- 一、练背（16 个） ---
    'back-chest-supported-db-row': [
      {
        label: '① 俯卧斜凳 · 垂臂准备',
        note: '胸贴35°斜凳 卸载腰椎',
        head: [152, 50], sh: [134, 62], el: [134, 92], ha: [134, 118],
        hip: [88, 94], kn: [64, 114], an: [54, 130], ft: [46, 130],
        props: [{ t: 'bench', pts: [82, 100, 146, 60] }, { t: 'db', at: 'ha' }]
      },
      {
        label: '② 手肘贴身 · 后拉夹背',
        note: '胸不离凳 停顿1秒',
        head: [152, 50], sh: [134, 62], el: [110, 62], ha: [118, 86],
        hip: [88, 94], kn: [64, 114], an: [54, 130], ft: [46, 130],
        props: [{ t: 'bench', pts: [82, 100, 146, 60] }, { t: 'db', at: 'ha' }],
        arrows: [{ pts: [134, 108, 112, 74] }]
      }
    ],
    'back-chest-supported-machine-row': [
      {
        label: '① 坐姿贴胸垫 · 前握把手',
        note: '胸口紧贴靠垫',
        head: [96, 40], sh: [96, 56], el: [124, 64], ha: [152, 64],
        hip: [94, 96], kn: [128, 96], an: [130, 130], ft: [140, 130],
        props: [{ t: 'chair', x: 76, y: 98, w: 30, back: 'none' }, { t: 'machinePad', x: 108, y1: 54, y2: 88 }, { t: 'cable', from: [188, 64], to: 'ha' }]
      },
      {
        label: '② 肩胛后缩 · 平拉夹背',
        note: '不后仰不耸肩',
        head: [96, 40], sh: [96, 56], el: [78, 66], ha: [112, 66],
        hip: [94, 96], kn: [128, 96], an: [130, 130], ft: [140, 130],
        props: [{ t: 'chair', x: 76, y: 98, w: 30, back: 'none' }, { t: 'machinePad', x: 108, y1: 54, y2: 88 }, { t: 'cable', from: [188, 64], to: 'ha' }],
        arrows: [{ pts: [144, 54, 106, 54] }]
      }
    ],
    'back-lat-pulldown-wide': [
      {
        label: '① 坐稳卡腿 · 高举握宽杆',
        note: '躯干仅微倾10°',
        head: [104, 46], sh: [100, 62], el: [106, 38], ha: [112, 20],
        hip: [106, 98], kn: [138, 98], an: [138, 130], ft: [148, 130],
        props: [{ t: 'chair', x: 88, y: 100, w: 32, back: 'none' }, { t: 'bar', x1: 96, y1: 18, x2: 128, y2: 18, cableTo: [112, 6] }]
      },
      {
        label: '② 沉肩下拉 · 横杆至锁骨',
        note: '严禁大幅后仰借力',
        head: [100, 48], sh: [98, 62], el: [102, 82], ha: [114, 56],
        hip: [106, 98], kn: [138, 98], an: [138, 130], ft: [148, 130],
        props: [{ t: 'chair', x: 88, y: 100, w: 32, back: 'none' }, { t: 'bar', x1: 100, y1: 56, x2: 128, y2: 56, cableTo: [114, 6] }],
        arrows: [{ pts: [128, 28, 128, 56] }]
      }
    ],
    'back-lat-pulldown-neutral': [
      {
        label: '① 对握V把 · 双臂伸直',
        note: '肩胛自然上展',
        head: [104, 46], sh: [100, 62], el: [108, 40], ha: [114, 22],
        hip: [106, 98], kn: [138, 98], an: [138, 130], ft: [148, 130],
        props: [{ t: 'chair', x: 88, y: 100, w: 32, back: 'none' }, { t: 'cable', from: [114, 8], to: 'ha' }]
      },
      {
        label: '② 手肘贴身 · 拉至上胸',
        note: '下背阔发力感强',
        head: [100, 48], sh: [98, 62], el: [96, 84], ha: [114, 62],
        hip: [106, 98], kn: [138, 98], an: [138, 130], ft: [148, 130],
        props: [{ t: 'chair', x: 88, y: 100, w: 32, back: 'none' }, { t: 'cable', from: [114, 8], to: 'ha' }],
        arrows: [{ pts: [128, 30, 128, 62] }]
      }
    ],
    'back-assisted-pullup': [
      {
        label: '① 踩脚辅助 · 垂直悬吊',
        note: '优选踩脚式(护膝)',
        head: [110, 56], sh: [110, 68], el: [110, 42], ha: [110, 20],
        hip: [110, 98], kn: [110, 114], an: [110, 126], ft: [118, 126],
        props: [{ t: 'bar', x1: 86, y1: 18, x2: 134, y2: 18 }, { t: 'box', x: 96, y: 127, w: 30 }]
      },
      {
        label: '② 沉肩上拉 · 下巴过杠',
        note: '脊柱温和牵引减压',
        head: [110, 18], sh: [110, 32], el: [98, 52], ha: [110, 22],
        hip: [110, 64], kn: [110, 86], an: [110, 104], ft: [118, 104],
        props: [{ t: 'bar', x1: 86, y1: 18, x2: 134, y2: 18 }, { t: 'box', x: 96, y: 106, w: 30 }],
        arrows: [{ pts: [136, 76, 136, 38] }]
      }
    ],
    'back-reverse-pec-deck': [
      {
        label: '① 坐姿贴垫 · 双臂前合',
        note: '胸口紧贴靠垫',
        view: 'front',
        head: [110, 32], sh: [94, 52], sh2: [126, 52],
        el: [98, 64], ha: [104, 70], el2: [122, 64], ha2: [116, 70],
        hip: [98, 92], hip2: [122, 92], kn: [96, 112], an: [96, 130], kn2: [124, 112], an2: [124, 130],
        props: [{ t: 'chair', x: 88, y: 94, w: 44, back: 'none' }]
      },
      {
        label: '② 后束发力 · 水平外展',
        note: '展至与躯干平齐',
        view: 'front',
        head: [110, 32], sh: [94, 52], sh2: [126, 52],
        el: [68, 54], ha: [48, 54], el2: [152, 54], ha2: [172, 54],
        hip: [98, 92], hip2: [122, 92], kn: [96, 112], an: [96, 130], kn2: [124, 112], an2: [124, 130],
        props: [{ t: 'chair', x: 88, y: 94, w: 44, back: 'none' }],
        arrows: [{ pts: [82, 42, 54, 42] }, { pts: [138, 42, 166, 42] }]
      }
    ],
    'back-cable-face-pull': [
      {
        label: '① 错步稳站 · 面对绳索',
        note: '稳站不跪膝 收核',
        head: [92, 36], sh: [92, 52], el: [122, 50], ha: [150, 46],
        hip: [92, 86], kn: [102, 110], an: [104, 130], ft: [114, 130],
        kn2: [80, 110], an2: [74, 130], ft2: [82, 130],
        props: [{ t: 'cable', from: [194, 42], to: 'ha' }]
      },
      {
        label: '② 拉向眉心 · 肩外旋打开',
        note: '不后仰 挤压上背',
        head: [90, 36], sh: [90, 52], el: [72, 46], ha: [88, 36],
        hip: [92, 86], kn: [102, 110], an: [104, 130], ft: [114, 130],
        kn2: [80, 110], an2: [74, 130], ft2: [82, 130],
        props: [{ t: 'cable', from: [194, 42], to: 'ha' }],
        arrows: [{ pts: [148, 36, 102, 36] }]
      }
    ],
    'back-band-pull-apart': [
      {
        label: '① 站姿前平举 · 握弹力带',
        note: '沉肩微屈肘',
        view: 'front',
        head: [110, 30], sh: [94, 50], sh2: [126, 50],
        el: [94, 62], ha: [92, 68], el2: [126, 62], ha2: [128, 68],
        hip: [99, 86], hip2: [121, 86], kn: [99, 108], an: [99, 130], kn2: [121, 108], an2: [121, 130],
        props: [{ t: 'band', from: 'ha', to: 'ha2' }]
      },
      {
        label: '② 水平撕开 · 轻触胸口',
        note: '中上背夹紧停1秒',
        view: 'front',
        head: [110, 30], sh: [94, 50], sh2: [126, 50],
        el: [68, 52], ha: [44, 52], el2: [152, 52], ha2: [176, 52],
        hip: [99, 86], hip2: [121, 86], kn: [99, 108], an: [99, 130], kn2: [121, 108], an2: [121, 130],
        props: [{ t: 'band', from: 'ha', to: 'ha2' }],
        arrows: [{ pts: [84, 42, 48, 42] }, { pts: [136, 42, 172, 42] }]
      }
    ],
    'back-band-seated-row': [
      {
        label: '① 坐稳椅子 · 脊柱竖直',
        note: '坐椅防弓腰',
        head: [82, 40], sh: [82, 56], el: [114, 64], ha: [144, 66],
        hip: [82, 94], kn: [116, 94], an: [120, 130], ft: [130, 130],
        props: [{ t: 'chair', x: 64, y: 96, w: 34, back: 'left' }, { t: 'wall', x: 194, w: 6 }, { t: 'band', from: [194, 66], to: 'ha' }]
      },
      {
        label: '② 躯干不动 · 手肘后拉',
        note: '顶峰夹背1-2秒',
        head: [82, 40], sh: [82, 56], el: [64, 68], ha: [98, 70],
        hip: [82, 94], kn: [116, 94], an: [120, 130], ft: [130, 130],
        props: [{ t: 'chair', x: 64, y: 96, w: 34, back: 'left' }, { t: 'wall', x: 194, w: 6 }, { t: 'band', from: [194, 66], to: 'ha' }],
        arrows: [{ pts: [144, 56, 102, 56] }]
      }
    ],
    'back-iso-prone-yw': [
      {
        label: '① 俯卧垫腹 · 额头轻贴垫',
        note: '腹下垫薄枕防反弓',
        head: [164, 120], sh: [142, 122], el: [152, 128], ha: [176, 128],
        hip: [94, 120], kn: [58, 126], an: [24, 128], ft: [16, 124],
        props: [{ t: 'mat', x1: 12, x2: 204 }, { t: 'pillow', x: 102, y: 127, rx: 14, ry: 5 }]
      },
      {
        label: '② 轻抬双臂 · W/Y夹背12s',
        note: '不拼命挺胸翘脚',
        head: [164, 118], sh: [142, 118], el: [136, 104], ha: [164, 98],
        hip: [94, 120], kn: [58, 126], an: [24, 128], ft: [16, 124],
        props: [{ t: 'mat', x1: 12, x2: 204 }, { t: 'pillow', x: 102, y: 127, rx: 14, ry: 5 }],
        arrows: [{ pts: [168, 118, 168, 96] }]
      }
    ],
    'back-straight-arm-pulldown': [
      {
        label: '① 微俯15° · 握高位直杆',
        note: '收核肋骨下沉',
        head: [106, 42], sh: [100, 56], el: [128, 42], ha: [156, 30],
        hip: [88, 86], kn: [92, 110], an: [90, 130], ft: [100, 130],
        props: [{ t: 'cable', from: [188, 16], to: 'ha' }]
      },
      {
        label: '② 直臂弧线 · 压向大腿前',
        note: '脊柱锁死不弯腰',
        head: [106, 42], sh: [100, 56], el: [108, 82], ha: [104, 104],
        hip: [88, 86], kn: [92, 110], an: [90, 130], ft: [100, 130],
        props: [{ t: 'cable', from: [188, 16], to: 'ha' }],
        arrows: [{ pts: [154, 48, 118, 96] }]
      }
    ],
    'back-one-arm-db-row': [
      {
        label: '① 站姿扶斜凳 · 不跪凳',
        note: '双脚站地护半月板',
        head: [144, 52], sh: [126, 60], el2: [142, 66], ha2: [158, 72],
        el: [124, 88], ha: [124, 114],
        hip: [82, 74], kn: [90, 104], an: [90, 130], ft: [100, 130],
        kn2: [68, 104], an2: [60, 130], ft2: [70, 130],
        props: [{ t: 'table', x: 152, y: 72, w: 36 }, { t: 'db', at: 'ha' }]
      },
      {
        label: '② 单臂后拉 · 躯干不扭转',
        note: '双肩骨盆保持水平',
        head: [144, 52], sh: [126, 60], el2: [142, 66], ha2: [158, 72],
        el: [102, 56], ha: [108, 80],
        hip: [82, 74], kn: [90, 104], an: [90, 130], ft: [100, 130],
        kn2: [68, 104], an2: [60, 130], ft2: [70, 130],
        props: [{ t: 'table', x: 152, y: 72, w: 36 }, { t: 'db', at: 'ha' }],
        arrows: [{ pts: [124, 106, 108, 76] }]
      }
    ],
    'back-seated-cable-row': [
      {
        label: '① 坐姿微屈膝 · 直背前握',
        note: '严禁含胸往前弓',
        head: [78, 54], sh: [78, 70], el: [110, 78], ha: [142, 82],
        hip: [78, 108], kn: [116, 104], an: [154, 116], ft: [160, 108],
        props: [{ t: 'box', x: 56, y: 112, w: 46 }, { t: 'cable', from: [194, 82], to: 'ha' }]
      },
      {
        label: '② 躯干雕像锁死 · 平拉',
        note: '轻重量不前后晃',
        head: [78, 54], sh: [78, 70], el: [62, 84], ha: [98, 84],
        hip: [78, 108], kn: [116, 104], an: [154, 116], ft: [160, 108],
        props: [{ t: 'box', x: 56, y: 112, w: 46 }, { t: 'cable', from: [194, 82], to: 'ha' }],
        arrows: [{ pts: [138, 72, 100, 72] }]
      }
    ],
    'back-barbell-deadlift': [
      {
        label: '⚠️ 屈髋抓大杠铃（高危）',
        note: 'L4/L5高剪切力 建议替换',
        danger: true,
        head: [144, 62], sh: [126, 72], spineCtrl: [102, 62], el: [128, 96], ha: [130, 120],
        hip: [82, 82], kn: [104, 104], an: [100, 130], ft: [112, 130],
        props: [{ t: 'barbell', at: 'ha', r: 12 }],
        warns: [{ x: 100, y: 74 }]
      },
      {
        label: '⚠️ 负重起身易弓腰复发',
        note: '改做胸托划船+臀桥',
        danger: true,
        head: [118, 36], sh: [112, 52], spineCtrl: [96, 66], el: [116, 78], ha: [118, 100],
        hip: [98, 88], kn: [104, 110], an: [100, 130], ft: [112, 130],
        props: [{ t: 'barbell', at: 'ha', r: 12 }],
        warns: [{ x: 100, y: 74 }]
      }
    ],
    'back-barbell-bent-over-row': [
      {
        label: '⚠️ 悬空俯身持杠铃',
        note: '持续压迫腰椎间盘',
        danger: true,
        head: [148, 56], sh: [130, 64], spineCtrl: [106, 56], el: [130, 92], ha: [130, 114],
        hip: [82, 74], kn: [96, 104], an: [92, 130], ft: [104, 130],
        props: [{ t: 'barbell', at: 'ha', r: 10 }],
        warns: [{ x: 102, y: 66 }]
      },
      {
        label: '⚠️ 疲劳易弓背甩腰',
        note: '胸托划船可100%替代',
        danger: true,
        head: [148, 56], sh: [130, 64], spineCtrl: [104, 54], el: [108, 60], ha: [116, 84],
        hip: [82, 74], kn: [96, 104], an: [92, 130], ft: [104, 130],
        props: [{ t: 'barbell', at: 'ha', r: 10 }],
        warns: [{ x: 102, y: 66 }]
      }
    ],
    'back-weighted-hyperextension': [
      {
        label: '⚠️ 罗马椅抱片卷腰下放',
        note: '反复屈曲压椎间盘',
        danger: true,
        head: [146, 108], sh: [134, 94], spineCtrl: [118, 76], el: [138, 104], ha: [142, 92],
        hip: [98, 80], kn: [72, 104], an: [50, 126], ft: [44, 128],
        props: [{ t: 'bench', pts: [48, 126, 104, 84] }],
        warns: [{ x: 112, y: 80 }]
      },
      {
        label: '⚠️ 负重过度反弓起身',
        note: '挤压腰椎小关节',
        danger: true,
        head: [152, 40], sh: [138, 52], spineCtrl: [122, 74], el: [142, 68], ha: [134, 62],
        hip: [98, 80], kn: [72, 104], an: [50, 126], ft: [44, 128],
        props: [{ t: 'bench', pts: [48, 126, 104, 84] }],
        warns: [{ x: 118, y: 70 }]
      }
    ],

    // --- 二、练胸（11 个） ---
    'chest-wall-scapular-pushup': [
      {
        label: '① 站姿扶墙 · 全身直线',
        note: '腰膝零负担 适合热身',
        head: [112, 38], sh: [110, 54], el: [138, 56], ha: [164, 56],
        hip: [96, 86], kn: [86, 110], an: [76, 130], ft: [84, 130],
        props: [{ t: 'wall', x: 166 }]
      },
      {
        label: '② 屈肘45° · 胸贴墙推起',
        note: '收腹夹臀不塌腰',
        head: [144, 42], sh: [136, 56], el: [146, 70], ha: [164, 56],
        hip: [114, 88], kn: [96, 110], an: [76, 130], ft: [84, 130],
        props: [{ t: 'wall', x: 166 }],
        arrows: [{ pts: [120, 56, 148, 56] }]
      }
    ],
    'chest-incline-pushup': [
      {
        label: '① 手撑稳固桌面 · 脚尖着地',
        note: '护腰且不跪膝(王牌)',
        head: [154, 44], sh: [140, 56], el: [146, 70], ha: [152, 82],
        hip: [104, 82], kn: [74, 106], an: [46, 128], ft: [48, 131],
        props: [{ t: 'table', x: 144, y: 82, w: 46 }]
      },
      {
        label: '② 屈肘45° · 下胸贴台面',
        note: '头背臀成笔直斜线',
        head: [166, 62], sh: [150, 70], el: [138, 80], ha: [152, 82],
        hip: [112, 92], kn: [78, 110], an: [46, 128], ft: [48, 131],
        props: [{ t: 'table', x: 144, y: 82, w: 46 }],
        arrows: [{ pts: [148, 52, 156, 70] }]
      }
    ],
    'chest-standard-pushup': [
      {
        label: '① 地面直体支撑 · 夹臀收腹',
        note: '全程锁死骨盆不塌腰',
        head: [168, 76], sh: [152, 84], el: [152, 106], ha: [152, 130],
        hip: [106, 98], kn: [70, 112], an: [36, 126], ft: [38, 131],
        props: [{ t: 'mat', x1: 24, x2: 196 }]
      },
      {
        label: '② 慢下3秒 · 胸离地一拳',
        note: '塌腰前即止 留2次余力',
        head: [172, 106], sh: [154, 110], el: [138, 114], ha: [152, 130],
        hip: [108, 116], kn: [72, 122], an: [36, 126], ft: [38, 131],
        props: [{ t: 'mat', x1: 24, x2: 196 }],
        arrows: [{ pts: [156, 86, 156, 106] }]
      }
    ],
    'chest-wide-pushup': [
      {
        label: '① 1.5倍肩宽撑稳',
        note: '手掌微外旋15°',
        view: 'front',
        head: [110, 44], sh: [88, 58], sh2: [132, 58],
        el: [70, 88], ha: [56, 128], el2: [150, 88], ha2: [164, 128],
        hip: [96, 86], hip2: [124, 86], kn: [96, 108], an: [96, 128], kn2: [124, 108], an2: [124, 128],
        props: [{ t: 'mat', x1: 30, x2: 190 }]
      },
      {
        label: '② 慢下感受胸外沿拉伸',
        note: '可放稳固桌做上斜版',
        view: 'front',
        head: [110, 84], sh: [88, 96], sh2: [132, 96],
        el: [62, 98], ha: [56, 128], el2: [158, 98], ha2: [164, 128],
        hip: [96, 112], hip2: [124, 112], kn: [96, 122], an: [96, 128], kn2: [124, 122], an2: [124, 128],
        props: [{ t: 'mat', x1: 30, x2: 190 }],
        arrows: [{ pts: [110, 54, 110, 80] }]
      }
    ],
    'chest-diamond-incline-pushup': [
      {
        label: '① 上斜台面 · 双手窄距靠近',
        note: '兼练胸中缝与三头',
        head: [154, 46], sh: [140, 58], el: [146, 72], ha: [152, 82],
        hip: [104, 84], kn: [74, 106], an: [46, 128], ft: [48, 131],
        props: [{ t: 'table', x: 144, y: 82, w: 46 }]
      },
      {
        label: '② 手肘贴体侧 · 胸心近手',
        note: '上斜护腰且护手腕',
        head: [166, 64], sh: [150, 72], el: [134, 78], ha: [152, 82],
        hip: [112, 94], kn: [78, 110], an: [46, 128], ft: [48, 131],
        props: [{ t: 'table', x: 144, y: 82, w: 46 }],
        arrows: [{ pts: [148, 52, 156, 72] }]
      }
    ],
    'chest-isometric-squeeze': [
      {
        label: '① 站姿胸前 · 双掌合十',
        note: '等长收缩 零关节负担',
        view: 'front',
        head: [110, 30], sh: [94, 50], sh2: [126, 50],
        el: [76, 68], ha: [108, 66], el2: [144, 68], ha2: [112, 66],
        hip: [99, 86], hip2: [121, 86], kn: [99, 108], an: [99, 130], kn2: [121, 108], an2: [121, 130]
      },
      {
        label: '② 双掌持续向中用力对压',
        note: '持续挤压15-20秒不憋气',
        view: 'front',
        head: [110, 30], sh: [94, 50], sh2: [126, 50],
        el: [82, 66], ha: [109, 64], el2: [138, 66], ha2: [111, 64],
        hip: [99, 86], hip2: [121, 86], kn: [99, 108], an: [99, 130], kn2: [121, 108], an2: [121, 130],
        arrows: [{ pts: [86, 64, 103, 64] }, { pts: [134, 64, 117, 64] }]
      }
    ],
    'chest-band-press': [
      {
        label: '① 弹力带绕肩胛下 · 错步站',
        note: '无塌腰与手腕压力',
        head: [96, 36], sh: [96, 52], el: [84, 66], ha: [108, 64],
        hip: [96, 86], kn: [106, 108], an: [110, 130], ft: [120, 130],
        kn2: [84, 108], an2: [78, 130], ft2: [86, 130],
        props: [{ t: 'band', from: 'sh', to: 'ha' }]
      },
      {
        label: '② 胸肌发力 · 向前平推夹胸',
        note: '顶峰挤压1秒 不挺腰',
        head: [96, 36], sh: [96, 52], el: [124, 58], ha: [152, 58],
        hip: [96, 86], kn: [106, 108], an: [110, 130], ft: [120, 130],
        kn2: [84, 108], an2: [78, 130], ft2: [86, 130],
        props: [{ t: 'band', from: 'sh', to: 'ha' }],
        arrows: [{ pts: [114, 48, 152, 48] }]
      }
    ],
    'chest-iso-doorframe-push': [
      {
        label: '① 站门框中 · 屈肘90°抵框',
        note: '手肘略低于肩',
        view: 'front',
        head: [110, 34], sh: [94, 52], sh2: [126, 52],
        el: [76, 62], ha: [76, 48], el2: [144, 62], ha2: [144, 48],
        hip: [99, 88], hip2: [121, 88], kn: [99, 108], an: [99, 130], kn2: [121, 108], an2: [121, 130],
        props: [{ t: 'doorframe', x1: 68, x2: 145 }]
      },
      {
        label: '② 静力向前内推压 8-12s',
        note: '高张力等长 不憋气',
        view: 'front',
        head: [110, 34], sh: [94, 52], sh2: [126, 52],
        el: [78, 62], ha: [76, 48], el2: [142, 62], ha2: [144, 48],
        hip: [99, 88], hip2: [121, 88], kn: [99, 108], an: [99, 130], kn2: [121, 108], an2: [121, 130],
        props: [{ t: 'doorframe', x1: 68, x2: 145 }],
        arrows: [{ pts: [78, 56, 94, 56] }, { pts: [142, 56, 126, 56] }]
      }
    ],
    'chest-knee-pushup': [
      {
        label: '⚠️ 屈膝跪地支撑（避坑）',
        note: '跪地直接压迫半月板',
        danger: true,
        head: [162, 74], sh: [146, 84], el: [146, 106], ha: [146, 130],
        hip: [106, 98], kn: [78, 128], an: [56, 114], ft: [50, 110],
        props: [{ t: 'mat', x1: 30, x2: 190 }],
        warns: [{ x: 78, y: 126 }]
      },
      {
        label: '⚠️ 请改做上斜俯卧撑',
        note: '护腰同时彻底不压膝',
        danger: true,
        head: [166, 104], sh: [148, 110], el: [134, 114], ha: [146, 130],
        hip: [106, 114], kn: [78, 128], an: [56, 114], ft: [50, 110],
        props: [{ t: 'mat', x1: 30, x2: 190 }],
        warns: [{ x: 78, y: 126 }]
      }
    ],
    'chest-decline-pushup': [
      {
        label: '① 脚垫低台(≤20cm)撑直',
        note: '极力收腹防塌腰',
        head: [168, 84], sh: [152, 88], el: [152, 108], ha: [152, 130],
        hip: [104, 88], kn: [68, 92], an: [42, 98], ft: [42, 104],
        props: [{ t: 'box', x: 24, y: 100, w: 30 }]
      },
      {
        label: '② 控制下放 · 绝不塌腰',
        note: '仅适合核心较强者',
        head: [172, 112], sh: [154, 114], el: [138, 116], ha: [152, 130],
        hip: [104, 102], kn: [68, 100], an: [42, 98], ft: [42, 104],
        props: [{ t: 'box', x: 24, y: 100, w: 30 }],
        arrows: [{ pts: [156, 88, 156, 110] }]
      }
    ],
    'chest-plyo-clap-pushup': [
      {
        label: '⚠️ 爆发腾空击掌',
        note: '落地瞬时重创腰椎',
        danger: true,
        head: [162, 62], sh: [146, 72], el: [156, 88], ha: [164, 96],
        hip: [104, 92], kn: [70, 110], an: [36, 126], ft: [38, 131],
        props: [{ t: 'mat', x1: 24, x2: 196 }],
        arrows: [{ pts: [152, 104, 152, 78], danger: true }]
      },
      {
        label: '⚠️ 落地极易塌腰剪切',
        note: '改用3秒慢下控姿',
        danger: true,
        head: [170, 96], sh: [152, 102], spineCtrl: [128, 122], el: [142, 116], ha: [152, 130],
        hip: [106, 114], kn: [70, 120], an: [36, 126], ft: [38, 131],
        props: [{ t: 'mat', x1: 24, x2: 196 }],
        warns: [{ x: 124, y: 112 }]
      }
    ],

    // --- 三、练腿臀（17 个） ---
    'legs-slr': [
      {
        label: '① 仰卧对侧屈膝护腰',
        note: '右腿伸直绷紧勾脚',
        head: [42, 120], sh: [62, 124], el: [78, 126], ha: [98, 126],
        hip: [108, 124], kn: [144, 124], an: [180, 124], ft: [182, 114],
        kn2: [134, 98], an2: [152, 128], ft2: [162, 128],
        props: [{ t: 'mat', x1: 20, x2: 200 }]
      },
      {
        label: '② 笔直抬至45°停2秒',
        note: '零膝屈伸 半月板黄金',
        head: [42, 120], sh: [62, 124], el: [78, 126], ha: [98, 126],
        hip: [108, 124], kn: [136, 102], an: [164, 80], ft: [160, 72],
        kn2: [134, 98], an2: [152, 128], ft2: [162, 128],
        props: [{ t: 'mat', x1: 20, x2: 200 }],
        arrows: [{ pts: [172, 114, 166, 90] }]
      }
    ],
    'legs-glute-bridge': [
      {
        label: '① 仰卧屈膝 · 脚跟踩稳',
        note: '腰膝双康复王牌',
        head: [44, 120], sh: [64, 124], el: [86, 126], ha: [108, 126],
        hip: [110, 124], kn: [140, 96], an: [156, 128], ft: [166, 128],
        props: [{ t: 'mat', x1: 20, x2: 200 }]
      },
      {
        label: '② 顶至肩-髋-膝一条直线',
        note: '夹臀停2秒 绝不顶腰',
        head: [44, 120], sh: [64, 124], el: [86, 126], ha: [108, 126],
        hip: [108, 96], kn: [148, 86], an: [156, 128], ft: [166, 128],
        props: [{ t: 'mat', x1: 20, x2: 200 }],
        arrows: [{ pts: [110, 118, 110, 98] }]
      }
    ],
    'legs-mini-wall-sit': [
      {
        label: '① 背贴墙站稳 · 迈出一脚半',
        note: '腰背全程平整贴墙',
        head: [66, 32], sh: [64, 48], el: [68, 72], ha: [76, 92],
        hip: [66, 84], kn: [78, 106], an: [86, 130], ft: [96, 130],
        props: [{ t: 'wall', x: 50 }]
      },
      {
        label: '② 浅角度静蹲 30°–45°',
        note: '严禁蹲到90°！',
        head: [66, 44], sh: [64, 60], el: [72, 82], ha: [86, 96],
        hip: [66, 94], kn: [92, 104], an: [92, 130], ft: [102, 130],
        props: [{ t: 'wall', x: 50 }, { t: 'angle', x: 100, y: 106, text: '30°–45°' }],
        arrows: [{ pts: [82, 46, 82, 62] }]
      }
    ],
    'legs-clamshell': [
      {
        label: '① 侧卧微屈膝 · 脚跟相贴',
        note: '骨盆垂直不后翻',
        head: [44, 116], sh: [64, 118], el: [84, 110], ha: [106, 112],
        hip: [108, 118], kn: [140, 108], an: [122, 126], ft: [116, 128],
        kn2: [140, 112], an2: [122, 128],
        props: [{ t: 'mat', x1: 20, x2: 196 }]
      },
      {
        label: '② 臀外侧发力 · 贝壳打开',
        note: '顶峰停2秒 防膝内扣',
        head: [44, 116], sh: [64, 118], el: [84, 110], ha: [106, 112],
        hip: [108, 118], kn: [136, 84], an: [122, 126], ft: [116, 128],
        kn2: [140, 112], an2: [122, 128],
        props: [{ t: 'mat', x1: 20, x2: 196 }],
        arrows: [{ pts: [142, 104, 138, 86] }]
      }
    ],
    'legs-side-lying-abduction': [
      {
        label: '① 侧卧下腿微屈 · 上腿伸直',
        note: '脚尖朝正前不外翻',
        head: [40, 118], sh: [60, 120], el: [78, 114], ha: [98, 116],
        hip: [102, 120], kn: [140, 120], an: [178, 120], ft: [180, 114],
        kn2: [126, 114], an2: [112, 128],
        props: [{ t: 'mat', x1: 18, x2: 200 }]
      },
      {
        label: '② 直腿抬高 30°–40°',
        note: '零屈膝 强化臀中肌',
        head: [40, 118], sh: [60, 120], el: [78, 114], ha: [98, 116],
        hip: [102, 120], kn: [136, 102], an: [170, 84], ft: [172, 78],
        kn2: [126, 114], an2: [112, 128],
        props: [{ t: 'mat', x1: 18, x2: 200 }],
        arrows: [{ pts: [174, 114, 170, 90] }]
      }
    ],
    'legs-standing-calf-raise': [
      {
        label: '① 轻扶墙站稳 · 全掌着地',
        note: '膝盖微解锁不锁死',
        head: [110, 32], sh: [110, 48], el: [134, 52], ha: [158, 52],
        hip: [110, 84], kn: [112, 108], an: [110, 130], ft: [120, 130],
        props: [{ t: 'wall', x: 160 }]
      },
      {
        label: '② 缓慢踮脚尖 · 顶峰停2s',
        note: '慢落3秒不砸脚跟',
        head: [110, 24], sh: [110, 40], el: [134, 46], ha: [158, 48],
        hip: [110, 76], kn: [112, 100], an: [110, 120], ft: [120, 130],
        props: [{ t: 'wall', x: 160 }],
        arrows: [{ pts: [94, 126, 94, 108] }]
      }
    ],
    'legs-band-monster-walk': [
      {
        label: '① 膝上套弹力圈 · 微屈20°',
        note: '绝不深蹲 脚尖朝前',
        view: 'front',
        head: [104, 34], sh: [88, 54], sh2: [120, 54],
        el: [84, 72], ha: [92, 82], el2: [124, 72], ha2: [116, 82],
        hip: [92, 88], hip2: [116, 88], kn: [90, 108], an: [90, 130], kn2: [118, 108], an2: [118, 130],
        props: [{ t: 'band', from: 'kn', to: 'kn2' }]
      },
      {
        label: '② 横向小步平移 · 抗膝内扣',
        note: '上身平稳不晃腰',
        view: 'front',
        head: [122, 34], sh: [106, 54], sh2: [138, 54],
        el: [102, 72], ha: [110, 82], el2: [142, 72], ha2: [134, 82],
        hip: [110, 88], hip2: [134, 88], kn: [104, 108], an: [102, 130], kn2: [144, 108], an2: [148, 130],
        props: [{ t: 'band', from: 'kn', to: 'kn2' }],
        arrows: [{ pts: [146, 116, 168, 116] }]
      }
    ],
    'legs-band-glute-bridge': [
      {
        label: '① 膝上套弹力带 · 微外顶',
        note: '防膝内扣 强化臀中肌',
        head: [44, 120], sh: [64, 124], el: [86, 126], ha: [108, 126],
        hip: [110, 124], kn: [140, 96], an: [156, 128], ft: [166, 128],
        kn2: [136, 92], an2: [152, 126],
        props: [{ t: 'mat', x1: 20, x2: 200 }, { t: 'band', from: 'kn', to: 'kn2' }]
      },
      {
        label: '② 对抗弹力带 · 顶起成直线',
        note: '臀大+臀中同步点燃',
        head: [44, 120], sh: [64, 124], el: [86, 126], ha: [108, 126],
        hip: [108, 96], kn: [148, 86], an: [156, 128], ft: [166, 128],
        kn2: [144, 82], an2: [152, 126],
        props: [{ t: 'mat', x1: 20, x2: 200 }, { t: 'band', from: 'kn', to: 'kn2' }],
        arrows: [{ pts: [110, 118, 110, 98] }]
      }
    ],
    'legs-iso-hamstring-dig': [
      {
        label: '① 仰卧微屈膝35° · 脚跟抵垫',
        note: '脚尖勾起 腰背平贴',
        head: [40, 120], sh: [60, 124], el: [80, 126], ha: [102, 126],
        hip: [106, 124], kn: [140, 108], an: [172, 126], ft: [176, 116],
        props: [{ t: 'mat', x1: 18, x2: 200 }]
      },
      {
        label: '② 脚跟静力下压回勾 6-8s',
        note: '零关节移动 练大腿后侧',
        head: [40, 120], sh: [60, 124], el: [80, 126], ha: [102, 126],
        hip: [106, 124], kn: [140, 108], an: [172, 126], ft: [176, 116],
        props: [{ t: 'mat', x1: 18, x2: 200 }],
        arrows: [{ pts: [172, 114, 172, 128] }, { pts: [170, 124, 152, 124] }]
      }
    ],
    'legs-iso-pillow-squeeze': [
      {
        label: '① 仰卧屈膝 · 双膝夹厚抱枕',
        note: '腰膝双康复等长动作',
        view: 'front',
        head: [110, 26], sh: [92, 46], sh2: [128, 46],
        el: [84, 70], ha: [82, 92], el2: [136, 70], ha2: [138, 92],
        hip: [96, 86], hip2: [124, 86], kn: [90, 108], an: [94, 128], kn2: [130, 108], an2: [126, 128],
        props: [{ t: 'pillow', x: 110, y: 108, rx: 14, ry: 9 }]
      },
      {
        label: '② 呼气柔和向内夹压 6-8s',
        note: '激活内收肌+股内侧斜肌',
        view: 'front',
        head: [110, 26], sh: [92, 46], sh2: [128, 46],
        el: [84, 70], ha: [82, 92], el2: [136, 70], ha2: [138, 92],
        hip: [96, 86], hip2: [124, 86], kn: [94, 108], an: [94, 128], kn2: [126, 108], an2: [126, 128],
        props: [{ t: 'pillow', x: 110, y: 108, rx: 11, ry: 9 }],
        arrows: [{ pts: [72, 108, 90, 108] }, { pts: [148, 108, 130, 108] }]
      }
    ],
    'legs-iso-wall-hip-abduction': [
      {
        label: '① 侧身站墙旁 · 抬靠墙腿',
        note: '支撑腿微解锁不锁死',
        view: 'front',
        head: [116, 30], sh: [100, 50], sh2: [132, 50],
        el: [94, 72], ha: [98, 86], el2: [138, 72], ha2: [134, 86],
        hip: [106, 86], hip2: [126, 86], kn: [88, 96], an: [92, 118], kn2: [126, 108], an2: [126, 130],
        props: [{ t: 'wall', x: 74 }, { t: 'pad', x: 84, y: 100 }]
      },
      {
        label: '② 膝外侧静力顶墙 10-15s',
        note: '支撑腿臀外侧超酸爽！',
        view: 'front',
        head: [116, 30], sh: [100, 50], sh2: [132, 50],
        el: [94, 72], ha: [98, 86], el2: [138, 72], ha2: [134, 86],
        hip: [106, 86], hip2: [126, 86], kn: [86, 96], an: [92, 118], kn2: [126, 108], an2: [126, 130],
        props: [{ t: 'wall', x: 74 }, { t: 'pad', x: 84, y: 100 }],
        arrows: [{ pts: [102, 96, 84, 96] }]
      }
    ],
    'legs-chair-half-squat': [
      {
        label: '① 背对高椅 · 直背站立',
        note: '先解锁靠墙浅蹲再练',
        head: [122, 32], sh: [120, 48], el: [144, 52], ha: [166, 52],
        hip: [120, 84], kn: [122, 108], an: [122, 130], ft: [132, 130],
        props: [{ t: 'chair', x: 64, y: 92, w: 36, back: 'left' }]
      },
      {
        label: '② 屈髋后坐轻触椅面 ≤60°',
        note: '严控深度不内扣',
        head: [128, 44], sh: [120, 58], el: [146, 60], ha: [168, 60],
        hip: [98, 88], kn: [126, 102], an: [122, 130], ft: [132, 130],
        props: [{ t: 'chair', x: 64, y: 92, w: 36, back: 'left' }, { t: 'angle', x: 134, y: 108, text: '≤60°' }],
        arrows: [{ pts: [118, 84, 102, 88] }]
      }
    ],
    'legs-single-leg-bridge': [
      {
        label: '① 仰卧单脚踩地 · 一腿前伸',
        note: '保持左右骨盆水平',
        head: [42, 120], sh: [62, 124], el: [84, 126], ha: [104, 126],
        hip: [108, 124], kn: [138, 98], an: [152, 128], ft: [162, 128],
        kn2: [142, 106], an2: [176, 94],
        props: [{ t: 'mat', x1: 20, x2: 200 }]
      },
      {
        label: '② 单脚发力平稳顶起成直线',
        note: '防悬空侧骨盆歪斜',
        head: [42, 120], sh: [62, 124], el: [84, 126], ha: [104, 126],
        hip: [106, 96], kn: [144, 88], an: [152, 128], ft: [162, 128],
        kn2: [146, 82], an2: [182, 70],
        props: [{ t: 'mat', x1: 20, x2: 200 }],
        arrows: [{ pts: [108, 118, 108, 98] }]
      }
    ],
    'legs-deep-squat': [
      {
        label: '⚠️ 屈膝越过90°深蹲',
        note: '碾压半月板后角+眨眼',
        danger: true,
        head: [120, 44], sh: [112, 58], spineCtrl: [94, 76], el: [138, 60], ha: [162, 60],
        hip: [86, 102], kn: [128, 96], an: [116, 130], ft: [128, 130],
        props: [{ t: 'angle', x: 136, y: 100, text: '>90°!' }],
        warns: [{ x: 128, y: 96 }, { x: 94, y: 90 }]
      },
      {
        label: '⚠️ 建议改浅角度靠墙静蹲',
        note: '自重深屈同样伤半月板',
        danger: true,
        head: [122, 56], sh: [114, 70], spineCtrl: [92, 92], el: [140, 72], ha: [164, 72],
        hip: [84, 114], kn: [130, 100], an: [116, 130], ft: [128, 130],
        warns: [{ x: 130, y: 100 }, { x: 92, y: 100 }]
      }
    ],
    'legs-jump-squat-burpee': [
      {
        label: '⚠️ 纵跳腾空（腰膝双高危）',
        note: '远离一切跳跃HIIT',
        danger: true,
        head: [110, 22], sh: [110, 36], el: [102, 22], ha: [114, 10],
        hip: [110, 68], kn: [112, 90], an: [110, 110], ft: [118, 114],
        arrows: [{ pts: [134, 86, 134, 48], danger: true }]
      },
      {
        label: '⚠️ 落地数倍体重冲击',
        note: '同时重创椎间盘+半月板',
        danger: true,
        head: [124, 52], sh: [114, 66], spineCtrl: [96, 82], el: [134, 78], ha: [152, 82],
        hip: [90, 96], kn: [126, 104], an: [112, 130], ft: [124, 130],
        arrows: [{ pts: [142, 54, 142, 92], danger: true }],
        warns: [{ x: 100, y: 84 }, { x: 126, y: 104 }]
      }
    ],
    'legs-deep-lunge': [
      {
        label: '⚠️ 单腿深弓箭步下蹲',
        note: '易膝内扣+负重扭转',
        danger: true,
        head: [112, 46], sh: [110, 62], el: [114, 82], ha: [118, 94],
        hip: [106, 94], kn: [144, 100], an: [140, 130], ft: [152, 130],
        kn2: [80, 124], an2: [54, 122], ft2: [52, 130],
        warns: [{ x: 144, y: 100 }]
      },
      {
        label: '⚠️ 建议换直腿抬高+贝壳式',
        note: '零扭转强化下肢力线',
        danger: true,
        head: [116, 54], sh: [112, 70], el: [116, 88], ha: [120, 98],
        hip: [108, 102], kn: [148, 104], an: [140, 130], ft: [152, 130],
        kn2: [80, 126], an2: [54, 122], ft2: [52, 130],
        warns: [{ x: 148, y: 104 }]
      }
    ],
    'legs-duck-walk': [
      {
        label: '⚠️ 鸭子步（半月板头号杀手）',
        note: '全屈膝+体重反复研磨',
        danger: true,
        head: [118, 62], sh: [110, 76], spineCtrl: [92, 92], el: [102, 66], ha: [114, 60],
        hip: [86, 114], kn: [130, 106], an: [114, 130], ft: [126, 130],
        kn2: [110, 114], an2: [92, 130],
        warns: [{ x: 130, y: 106 }, { x: 92, y: 98 }]
      },
      {
        label: '⚠️ 绝对禁止尝试！',
        note: '深屈承重扭转集齐三害',
        danger: true,
        head: [132, 62], sh: [124, 76], spineCtrl: [106, 92], el: [116, 66], ha: [128, 60],
        hip: [100, 114], kn: [144, 106], an: [128, 130], ft: [140, 130],
        kn2: [122, 116], an2: [106, 130],
        warns: [{ x: 144, y: 106 }, { x: 106, y: 98 }]
      }
    ],

    // --- 四、腰膝康复与核心（13 个） ---
    'rehab-9090-breathing': [
      {
        label: '① 小腿搭椅90/90 · 鼻吸4秒',
        note: '腹部360°均匀膨胀',
        head: [38, 120], sh: [58, 124], el: [76, 118], ha: [92, 114],
        hip: [104, 124], kn: [122, 90], an: [162, 90], ft: [164, 80],
        props: [{ t: 'mat', x1: 18, x2: 136 }, { t: 'chair', x: 136, y: 94, w: 46, back: 'none' }],
        arrows: [{ pts: [86, 114, 86, 98] }]
      },
      {
        label: '② 口呼6秒 · 肋骨下沉绷紧',
        note: '建立天然腹内压护腰带',
        head: [38, 120], sh: [58, 124], el: [76, 120], ha: [92, 118],
        hip: [104, 124], kn: [122, 90], an: [162, 90], ft: [164, 80],
        props: [{ t: 'mat', x1: 18, x2: 136 }, { t: 'chair', x: 136, y: 94, w: 46, back: 'none' }],
        arrows: [{ pts: [86, 100, 86, 116] }]
      }
    ],
    'rehab-dead-bug': [
      {
        label: '① 仰卧桌腿90° · 双臂举天',
        note: '不跪膝！下背贴垫',
        head: [58, 120], sh: [78, 124], el: [78, 102], ha: [78, 82],
        el2: [82, 102], ha2: [82, 82],
        hip: [122, 124], kn: [124, 92], an: [154, 92], ft: [156, 84],
        kn2: [128, 94], an2: [158, 94],
        props: [{ t: 'mat', x1: 18, x2: 202 }]
      },
      {
        label: '② 对侧手脚慢伸 · 腰不离垫',
        note: '伸腿腰拱就抬高角度',
        head: [58, 120], sh: [78, 124], el: [54, 114], ha: [32, 112],
        el2: [80, 102], ha2: [80, 82],
        hip: [122, 124], kn: [124, 92], an: [154, 92], ft: [156, 84],
        kn2: [156, 116], an2: [190, 112],
        props: [{ t: 'mat', x1: 18, x2: 202 }],
        arrows: [{ pts: [64, 96, 36, 106] }, { pts: [160, 100, 190, 106] }]
      }
    ],
    'rehab-mcgill-curl-up': [
      {
        label: '① 单腿屈膝 · 双手垫腰下',
        note: '保留腰椎自然生理曲度',
        head: [44, 120], sh: [64, 124], el: [78, 128], ha: [92, 126],
        hip: [110, 124], kn: [146, 124], an: [182, 124], ft: [184, 116],
        kn2: [136, 98], an2: [154, 128],
        props: [{ t: 'mat', x1: 20, x2: 200 }]
      },
      {
        label: '② 头颈上胸整块微抬3-5cm',
        note: '等长定住8-10s 不卷腰',
        head: [46, 108], sh: [66, 114], el: [78, 128], ha: [92, 126],
        hip: [110, 124], kn: [146, 124], an: [182, 124], ft: [184, 116],
        kn2: [136, 98], an2: [154, 128],
        props: [{ t: 'mat', x1: 20, x2: 200 }],
        arrows: [{ pts: [56, 116, 56, 98] }]
      }
    ],
    'rehab-side-plank-modified': [
      {
        label: '① 肘撑稳固矮桌 · 侧身直腿',
        note: '台面直腿版完全不压膝',
        head: [156, 54], sh: [140, 64], el: [142, 82], ha: [156, 82],
        hip: [104, 98], kn: [72, 114], an: [42, 128], ft: [44, 122],
        props: [{ t: 'table', x: 132, y: 82, w: 46 }]
      },
      {
        label: '② 侧腹发力顶髋成直线10s',
        note: '短时多次 麦吉尔三巨头',
        head: [156, 48], sh: [140, 58], el: [142, 82], ha: [156, 82],
        hip: [104, 84], kn: [72, 106], an: [42, 128], ft: [44, 122],
        props: [{ t: 'table', x: 132, y: 82, w: 46 }],
        arrows: [{ pts: [104, 104, 104, 86] }]
      }
    ],
    'rehab-bird-dog': [
      {
        label: '① 膝垫厚软垫 · 四点中立撑',
        note: '膝下务必垫厚软垫！',
        head: [154, 72], sh: [136, 76], el: [136, 102], ha: [136, 130],
        hip: [88, 78], kn: [88, 124], an: [60, 126], ft: [54, 128],
        props: [{ t: 'mat', x1: 24, x2: 196 }, { t: 'pad', x: 88, y: 131 }]
      },
      {
        label: '② 对侧前伸后蹬 · 定住6-8s',
        note: '腿不高于臀 后背不塌',
        head: [154, 72], sh: [136, 76], el: [162, 74], ha: [190, 74],
        el2: [136, 102], ha2: [136, 130],
        hip: [88, 78], kn: [56, 78], an: [24, 78], ft: [22, 86],
        kn2: [88, 124], an2: [60, 126],
        props: [{ t: 'mat', x1: 24, x2: 196 }, { t: 'pad', x: 88, y: 131 }],
        arrows: [{ pts: [168, 66, 192, 66] }, { pts: [48, 68, 24, 68] }]
      }
    ],
    'rehab-quad-set-ankle-pump': [
      {
        label: '① 膝窝垫薄毛巾 · 绷紧下压',
        note: '等长保持6s 勾脚尖',
        head: [40, 120], sh: [60, 124], el: [80, 126], ha: [102, 126],
        hip: [106, 124], kn: [142, 120], an: [178, 124], ft: [176, 112],
        props: [{ t: 'mat', x1: 18, x2: 202 }, { t: 'pillow', x: 142, y: 127, rx: 10, ry: 4 }],
        arrows: [{ pts: [142, 106, 142, 118] }]
      },
      {
        label: '② 踝泵循环 · 勾脚↔绷脚',
        note: '滋养半月板 消肿热身',
        head: [40, 120], sh: [60, 124], el: [80, 126], ha: [102, 126],
        hip: [106, 124], kn: [142, 120], an: [178, 124], ft: [190, 126],
        props: [{ t: 'mat', x1: 18, x2: 202 }, { t: 'pillow', x: 142, y: 127, rx: 10, ry: 4 }],
        arrows: [{ pts: [180, 108, 192, 118] }]
      }
    ],
    'rehab-band-pallof-press': [
      {
        label: '① 侧对锚点 · 双手握带胸前',
        note: '替代俄罗斯转体护腰王牌',
        view: 'front',
        head: [118, 30], sh: [102, 50], sh2: [134, 50],
        el: [94, 66], ha: [116, 66], el2: [142, 66], ha2: [120, 66],
        hip: [106, 86], hip2: [130, 86], kn: [104, 108], an: [104, 130], kn2: [132, 108], an2: [132, 130],
        props: [{ t: 'wall', x: 34, w: 6 }, { t: 'band', from: [40, 66], to: 'ha' }]
      },
      {
        label: '② 笔直前推抗旋转 · 定2-3s',
        note: '全力抵抗不让身体歪转',
        view: 'front',
        head: [118, 30], sh: [102, 50], sh2: [134, 50],
        el: [106, 66], ha: [116, 74], el2: [130, 66], ha2: [120, 74],
        hip: [106, 86], hip2: [130, 86], kn: [104, 108], an: [104, 130], kn2: [132, 108], an2: [132, 130],
        props: [{ t: 'wall', x: 34, w: 6 }, { t: 'band', from: [40, 66], to: 'ha' }],
        arrows: [{ pts: [118, 58, 118, 76] }]
      }
    ],
    'rehab-iso-incline-plank': [
      {
        label: '① 前臂撑稳固台面 · 直线位',
        note: '上斜短时多次 彻底不塌腰',
        head: [164, 54], sh: [146, 64], el: [146, 82], ha: [166, 82],
        hip: [106, 86], kn: [74, 108], an: [44, 128], ft: [46, 131],
        props: [{ t: 'table', x: 138, y: 82, w: 50 }]
      },
      {
        label: '② 夹臀收腹等长稳撑 15-20s',
        note: '腰未塌前主动结束休息',
        head: [164, 54], sh: [146, 64], el: [146, 82], ha: [166, 82],
        hip: [106, 84], kn: [74, 108], an: [44, 128], ft: [46, 131],
        props: [{ t: 'table', x: 138, y: 82, w: 50 }],
        arrows: [{ pts: [106, 98, 106, 84] }]
      }
    ],
    'rehab-mckenzie-elbows': [
      {
        label: '① 俯卧完全松弛呼吸 30s',
        note: '先测反应：麻木刺痛即停',
        head: [164, 122], sh: [144, 124], el: [158, 128], ha: [176, 128],
        hip: [96, 124], kn: [60, 126], an: [26, 128], ft: [18, 124],
        props: [{ t: 'mat', x1: 14, x2: 202 }]
      },
      {
        label: '② 肘撑肩下温和微伸展',
        note: '臀腰放松 椎管狭窄禁用',
        head: [160, 82], sh: [146, 96], spineCtrl: [122, 122], el: [148, 128], ha: [174, 128],
        hip: [96, 124], kn: [60, 126], an: [26, 128], ft: [18, 124],
        props: [{ t: 'mat', x1: 14, x2: 202 }],
        arrows: [{ pts: [156, 114, 156, 92] }]
      }
    ],
    'rehab-gentle-cat-cow': [
      {
        label: '① 厚软垫四点撑 · 微展胸',
        note: '小幅30% 严禁极致塌腰',
        head: [154, 72], sh: [136, 78], spineCtrl: [112, 84], el: [136, 104], ha: [136, 130],
        hip: [88, 78], kn: [88, 124], an: [60, 126], ft: [54, 128],
        props: [{ t: 'mat', x1: 24, x2: 196 }, { t: 'pad', x: 88, y: 131 }]
      },
      {
        label: '② 呼气柔和微拱中背',
        note: '跟呼吸慢动 膝不适改仰卧',
        head: [152, 82], sh: [136, 78], spineCtrl: [112, 68], el: [136, 104], ha: [136, 130],
        hip: [88, 80], kn: [88, 124], an: [60, 126], ft: [54, 128],
        props: [{ t: 'mat', x1: 24, x2: 196 }, { t: 'pad', x: 88, y: 131 }],
        arrows: [{ pts: [112, 84, 112, 68] }]
      }
    ],
    'rehab-situp': [
      {
        label: '⚠️ 传统仰卧起坐起始',
        note: '腰突经典头号雷区',
        danger: true,
        head: [42, 120], sh: [62, 124], el: [54, 112], ha: [44, 116],
        hip: [108, 124], kn: [138, 96], an: [158, 128], ft: [168, 128],
        props: [{ t: 'mat', x1: 20, x2: 196 }]
      },
      {
        label: '⚠️ 弯腰成C字挤椎间盘',
        note: '改用死虫式+麦吉尔卷腹',
        danger: true,
        head: [110, 62], sh: [100, 76], spineCtrl: [84, 106], el: [118, 76], ha: [112, 64],
        hip: [108, 122], kn: [138, 96], an: [158, 128], ft: [168, 128],
        props: [{ t: 'mat', x1: 20, x2: 196 }],
        warns: [{ x: 94, y: 108 }]
      }
    ],
    'rehab-russian-twist': [
      {
        label: '⚠️ 坐姿弓背后仰拧腰',
        note: '屈曲+旋转 最致命组合',
        danger: true,
        head: [78, 66], sh: [84, 82], spineCtrl: [92, 104], el: [108, 88], ha: [122, 96],
        hip: [106, 120], kn: [140, 100], an: [166, 110],
        props: [{ t: 'mat', x1: 30, x2: 190 }],
        warns: [{ x: 96, y: 106 }]
      },
      {
        label: '⚠️ 请改用抗旋推举/侧桥',
        note: '零扭腰安全练腹斜肌',
        danger: true,
        head: [78, 66], sh: [84, 82], spineCtrl: [92, 104], el: [76, 94], ha: [70, 106],
        hip: [106, 120], kn: [140, 100], an: [166, 110],
        props: [{ t: 'mat', x1: 30, x2: 190 }],
        warns: [{ x: 96, y: 106 }]
      }
    ],
    'rehab-double-leg-raise': [
      {
        label: '⚠️ 仰卧双直腿抬高',
        note: '长力臂极易拉塌腰椎',
        danger: true,
        head: [40, 120], sh: [60, 124], el: [80, 126], ha: [100, 126],
        hip: [106, 124], kn: [122, 92], an: [138, 60], ft: [146, 56],
        props: [{ t: 'mat', x1: 18, x2: 200 }]
      },
      {
        label: '⚠️ 下放瞬间腰部拱离地面',
        note: '改用单侧交替死虫式',
        danger: true,
        head: [40, 120], sh: [60, 124], spineCtrl: [84, 112], el: [80, 126], ha: [100, 126],
        hip: [106, 124], kn: [144, 116], an: [182, 110], ft: [188, 104],
        props: [{ t: 'mat', x1: 18, x2: 200 }],
        warns: [{ x: 84, y: 118 }]
      }
    ],

    // --- 五、髋关节活动度（7 个） ---
    'hip-supine-windshield-wipers': [
      {
        label: '① 仰卧宽脚屈膝 · 下背稳贴',
        note: '双脚分开略宽于肩',
        view: 'front',
        head: [110, 26], sh: [92, 46], sh2: [128, 46],
        el: [78, 68], ha: [72, 88], el2: [142, 68], ha2: [148, 88],
        hip: [96, 86], hip2: [124, 86], kn: [88, 108], an: [86, 128], kn2: [132, 108], an2: [134, 128]
      },
      {
        label: '② 双膝同步轻柔侧倾',
        note: '只动髋不拧腰 无需碰地',
        view: 'front',
        head: [110, 26], sh: [92, 46], sh2: [128, 46],
        el: [78, 68], ha: [72, 88], el2: [142, 68], ha2: [148, 88],
        hip: [96, 86], hip2: [124, 86], kn: [106, 110], an: [86, 128], kn2: [152, 112], an2: [134, 128],
        arrows: [{ pts: [94, 102, 116, 102] }, { pts: [136, 102, 156, 104] }]
      }
    ],
    'hip-standing-flexor-stretch': [
      {
        label: '① 扶墙小弓步 · 不跪地',
        note: '脊柱竖直 前膝≤30°',
        head: [112, 34], sh: [110, 50], el: [132, 54], ha: [154, 54],
        hip: [108, 86], kn: [124, 108], an: [126, 130], ft: [136, 130],
        kn2: [92, 110], an2: [80, 126], ft2: [84, 131],
        props: [{ t: 'wall', x: 156 }]
      },
      {
        label: '② 夹紧后臀 · 骨盆微后倾',
        note: '拉腹股沟前侧 绝不塌腰',
        head: [116, 36], sh: [114, 52], el: [134, 54], ha: [154, 54],
        hip: [114, 88], kn: [128, 108], an: [126, 130], ft: [136, 130],
        kn2: [96, 112], an2: [78, 126], ft2: [82, 131],
        props: [{ t: 'wall', x: 156 }],
        arrows: [{ pts: [96, 88, 114, 88] }]
      }
    ],
    'hip-supine-figure4': [
      {
        label: '① 仰卧4字 · 上方脚先勾紧',
        note: '勾脚尖锁膝 尾骨贴垫',
        head: [40, 120], sh: [60, 124], el: [80, 126], ha: [102, 126],
        hip: [106, 124], kn: [138, 96], an: [156, 128], ft: [166, 128],
        kn2: [128, 106], an2: [138, 96],
        props: [{ t: 'mat', x1: 18, x2: 196 }]
      },
      {
        label: '② 尾骨贴垫 · 轻抱下腿后侧',
        note: '严禁卷起屁股压腰椎',
        head: [40, 120], sh: [60, 124], el: [90, 114], ha: [118, 104],
        hip: [106, 124], kn: [122, 92], an: [150, 96], ft: [154, 88],
        kn2: [114, 100], an2: [122, 92],
        props: [{ t: 'mat', x1: 18, x2: 196 }],
        arrows: [{ pts: [138, 92, 118, 92] }]
      }
    ],
    'hip-supine-strap-hamstring': [
      {
        label: '① 对侧屈膝 · 毛巾/带套脚',
        note: '替代站姿弯腰摸脚尖',
        head: [40, 120], sh: [60, 124], el: [78, 122], ha: [96, 108],
        hip: [106, 124], kn: [140, 114], an: [172, 104], ft: [176, 98],
        kn2: [134, 98], an2: [152, 128],
        props: [{ t: 'mat', x1: 18, x2: 200 }, { t: 'band', from: 'ha', to: 'an' }]
      },
      {
        label: '② 温和抬至60°–75° · 膝微松',
        note: '发麻过电立刻减幅！',
        head: [40, 120], sh: [60, 124], el: [76, 116], ha: [92, 98],
        hip: [106, 124], kn: [122, 92], an: [136, 62], ft: [142, 58],
        kn2: [134, 98], an2: [152, 128],
        props: [{ t: 'mat', x1: 18, x2: 200 }, { t: 'band', from: 'ha', to: 'an' }],
        arrows: [{ pts: [160, 90, 144, 68] }]
      }
    ],
    'hip-standing-cars': [
      {
        label: '① 扶墙稳站 · 前抬屈膝90°',
        note: '腰椎骨盆像焊死不动',
        head: [98, 32], sh: [98, 48], el: [76, 54], ha: [58, 54],
        hip: [98, 84], kn: [132, 82], an: [132, 110], ft: [140, 110],
        kn2: [98, 108], an2: [98, 130], ft2: [108, 130],
        props: [{ t: 'wall', x: 48 }, { t: 'orbit', cx: 120, cy: 92, rx: 20, ry: 14 }]
      },
      {
        label: '② 外展内旋后划 · 慢画圆圈',
        note: '每圈5-6秒 润滑髋关节',
        head: [98, 32], sh: [98, 48], el: [76, 54], ha: [58, 54],
        hip: [98, 84], kn: [116, 102], an: [138, 106], ft: [144, 100],
        kn2: [98, 108], an2: [98, 130], ft2: [108, 130],
        props: [{ t: 'wall', x: 48 }, { t: 'orbit', cx: 120, cy: 92, rx: 20, ry: 14 }],
        arrows: [{ pts: [136, 82, 128, 104] }]
      }
    ],
    'hip-standing-adductor-shift': [
      {
        label: '① 扶桌宽距直背站立',
        note: '替代跪地青蛙趴',
        view: 'front',
        head: [110, 34], sh: [94, 52], sh2: [126, 52],
        el: [86, 70], ha: [88, 82], el2: [134, 70], ha2: [132, 82],
        hip: [98, 86], hip2: [122, 86], kn: [84, 108], an: [72, 130], kn2: [136, 108], an2: [148, 130]
      },
      {
        label: '② 重心轻柔侧移 · 屈膝≤25°',
        note: '温和拉大腿内侧',
        view: 'front',
        head: [126, 38], sh: [110, 56], sh2: [142, 56],
        el: [102, 74], ha: [104, 84], el2: [150, 74], ha2: [148, 84],
        hip: [114, 90], hip2: [138, 90], kn: [96, 110], an: [72, 130], kn2: [148, 108], an2: [148, 130],
        props: [{ t: 'angle', x: 156, y: 112, text: '≤25°' }],
        arrows: [{ pts: [112, 84, 136, 84] }]
      }
    ],
    'hip-deep-pigeon-avoid': [
      {
        label: '⚠️ 深度鸽子式前腿横折压膝',
        note: '扭矩转嫁拧伤半月板！',
        danger: true,
        head: [146, 80], sh: [136, 94], spineCtrl: [118, 104], el: [144, 112], ha: [150, 128],
        hip: [102, 118], kn: [130, 128], an: [112, 126],
        kn2: [64, 124], an2: [26, 128],
        props: [{ t: 'mat', x1: 16, x2: 196 }],
        warns: [{ x: 130, y: 124 }]
      },
      {
        label: '⚠️ 请改做仰卧4字/雨刮器',
        note: '零负重开髋更安全',
        danger: true,
        head: [154, 100], sh: [140, 108], spineCtrl: [120, 112], el: [154, 122], ha: [170, 128],
        hip: [102, 118], kn: [130, 128], an: [112, 126],
        kn2: [64, 124], an2: [26, 128],
        props: [{ t: 'mat', x1: 16, x2: 196 }],
        warns: [{ x: 130, y: 124 }]
      }
    ]
  };

  window.POSE_LIBRARY = POSES;

  // 渲染包含「连贯分步图」与「▶ 动态演示」切换控件的完整 HTML
  window.renderPoseSection = function renderPoseSection(exerciseId) {
    if (typeof exerciseId !== 'string' || !Object.prototype.hasOwnProperty.call(POSES, exerciseId)) {
      return '';
    }
    const frames = POSES[exerciseId];
    if (!frames || frames.length < 2) return '';
    const safeId = esc(exerciseId);

    return `
      <div class="pose-box" data-pose-id="${safeId}">
        <div class="pose-toolbar">
          <span class="pose-mode-hint">📐 连贯分步示意（矢量零耗内存）</span>
          <button type="button" class="pose-toggle-btn" data-pose-toggle="${safeId}">▶ 动态演示</button>
        </div>
        <div class="pose-frames-grid" data-pose-grid="${safeId}">
          ${frames
            .map(
              (fr) => `
              <div class="pose-frame-card">
                ${renderPoseSVG(fr)}
                <div class="pose-frame-label">${esc(fr.label)}</div>
              </div>`
            )
            .join('')}
        </div>
        <div class="pose-anim-stage hidden" data-pose-stage="${safeId}">
          <div class="pose-anim-canvas" data-pose-canvas="${safeId}"></div>
          <div class="pose-frame-label" data-pose-anim-label="${safeId}"></div>
        </div>
      </div>
    `;
  };

  // 管理动态演示动画循环（关闭详情页或切回分步图时自动释放）
  let activeRaf = null;

  window.stopPoseAnimation = function stopPoseAnimation() {
    if (activeRaf !== null) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
  };

  window.initPoseControls = function initPoseControls(containerEl, exerciseId) {
    window.stopPoseAnimation();
    if (typeof exerciseId !== 'string' || !Object.prototype.hasOwnProperty.call(POSES, exerciseId)) {
      return;
    }
    const frames = POSES[exerciseId];
    if (!frames || frames.length < 2) return;

    const escapedId = cssEscape(exerciseId);
    const btn = containerEl.querySelector(`[data-pose-toggle="${escapedId}"]`);
    const grid = containerEl.querySelector(`[data-pose-grid="${escapedId}"]`);
    const stage = containerEl.querySelector(`[data-pose-stage="${escapedId}"]`);
    const canvas = containerEl.querySelector(`[data-pose-canvas="${escapedId}"]`);
    const labelEl = containerEl.querySelector(`[data-pose-anim-label="${escapedId}"]`);
    if (!btn || !grid || !stage || !canvas) return;

    let playing = false;

    btn.addEventListener('click', () => {
      playing = !playing;
      if (!playing) {
        window.stopPoseAnimation();
        stage.classList.add('hidden');
        grid.classList.remove('hidden');
        btn.textContent = '▶ 动态演示';
        btn.classList.remove('is-playing');
        return;
      }

      grid.classList.add('hidden');
      stage.classList.remove('hidden');
      btn.textContent = '⏸ 切回分步图';
      btn.classList.add('is-playing');

      const startTime = performance.now();
      const cycleMs = 2600; // 2.6 秒柔和往返一个完整动作周期

      const tick = (now) => {
        if (!playing || !document.body.contains(canvas)) {
          window.stopPoseAnimation();
          return;
        }
        const phase = ((now - startTime) % cycleMs) / cycleMs;
        // 0 -> 0.5 去程，0.5 -> 1 回程，带两端短停顿（更贴近真实训练节奏）
        let raw = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
        // 在两端略作停留（0..0.12 停留起始，0.88..1 停留顶峰）
        let clamped = Math.max(0, Math.min(1, (raw - 0.12) / 0.76));
        // 平滑缓动 easeInOutSine
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * clamped);

        const pose = interpolatePose(frames[0], frames[1], eased);
        canvas.innerHTML = renderPoseSVG(pose);
        if (labelEl) {
          labelEl.textContent = eased < 0.5 ? frames[0].label : frames[1].label;
        }
        activeRaf = requestAnimationFrame(tick);
      };

      activeRaf = requestAnimationFrame(tick);
    });
  };
})();
