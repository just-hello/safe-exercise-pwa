// 动态前/后双视图人体肌群 SVG 解剖图组件（零外链、离线秒开）
window.renderAnatomySVG = function renderAnatomySVG(primaryMuscles = [], secondaryMuscles = []) {
  const pSet = new Set(primaryMuscles);
  const sSet = new Set(secondaryMuscles);

  const cls = (id) => {
    if (pSet.has(id)) return 'muscle-part is-primary';
    if (sSet.has(id)) return 'muscle-part is-secondary';
    return 'muscle-part';
  };

  return `
    <div class="anatomy-wrap">
      <div class="anatomy-views">
        <!-- 正面视图 -->
        <div class="anatomy-figure">
          <svg viewBox="0 0 180 340" class="anatomy-svg" aria-label="人体正面肌群图">
            <!-- 轮廓底色 -->
            <g class="body-silhouette">
              <circle cx="90" cy="28" r="16"/>
              <path d="M78 44 L102 44 L106 56 L74 56 Z"/>
              <!-- 躯干底 -->
              <path d="M56 58 Q90 50 124 58 L118 158 Q90 170 62 158 Z"/>
              <!-- 左臂底 -->
              <path d="M56 60 L36 105 L24 162 L35 166 L50 112 L62 84 Z"/>
              <!-- 右臂底 -->
              <path d="M124 60 L144 105 L156 162 L145 166 L130 112 L118 84 Z"/>
              <!-- 双腿底 -->
              <path d="M62 158 L56 244 L60 322 L76 322 L82 244 L88 168 Z"/>
              <path d="M118 158 L124 244 L120 322 L104 322 L98 244 L92 168 Z"/>
            </g>

            <!-- 胸大肌 -->
            <path class="${cls('chest')}" d="M61 68 Q75 63 88 70 L88 94 Q73 98 61 88 Z"/>
            <path class="${cls('chest')}" d="M119 68 Q105 63 92 70 L92 94 Q107 98 119 88 Z"/>

            <!-- 三角肌前/中束 -->
            <path class="${cls('front_delt')}" d="M50 62 Q58 56 64 66 L58 88 Q48 84 47 72 Z"/>
            <path class="${cls('front_delt')}" d="M130 62 Q122 56 116 66 L122 88 Q132 84 133 72 Z"/>

            <!-- 肱二头肌 -->
            <path class="${cls('biceps')}" d="M48 89 L57 90 L49 122 L39 118 Z"/>
            <path class="${cls('biceps')}" d="M132 89 L123 90 L131 122 L141 118 Z"/>

            <!-- 前臂 -->
            <path class="${cls('forearms')}" d="M38 122 L47 125 L36 162 L27 159 Z"/>
            <path class="${cls('forearms')}" d="M142 122 L133 125 L144 162 L153 159 Z"/>

            <!-- 前锯肌 -->
            <path class="${cls('serratus')}" d="M62 92 L70 96 L68 112 L61 107 Z"/>
            <path class="${cls('serratus')}" d="M118 92 L110 96 L112 112 L119 107 Z"/>

            <!-- 腹直肌 -->
            <rect class="${cls('abs')}" x="78" y="97" width="10" height="14" rx="3"/>
            <rect class="${cls('abs')}" x="92" y="97" width="10" height="14" rx="3"/>
            <rect class="${cls('abs')}" x="78" y="114" width="10" height="14" rx="3"/>
            <rect class="${cls('abs')}" x="92" y="114" width="10" height="14" rx="3"/>
            <rect class="${cls('abs')}" x="79" y="131" width="9" height="16" rx="3"/>
            <rect class="${cls('abs')}" x="92" y="131" width="9" height="16" rx="3"/>

            <!-- 腹横肌/深层核心（腰带示意） -->
            <path class="${cls('deep_core')}" d="M67 128 Q90 134 113 128 L111 146 Q90 152 69 146 Z" opacity="0.72"/>

            <!-- 腹斜肌 -->
            <path class="${cls('obliques')}" d="M63 108 L75 104 L76 144 L65 138 Z"/>
            <path class="${cls('obliques')}" d="M117 108 L105 104 L104 144 L115 138 Z"/>

            <!-- 屈髋肌 -->
            <path class="${cls('hip_flexors')}" d="M66 148 L84 156 L82 174 L64 168 Z"/>
            <path class="${cls('hip_flexors')}" d="M114 148 L96 156 L98 174 L116 168 Z"/>

            <!-- 大腿内收肌 -->
            <path class="${cls('adductors')}" d="M84 174 L88 176 L83 224 L76 218 Z"/>
            <path class="${cls('adductors')}" d="M96 174 L92 176 L97 224 L104 218 Z"/>

            <!-- 股四头肌 -->
            <path class="${cls('quads')}" d="M63 172 L81 176 L79 234 L62 232 Z"/>
            <path class="${cls('quads')}" d="M117 172 L99 176 L101 234 L118 232 Z"/>

            <!-- 股内侧斜肌 VMO（膝内上方水滴肌） -->
            <ellipse class="${cls('vmo')}" cx="77" cy="230" rx="5" ry="9" transform="rotate(-10 77 230)"/>
            <ellipse class="${cls('vmo')}" cx="103" cy="230" rx="5" ry="9" transform="rotate(10 103 230)"/>

            <!-- 膝关节护膝标记圈 -->
            <circle cx="70" cy="245" r="7" class="joint-ring"/>
            <circle cx="110" cy="245" r="7" class="joint-ring"/>

            <!-- 胫骨前肌 -->
            <path class="${cls('tibialis')}" d="M62 258 L74 258 L72 310 L62 308 Z"/>
            <path class="${cls('tibialis')}" d="M118 258 L106 258 L108 310 L118 308 Z"/>
          </svg>
          <span class="anatomy-caption">正面</span>
        </div>

        <!-- 背面视图 -->
        <div class="anatomy-figure">
          <svg viewBox="0 0 180 340" class="anatomy-svg" aria-label="人体背面肌群图">
            <g class="body-silhouette">
              <circle cx="90" cy="28" r="16"/>
              <path d="M78 44 L102 44 L106 56 L74 56 Z"/>
              <path d="M56 58 Q90 50 124 58 L118 158 Q90 170 62 158 Z"/>
              <path d="M56 60 L36 105 L24 162 L35 166 L50 112 L62 84 Z"/>
              <path d="M124 60 L144 105 L156 162 L145 166 L130 112 L118 84 Z"/>
              <path d="M62 158 L56 244 L60 322 L76 322 L82 244 L88 168 Z"/>
              <path d="M118 158 L124 244 L120 322 L104 322 L98 244 L92 168 Z"/>
            </g>

            <!-- 斜方肌 -->
            <path class="${cls('traps')}" d="M76 50 L104 50 L114 66 L90 92 L66 66 Z"/>

            <!-- 三角肌后束 -->
            <path class="${cls('rear_delt')}" d="M50 62 Q58 58 64 68 L58 88 Q48 84 47 72 Z"/>
            <path class="${cls('rear_delt')}" d="M130 62 Q122 58 116 68 L122 88 Q132 84 133 72 Z"/>

            <!-- 菱形肌 / 中背 -->
            <path class="${cls('rhomboids')}" d="M70 72 L88 76 L88 106 L72 102 Z"/>
            <path class="${cls('rhomboids')}" d="M110 72 L92 76 L92 106 L108 102 Z"/>

            <!-- 背阔肌 -->
            <path class="${cls('lats')}" d="M60 88 L73 94 L77 132 L66 132 Z"/>
            <path class="${cls('lats')}" d="M120 88 L107 94 L103 132 L114 132 Z"/>

            <!-- 肱三头肌 -->
            <path class="${cls('triceps')}" d="M48 89 L57 90 L49 122 L39 118 Z"/>
            <path class="${cls('triceps')}" d="M132 89 L123 90 L131 122 L141 118 Z"/>

            <!-- 竖脊肌 / 多裂肌 -->
            <rect class="${cls('erectors')}" x="79" y="108" width="9" height="40" rx="4"/>
            <rect class="${cls('erectors')}" x="92" y="108" width="9" height="40" rx="4"/>

            <!-- 臀中肌（臀外上侧） -->
            <path class="${cls('glute_med')}" d="M62 146 Q70 140 78 148 L74 162 L61 160 Z"/>
            <path class="${cls('glute_med')}" d="M118 146 Q110 140 102 148 L106 162 L119 160 Z"/>

            <!-- 臀大肌 -->
            <path class="${cls('glute_max')}" d="M64 156 Q78 152 88 160 L87 186 Q72 190 62 178 Z"/>
            <path class="${cls('glute_max')}" d="M116 156 Q102 152 92 160 L93 186 Q108 190 118 178 Z"/>

            <!-- 腘绳肌 -->
            <path class="${cls('hamstrings')}" d="M63 188 L85 190 L81 238 L62 236 Z"/>
            <path class="${cls('hamstrings')}" d="M117 188 L95 190 L99 238 L118 236 Z"/>

            <!-- 小腿肌群 -->
            <path class="${cls('calves')}" d="M60 254 Q70 250 78 256 L74 302 Q68 308 62 298 Z"/>
            <path class="${cls('calves')}" d="M120 254 Q110 250 102 256 L106 302 Q112 308 118 298 Z"/>
          </svg>
          <span class="anatomy-caption">背面</span>
        </div>
      </div>

      <div class="anatomy-legend">
        <span class="legend-item"><i class="dot primary"></i>主要发力肌群</span>
        <span class="legend-item"><i class="dot secondary"></i>协同稳定肌群</span>
      </div>
    </div>
  `;
};
