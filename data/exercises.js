// 护腰护膝健身动作数据库（稳定恢复期专用）
// 风险等级定义：
// 'rehab'   -> 🩺 康复推荐（有助于稳定关节/增强支撑肌群）
// 'safe'    -> 🟢 低风险友好（动作模式相对安全，适合常规训练）
// 'caution' -> 🟡 谨慎控制（必须严格控制角度、重量或姿势，否则易诱发不适）
// 'avoid'   -> 🔴 高风险避坑（对腰椎间盘或半月板压力极大，恢复期建议避开）

window.MUSCLE_LABELS = {
  chest: '胸大肌',
  front_delt: '三角肌前/中束',
  biceps: '肱二头肌',
  forearms: '前臂肌群',
  abs: '腹直肌',
  obliques: '腹斜肌',
  deep_core: '腹横肌/深层核心',
  serratus: '前锯肌',
  hip_flexors: '屈髋肌群',
  quads: '股四头肌',
  vmo: '股内侧斜肌',
  adductors: '大腿内收肌',
  tibialis: '胫骨前肌',
  traps: '斜方肌',
  rear_delt: '三角肌后束',
  rhomboids: '菱形肌/中背',
  lats: '背阔肌',
  triceps: '肱三头肌',
  erectors: '竖脊肌/多裂肌',
  glute_max: '臀大肌',
  glute_med: '臀中肌',
  hamstrings: '腘绳肌',
  calves: '小腿肌群'
};

window.RISK_META = {
  rehab: {
    label: '康复推荐',
    short: '康复',
    icon: '🩺',
    level: 0,
    desc: '针对性强化支撑肌群或减压，适合稳定恢复期常练'
  },
  safe: {
    label: '低风险友好',
    short: '友好',
    icon: '🟢',
    level: 1,
    desc: '力线友好、关节剪切力小，动作标准即可放心安排'
  },
  caution: {
    label: '谨慎控制',
    short: '谨慎',
    icon: '🟡',
    level: 2,
    desc: '存在一定代偿或角度风险，须轻重量、限幅度且全程无痛'
  },
  avoid: {
    label: '高风险避坑',
    short: '避坑',
    icon: '🔴',
    level: 3,
    desc: '高轴向压力、扭转或深屈膝挤压，建议直接换用安全替代动作'
  }
};

window.SAFETY_GUIDELINES = [
  {
    title: '0–3 分无痛原则',
    text: '训练时允许目标肌群酸胀，但腰部刺痛、膝盖内部挤压痛或卡顿必须为 0；轻微牵拉感不超过 3/10 且停止后迅速消退。'
  },
  {
    title: '立刻停练的红线信号',
    text: '出现臀部/腿部放射性疼痛或麻木、膝关节弹响伴疼痛或交锁、练完次日症状较前一天明显加重，需立即停止并咨询骨科/康复师。'
  },
  {
    title: '腰椎护航口诀',
    text: '宁可坐着靠垫拉，不弯着腰悬空提；所有动作先收紧核心（想象肚子轻绷准备接轻拳），严禁大重量弯腰与含胸扭转。'
  },
  {
    title: '半月板护航口诀',
    text: '稳定期居家练腿优先“小角度（≤45°–60°）、无冲击、无扭转”；严禁直接硬地跪膝（如跪姿俯卧撑），跪姿类康复动作务必垫厚软垫。'
  }
];

window.ROUTINE_TEMPLATES = [
  {
    id: 'tpl-gym-back',
    title: '健身房 · 护腰练背日',
    subtitle: '全程靠垫卸载或垂直减压，加入绳索面拉护肩稳背',
    duration: '约 45–55 分钟',
    badge: '🏋️ 健身房',
    exerciseIds: [
      'rehab-dead-bug',
      'back-assisted-pullup',
      'back-lat-pulldown-wide',
      'back-chest-supported-db-row',
      'back-chest-supported-machine-row',
      'back-cable-face-pull',
      'back-reverse-pec-deck'
    ]
  },
  {
    id: 'tpl-home-chest',
    title: '居家 · 无器械护腰护膝练胸',
    subtitle: '避开跪地压膝，强化胸肌与核心抗伸稳定',
    duration: '约 25–35 分钟',
    badge: '🏠 居家无器械',
    exerciseIds: [
      'chest-wall-scapular-pushup',
      'chest-incline-pushup',
      'chest-standard-pushup',
      'chest-wide-pushup',
      'chest-isometric-squeeze',
      'rehab-9090-breathing'
    ]
  },
  {
    id: 'tpl-home-legs',
    title: '居家 · 半月板友好练腿臀',
    subtitle: '零深蹲扭转，靠股四头肌与臀中肌保护膝关节',
    duration: '约 25–35 分钟',
    badge: '🏠 居家无器械',
    exerciseIds: [
      'rehab-quad-set-ankle-pump',
      'legs-slr',
      'legs-glute-bridge',
      'legs-mini-wall-sit',
      'legs-clamshell',
      'legs-side-lying-abduction',
      'legs-standing-calf-raise'
    ]
  },
  {
    id: 'tpl-daily-rehab',
    title: '每日 12 分钟 · 腰膝联合康复组合',
    subtitle: '麦吉尔核心稳定 + 半月板零剪切肌力维护',
    duration: '约 12–15 分钟',
    badge: '🩺 每日康复',
    exerciseIds: [
      'rehab-9090-breathing',
      'rehab-dead-bug',
      'rehab-mcgill-curl-up',
      'rehab-side-plank-modified',
      'legs-glute-bridge',
      'legs-slr',
      'legs-clamshell'
    ]
  },
  {
    id: 'tpl-band-iso',
    title: '居家 · 弹力带 + 等长零冲击强化',
    subtitle: '关节零摩擦抗阻，适合状态微紧或想精细强化时练',
    duration: '约 20–30 分钟',
    badge: '🪢 弹力带/等长',
    exerciseIds: [
      'back-band-pull-apart',
      'chest-band-press',
      'rehab-band-pallof-press',
      'legs-band-monster-walk',
      'legs-band-glute-bridge',
      'legs-iso-wall-hip-abduction',
      'legs-iso-hamstring-dig'
    ]
  },
  {
    id: 'tpl-hip-mobility',
    title: '居家 10 分钟 · 护腰护膝开髋放松',
    subtitle: '释放久坐髋部僵硬，从源头减少腰椎代偿与膝盖扭转',
    duration: '约 10–12 分钟',
    badge: '🦋 髋关节恢复',
    exerciseIds: [
      'rehab-9090-breathing',
      'hip-supine-windshield-wipers',
      'hip-supine-figure4',
      'hip-supine-strap-hamstring',
      'hip-standing-flexor-stretch',
      'hip-standing-cars'
    ]
  }
];

window.EXERCISES_DATA = [
  // =========================================================================
  // 一、🏋️ 健身房练背（小健身房常见器械 + 哑铃/杠铃）
  // =========================================================================
  {
    id: 'back-chest-supported-db-row',
    name: '胸托上斜哑铃划船',
    enName: 'Chest-Supported Dumbbell Row',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '哑铃',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['rhomboids', 'lats', 'rear_delt'],
    secondaryMuscles: ['traps', 'biceps', 'forearms'],
    summary: '小健身房护腰练背头号王牌：斜凳托住胸腹，几乎彻底卸载腰椎剪力。',
    lumbarNote: '俯卧在 30°–45° 上斜凳上，脊柱无需悬空对抗重力，腰椎间盘压力极低；注意不要为了拉起大重量而过度昂头挺腰离开靠垫。',
    meniscusNote: '双脚轻蹬地面或凳脚保持平衡即可，膝盖不承受轴向重压与扭转。',
    steps: [
      '将哑铃凳调至约 30°–45° 上斜角，俯卧其上，胸口贴紧凳面、下巴微收。',
      '双手各持一只哑铃自然下垂，肩胛骨放松下沉。',
      '呼气时手肘贴近身体两侧向髋部方向后拉，感受中下背夹紧，顶峰停顿 1 秒。',
      '吸气时缓慢控制下放还原，避免耸肩或借助惯性甩动。'
    ],
    breathing: '后拉发力呼气，缓慢下放吸气，腹部轻贴凳面保持核心稳定。',
    mistakes: [
      '拉起时胸部离开凳面猛烈挺腰借力（会重新挤压腰椎）。',
      '哑铃选太重导致耸肩，变成斜方肌上束代偿。',
      '起身拿放哑铃时直接弯腰拎取（请屈髋贴身或先放膝上再顺势放置）。'
    ],
    dosage: '3–4 组 × 10–12 次，节奏 2 秒拉起 / 1 秒停顿 / 3 秒下放',
    alternatives: [],
    tags: ['护腰王牌', '中背厚度', '小健身房必备']
  },
  {
    id: 'back-chest-supported-machine-row',
    name: '坐姿胸托器械划船',
    enName: 'Chest-Supported Machine Row',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '固定器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['rhomboids', 'lats'],
    secondaryMuscles: ['traps', 'rear_delt', 'biceps'],
    summary: '固定轨迹 + 胸垫支撑，拿取配重片无需弯腰，对腰突极其友好。',
    lumbarNote: '胸垫直接抵消向前的拉力，脊柱处于自然中立位；插销调重量比搬哑铃更护腰。',
    meniscusNote: '坐姿双脚平放脚踏板或地面，膝角保持舒适的 90° 左右，无挤压风险。',
    steps: [
      '调整座椅高度，使握把与下胸口齐平，胸口紧贴胸垫。',
      '双手握住对握或正握把手，双肩下沉远离耳朵。',
      '先启动肩胛骨后缩，再带动手肘向后拉至躯干旁，顶峰夹背 1 秒。',
      '缓慢有控制地放回，不让配重片“哐当”撞底。'
    ],
    breathing: '向后拉时呼气，还原时吸气，胸口始终紧贴靠垫。',
    mistakes: [
      '最后几下身体猛烈后仰，胸口脱离胸垫。',
      '拉得过快过猛导致肩前伸或圆肩。'
    ],
    dosage: '3–4 组 × 10–15 次，组间休息 60–90 秒',
    alternatives: [],
    tags: ['固定轨迹', '零弯腰负担', '新手友好']
  },
  {
    id: 'back-lat-pulldown-wide',
    name: '正手高位下拉',
    enName: 'Wide-Grip Lat Pulldown',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '高位下拉/绳索',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['rhomboids', 'biceps', 'rear_delt', 'deep_core'],
    summary: '练背阔肌宽度的经典动作，向上拉力反而对腰椎有轻度牵引减压感。',
    lumbarNote: '严禁为了拉大重量而大幅后仰反弓腰椎！保持躯干仅微倾 10°–15°、肋骨下沉收核心。',
    meniscusNote: '大腿卡在滚轴下方固定即可，膝关节呈约 90° 静止放松状态，无剪力。',
    steps: [
      '调整压腿海绵滚轴至贴合大腿上方，正手握杆略宽于肩（约 1.2–1.5 倍肩宽）。',
      '坐稳后脊柱中立微后倾 10° 左右，先沉肩启动肩胛骨下压。',
      '想象用手肘垂直向下插向地面，将横杆拉至锁骨至上胸高度。',
      '缓慢放回至双臂接近伸直，感受背阔肌充分拉伸。'
    ],
    breathing: '下拉至锁骨时呼气，缓慢放回时吸气。',
    mistakes: [
      '身体大幅后仰近 45° 借力（腰椎过伸，易诱发小关节与椎间盘不适）。',
      '拉至颈后（颈后下拉伤肩且易令颈胸椎过度前探，请只做颈前下拉）。',
      '耸肩只靠手臂硬拉，背部无发力感。'
    ],
    dosage: '4 组 × 10–12 次，中等可控重量',
    alternatives: [],
    tags: ['背部宽度', '脊柱轻减压', '小健身房标配']
  },
  {
    id: 'back-lat-pulldown-neutral',
    name: '窄距对握 / 反手高位下拉',
    enName: 'Neutral / Underhand Lat Pulldown',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '高位下拉/绳索',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['lats', 'biceps'],
    secondaryMuscles: ['rhomboids', 'forearms'],
    summary: '使用 V 把（对握）或反手与肩同宽下拉，肩关节更舒服，下背阔发力感强。',
    lumbarNote: '同样严禁过度后仰借力；坐姿站起时先将横杆轻放回顶再松手，切勿带着重量猛起身。',
    meniscusNote: '坐姿固定无膝关节承重压力。',
    steps: [
      '换装 V 形对握把手（或直杆反手与肩同宽握持）。',
      '沉肩挺胸，保持腰腹微收、脊柱中立。',
      '手肘贴近身体前侧向下后方拉动，拉至把手接近上胸口。',
      '顶峰停顿 1 秒后缓慢还原。'
    ],
    breathing: '下拉呼气，上放吸气。',
    mistakes: [
      '拉到底时含胸扣肩、把杆硬压到肚子位置。',
      '用全身前后晃动来甩动配重。'
    ],
    dosage: '3–4 组 × 10–12 次',
    alternatives: [],
    tags: ['肩关节友好', '背阔肌下部', '护腰推荐']
  },
  {
    id: 'back-assisted-pullup',
    name: '器械辅助引体向上',
    enName: 'Assisted Pull-Up',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '单杠/辅助架',
    lumbarRisk: 'rehab',
    meniscusRisk: 'caution',
    difficulty: '入门',
    primaryMuscles: ['lats', 'rhomboids'],
    secondaryMuscles: ['biceps', 'deep_core', 'forearms'],
    summary: '垂直悬吊对腰椎有温和减压作用；但若为“跪垫式”辅助机，半月板需留意！',
    lumbarNote: '悬吊拉力可温和释放椎间盘轴向压力，是非常好的护腰练背动作；注意全程收腹不大幅反弓腰。',
    meniscusNote: '关键细节：若健身房是【踩脚式】辅助架或【弹力带踩脚】则膝盖完全安全；若是【跪膝海绵垫式】，请垫厚毛巾且避免膝盖疼痛，或直接改做高位下拉。',
    steps: [
      '先调好足够大的辅助配重（越大越省力），确认双脚踩稳或膝垫舒适。',
      '双手握把略宽于肩，先下沉肩胛骨再屈肘将胸口拉向单杠。',
      '拉至下巴过杠或上胸靠近握把，停顿 1 秒。',
      '控制下放至双臂自然伸直，不要突然松肩甩下去。'
    ],
    breathing: '向上拉起呼气，控制下放吸气。',
    mistakes: [
      '膝盖在跪垫上有明显挤压痛还硬撑（应换高位下拉）。',
      '下放时腰部完全放松反弓晃荡。',
      '离开器械时先下辅助板导致配重猛弹（先缓慢站回踏板再松手）。'
    ],
    dosage: '3–4 组 × 8–12 次',
    alternatives: ['back-lat-pulldown-wide', 'back-lat-pulldown-neutral'],
    tags: ['脊柱减压', '注意跪垫护膝', '高效练背']
  },
  {
    id: 'back-reverse-pec-deck',
    name: '蝴蝶机反向飞鸟',
    enName: 'Reverse Pec Deck Fly',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '固定器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['rear_delt', 'rhomboids'],
    secondaryMuscles: ['traps'],
    summary: '面朝靠垫坐姿强化上背与肩后束，改善圆肩驼背，腰膝零负担。',
    lumbarNote: '胸腹紧贴靠垫，彻底固定躯干，对腰椎非常友好，还能改善久坐含胸姿势。',
    meniscusNote: '坐姿双脚自然着地，膝关节无压力。',
    steps: [
      '将蝴蝶机把手调至最内侧档位，面对靠垫坐下，调整座椅使握把与肩同高。',
      '胸口贴紧靠垫，双手对握或正握把手，手肘微屈锁定（不要完全僵直）。',
      '以肩后束和中背发力向两侧后展手臂，拉至与躯干平齐即可，不必过度向后掰。',
      '缓慢控制还原，保持肌肉张力。'
    ],
    breathing: '向后展开呼气，缓慢合拢吸气。',
    mistakes: [
      '重量太大导致耸肩、胸口离开靠垫猛挺腰。',
      '手臂向后甩得过远导致肩前侧拉扯不适。'
    ],
    dosage: '3–4 组 × 12–15 次，小重量重感受',
    alternatives: [],
    tags: ['改善圆肩', '腰膝双友好', '上背塑形']
  },
  {
    id: 'back-cable-face-pull',
    name: '龙门架绳索面拉',
    enName: 'Cable Face Pull',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '高位下拉/绳索',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['rear_delt', 'rhomboids', 'traps'],
    secondaryMuscles: ['deep_core', 'forearms'],
    summary: '上背与肩袖稳定神作！改善含胸圆肩，小健身房龙门架挂双头绳就能练。',
    lumbarNote: '采用【双脚前后错步稳站】或【坐姿长凳】面对龙门架，肋骨下沉收紧核心，严禁配重太重导致向后仰腰借力。',
    meniscusNote: '注意避开网上常见的“单膝跪地版面拉”（压迫半月板），改为双脚稳站微解锁或坐姿即可零膝压。',
    steps: [
      '将龙门架滑轮调至额头至上胸高度，安装双头绳索，双手大拇指朝向自己（外旋对握）抓握绳尾。',
      '退后两步拉直绳索，双脚前后错步站稳、膝盖微松、腹部轻收锁住腰椎中立。',
      '呼气时手肘抬高略低于肩，将绳结平稳拉向眉心/鼻梁方向，同时双手向两侧打开做肩外旋（摆出“双臂展二头”姿势）。',
      '顶峰挤压中上背与肩后束停顿 1–2 秒，吸气缓慢控制放回。'
    ],
    breathing: '后拉外旋时呼气，缓慢放回时吸气，躯干纹丝不动。',
    mistakes: [
      '贪大重量导致全身往后倒、猛烈反弓腰椎借力。',
      '手肘掉得比手腕还低，或者手腕向内翻导致没有肩外旋效果。',
      '单膝直接跪在健身房地板上做（伤半月板）。'
    ],
    dosage: '3–4 组 × 12–15 次，轻至中等重量重控制',
    alternatives: ['back-band-pull-apart', 'back-reverse-pec-deck'],
    tags: ['护肩稳背', '改善圆肩', '小健身房标配']
  },
  {
    id: 'back-band-pull-apart',
    name: '弹力带水平撕拉',
    enName: 'Band Pull-Apart',
    scene: 'both',
    bodyPart: 'back',
    equipment: '弹力带',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['rear_delt', 'rhomboids'],
    secondaryMuscles: ['traps', 'deep_core'],
    summary: '随时随地可练的上背与肩袖激活王牌，绳索面拉的最佳居家弹力带平替。',
    lumbarNote: '站姿或坐姿脊柱中立位完成，注意拉到最宽时不要顶胸反弓腰椎，保持肋骨微微下沉。',
    meniscusNote: '站姿微解锁膝盖或坐稳椅子上完成，半月板零负担。',
    steps: [
      '双手掌心朝上（更护肩）或掌心朝下，与肩同宽抓握弹力带，双臂向前平举与胸同高、手肘微屈锁定。',
      '沉肩远离耳朵，核心微收，呼气时用中上背发力将弹力带向两侧水平拉开直至轻触胸口。',
      '感受肩胛骨向中间平顺靠拢，顶峰停顿 1–2 秒。',
      '吸气缓慢对抗弹力回弹还原，切忌瞬间松手弹回。'
    ],
    breathing: '向两侧拉开呼气，缓慢收回吸气。',
    mistakes: [
      '拉开瞬间耸肩或大幅挺肚子反弓腰椎。',
      '手腕大幅度向后折弯。'
    ],
    dosage: '3–4 组 × 15–20 次（适合作为练背/练胸前热身或久坐放松）',
    alternatives: [],
    tags: ['弹力带', '居家练背', '面拉平替']
  },
  {
    id: 'back-band-seated-row',
    name: '椅子坐姿弹力带划船',
    enName: 'Seated Resistance Band Row',
    scene: 'home',
    bodyPart: 'back',
    equipment: '弹力带',
    lumbarRisk: 'caution',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['lats', 'rhomboids'],
    secondaryMuscles: ['rear_delt', 'biceps', 'deep_core'],
    summary: '居家练背实用主力：建议坐椅子而非席地长坐，防止腘绳肌紧拉弯腰椎。',
    lumbarNote: '传统坐地板直腿划船对腘绳肌偏紧的人极易诱发骨盆后倾弓腰！改为【坐稳固椅子、弹力带固定在前方门锚/稳固桌腿或双脚微屈踩带】，能轻松保持脊柱绝对中立。',
    meniscusNote: '双脚舒适着地或微屈 15°–20° 踩住弹力带，膝盖无屈伸挤压风险。',
    steps: [
      '将长弹力带中段稳固绕在前方与下胸齐平的门锚/坚固立柱上（或坐稳椅子双脚踩实带子并防滑脱）。',
      '坐直挺胸、肋骨下沉收核心，双手对握弹力带两端自然前伸。',
      '呼气时先沉肩后缩肩胛，再将手肘贴近躯干向髋部后拉，顶峰夹背停顿 1–2 秒。',
      '吸气缓慢放回，全程躯干保持竖直绝不前弓后仰。'
    ],
    breathing: '后拉夹背呼气，缓慢前放吸气。',
    mistakes: [
      '坐在地板上直腿硬拉导致下背拱成圆弧（请坐椅子！）。',
      '弹力带没绕牢脚底突然滑脱弹伤自己（务必绕脚心一周并穿鞋）。'
    ],
    dosage: '3–4 组 × 12–15 次',
    alternatives: ['back-band-pull-apart', 'back-iso-prone-yw'],
    tags: ['弹力带', '居家练背', '坐椅更护腰']
  },
  {
    id: 'back-iso-prone-yw',
    name: '俯卧垫腹等长 W/Y 字夹背',
    enName: 'Prone Isometric W/Y Hold',
    scene: 'home',
    bodyPart: 'back',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['rhomboids', 'traps', 'rear_delt'],
    secondaryMuscles: ['erectors', 'deep_core'],
    summary: '居家零器械等长练背：通过腹部垫薄枕防止塌腰，安全强化中下斜方肌。',
    lumbarNote: '关键护腰技巧：在【下腹与骨盆下方垫一个薄枕或折叠浴巾】，骨盆略微后倾收紧臀腹；只需轻抬双臂与肩胛，胸口无需拼命挺高离地，完全不会挤压腰椎小关节！',
    meniscusNote: '双腿平直放松铺在垫上，半月板零负担。',
    steps: [
      '俯卧瑜伽垫上，下腹垫一条折叠毛巾/薄枕，额头轻靠另一条卷起的毛巾保持颈椎中立。',
      '【W 字位】：屈肘贴近体侧呈 W 形、大拇指朝天花板；或【Y 字位】：双臂斜前伸呈 Y 形。',
      '微夹臀收腹，呼气时仅用中上背力量将双臂和肩胛骨轻抬离地几厘米并向脊柱中线夹紧。',
      '保持平稳呼吸等长定住 10–15 秒，缓慢放下休息 5 秒再重复。'
    ],
    breathing: '抬起夹背定住期间保持小幅均匀呼吸，切忌憋气。',
    mistakes: [
      '像“小燕飞”一样猛烈抬头挺胸翘脚（过度反弓压迫腰椎后部结构！）。',
      '耸肩靠近耳朵，上斜方肌发酸而中背没感觉。'
    ],
    dosage: '3–4 组 × 每次等长保持 10–15 秒（W 字与 Y 字可交替练）',
    alternatives: ['back-band-pull-apart'],
    tags: ['等长收缩', '居家练背', '腹垫薄枕防反弓']
  },
  {
    id: 'back-straight-arm-pulldown',
    name: '龙门架直臂绳索下压',
    enName: 'Straight-Arm Cable Pulldown',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '高位下拉/绳索',
    lumbarRisk: 'caution',
    meniscusRisk: 'safe',
    difficulty: '进阶',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['triceps', 'deep_core', 'serratus'],
    summary: '孤立刺激背阔肌的好动作，但站姿俯身需收紧核心防止塌腰。',
    lumbarNote: '站姿微俯身（约 15°–20°）时，如果核心松懈或配重太重，极易在手臂抬高时塌腰反弓。务必小重量、保持肋骨下沉。',
    meniscusNote: '双脚与肩同宽、膝盖仅微解锁（5°–10°），无屈伸与扭转压力。',
    steps: [
      '将龙门架滑轮调至最高位，安装直杆或长绳索。',
      '退后两步，双脚稳站、膝盖微松、髋部微后推 15°，核心绷紧锁住脊柱中立。',
      '手臂微屈固定角度，沉肩用背阔肌将横杆沿弧线压向大腿前侧。',
      '缓慢放回至双臂与耳旁微斜处，切忌放太高导致腰椎反弓。'
    ],
    breathing: '下压至大腿时呼气，控制上放时吸气。',
    mistakes: [
      '配重过重，每次下压都在弯腰含胸砸下去。',
      '手臂抬得太高带起肋骨外翻和腰椎反弓。'
    ],
    dosage: '3 组 × 12–15 次，轻至中等重量',
    alternatives: ['back-lat-pulldown-wide', 'back-chest-supported-db-row'],
    tags: ['背阔孤立', '注意核心防塌腰']
  },
  {
    id: 'back-one-arm-db-row',
    name: '单臂俯身哑铃支撑划船',
    enName: 'One-Arm Dumbbell Row (Supported)',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '哑铃',
    lumbarRisk: 'caution',
    meniscusRisk: 'caution',
    difficulty: '进阶',
    primaryMuscles: ['lats', 'rhomboids'],
    secondaryMuscles: ['rear_delt', 'biceps', 'obliques'],
    summary: '经典单边练背动作，但严禁跪凳压膝与脊柱扭转，建议改用“双脚站地手扶斜凳”版。',
    lumbarNote: '单边负重天然会产生抗旋转力矩。如果拉起时身体跟着转腰或弓背，对腰椎间盘剪切力很大；务必保持双肩与骨盆始终水平。',
    meniscusNote: '传统版要求一条腿跪在硬哑铃凳上，会压迫半月板/髌骨！请改为【双脚前后站稳地面，非持铃手支撑在调高的斜凳靠背上】。',
    steps: [
      '将哑铃凳调成约 45° 斜面，双脚稳站地面呈前后弓步（膝仅微屈），一手稳撑凳背。',
      '核心收紧、背部保持一条直线，另一手握哑铃自然垂落。',
      '呼气时手肘贴近躯干向髋部后上方拉起，全程胸口朝下不转体。',
      '吸气缓慢下放，换边重复。'
    ],
    breathing: '拉起呼气，下放吸气，严禁憋气扭腰。',
    mistakes: [
      '单膝直接跪在硬凳上压迫膝盖。',
      '为了拉起大重量而大幅扭转躯干、甩腰借力。'
    ],
    dosage: '3 组 × 每侧 10–12 次，宁轻勿重',
    alternatives: ['back-chest-supported-db-row', 'back-chest-supported-machine-row'],
    tags: ['单边平衡', '改站姿手扶更护膝']
  },
  {
    id: 'back-seated-cable-row',
    name: '坐姿绳索划船（无胸托）',
    enName: 'Seated Cable Row',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '高位下拉/绳索',
    lumbarRisk: 'caution',
    meniscusRisk: 'safe',
    difficulty: '进阶',
    primaryMuscles: ['rhomboids', 'lats'],
    secondaryMuscles: ['erectors', 'traps', 'biceps'],
    summary: '小健身房常见器械，因无胸托需要竖脊肌自撑，腰突稳定期须轻重量且严禁前弓后仰。',
    lumbarNote: '没有胸托保护，一旦配重偏重就容易向前含胸弓腰或向后猛仰，明显增加椎间盘压力。如感下背酸紧，请优先改做胸托器械/哑铃划船。',
    meniscusNote: '双脚踩踏板、膝盖微屈 15°–20° 不锁死即可，半月板基本无负担。',
    steps: [
      '坐稳后双脚踩实踏板，膝盖微屈，腰背挺直保持垂直中立位。',
      '起身拿握把时保持直背屈髋，坐定后再启动动作。',
      '躯干像雕像一样固定不动，肩胛后缩带动手肘向肚脐上方平拉。',
      '缓慢放回至双臂伸直，躯干严禁跟着往前弓。'
    ],
    breathing: '后拉呼气，前放吸气。',
    mistakes: [
      '拉的时候身体像划龙舟一样大幅度前后摆动。',
      '放回时含胸弓腰去追握把（极伤腰椎）。'
    ],
    dosage: '3 组 × 12 次，轻至中重量严格控姿',
    alternatives: ['back-chest-supported-machine-row', 'back-chest-supported-db-row'],
    tags: ['躯干必须锁死', '可被胸托划船替代']
  },
  {
    id: 'back-barbell-deadlift',
    name: '传统杠铃硬拉',
    enName: 'Conventional Barbell Deadlift',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '杠铃',
    lumbarRisk: 'avoid',
    meniscusRisk: 'caution',
    difficulty: '高危警示',
    primaryMuscles: ['erectors', 'glute_max', 'hamstrings'],
    secondaryMuscles: ['lats', 'traps', 'quads'],
    summary: '高风险避坑：大重量屈髋提拉对腰椎间盘施加极大剪切力与轴向压力。',
    lumbarNote: '虽然是力量之王，但在腰椎间盘突出病史下，哪怕动作偏差一点点（下背微圆、疲劳期代偿），椎间盘后缘剪切力都会骤增，极易诱发急性复发。',
    meniscusNote: '中等屈膝负重一般可控，但起身疲劳时易膝内扣。',
    steps: [
      '⚠️ 稳定恢复期常规健身不建议安排传统杠铃硬拉。',
      '若想练背：请改用【胸托哑铃划船】、【高位下拉】与【胸托器械划船】。',
      '若想练后链（臀部/腘绳肌）：请改用【双腿臀桥】或专业康复师指导下的轻负荷铰链训练。'
    ],
    breathing: '建议避开此动作，优先选择下方安全替代方案。',
    mistakes: [
      '觉得自己不痛了就盲目上杠铃硬拉试重量。',
      '最后几下疲劳弓背硬拉起身。'
    ],
    dosage: '恢复期建议跳过（选用下方替代动作）',
    alternatives: ['back-chest-supported-db-row', 'legs-glute-bridge', 'back-chest-supported-machine-row'],
    tags: ['腰突高危', '高剪切力', '建议替代']
  },
  {
    id: 'back-barbell-bent-over-row',
    name: '杠铃俯身划船',
    enName: 'Barbell Bent-Over Row',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '杠铃',
    lumbarRisk: 'avoid',
    meniscusRisk: 'caution',
    difficulty: '高危警示',
    primaryMuscles: ['lats', 'rhomboids', 'erectors'],
    secondaryMuscles: ['rear_delt', 'biceps', 'hamstrings'],
    summary: '高风险避坑：全程悬空俯身承重，背还没练到位，腰椎先扛不住。',
    lumbarNote: '躯干悬空前倾 45° 且手中持杠铃，对 L4/L5、L5/S1 产生持续的高杠杆力矩压力，且完全有“零腰压”的完美替代品（胸托划船），没必要冒这个险。',
    meniscusNote: '静态半屈膝承重时间较长，可能引起膝前微酸。',
    steps: [
      '⚠️ 强烈建议用【胸托上斜哑铃划船】或【坐姿胸托器械划船】100% 替代。',
      '胸托版本对背阔肌与中背的孤立刺激甚至更强，同时省去腰椎代偿风险。'
    ],
    breathing: '建议直接替换，无需硬做。',
    mistakes: [
      '迷信“自由重量杠铃更好”，忽视自身腰突的生物力学风险。'
    ],
    dosage: '建议直接替换为胸托划船',
    alternatives: ['back-chest-supported-db-row', 'back-chest-supported-machine-row'],
    tags: ['腰突高危', '有完美替代', '悬空屈髋']
  },
  {
    id: 'back-weighted-hyperextension',
    name: '罗马椅负重山羊挺身',
    enName: 'Weighted Back Extension',
    scene: 'gym',
    bodyPart: 'back',
    equipment: '固定器械',
    lumbarRisk: 'avoid',
    meniscusRisk: 'safe',
    difficulty: '高危警示',
    primaryMuscles: ['erectors', 'glute_max'],
    secondaryMuscles: ['hamstrings'],
    summary: '高风险避坑：反复屈曲加负重过伸，易挤压椎间盘与腰椎小关节。',
    lumbarNote: '很多人误以为山羊挺身“练腰就是护腰”，但负重状态下反复卷腰下放+过度反弓起身，是腰突患者常见的复发诱因。练后链核心请改用臀桥、鸟狗式、死虫式。',
    meniscusNote: '腿部伸直固定，膝盖注意不要过度向后锁死超伸。',
    steps: [
      '⚠️ 稳定恢复期避免在罗马椅上抱片做大幅度屈伸。',
      '想强化腰背抗疲劳与稳定能力，请改做【死虫式】、【改良侧桥】与【双腿臀桥】。'
    ],
    breathing: '建议替换为脊柱中立位等长核心训练。',
    mistakes: [
      '误把“练竖脊肌动态屈伸”当成腰突康复动作。',
      '起身时把腰反弓超过水平线。'
    ],
    dosage: '建议跳过，改做核心等长稳定动作',
    alternatives: ['legs-glute-bridge', 'rehab-dead-bug', 'rehab-bird-dog'],
    tags: ['常见误区', '腰突高危', '防过度反弓']
  },

  // =========================================================================
  // 二、🏠 居家练胸（无器械徒手）
  // =========================================================================
  {
    id: 'chest-wall-scapular-pushup',
    name: '靠墙俯卧撑 / 肩胛前引',
    enName: 'Wall / Scapular Push-Up',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['chest', 'serratus'],
    secondaryMuscles: ['front_delt', 'triceps', 'deep_core'],
    summary: '居家练胸最佳热身与低负荷入门动作，对腰椎与半月板几乎零压力。',
    lumbarNote: '站姿倾角小，腹部轻松收紧即可锁住骨盆不塌腰。',
    meniscusNote: '双脚站地微距墙面，膝盖自然伸直微解锁，无屈曲挤压。',
    steps: [
      '面对稳固墙面站立一臂远，双手略宽于肩按在胸口高度墙面。',
      '全身成一条直线，收紧臀部与腹部。',
      '吸气屈肘（大臂与躯干呈约 45° 夹角，不外展成 T 字），胸口贴近墙面。',
      '呼气推离墙面，顶点可顺势轻微向前推肩胛骨激活前锯肌。'
    ],
    breathing: '靠近墙面吸气，推离墙面呼气。',
    mistakes: [
      '推起时手肘外展超过 75°（容易挤肩）。',
      '臀部向后撅起或腰部向前塌陷。'
    ],
    dosage: '2–3 组 × 15–20 次（适合作为居家练胸热身）',
    alternatives: [],
    tags: ['居家热身', '腰膝双友好', '激活前锯肌']
  },
  {
    id: 'chest-incline-pushup',
    name: '上斜俯卧撑（手撑稳固桌/沙发）',
    enName: 'Incline Push-Up',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['triceps', 'front_delt', 'deep_core'],
    summary: '居家练胸最推荐的主力安全动作！比跪姿俯卧撑护膝，比地面俯卧撑护腰。',
    lumbarNote: '双手垫高降低了核心抗伸压力，更容易全程保持骨盆中立、不塌腰；支撑物越低难度越高，可循序渐进。',
    meniscusNote: '双脚前脚掌撑地、膝盖不跪地也不弯曲，彻底避开跪姿压迫半月板的问题！',
    steps: [
      '找一张稳固不滑动的餐桌、书桌或矮柜边缘（高度约齐腰或齐膝）。',
      '双手略宽于肩撑稳边缘，双脚后撤，头、背、臀、脚跟连成一条直线。',
      '先收腹夹臀，吸气屈肘（手肘朝斜后方约 45°）缓慢下放至下胸贴近台面。',
      '呼气胸肌发力推起还原，全程腰部不松垮。'
    ],
    breathing: '下放吸气，推起呼气，全程保持腹内压。',
    mistakes: [
      '支撑物会滑动（务必靠墙放稳）。',
      '肚子先掉下去触碰台面（核心失守塌腰）。'
    ],
    dosage: '4 组 × 12–15 次，觉得轻松就换更矮的稳固支撑面',
    alternatives: [],
    tags: ['居家练胸王牌', '替代跪姿护膝', '不塌腰']
  },
  {
    id: 'chest-standard-pushup',
    name: '标准地面俯卧撑',
    enName: 'Standard Push-Up',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'safe',
    difficulty: '进阶',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['triceps', 'front_delt', 'abs', 'deep_core'],
    summary: '居家练胸经典主力，前提是核心能全程绷直绝不塌腰，力竭前 2 次即止。',
    lumbarNote: '标准俯卧撑本质也是“动态平板支撑”：一旦腹肌疲劳开始塌腰（腰椎过伸），就会挤压腰椎后部结构。做不动时请切回上斜俯卧撑，切勿塌腰硬撑！',
    meniscusNote: '脚尖撑地、膝关节自然伸直，对半月板友好；起身时先屈髋退手或单手扶物起，不要猛然深蹲起身。',
    steps: [
      '双手撑地略宽于肩，手指微张抓地，双脚并拢或与髋同宽脚尖撑地。',
      '主动夹臀收腹（骨盆微微后倾锁死腰椎），头颈中立看双手前方地面。',
      '吸气控制 2–3 秒屈肘下放，大臂与躯干呈约 45°，胸口离地一拳处停顿。',
      '呼气发力推起，保持肩、髋、踝同步上升，严禁胸先起腰留在下面。'
    ],
    breathing: '下放吸气，推起呼气，严禁全程憋死气。',
    mistakes: [
      '做最后几下时腰部塌成香蕉状（立刻停止本组！）。',
      '手肘张成 90° T 字形导致肩峰撞击。',
      '只做上半程小幅度点头，胸肌刺激不足。'
    ],
    dosage: '3–4 组 × 8–12 次（留 2 次余力，宁可少做绝不塌腰）',
    alternatives: ['chest-incline-pushup'],
    tags: ['核心防塌腰', '留余力原则', '居家主力']
  },
  {
    id: 'chest-wide-pushup',
    name: '宽距俯卧撑（可选上斜版）',
    enName: 'Wide-Grip Push-Up',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'safe',
    difficulty: '进阶',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delt', 'triceps', 'deep_core'],
    summary: '加宽手距减少肱三头肌分担，放大胸大肌外侧拉伸与刺激。',
    lumbarNote: '与标准俯卧撑一致，核心松懈易塌腰；如果地面做容易塌腰，放到稳固桌/床沿做“上斜宽距”同样效果很好。',
    meniscusNote: '脚尖支撑无膝关节挤压压力。',
    steps: [
      '双手距离设为约 1.5 倍肩宽（切勿过宽以免扯肩），手掌略微向外旋转 15°。',
      '收紧核心与臀部，躯干笔直。',
      '吸气缓慢下放至胸口贴近地面或台面，感受胸大肌外侧拉伸。',
      '呼气想象双手向中间“夹紧地面”同时推起。'
    ],
    breathing: '下放吸气，推起呼气。',
    mistakes: [
      '手撑太宽超过肩宽 2 倍，导致肩前侧刺痛。',
      '下放过快砸底借反弹起身。'
    ],
    dosage: '3 组 × 10–12 次',
    alternatives: ['chest-incline-pushup'],
    tags: ['胸肌外沿', '可改上斜降压']
  },
  {
    id: 'chest-diamond-incline-pushup',
    name: '上斜窄距 / 钻石俯卧撑',
    enName: 'Incline Close-Grip Push-Up',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '进阶',
    primaryMuscles: ['chest', 'triceps'],
    secondaryMuscles: ['front_delt', 'deep_core'],
    summary: '重点刺激胸肌中缝与肱三头肌；采用上斜版更护腰也更护手腕。',
    lumbarNote: '上斜角度大幅减轻腰椎抗伸负担，轻松保持脊柱中立。',
    meniscusNote: '站姿撑台面，膝关节无屈曲负重。',
    steps: [
      '双手在稳固台面（或熟练后在地面）靠近，拇指与食指靠近呈窄距或三角形。',
      '核心收紧成直线，吸气屈肘贴近体侧下放，让胸口中心靠近双手。',
      '呼气发力推起，顶峰主动挤压胸肌中缝 1 秒。'
    ],
    breathing: '下放吸气，推起呼气。',
    mistakes: [
      '手腕过度背伸引起腕痛（可把双手稍微错开 10 厘米，不必死抠完美菱形）。',
      '腰部塌陷或撅屁股。'
    ],
    dosage: '3 组 × 10–12 次',
    alternatives: ['chest-incline-pushup'],
    tags: ['胸肌中缝', '兼练三头', '上斜更安全']
  },
  {
    id: 'chest-isometric-squeeze',
    name: '站姿 / 仰卧等长合掌夹胸',
    enName: 'Isometric Chest Squeeze',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delt', 'triceps'],
    summary: '零器械也能打出超强泵感！仰卧或站姿双掌对推，完全不伤腰膝。',
    lumbarNote: '站姿中立或仰卧屈膝位完成，脊柱零剪力，适合作为俯卧撑后的安全收尾泵感训练。',
    meniscusNote: '膝关节完全不承重，半月板绝对友好。',
    steps: [
      '站直（或仰卧瑜伽垫上），双手在胸口正前方合十（也可夹一本厚书或抱枕）。',
      '沉肩挺胸，呼气时双掌用力向中间持续对压，同时可将双手向前缓慢推出再收回。',
      '全程保持胸肌强烈挤压感，每次持续 10–15 秒或配合推伸做 15 次。'
    ],
    breathing: '保持平稳深呼吸，切忌憋气涨红脸。',
    mistakes: [
      '耸肩发力，脖子紧绷而胸肌没感觉。',
      '用力过猛导致憋气血压升高。'
    ],
    dosage: '3 组 × 持续夹压 15–20 秒（或前推 12–15 次）',
    alternatives: [],
    tags: ['等长收缩', '收尾泵感', '零关节负担', '随时可练']
  },
  {
    id: 'chest-band-press',
    name: '弹力带绕背推胸 / 夹胸',
    enName: 'Resistance Band Chest Press / Fly',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '弹力带',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['triceps', 'front_delt', 'deep_core'],
    summary: '居家练胸极佳补充：站姿绕背后推胸，彻底免除俯卧撑的塌腰与手腕压力。',
    lumbarNote: '建议采用【双脚前后错步站稳】或【后背轻靠墙面站姿】，收腹锁住肋骨，推出时腰部绝不向前顶挺。',
    meniscusNote: '站姿膝盖微解锁不屈蹲，半月板零压力。',
    steps: [
      '将弹力带绕过上背部（肩胛骨下方），双手从腋下穿出握紧弹力带两端，双脚前后错步站稳。',
      '沉肩挺胸收核心，大臂与躯干呈约 45° 夹角。',
      '呼气时胸肌发力将双手向前平推并略向中线靠拢（类似哑铃卧推轨迹），顶峰挤压胸肌停顿 1 秒。',
      '吸气缓慢控制收回至手肘略低于肩平面即可。'
    ],
    breathing: '向前推出呼气，缓慢收回吸气。',
    mistakes: [
      '弹力带滑到脖子后方拉扯颈椎（确保卡在肩胛骨下方与腋下线）。',
      '推出时挺肚子反弓腰椎或过度耸肩。'
    ],
    dosage: '3–4 组 × 12–15 次（最后几下顶峰停顿 2 秒泵感极佳）',
    alternatives: ['chest-incline-pushup'],
    tags: ['弹力带', '居家练胸', '零塌腰风险']
  },
  {
    id: 'chest-iso-doorframe-push',
    name: '门框等长胸肌推压',
    enName: 'Isometric Doorframe Chest Press',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delt', 'triceps', 'deep_core'],
    summary: '零器械高张力等长练胸：利用家里门框对抗推压，能输出极大胸肌张力且零腰膝风险。',
    lumbarNote: '双脚前后微错步站稳、保持脊柱竖直中立，发力方向向前内侧，腰椎无弯折无压迫。',
    meniscusNote: '自然站立位，半月板完全无负重。',
    steps: [
      '站在稳固门框中央，双脚前后错步站稳，双臂屈肘约 90°（略低于肩高），手掌与前臂贴在两侧门框后缘。',
      '沉肩挺胸收核心，想象用胸肌把两侧门框向正前方和中间挤压推倒。',
      '逐渐加力至约 70%–80% 最大发力，保持平稳呼吸持续等长发力 8–12 秒。',
      '缓慢撤力放松 15–20 秒后进行下一次。'
    ],
    breathing: '持续发力期间务必保持小幅顺畅呼吸，切勿憋气。',
    mistakes: [
      '手肘举得高于肩膀导致肩前侧挤痛（手肘保持略低于肩）。',
      '发力太猛时脖子紧绷、憋气脸红。'
    ],
    dosage: '3–4 组 × 持续推压 8–12 秒（可作为俯卧撑后力竭收尾）',
    alternatives: ['chest-isometric-squeeze'],
    tags: ['等长收缩', '居家练胸', '高张力零伤']
  },
  {
    id: 'chest-knee-pushup',
    name: '跪姿俯卧撑',
    enName: 'Knee Push-Up',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'avoid',
    difficulty: '高危警示',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['triceps', 'front_delt'],
    summary: '半月板避坑提醒：新手常用来降难度，但直接跪地压迫髌骨与半月板极不友好！',
    lumbarNote: '对腰椎压力确实较小，但不是唯一降难度的方法。',
    meniscusNote: '半月板损伤人群直接屈膝跪地承重，会使膝关节处于屈曲加压状态，容易诱发膝前痛、关节腔渗液或半月板挤压不适。请直接改用【上斜俯卧撑】！',
    steps: [
      '⚠️ 居家练胸想降低俯卧撑难度，不要跪地！',
      '请改为手撑稳固桌面/窗台/沙发背做【上斜俯卧撑】，既护腰又完全不压膝盖，而且核心发力模式更接近标准俯卧撑。'
    ],
    breathing: '建议直接用上斜俯卧撑替代。',
    mistakes: [
      '以为“跪姿最简单安全”而忽略了膝盖与半月板承压。'
    ],
    dosage: '建议改用上斜俯卧撑',
    alternatives: ['chest-incline-pushup', 'chest-wall-scapular-pushup'],
    tags: ['半月板避坑', '用上斜完美替代']
  },
  {
    id: 'chest-decline-pushup',
    name: '下斜俯卧撑（脚垫高）',
    enName: 'Decline Push-Up',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'safe',
    difficulty: '进阶',
    primaryMuscles: ['chest', 'front_delt'],
    secondaryMuscles: ['triceps', 'abs', 'deep_core'],
    summary: '侧重上胸，但脚垫高后腰椎塌陷风险大幅上升，须具备较强核心才能尝试。',
    lumbarNote: '重心前移且重力把腰部往下拽，腰突患者若腹横肌不够强极易塌腰反弓。务必垫低矮物体（15–20cm 以内）且严格收腹夹臀。',
    meniscusNote: '脚背/脚尖搭在凳面，膝盖保持伸直无压力。',
    steps: [
      '先确保标准俯卧撑能全程直腰轻松做 15 次以上再考虑此动作。',
      '双脚搭在较低矮稳固垫物（如 15cm 踏板），双手撑地略宽于肩。',
      '极力收紧腹部与臀部锁死骨盆，控制下放至上胸近地再推起。'
    ],
    breathing: '下放吸气，推起呼气。',
    mistakes: [
      '脚垫得太高（如高沙发），直接把腰拉塌。',
      '核心力竭后硬凑次数。'
    ],
    dosage: '核心达标后再做：3 组 × 8–10 次',
    alternatives: ['chest-standard-pushup', 'chest-incline-pushup'],
    tags: ['上胸刺激', '高核心门槛']
  },
  {
    id: 'chest-plyo-clap-pushup',
    name: '击掌 / 爆发力推起俯卧撑',
    enName: 'Plyometric Clap Push-Up',
    scene: 'home',
    bodyPart: 'chest',
    equipment: '无器械',
    lumbarRisk: 'avoid',
    meniscusRisk: 'caution',
    difficulty: '高危警示',
    primaryMuscles: ['chest', 'triceps'],
    secondaryMuscles: ['front_delt', 'abs'],
    summary: '高风险避坑：落地瞬间冲击极易让腰椎剧烈下沉反弓。',
    lumbarNote: '爆发腾空落地瞬间产生剧烈冲击波，核心稍有延迟就会导致腰椎猛烈剪切塌陷，恢复期完全没必要做。',
    meniscusNote: '落地缓冲波及下肢链条，非必要冲击。',
    steps: [
      '⚠️ 居家徒手增加胸肌刺激，应采用【放慢离心下放 3–4 秒】或【底端停顿 2 秒】的方法，安全又高效。'
    ],
    breathing: '建议避开爆发冲击类动作。',
    mistakes: [
      '用爆发跳跃来追求高难度，忽视落地对腰椎的瞬时冲击。'
    ],
    dosage: '建议跳过，改用慢速离心控制俯卧撑',
    alternatives: ['chest-standard-pushup', 'chest-incline-pushup'],
    tags: ['冲击风险', '腰突避坑']
  },

  // =========================================================================
  // 三、🏠 居家练腿臀（无器械 + 半月板与腰椎保护）
  // =========================================================================
  {
    id: 'legs-slr',
    name: '仰卧直腿抬高',
    enName: 'Straight Leg Raise (SLR)',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['quads', 'vmo', 'hip_flexors'],
    secondaryMuscles: ['deep_core'],
    summary: '半月板康复黄金动作：膝关节零屈伸、零挤压，精准强化股四头肌护膝！',
    lumbarNote: '核心要点：对侧腿务必【屈膝脚踩地】，把腰椎稳稳压在地面上，严禁双腿同时伸直抬起以免腰部反弓。',
    meniscusNote: '膝关节全程伸直锁定，半月板完全不受屈曲剪切力，是稳定期强健大腿前侧最安全的动作之一。',
    steps: [
      '仰卧在瑜伽垫上，左腿屈膝脚掌踩实地面（保护下背贴地），右腿完全伸直。',
      '先用力绷紧右大腿前侧并勾起脚尖，感受膝盖上方肌肉发硬。',
      '保持右腿笔直缓慢抬起至与左大腿平行（约 45°），顶峰停顿 2 秒。',
      '缓慢控制放回地面（3 秒），放松 1 秒后再重复；做完换边。'
    ],
    breathing: '抬腿时轻呼气收腹，下放时吸气，下背始终贴垫不留大空隙。',
    mistakes: [
      '对侧腿也伸直导致抬腿时腰部拱起悬空。',
      '抬得太高（超过 60° 没意义，反而借髋和压腰）或甩腿借惯性。',
      '膝盖没绷直、软绵绵地晃上去。'
    ],
    dosage: '3–4 组 × 每侧 12–15 次，顶峰停顿 2 秒',
    alternatives: [],
    tags: ['半月板黄金康复', '零膝剪切', '单腿护腰']
  },
  {
    id: 'legs-glute-bridge',
    name: '双腿臀桥',
    enName: 'Glute Bridge',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['glute_max', 'hamstrings'],
    secondaryMuscles: ['deep_core', 'erectors'],
    summary: '腰突 + 半月板双康复王牌！强健臀腿后链，分担腰椎与膝关节双重负担。',
    lumbarNote: '通过强化臀大肌纠正久坐“臀肌失忆”，让日常弯腰起身由臀部而非腰椎发力；注意抬到【肩-髋-膝一条直线】即可，绝不顶腰过伸！',
    meniscusNote: '仰卧减重状态，膝盖承受的压力远低于站姿深蹲；调整双脚前后距离至膝盖完全无挤压感的位置（通常小腿接近垂直地面）。',
    steps: [
      '仰卧屈膝，双脚与髋同宽平踩地面，脚跟距臀部约一脚半，双手放体侧。',
      '先微收核心，呼气时脚跟下踩，用臀部发力将骨盆平稳顶起。',
      '升至肩、髋、膝连成一条直线即可，用力夹紧臀部停顿 2 秒。',
      '吸气缓慢逐节控制落回垫面。'
    ],
    breathing: '顶起夹臀呼气，缓慢下落吸气。',
    mistakes: [
      '拼命把肚子顶得过高，导致腰椎过度反弓、下背发酸。',
      '双脚放得离屁股太近（过度屈膝挤压半月板）或太远（变成腘绳肌抽筋）。',
      '膝盖向内夹扣（保持双膝始终朝向第二脚趾方向）。'
    ],
    dosage: '3–4 组 × 12–15 次，顶峰夹臀停 2 秒',
    alternatives: [],
    tags: ['腰膝双康复', '居家腿臀主力', '臀肌激活']
  },
  {
    id: 'legs-mini-wall-sit',
    name: '浅角度靠墙静蹲（30°–45°）',
    enName: 'Mini Wall Sit (30°–45°)',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['quads', 'vmo'],
    secondaryMuscles: ['glute_max', 'deep_core'],
    summary: '半月板稳定期强化大腿前侧的经典等长训练，核心秘密是“宁浅勿深”。',
    lumbarNote: '整个后背与腰部平整贴靠墙面，脊柱被完全承托，腰椎压力非常低。',
    meniscusNote: '半月板损伤【严禁蹲到 90°】！把屈膝角度控制在无痛的 30°–45° 浅角度，就能高效刺激股四头肌尤其是股内侧斜肌，同时把半月板挤压降至最低。',
    steps: [
      '背靠光滑稳固墙面，双脚与肩同宽向前迈出约 1–1.5 脚掌距离，脚尖微外展 10°。',
      '后背贴墙缓慢向下滑，至膝盖弯曲约 30°–45°（大腿远高于水平面，且膝盖完全无痛）。',
      '确保膝盖对准脚尖不内扣、不过度超过脚尖，重心均匀压在脚后跟与全脚掌。',
      '保持均匀呼吸静蹲 20–40 秒，起身时双手撑墙或大腿缓缓推直。'
    ],
    breathing: '全程自然平缓呼吸，切勿憋气。',
    mistakes: [
      '听信网传去蹲 90° 标准静蹲（对半月板后角压力骤增！）。',
      '膝盖内扣或疼痛出现还死扛计时。',
      '双脚离墙太近导致膝盖剧烈前顶。'
    ],
    dosage: '3–4 组 × 20–45 秒（以大腿前侧酸胀、膝盖 0 痛为准）',
    alternatives: ['legs-slr'],
    tags: ['等长收缩', '限30-45度', '靠墙护腰', '稳膝王牌']
  },
  {
    id: 'legs-clamshell',
    name: '侧卧贝壳式',
    enName: 'Clamshell',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['glute_med'],
    secondaryMuscles: ['glute_max', 'deep_core'],
    summary: '精准强化臀中肌，防止走路上下楼膝盖内扣，从根源减轻半月板剪力。',
    lumbarNote: '侧卧脊柱中立，注意打开上方膝盖时骨盆绝不向后翻倒扭腰（可背靠墙做防翻身）。',
    meniscusNote: '膝盖无需过度深屈（保持舒服的 45°–60° 微屈即可），无负重零挤压；下侧膝盖若觉得硬请垫厚软垫。',
    steps: [
      '侧卧在瑜伽垫上，头枕下侧手臂，双髋微屈约 45°，双膝自然舒适弯曲并拢，双脚脚跟相贴。',
      '上方手轻扶骨盆侧上方，提醒自己骨盆像钉在墙上一样不动。',
      '呼气时双脚保持贴合，臀部外侧发力将上方膝盖像贝壳一样缓缓打开。',
      '顶峰停顿 2 秒，吸气缓慢合拢。'
    ],
    breathing: '打开呼气，合拢吸气。',
    mistakes: [
      '为了把膝盖张得很开，整个腰和骨盆往后翻倒（练不到臀还扭腰）。',
      '动作太快甩腿。'
    ],
    dosage: '3 组 × 每侧 15–20 次，重点找屁股外上侧酸胀感',
    alternatives: [],
    tags: ['稳膝必练', '矫正膝内扣', '臀中肌']
  },
  {
    id: 'legs-side-lying-abduction',
    name: '侧卧直腿外展',
    enName: 'Side-Lying Hip Abduction',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['glute_med'],
    secondaryMuscles: ['deep_core'],
    summary: '比贝壳式更进一步强化臀中肌，全程直腿零膝屈曲。',
    lumbarNote: '下方腿微屈稳住身体，侧抬腿高度只需 30°–40°，抬太高会挤压缩短腰侧肌群。',
    meniscusNote: '上方工作腿全程伸直，膝关节零弯曲负荷。',
    steps: [
      '侧卧垫上，下方腿微屈稳定躯干，上方腿伸直并与躯干略微偏后 5°–10°。',
      '上方脚尖保持朝向正前方（不要脚尖朝天花板外旋），收紧核心。',
      '呼气时用臀部外侧力量将上方直腿平稳抬高约 30°–40°，停顿 1 秒。',
      '吸气缓慢控制下放至微悬空再重复。'
    ],
    breathing: '上抬呼气，下放吸气。',
    mistakes: [
      '脚尖向上翻（变成屈髋肌代偿而非臀中肌）。',
      '抬得过高导致腰部侧弯塌陷。'
    ],
    dosage: '3 组 × 每侧 12–15 次',
    alternatives: [],
    tags: ['直腿无屈膝', '臀中肌强化', '骨盆稳定']
  },
  {
    id: 'legs-standing-calf-raise',
    name: '扶墙站姿提踵',
    enName: 'Standing Calf Raise (Supported)',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['calves'],
    secondaryMuscles: ['tibialis'],
    summary: '强化小腿与踝关节缓冲能力，帮膝盖分担日常走路冲击，腰膝均安全。',
    lumbarNote: '扶墙站直保持脊柱中立，无腰椎负担。',
    meniscusNote: '膝盖保持极轻微解锁（不死锁超伸），平稳提脚跟，对半月板友好。',
    steps: [
      '面对墙面站立，双手轻扶墙面保持平衡，双脚与髋同宽平放地面。',
      '核心微收，呼气时缓慢踮起脚尖至最高点，感受小腿后侧紧绷，停顿 1–2 秒。',
      '吸气控制 2–3 秒缓慢落回地面，切忌自由落体砸脚跟。'
    ],
    breathing: '踮脚呼气，下落吸气。',
    mistakes: [
      '下落太快重重砸地产生反作用冲击。',
      '踮起时脚踝向外翻（应让大脚趾与二脚趾球均匀发力）。'
    ],
    dosage: '3 组 × 15–20 次',
    alternatives: [],
    tags: ['踝膝缓冲', '腰膝双友好', '居家易做']
  },
  {
    id: 'legs-band-monster-walk',
    name: '弹力带微屈膝横向螃蟹步',
    enName: 'Banded Lateral Walk (Mini-Bend)',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '弹力带',
    lumbarRisk: 'safe',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['glute_med'],
    secondaryMuscles: ['glute_max', 'quads', 'deep_core'],
    summary: '半月板稳定期顶级臀中肌动态护膝训练，关键是“仅微屈膝、绝不深蹲”。',
    lumbarNote: '上身保持微前倾不超过 10°、脊柱挺直收腹，横向迈步时上半身像水平滑轨一样不左右摇晃甩腰。',
    meniscusNote: '半月板损伤人群【只需微屈膝 15°–25°】，双脚脚尖始终朝正前方、膝盖绝不向内扣；若脚踝套带阻力太大导致膝盖不适，请把弹力带往上移到膝盖上方大腿处！',
    steps: [
      '将迷你弹力圈套在膝盖上方约 5 厘米处（进阶可套在脚踝上方），双脚与肩同宽站立让弹力带保持微张力。',
      '髋部微微后推、膝盖仅轻度弯曲约 15°–25°（绝对不要蹲低），脚尖全程朝正前方。',
      '臀部外侧发力，右脚向右侧横跨一小步（约 20–30 厘米），左脚有控制地跟进半步（切忌双脚完全并拢卸掉张力）。',
      '向右走 8–10 步后，再平稳向左走回 8–10 步为 1 组。'
    ],
    breathing: '平稳自然呼吸，配合步频匀速发力。',
    mistakes: [
      '蹲得太低（超过 45°–60° 会增加半月板压力）。',
      '迈步时身体左右剧烈摇摆、用惯性甩腿。',
      '脚尖向外撇成外八字或膝盖向内塌陷。'
    ],
    dosage: '3 组 × 左右各 8–10 步（以臀外侧明显酸胀、膝盖 0 痛为准）',
    alternatives: ['legs-clamshell', 'legs-side-lying-abduction'],
    tags: ['弹力带', '稳膝必练', '限微屈膝15-25度']
  },
  {
    id: 'legs-band-glute-bridge',
    name: '弹力带进阶臀桥',
    enName: 'Banded Glute Bridge',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '弹力带',
    lumbarRisk: 'rehab',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['glute_max', 'glute_med'],
    secondaryMuscles: ['hamstrings', 'deep_core'],
    summary: '给腰膝双康复王牌“双腿臀桥”加装弹力带：同时点亮臀大肌与防膝内扣的臀中肌！',
    lumbarNote: '与双腿臀桥原则一致：核心微收、顶起至肩-髋-膝一条直线即可，绝不顶腰过伸。',
    meniscusNote: '膝上套弹力带给予轻柔向外对抗提示，能有效训练神经肌肉“抗膝内扣”习惯，同时仰卧位对半月板几乎无轴向压迫。',
    steps: [
      '将弹力圈套在双侧膝盖上方约 5 厘米处，仰卧屈膝、双脚与髋同宽踩稳地面。',
      '发力前双膝先轻微向外顶开对抗弹力带，使膝盖对准脚尖。',
      '呼气脚跟下踩，臀部发力顶起骨盆至肩-髋-膝成直线，顶峰可保持微外撑停顿 2 秒。',
      '吸气缓慢控制落回垫面，全程保持弹力带微张力。'
    ],
    breathing: '顶起夹臀呼气，控制下落吸气。',
    mistakes: [
      '抬起时忘记顶住弹力带导致双膝被带子拉向内扣。',
      '拼命顶肚子反弓腰椎。'
    ],
    dosage: '3–4 组 × 12–15 次，顶峰停顿 2 秒',
    alternatives: ['legs-glute-bridge'],
    tags: ['弹力带', '腰膝双康复', '抗膝内扣']
  },
  {
    id: 'legs-iso-hamstring-dig',
    name: '仰卧足跟下压等长腘绳肌收缩',
    enName: 'Isometric Hamstring Heel Dig',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['glute_max', 'calves'],
    summary: '半月板康复经典等长动作：膝关节零移动、零摩擦，精准强化大腿后侧稳膝肌群。',
    lumbarNote: '仰卧平躺位下背自然贴垫，发力局限于下肢后链，腰椎完全零压力。',
    meniscusNote: '腘绳肌是膝关节重要的动态稳定器，但器械腿弯举或硬拉容易刺激半月板/腰椎；本动作在无痛的 30°–45° 浅屈膝角度做纯静态等长收缩，极度安全！',
    steps: [
      '仰卧在瑜伽垫上，双腿（或单腿）舒适微屈膝约 30°–45°，脚尖勾起仅用脚后跟抵住垫面。',
      '想象脚后跟一方面垂直向下踩进地板、同时向屁股方向“拉动垫子”（但脚跟实际保持静止不动）。',
      '感受大腿后侧腘绳肌明显收紧发硬，保持平稳呼吸持续等长发力 6–8 秒。',
      '缓慢放松 4 秒为 1 次，可双腿同时练或单腿交替练。'
    ],
    breathing: '静态发力时保持均匀呼吸，不要憋气或耸肩。',
    mistakes: [
      '一发力就把屁股抬离地面或猛拱腰（臀部与腰部全程轻贴垫面）。',
      '一上来用 100% 蛮力导致大腿后侧抽筋（从 50%–70% 力度循序渐进）。'
    ],
    dosage: '3 组 × 10–12 次（每次等长保持 6–8 秒）',
    alternatives: ['legs-glute-bridge'],
    tags: ['等长收缩', '半月板康复', '大腿后侧零磨损']
  },
  {
    id: 'legs-iso-pillow-squeeze',
    name: '仰卧屈膝等长夹枕',
    enName: 'Isometric Pillow Squeeze (Adduction)',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['adductors', 'vmo'],
    secondaryMuscles: ['deep_core'],
    summary: '物理治疗师常用腰膝双康复等长动作：温和激活大腿内侧、股内侧斜肌与深层核心。',
    lumbarNote: '呼气配合温和夹枕可自然联动盆底肌与腹横肌收紧，稳定骨盆与骶髂关节，对腰突恢复非常友好。',
    meniscusNote: '零负重静态挤压，有助于平衡膝关节内外侧肌力、辅助激活护膝关键的股内侧斜肌（VMO）；注意如膝内侧有压痛则把枕头放厚或减轻挤压力度。',
    steps: [
      '仰卧屈膝（膝盖保持舒适无痛角度，脚距臀部约一脚半），在双膝内侧夹一个厚抱枕或折叠厚浴巾。',
      '先轻呼气收紧下腹，同时双膝均匀向内挤压抱枕（约 60%–70% 力度，全程无膝痛）。',
      '保持挤压状态并平稳呼吸 6–8 秒，感受大腿内侧与下腹同时发紧。',
      '缓慢放松 3–4 秒后重复。'
    ],
    breathing: '呼气启动夹枕，保持期间平稳呼吸。',
    mistakes: [
      '发力过猛引起膝内侧挤压痛（立刻换软枕并降至 50% 柔和发力）。',
      '夹枕时憋气或下背拱起离地。'
    ],
    dosage: '3 组 × 10–12 次（每次等长保持 6–8 秒）',
    alternatives: ['rehab-quad-set-ankle-pump'],
    tags: ['等长收缩', '腰膝双康复', '内收肌与深核']
  },
  {
    id: 'legs-iso-wall-hip-abduction',
    name: '靠墙单腿外推等长臀中肌',
    enName: 'Wall Isometric Hip Abduction',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'rehab',
    difficulty: '进阶',
    primaryMuscles: ['glute_med'],
    secondaryMuscles: ['quads', 'deep_core'],
    summary: '站姿护膝黑科技：靠墙静力外顶，零屈膝磨损却能让支撑腿臀中肌瞬间酸爽燃爆！',
    lumbarNote: '脊柱保持完全直立中立，严禁把身体斜靠在墙上或塌腰歪骨盆。',
    meniscusNote: '支撑腿保持直立微解锁（5°–10° 不锁死），膝盖无动态屈伸剪切，却能在真实站姿承重下练强臀中肌来稳住半月板力线！靠墙腿膝外侧垫一条折叠毛巾更舒适。',
    steps: [
      '侧身站立在墙边约半脚距离，外侧腿作为支撑腿站稳（膝盖微解锁不锁死）。',
      '靠墙一侧腿屈髋屈膝抬起（大腿微抬或小腿自然悬空），膝盖外侧垫毛巾轻贴墙面。',
      '保持躯干竖直、骨盆水平不歪斜，呼气时用靠墙侧的膝外侧用力向墙面水平推压（约 70% 力度）。',
      '你会立刻感到【站地的那条支撑腿】屁股外侧强烈酸胀！保持 10–15 秒后放下休息，换边。'
    ],
    breathing: '推墙定住期间保持自然呼吸，身体不歪斜。',
    mistakes: [
      '整个肩膀和躯干歪着压在墙上借力（只有靠墙腿的膝外侧贴墙！）。',
      '支撑腿膝盖过度向后锁死或向内扣。'
    ],
    dosage: '3 组 × 每侧 3–4 次（每次等长推墙 10–15 秒）',
    alternatives: ['legs-clamshell', 'legs-side-lying-abduction'],
    tags: ['等长收缩', '站姿稳膝黑科技', '臀中肌爆发']
  },
  {
    id: 'legs-chair-half-squat',
    name: '椅子坐起浅蹲（≤60°）',
    enName: 'Chair-Assisted Half Squat',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'caution',
    difficulty: '进阶',
    primaryMuscles: ['quads', 'glute_max'],
    secondaryMuscles: ['hamstrings', 'deep_core'],
    summary: '过渡到日常功能性腿部训练的进阶动作，必须用高椅子严格限制下蹲深度！',
    lumbarNote: '下蹲时髋部向后推、脊柱保持笔直中立，绝不弯腰驼背起身。',
    meniscusNote: '选用较高稳固椅子（或垫厚坐垫）确保臀部触椅面时屈膝不超过 60°；全程严防膝盖内扣，若膝盖内部出现酸痛或弹响立即退回靠墙浅蹲。',
    steps: [
      '背对一张稳固较高的餐椅站立，双脚略宽于肩、脚尖微外展 15°。',
      '双手前平举保持平衡，吸气收腹，先屈髋屁股向后找椅面缓慢下坐。',
      '臀部轻触椅面即可（不猛坐下去，且屈膝控制在 45°–60° 无痛范围）。',
      '呼气脚跟发力、双膝对准脚尖方向平稳站起。'
    ],
    breathing: '下蹲吸气，站起呼气。',
    mistakes: [
      '椅子太矮导致屈膝接近或超过 90°。',
      '站起时双膝往里夹（内扣极伤半月板）。',
      '膝盖先往前顶而不是屁股先往后坐。'
    ],
    dosage: '3 组 × 10–12 次（需靠墙浅蹲 45 秒完全无痛后再解锁）',
    alternatives: ['legs-mini-wall-sit', 'legs-glute-bridge'],
    tags: ['功能进阶', '限角度<=60度', '无痛再练']
  },
  {
    id: 'legs-single-leg-bridge',
    name: '单腿臀桥',
    enName: 'Single-Leg Glute Bridge',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'safe',
    difficulty: '进阶',
    primaryMuscles: ['glute_max', 'hamstrings'],
    secondaryMuscles: ['glute_med', 'deep_core', 'obliques'],
    summary: '居家加大臀腿阻力的极佳方式，但须控制骨盆水平防腰椎扭转。',
    lumbarNote: '单腿支撑时，悬空侧骨盆很容易向下掉落造成腰椎扭转代偿；请确保双腿臀桥轻松做 3×15 且全程无不适后再进阶。',
    meniscusNote: '单脚踩地压力略大于双腿，但仍远小于站姿负重深蹲，调整好舒适脚距即可。',
    steps: [
      '仰卧屈膝，左脚稳踩地面，右腿伸直与左大腿保持平行（或轻抱膝微离地）。',
      '核心绷紧，呼气左脚跟发力将骨盆平稳顶起，确保左右两侧骨盆保持同一高度。',
      '顶至肩-髋-膝一条直线停顿 1 秒，缓慢下落。'
    ],
    breathing: '顶起呼气，下落吸气。',
    mistakes: [
      '抬起时一侧屁股塌下去，腰部歪斜扭转。',
      '腿抬太高或顶腰过伸。'
    ],
    dosage: '3 组 × 每侧 8–10 次',
    alternatives: ['legs-glute-bridge'],
    tags: ['进阶臀腿', '注意骨盆水平']
  },
  {
    id: 'legs-deep-squat',
    name: '全深蹲 / 过 90° 深蹲',
    enName: 'Deep Squat (>90°)',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'avoid',
    difficulty: '高危警示',
    primaryMuscles: ['quads', 'glute_max'],
    secondaryMuscles: ['hamstrings', 'erectors'],
    summary: '半月板高危避坑：屈膝越过 90° 后，半月板后角承受剧烈挤压与剪切。',
    lumbarNote: '蹲到底时极易出现“屁股眨眼”（骨盆后倾导致下腰椎被动屈曲），加重腰椎间盘后突压力。',
    meniscusNote: '膝关节深屈曲（>90°）时股骨髁向后滚动并剧烈碾压半月板后角，是半月板损伤恶化或反复积液的高危雷区。',
    steps: [
      '⚠️ 居家练腿切勿追求“蹲到底”，请用【浅角度靠墙静蹲（30°–45°）】+【双腿臀桥】+【仰卧直腿抬高】组合替代。'
    ],
    breathing: '建议避开深屈膝动作。',
    mistakes: [
      '以为“自重深蹲不拿重量就不伤膝盖”（深屈角度本身就会挤压半月板）。'
    ],
    dosage: '半月板损伤建议避开',
    alternatives: ['legs-mini-wall-sit', 'legs-glute-bridge', 'legs-chair-half-squat'],
    tags: ['半月板高危', '防屁股眨眼', '深屈避坑']
  },
  {
    id: 'legs-jump-squat-burpee',
    name: '跳跃深蹲 / 波比跳 / 开合跳',
    enName: 'Jump Squat / Burpee',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'avoid',
    meniscusRisk: 'avoid',
    difficulty: '高危警示',
    primaryMuscles: ['quads', 'glute_max', 'calves'],
    secondaryMuscles: ['abs', 'chest'],
    summary: '腰膝双重高危！高频落地冲击同时重创椎间盘与半月板缓冲结构。',
    lumbarNote: '反复纵跳落地会产生数倍体重的瞬时轴向冲击，波比跳还叠加快速弯腰俯撑塌腰，对腰突极其不友好。',
    meniscusNote: '半月板的核心功能正是吸收跳跃冲击，损伤后高频跑跳会直接加速撕裂或引发肿痛。',
    steps: [
      '⚠️ 居家想做心肺或减脂，请选快走、固定椭圆机或低冲击靠墙/臀桥循环，避开一切跳跃类 HIIT。'
    ],
    breathing: '建议完全避开高冲击跳跃训练。',
    mistakes: [
      '跟着普通燃脂操做波比跳、深蹲跳、高抬腿。'
    ],
    dosage: '腰膝双损伤建议彻底避开',
    alternatives: ['legs-glute-bridge', 'legs-mini-wall-sit', 'legs-clamshell'],
    tags: ['腰膝双高危', '高冲击避坑', '远离跳跃操']
  },
  {
    id: 'legs-deep-lunge',
    name: '深度弓箭步 / 扭转箭步蹲',
    enName: 'Deep / Twisting Lunge',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'avoid',
    difficulty: '高危警示',
    primaryMuscles: ['quads', 'glute_max'],
    secondaryMuscles: ['hamstrings', 'glute_med'],
    summary: '半月板高危：单腿不稳定深屈膝极易伴随膝盖左右晃动扭转。',
    lumbarNote: '后腿拉扯屈髋肌容易导致腰椎代偿反弓，若再加转体更是雪上加霜。',
    meniscusNote: '单腿承重且屈膝幅度大，臀中肌稍弱就会瞬间发生膝内扣与胫骨旋转，正是半月板最怕的“负重+旋转”组合。',
    steps: [
      '⚠️ 先把【贝壳式】、【侧卧直腿外展】与【仰卧直腿抬高】练扎实，建立下肢稳定力线。'
    ],
    breathing: '建议替换为零扭转腿臀动作。',
    mistakes: [
      '在半月板未完全恢复稳定时跟练网红箭步蹲燃脂课。'
    ],
    dosage: '建议避开，改用双腿或卧姿训练',
    alternatives: ['legs-slr', 'legs-clamshell', 'legs-mini-wall-sit'],
    tags: ['半月板高危', '防负重扭转']
  },
  {
    id: 'legs-duck-walk',
    name: '鸭子步 / 抱头深蹲走',
    enName: 'Duck Walk',
    scene: 'home',
    bodyPart: 'legs',
    equipment: '无器械',
    lumbarRisk: 'avoid',
    meniscusRisk: 'avoid',
    difficulty: '高危警示',
    primaryMuscles: ['quads', 'glute_max'],
    secondaryMuscles: ['calves'],
    summary: '公认的“半月板头号杀手”：全屈膝 + 体重压迫 + 反复研磨扭转。',
    lumbarNote: '全程猫腰骨盆后倾，腰椎间盘压力极高。',
    meniscusNote: '深蹲行走几乎集合了半月板损伤的所有禁忌要素（深屈、承重、旋转研磨），绝对禁止！',
    steps: [
      '⚠️ 任何阶段都不要尝试鸭子步或深蹲走。'
    ],
    breathing: '严禁尝试。',
    mistakes: [
      '误以为蹲走能“磨炼膝盖”。'
    ],
    dosage: '绝对禁止',
    alternatives: ['legs-mini-wall-sit', 'legs-glute-bridge'],
    tags: ['半月板头号杀手', '绝对禁止']
  },

  // =========================================================================
  // 四、🩺 腰膝专项康复与核心稳定（居家无器械）
  // =========================================================================
  {
    id: 'rehab-9090-breathing',
    name: '仰卧 90/90 腹式呼吸与核心激活',
    enName: '90/90 Diaphragmatic Breathing',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['deep_core'],
    secondaryMuscles: ['abs', 'obliques'],
    summary: '所有训练前的黄金起点：学会建立 360° 腹内压，给腰椎穿上一条天然“护腰带”。',
    lumbarNote: '小腿搭在沙发/椅子上能让腰椎间盘处于极度放松的减压态，同时唤醒腹横肌稳定脊柱。',
    meniscusNote: '小腿被椅子舒适承托，膝关节零受力，非常放松。',
    steps: [
      '仰卧垫上，将双侧小腿平搭在稳固椅子或沙发坐垫上，大腿与小腿大致呈 90°。',
      '一手放胸口，一手放侧腹/下腹；用鼻子缓慢深吸气 4 秒，感受肋骨下缘与腹部 360° 均匀向外撑开（胸口尽量不大起大落）。',
      '用嘴像吹蜡烛一样缓慢呼气 6 秒，感受肋骨自然下沉、腹部向内微收变紧实，下背轻柔贴地。',
      '保持这种温和的“腹部绷紧感”继续平稳呼吸 5–8 次循环。'
    ],
    breathing: '鼻吸 4 秒、口呼 6 秒，体会腹部 360° 膨胀与收紧。',
    mistakes: [
      '光顾着拼命往里吸瘪肚子（正确发力是像准备轻挨一拳般向外周绷紧）。',
      '吸气时大幅耸肩。'
    ],
    dosage: '每天 2–3 组 × 6–8 次深呼吸（每次训练前必做）',
    alternatives: [],
    tags: ['训练前必做', '建立腹内压', '腰椎减压']
  },
  {
    id: 'rehab-dead-bug',
    name: '死虫式（腰膝双友好的核心王牌）',
    enName: 'Dead Bug',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['deep_core', 'abs'],
    secondaryMuscles: ['obliques', 'hip_flexors'],
    summary: '比鸟狗式更适合“腰突+半月板”双损伤！仰卧完全不跪膝，零屈曲强化深层核心。',
    lumbarNote: '训练四肢活动时腰椎保持绝对纹丝不动的能力（抗伸展），是护腰最安全高效的核心动作之一。',
    meniscusNote: '全程仰卧无承重、无跪地压力，对半月板极度友好！',
    steps: [
      '仰卧垫上，双臂垂直举向天花板，双腿屈髋屈膝呈 90° 抬起（桌腿姿），下背自然贴地不留大拱。',
      '呼气收紧核心，缓慢将【右手向头顶后方落】同时【左腿向前方缓慢伸直】（离地约 15–20cm，确保腰部不离地！）。',
      '吸气缓慢收回起始位，换【左手 + 右腿】交替进行。',
      '降阶技巧：如果伸腿时腰容易拱起，先只动腿（脚跟轻点地）或把伸腿角度抬高至 45°。'
    ],
    breathing: '四肢伸展时缓慢呼气锁死腰部，收回时吸气。',
    mistakes: [
      '腿放太低导致下背瞬间拱起离地（立刻抬高伸腿角度或减小幅度！）。',
      '动作太快失去核心控制，变成惯性蹬车。'
    ],
    dosage: '3 组 × 交替 10–12 次（慢速控姿，每下 3 秒）',
    alternatives: [],
    tags: ['腰膝双友好', '不跪膝', '深层核心王牌']
  },
  {
    id: 'rehab-mcgill-curl-up',
    name: '麦吉尔卷腹（脊柱中立微起）',
    enName: 'McGill Curl-Up',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['abs', 'deep_core'],
    secondaryMuscles: ['obliques'],
    summary: '脊柱生物力学权威 Stuart McGill“护腰三巨头”之一：零腰椎弯曲安全练腹。',
    lumbarNote: '与传统仰卧起坐完全不同！双手垫在腰下保持腰椎自然生理曲度，仅整体微抬肩胛骨离地几厘米并等长停顿，几乎不产生椎间盘屈曲压力。',
    meniscusNote: '单腿屈膝脚踩地、另一腿伸直，半月板完全无负重压力。',
    steps: [
      '仰卧垫上，一腿伸直、另一腿屈膝脚掌踩地（保护腰椎中立），双手掌心朝下垫在下腰部空隙处。',
      '先收紧整个腹壁，想象头、颈、上胸像一整块铁板一样，垂直微微抬离地面仅 2–5 厘米（不要低头收下巴猛卷！）。',
      '保持平稳浅呼吸，在顶端等长定住 8–10 秒，感受腹直肌强烈绷紧。',
      '缓慢放回休息 2 秒再重复；做完一半换另一条腿屈膝。'
    ],
    breathing: '抬起并停顿期间保持小幅顺畅呼吸，不憋死气。',
    mistakes: [
      '抬得太高变成传统卷腹，或者下巴拼命往胸口挤导致脖子酸。',
      '把腰椎拼命往下压扁贴地（应保留自然生理曲度，手背感受到稳定轻微压力即可）。'
    ],
    dosage: '金字塔组：左右腿各做 4–6 次 × 每次停顿 8–10 秒',
    alternatives: ['rehab-dead-bug'],
    tags: ['等长收缩', '麦吉尔三巨头', '零腰椎屈曲', '安全练腹']
  },
  {
    id: 'rehab-side-plank-modified',
    name: '改良侧桥（直腿或厚垫护膝版）',
    enName: 'Modified Side Plank',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'caution',
    difficulty: '入门',
    primaryMuscles: ['obliques', 'deep_core', 'glute_med'],
    secondaryMuscles: ['front_delt'],
    summary: '麦吉尔护腰三巨头之二：强化腰方肌、腹斜肌与臀中肌，构建腰椎侧向防线。',
    lumbarNote: '在脊柱零侧弯的中立位建立侧链耐力，极大提升脊柱抗侧屈与抗剪切稳定性。',
    meniscusNote: '注意保护膝关节外侧：屈膝版虽然简单，但膝外侧着地需垫【折叠后的厚瑜伽垫】且无压痛；若膝盖敏感，更推荐做【手撑稳固桌面的上斜直腿侧桥】，完全不压膝！',
    steps: [
      '推荐护膝版：侧身站在稳固矮桌/沙发旁，手肘撑在台面、双腿伸直脚外侧踩地（或垫厚垫做地面屈膝侧桥）。',
      '调整肩、髋、膝/踝在一条直线上，上方手搭在对侧肩头或叉腰。',
      '呼气收紧侧腹与臀部，将髋部平稳抬离垫面并向前微推与躯干对齐。',
      '保持脊柱笔直定住 10 秒，平稳落下休息 2 秒再起，换边重复。'
    ],
    breathing: '撑住期间保持均匀呼吸，不要耸肩把耳朵贴向肩膀。',
    mistakes: [
      '地面硬垫屈膝压得膝盖外侧发痛（请加厚垫或改台面直腿版）。',
      '屁股往后撅，身体没有连成直线。',
      '一口气死撑 1 分钟导致疲劳变形（麦吉尔建议短时多次，每下 10 秒效果最好）。'
    ],
    dosage: '每侧 4–6 次 × 每次定住 10 秒',
    alternatives: ['rehab-dead-bug'],
    tags: ['等长收缩', '麦吉尔三巨头', '侧链护腰', '台面直腿更护膝']
  },
  {
    id: 'rehab-bird-dog',
    name: '鸟狗式（厚软垫护膝版）',
    enName: 'Bird-Dog',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'caution',
    difficulty: '入门',
    primaryMuscles: ['erectors', 'deep_core', 'glute_max'],
    secondaryMuscles: ['rhomboids', 'front_delt'],
    summary: '麦吉尔护腰三巨头之三：安全激活多裂肌与臀大肌；膝盖下务必垫厚软垫！',
    lumbarNote: '在极低脊柱负荷下训练背部深层稳定肌群，关键是向后“蹬腿”而不是向上“甩腿”，全程后背像放了一杯水一样不洒不塌。',
    meniscusNote: '因采用四点跪姿，半月板损伤人群务必在膝盖下方垫【双层瑜伽垫或软枕】；若跪着仍有不适，直接用仰卧【死虫式】+【双腿臀桥】替代即可！',
    steps: [
      '膝盖下垫厚软垫，呈四点跪姿：双手在肩正下方，双膝在髋正下方，腰背平直中立。',
      '先轻收腹部锁住腰椎，呼气时缓慢向前伸出左手（大拇指朝上），同时右脚贴地滑出并向后蹬直（脚跟发力，腿不高于臀部！）。',
      '在伸展位停顿 6–8 秒，保持骨盆与双肩完全水平不翻转。',
      '吸气控制收回，换对侧交替。'
    ],
    breathing: '伸展保持时平稳呼吸，不要憋气。',
    mistakes: [
      '直接跪硬地板压迫半月板（绝对要垫厚软垫，痛就不做）。',
      '后腿抬得太高超过水平面，导致腰椎明显塌陷反弓。',
      '抬头看前方把颈椎折起。'
    ],
    dosage: '3 组 × 每侧 6–8 次（每次定住 6–8 秒）',
    alternatives: ['rehab-dead-bug', 'legs-glute-bridge'],
    tags: ['麦吉尔三巨头', '多裂肌激活', '务必垫厚软垫']
  },
  {
    id: 'rehab-quad-set-ankle-pump',
    name: '仰卧股四头肌静力绷紧 + 踝泵',
    enName: 'Quad Sets & Ankle Pumps',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'rehab',
    difficulty: '入门',
    primaryMuscles: ['quads', 'vmo', 'calves'],
    secondaryMuscles: ['tibialis'],
    summary: '最温和的膝关节唤醒与消肿保养动作，躺床上就能做，练腿前绝佳热身。',
    lumbarNote: '平躺自然放松，对腰椎零负担。',
    meniscusNote: '促进膝关节滑液循环滋养软骨与半月板，无痛激活股内侧斜肌（VMO），零摩擦剪切。',
    steps: [
      '仰卧或长坐伸直双腿，可在膝盖窝下方垫一条卷起来的薄毛巾。',
      '【静力绷紧】：用力向下把膝窝轻压向毛巾，同时绷紧大腿前侧肌肉并勾起脚尖，保持 5–8 秒后完全放松 3 秒，重复 15 次。',
      '【踝泵练习】：双脚大幅度缓慢用力勾脚尖（停 2 秒）→ 绷脚尖（停 2 秒），连续做 20–30 次促进下肢循环。'
    ],
    breathing: '自然均匀呼吸，不要憋气。',
    mistakes: [
      '压膝窝时过度猛烈超伸导致膝后刺痛（垫一条薄毛巾可完美避免）。'
    ],
    dosage: '每天 2–3 组 × 15 次静力绷紧 + 20 次踝泵',
    alternatives: [],
    tags: ['等长收缩', '练腿前热身', '滋养半月板', '躺床可做']
  },
  {
    id: 'rehab-band-pallof-press',
    name: '弹力带抗旋核心推举（Pallof Press）',
    enName: 'Band Pallof Press',
    scene: 'both',
    bodyPart: 'rehab',
    equipment: '弹力带',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['deep_core', 'obliques'],
    secondaryMuscles: ['abs', 'glute_med'],
    summary: '物理治疗师极力推崇的“抗旋护腰王牌”，彻底替代伤腰的俄罗斯转体！',
    lumbarNote: '不是去拧腰旋转，而是【抵抗】弹力带把你往侧面拉转的趋势！零扭腰剪力，极高效锻炼深层腹横肌、腹斜肌与多裂肌稳定脊柱。',
    meniscusNote: '双脚略宽于肩稳站、膝盖仅微解锁 5°–10°，无屈蹲和旋转压力（无需半跪姿）。',
    steps: [
      '将弹力带一端牢固固定在与胸口同高的门锚、立柱或健身房龙门架上，侧身站立使带子从你身体一侧拉来。',
      '双手十指交叉握住弹力带拉至胸口正中，向外侧跨出半步使带子绷紧产生侧向拉力。',
      '沉肩收核心，呼气时将双手笔直向前推至双臂伸直，全力抵抗弹力带把你拉转的力，在最前端等长定住 2–3 秒！',
      '吸气缓慢收回胸口；每侧做完换转身练另一侧。'
    ],
    breathing: '向前推出抗旋时呼气，顶峰稳住不晃，收回吸气。',
    mistakes: [
      '双手被弹力带拉偏了中线，或者躯干跟着歪向锚点一侧。',
      '双肩耸起、腰部过度后仰。'
    ],
    dosage: '3 组 × 每侧 10–12 次（每次推出定住 2–3 秒）',
    alternatives: ['rehab-side-plank-modified', 'rehab-dead-bug'],
    tags: ['弹力带', '等长收缩', '抗旋护腰王牌', '替代俄罗斯转体']
  },
  {
    id: 'rehab-iso-incline-plank',
    name: '上斜高台静态平板支撑（护腰改良版）',
    enName: 'Incline Isometric Plank',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['deep_core', 'abs'],
    secondaryMuscles: ['serratus', 'glute_max', 'front_delt'],
    summary: '把传统容易塌腰的地面平板改为上斜短时高张力等长撑，更安全地强化核心抗伸力。',
    lumbarNote: '传统死撑 2 分钟的地面平板往往后半程都在塌腰压椎间盘！改用【前臂撑稳固桌/沙发沿 + 短时高张力 15–20 秒 × 多组】，同时主动夹臀收腹（轻度骨盆后倾），零塌腰风险。',
    meniscusNote: '脚尖撑地、膝盖自然伸直不跪地，半月板完全友好。',
    steps: [
      '双前臂平行撑在稳固不滑动的矮桌、稳固床沿或沙发扶手上，手肘位于肩膀正下方。',
      '双脚后撤脚尖撑地，头、背、臀、脚跟成一条笔直斜线。',
      '主动夹紧臀部并收紧腹部（想象把肚脐轻向脊柱贴近、前臂微微向脚尖方向静力拉扯），立刻激活深层腹壁。',
      '保持顺畅呼吸等长撑住 15–20 秒，在腰部出现任何下沉迹象前主动结束休息 15 秒，再做下一组。'
    ],
    breathing: '短促平稳连续呼吸，切忌憋气发抖硬撑。',
    mistakes: [
      '追求单次时长硬撑到腰部下塌反弓（立刻停！短时多次效果远胜硬撑）。',
      '抬头看前方把颈椎折起，或屁股高高撅成山峰。'
    ],
    dosage: '4 组 × 15–20 秒（宁短勿塌，熟练后再逐步降低支撑高度）',
    alternatives: ['rehab-dead-bug', 'rehab-side-plank-modified'],
    tags: ['等长收缩', '改良平板', '短时多次防塌腰']
  },
  {
    id: 'rehab-mckenzie-elbows',
    name: '麦肯基俯卧手肘微撑（需先自测）',
    enName: 'Prone on Elbows (McKenzie)',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['erectors'],
    secondaryMuscles: ['abs'],
    summary: '针对常见后外侧腰突的温和后伸减压姿势；但仅适合“后伸感到轻松”的人群！',
    lumbarNote: '重要自测：如果俯卧撑肘 1 分钟后腰腿发紧减轻或症状向中心回缩，说明适合你；但如果出现【腰部刺痛、下肢麻木加重】或你合并【椎管狭窄/腰椎滑脱】，请立刻停止并标为避坑！',
    meniscusNote: '俯卧双腿自然伸直放松，脚背轻放垫面，半月板零负担。',
    steps: [
      '俯卧在瑜伽垫上，双腿放松微张，先趴卧平静呼吸 30 秒让腰臀彻底松弛。',
      '若无任何不适，缓慢将双肘移至肩膀正下方轻轻撑起上身（狮身人面像姿势）。',
      '保持臀部、大腿与下背完全放松不要刻意绷紧，缓慢深呼吸停留 30–60 秒。',
      '缓慢趴回休息，感受症状变化。'
    ],
    breathing: '深慢腹式呼吸，每次呼气让骨盆更沉向地面放松。',
    mistakes: [
      '后伸明显不舒服或腿麻加重还强忍着做（立刻停！）。',
      '臀部夹得很死、腰部硬顶着发力。'
    ],
    dosage: '经测试舒适者：每次 1–2 组 × 30–60 秒',
    alternatives: ['rehab-9090-breathing', 'rehab-dead-bug'],
    tags: ['先测反应', '温和后伸', '椎管狭窄禁用']
  },
  {
    id: 'rehab-gentle-cat-cow',
    name: '微幅猫牛式骨盆轻调',
    enName: 'Gentle Cat-Cow Mobility',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'caution',
    difficulty: '入门',
    primaryMuscles: ['erectors', 'deep_core'],
    secondaryMuscles: ['abs', 'rhomboids'],
    summary: '温和缓解晨起或久坐后的脊柱僵硬，关键是“小幅度、慢速度、不推极限”。',
    lumbarNote: '不要模仿瑜伽极致顶背或极致塌腰！在完全无痛的舒适区间内做 30%–50% 的轻柔骨盆前后倾即可。',
    meniscusNote: '跪姿请务必垫厚软垫；若膝盖受压不舒服，可改为【仰卧骨盆微倾】（仰卧屈膝轻贴/微离下背），同样能活动腰椎且完全不压膝。',
    steps: [
      '膝盖下垫厚软垫，四点支撑，双手在肩正下方。',
      '吸气时轻柔微微放松腹部、胸口前展（切忌大幅塌腰）。',
      '呼气时柔和微卷骨盆、中背轻拱（切忌用力猛弓腰椎）。',
      '配合呼吸极慢速往返 6–8 次，以松快舒适为准。'
    ],
    breathing: '温和慢呼吸，动作跟着呼吸走。',
    mistakes: [
      '硬往极限角度掰腰。',
      '硬地直接跪膝。'
    ],
    dosage: '1–2 组 × 6–8 次轻柔慢速循环',
    alternatives: ['rehab-9090-breathing'],
    tags: ['轻柔灵活', '严禁推极限', '跪姿垫厚垫']
  },
  {
    id: 'rehab-situp',
    name: '传统仰卧起坐 / 抱头卷腹',
    enName: 'Traditional Sit-Up',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'avoid',
    meniscusRisk: 'safe',
    difficulty: '高危警示',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['obliques'],
    summary: '腰突经典头号雷区：反复大幅弯折腰椎，将椎间盘向后挤压！',
    lumbarNote: '麦吉尔脊柱实验室反复证实，数百次重复脊柱负重屈曲会显著加速椎间盘后缘纤维环受损。想练腹肌请用【死虫式】和【麦吉尔卷腹】替代！',
    meniscusNote: '仰卧屈膝一般对半月板影响较小，但因腰椎高危应直接放弃。',
    steps: [
      '⚠️ 彻底告别传统仰卧起坐，请换用【死虫式】+【麦吉尔卷腹】+【改良侧桥】，练腹效果更好且不伤腰。'
    ],
    breathing: '建议永久替换为中立位核心训练。',
    mistakes: [
      '双手抱头猛拽脖子、把整个腰椎弯成 C 字坐起来。'
    ],
    dosage: '腰突人群建议永久跳过',
    alternatives: ['rehab-mcgill-curl-up', 'rehab-dead-bug'],
    tags: ['腰突经典雷区', '永久替代']
  },
  {
    id: 'rehab-russian-twist',
    name: '坐姿俄罗斯转体',
    enName: 'Russian Twist',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'avoid',
    meniscusRisk: 'safe',
    difficulty: '高危警示',
    primaryMuscles: ['obliques', 'abs'],
    secondaryMuscles: ['hip_flexors'],
    summary: '腰椎间盘最致命受力组合：“脊柱屈曲 + 负重旋转”！',
    lumbarNote: '坐姿后仰微弓背本身就压迫椎间盘前缘，此时再左右猛烈拧腰旋转，对椎间盘纤维环造成极高剪切撕裂风险。想练侧腹请改做【改良侧桥】！',
    meniscusNote: '膝盖悬空通常无直接挤压，但因极度伤腰应彻底避开。',
    steps: [
      '⚠️ 练腹斜肌/人鱼线请改做【改良侧桥】或【站姿绳索抗旋推举（Pallof Press）】，零旋转剪切更安全。'
    ],
    breathing: '建议彻底避开。',
    mistakes: [
      '跟着普通居家腹肌视频做俄罗斯转体或空中单车扭腰。'
    ],
    dosage: '腰突人群强烈建议避开',
    alternatives: ['rehab-band-pallof-press', 'rehab-side-plank-modified', 'rehab-dead-bug'],
    tags: ['屈曲+旋转高危', '腰突严禁']
  },
  {
    id: 'rehab-double-leg-raise',
    name: '仰卧直腿双抬腿（下腹抬腿）',
    enName: 'Double Straight Leg Lowering',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'avoid',
    meniscusRisk: 'safe',
    difficulty: '高危警示',
    primaryMuscles: ['hip_flexors', 'abs'],
    secondaryMuscles: ['quads'],
    summary: '腰突高危避坑：双腿长力臂下放瞬间极易把腰拉离地面反弓代偿。',
    lumbarNote: '双腿同时伸直下放时，髂腰肌直接牵拉腰椎向前凸起，对下腰椎造成剧烈剪切，且极容易在疲劳时瞬间拉伤。请改用单侧交替的【死虫式】！',
    meniscusNote: '伸直腿对半月板本身无挤压，但对腰椎风险过高。',
    steps: [
      '⚠️ 想安全刺激下腹，请做【死虫式】（单腿交替、腰始终压地），安全系数提升数倍。'
    ],
    breathing: '建议改用死虫式替代。',
    mistakes: [
      '把双手塞屁股下面以为能护腰，实际上腰部依然承受巨大髂腰肌牵拉剪力。'
    ],
    dosage: '腰突人群建议避开',
    alternatives: ['rehab-dead-bug', 'rehab-mcgill-curl-up'],
    tags: ['腰部反弓高危', '用死虫式替代']
  },

  // =========================================================================
  // 五、🦋 髋关节活动度恢复（护腰护膝版：解开髋部僵硬，减少腰膝代偿）
  // =========================================================================
  {
    id: 'hip-supine-windshield-wipers',
    name: '仰卧宽距雨刮器（髋内外旋温和激活）',
    enName: 'Supine Hip Windshield Wipers',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['glute_med', 'adductors'],
    secondaryMuscles: ['hip_flexors', 'deep_core'],
    summary: '仰卧零负重释放髋关节内外旋僵硬，替代容易扭伤半月板的坐姿 90/90 硬压！',
    lumbarNote: '控制幅度让上背与下腰轻贴垫面、仅在髋关节球窝内温和转动，不要像大力拧毛巾一样把骨盆猛翻起来拧腰。',
    meniscusNote: '仰卧零承重且双脚踩稳垫面，只在无痛范围内轻柔左右倾倒；若内倒那侧膝盖内侧有轻微拉扯感，立刻减小倾倒幅度或把双脚再往远挪半脚减小屈膝角。',
    steps: [
      '仰卧瑜伽垫上，双腿屈膝至舒适无痛角度，双脚分开比肩略宽平踩地面，双手自然放体侧。',
      '保持双肩与下背稳定，呼气时像汽车雨刮器一样，极缓慢地将双膝同步向右侧轻柔倾倒至无痛舒适角度（无需强求膝盖碰地）。',
      '停顿 2–3 秒感受髋关节深处温和松开，吸气回中，再缓慢向左侧轻倒。',
      '左右缓慢往返 8–10 次，动作越柔缓润滑效果越好。'
    ],
    breathing: '轻倒时慢呼气放松髋部，回中时吸气。',
    mistakes: [
      '追求把膝盖硬砸到地板，导致腰椎跟着大幅扭转离地或膝盖内侧拉痛。',
      '双脚并拢做（会变成纯拧腰动作，务必把双脚分开宽于肩！）。'
    ],
    dosage: '2–3 组 × 左右缓慢交替 8–10 次（适合久坐后与练腿前）',
    alternatives: [],
    tags: ['髋关节活动度', '零负重开髋', '护腰护膝']
  },
  {
    id: 'hip-standing-flexor-stretch',
    name: '站姿扶墙屈髋肌伸展（不跪膝护腰版）',
    enName: 'Standing Split-Stance Hip Flexor Stretch',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['hip_flexors'],
    secondaryMuscles: ['quads', 'glute_max', 'deep_core'],
    summary: '缓解久坐髂腰肌紧张拉扯腰椎前凸！采用站姿彻底免除跪地压迫半月板。',
    lumbarNote: '90% 的人拉伸屈髋肌时错把重心拼命前顶导致塌腰反弓！正确做法是【主动夹紧后侧臀部、把骨盆像端水盆一样微微向后卷（后倾）】，哪怕几乎不前移，腹股沟前侧也会有超强且护腰的拉伸感。',
    meniscusNote: '完全不跪地！后腿保持自然微松站立、前膝仅轻弯不超过 30°，半月板零压迫。',
    steps: [
      '侧身或面对墙面/稳固椅背站立，单手扶稳保持平衡；双脚呈轻松的前后小弓步（前脚全掌、后脚脚跟微微踮起）。',
      '保持脊柱竖直、肋骨下沉，先【用力夹紧后侧那条腿的屁股】并轻微收紧下腹，做出骨盆微微后倾。',
      '立刻会感到后侧大腿根部前侧（腹股沟处）有温和清晰的拉伸感；若还不够，可极其缓慢地将骨盆整体前移 2–3 厘米，绝不塌腰！',
      '保持深慢呼吸停留 25–30 秒，换边重复。'
    ],
    breathing: '停留期间深慢呼气，每次呼气提醒自己后侧臀肌微夹、腰部放松不反弓。',
    mistakes: [
      '直接单膝跪在硬地板上压迫半月板（站姿版本更安全有效）。',
      '步子迈得极大、身体使劲往前顶把腰折成 C 字反弓。'
    ],
    dosage: '每侧 2–3 组 × 保持 25–30 秒（久坐族每天必做）',
    alternatives: [],
    tags: ['髋关节活动度', '缓解久坐腰紧', '不跪膝']
  },
  {
    id: 'hip-supine-figure4',
    name: '仰卧 4 字臀肌 / 梨状肌拉伸（护腰护膝版）',
    enName: 'Supine Figure-4 Glute Stretch',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'caution',
    difficulty: '入门',
    primaryMuscles: ['glute_max', 'glute_med'],
    secondaryMuscles: ['hamstrings'],
    summary: '安全松解紧绷的臀大肌与梨状肌（减少坐骨神经卡压感），比鸽子式护膝十倍！',
    lumbarNote: '核心红线：抬腿拉伸时【尾骨与下背必须始终平贴垫子】，严禁把屁股卷离地面猛抱膝盖（那会直接挤压腰椎间盘后缘）。',
    meniscusNote: '上方翘起的那条腿务必【主动勾紧脚尖（踝背屈）】以锁紧保护膝关节防扭转！如果拉抱大腿时上方膝盖外侧/内侧出现任何拉扯刺痛，请改用降阶版：下方脚不离地，仅用手轻柔外推上方大腿近端。',
    steps: [
      '仰卧垫上双腿屈膝踩地，将右脚脚踝外侧搭在左大腿靠近膝盖上方处，双腿呈数字“4”字形。',
      '【先勾紧右脚脚尖】保护右膝，尾骨沉稳贴地；初学者左脚保持踩地、右手轻柔扶右大腿内侧微微外展即可。',
      '进阶且腰膝无痛者：双手穿过腿缝轻抱左大腿后侧（或用毛巾绕住大腿后侧免去耸肩抬头），缓慢将左腿拉向胸口直至右臀深处有温和酸胀拉伸感。',
      '全程保持尾骨贴地、肩颈放松，停留 25–30 秒后换边。'
    ],
    breathing: '深吸气后缓慢长呼气，借呼气放松深层臀肌。',
    mistakes: [
      '为了拉得更近而把屁股整个卷离垫子、含胸抬头硬拽（极伤腰突！）。',
      '上方脚松垮耷拉、膝盖出现拧痛还硬拉（立即勾脚尖并退回降阶版）。'
    ],
    dosage: '每侧 2 组 × 25–30 秒（温和酸胀 3/10 即可，忌蛮力）',
    alternatives: ['hip-supine-windshield-wipers'],
    tags: ['髋关节活动度', '松解梨状肌', '替代鸽子式']
  },
  {
    id: 'hip-supine-strap-hamstring',
    name: '仰卧毛巾 / 弹力带腘绳肌温和伸展',
    enName: 'Supine Strap Hamstring Stretch',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['calves'],
    summary: '腰突绝对不能站姿弯腰摸脚尖！用仰卧毛巾/弹力带法在零腰压下安全打开髋屈曲幅度。',
    lumbarNote: '对侧腿务必【屈膝脚踩地】稳住下背贴垫，避免骨盆翻转；重要提醒：腰突人群若拉伸时脚底或小腿出现“过电/发麻/针刺感”，这是拉扯到坐骨神经，必须立刻微屈膝减小角度并把脚尖略微放松，切勿硬拉！',
    meniscusNote: '膝盖保持自然微屈 5°–10°（绝不向后死锁超伸），零挤压负荷。',
    steps: [
      '仰卧垫上，左腿屈膝脚踩稳地面保护腰椎，用一条长浴巾或弹力带套住右脚前脚掌/足弓。',
      '双手轻松拉住毛巾两端（双肘贴地保持肩颈放松），缓慢将右腿抬起至大腿后侧出现温和拉伸感（通常 60°–75° 即可，不必强求 90°）。',
      '保持右膝极轻微解锁、脚尖无需拼命猛勾（避免刺激神经），感受大腿后侧中段柔和拉长。',
      '温和保持 20–30 秒后缓慢屈膝放下，换边重复。'
    ],
    breathing: '平稳深呼吸，借呼气缓慢放松大腿后侧。',
    mistakes: [
      '像体前屈一样站着弯腰硬够脚尖（腰突最常见伤腰姿势！）。',
      '出现腿麻/过电感还误以为是“拉筋有效果”继续硬拽。',
      '膝盖死死锁直超伸压迫膝后关节囊。'
    ],
    dosage: '每侧 2 组 × 20–30 秒（柔和牵拉，零神经麻木）',
    alternatives: [],
    tags: ['髋关节活动度', '替代弯腰拉筋', '毛巾弹力带通用']
  },
  {
    id: 'hip-standing-cars',
    name: '扶墙站姿髋关节控制画圈（Hip CARs）',
    enName: 'Standing Controlled Articular Rotations (Hip CARs)',
    scene: 'both',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'rehab',
    meniscusRisk: 'safe',
    difficulty: '入门',
    primaryMuscles: ['hip_flexors', 'glute_med', 'glute_max'],
    secondaryMuscles: ['deep_core', 'adductors'],
    summary: '专业运动康复界王牌“髋关节润滑保养操”：主动控制全向画圈，唤醒髋周小肌群。',
    lumbarNote: '全程像“焊死”一样保持腰椎与骨盆中立不动！宁可画一个小而干净的圈，绝不靠塌腰或扭屁股来凑大圈。',
    meniscusNote: '工作腿悬空零负重、支撑腿微解锁稳站不扭转，对半月板极度安全。',
    steps: [
      '侧身站立，一手稳扶墙面或稳固椅背，支撑腿站稳微解锁、全身收紧核心。',
      '抬起外侧腿（屈膝约 90°）缓慢向正前方抬高至无痛最高点（腰不圆）。',
      '保持高度，像“跨过一道侧栏”一样将膝盖平稳向身体外侧打开（骨盆不跟着歪转）。',
      '再轻柔把脚跟向后微旋抬起、顺势将大腿划向身体后下方（腰不塌），最后自然并回起点；慢速画完 4–5 圈后可反向画圈，换边。'
    ],
    breathing: '保持均匀浅呼吸与核心微紧，每画 1 整圈用时 5–6 秒（越慢越有效）。',
    mistakes: [
      '甩腿画得飞快，靠惯性晃来晃去。',
      '腿往后划时明显塌腰、往外开时整个骨盆跟着翻过去。'
    ],
    dosage: '每侧 2 组 × 正反各慢速画圈 4–5 圈（非常适合练腿/练背前热身）',
    alternatives: ['hip-supine-windshield-wipers'],
    tags: ['髋关节活动度', '关节润滑保养', '练前必做']
  },
  {
    id: 'hip-standing-adductor-shift',
    name: '站姿扶桌宽距微移（内收肌与髋外展放松）',
    enName: 'Standing Supported Adductor Shift',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'safe',
    meniscusRisk: 'caution',
    difficulty: '入门',
    primaryMuscles: ['adductors', 'glute_med'],
    secondaryMuscles: ['hamstrings', 'deep_core'],
    summary: '替代伤膝又塌腰的“青蛙趴”：站姿扶桌温和打开大腿内侧与髋内收肌群。',
    lumbarNote: '双手稳撑桌面分担上身重量，脊柱保持笔直中立、屁股微后推，腰椎几乎零负担。',
    meniscusNote: '严格限制屈膝幅度在【≤25°–30°】的极浅角度，弯曲侧膝盖严格对准脚尖方向，避免膝内侧挤压；如有不适立即缩小步距。',
    steps: [
      '面对稳固餐桌/沙发背站立，双手撑稳台面，双脚向两侧平稳分开略宽于肩（脚尖朝正前方或微外展 10°）。',
      '保持后背挺直、核心微收，呼气时将重心缓慢向右侧平移，右膝仅极轻微弯曲（≤25°）、左腿自然伸直不锁死。',
      '感受左侧大腿内侧出现温和拉长感，停顿 3–5 秒。',
      '吸气平稳移回中间，再缓慢移向左侧交替进行。'
    ],
    breathing: '向一侧平移拉伸时呼气，回中时吸气。',
    mistakes: [
      '学网上做“跪地青蛙趴”（膝内侧直接跪压地板，半月板高风险且极易塌腰）。',
      '侧移时蹲得太深超过 45° 或弯腰驼背。'
    ],
    dosage: '2 组 × 左右缓慢交替 8–10 次（每次停留 3–5 秒）',
    alternatives: ['hip-supine-windshield-wipers'],
    tags: ['髋关节活动度', '替代青蛙趴', '限浅角度']
  },
  {
    id: 'hip-deep-pigeon-avoid',
    name: '深度鸽子式 / 坐姿强压 90-90 开髋',
    enName: 'Deep Pigeon Pose / Forced 90-90',
    scene: 'home',
    bodyPart: 'rehab',
    equipment: '无器械',
    lumbarRisk: 'caution',
    meniscusRisk: 'avoid',
    difficulty: '高危警示',
    primaryMuscles: ['glute_max', 'glute_med'],
    secondaryMuscles: ['hip_flexors'],
    summary: '开髋常见高危陷阱：髋关节本来就紧的人硬压鸽子式，旋转扭矩会全部转嫁拧伤半月板！',
    lumbarNote: '髋外旋不足时硬坐下去，往往会导致骨盆严重歪斜和下腰椎侧弯代偿，加重单侧腰部不适。',
    meniscusNote: '半月板损伤人群的大忌！前腿处于深度屈膝 + 强外旋 + 体重下压状态，半月板承受极大扭转剪切力，非常容易诱发膝内/外侧撕裂痛或关节积液。',
    steps: [
      '⚠️ 想安全打开髋外旋与放松臀肌，请直接改用仰卧零负重的【仰卧 4 字拉伸（勾脚尖护膝版）】和【仰卧宽距雨刮器】！'
    ],
    breathing: '建议直接替换为下方仰卧安全开髋动作。',
    mistakes: [
      '跟着普通瑜伽或健身开髋视频盲目硬压鸽子式，以为膝盖发酸是“筋拉开了”（其实是半月板在抗议！）。'
    ],
    dosage: '半月板损伤建议避开，改做仰卧开髋组合',
    alternatives: ['hip-supine-figure4', 'hip-supine-windshield-wipers', 'hip-standing-cars'],
    tags: ['髋关节活动度', '半月板高危', '开髋避坑']
  }
];
