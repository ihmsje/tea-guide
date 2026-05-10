// =============================================================
// Tea data · 茶 学 数 据
//
// Single source of truth for the six processing steps, the six
// tea families, and the lane-diagram layout used on the
// processing page. Lifted out of tea-processing.html so future
// pages (terroir, brewing) can reference the same family list
// without redefining anything.
//
// All values are exposed on the global `TeaData` object — no
// modules, no build step.
// =============================================================

(function () {
  'use strict';

  // ---------- Processing steps ----------

  const STEPS = {
    fresh: {
      en: 'Fresh Leaves', cn: '鲜叶', short: 'Pluck',
      meta: 'The common origin · 共同的起点',
      body: 'All six tea families come from the same plant, <em>Camellia Sinensis</em>. What turns this leaf into white, green, oolong, yellow, dark or black tea is the processing that follows — not the plant itself.',
      bodyCn: '六大茶类皆源于一芽两叶,同一山茶。接下来的分野,不在植物,而在技艺。',
      images: [
        { src: 'fresh-1.jpg', credit: 'Author\'s own' },
        { src: 'fresh-2.jpg', credit: 'Author\'s own' }
      ]
    },
    wither: {
      en: 'Withering', cn: '萎凋', short: 'Wither',
      meta: 'Slow moisture loss · 缓慢的失水',
      body: 'Leaves are spread thin in shade or mild warmth so they slowly lose moisture, typically dropping from ~75% water content to ~60%. As cells dehydrate, enzymes begin acting on the leaf\'s compounds — softening grassy notes and developing the first floral and fruity aromas before any controlled oxidation step. White-tea withering is the extreme case: it can stretch across several days and takes the leaf substantially further along this transformation than the short wither used for black tea.',
      bodyCn: '鲜叶薄摊于阴凉或微温环境,缓慢失水数小时乃至数日。细胞逐渐脱水,酶与底物接触,花果香由此萌生,是白茶、红茶工艺的第一步。白茶萎凋时间最长,可延续数日,鲜叶变化也最为深入,远非红茶短萎可比。',
      images: [
        { src: 'wither-1.jpg', credit: 'Author\'s own' },
        { src: 'wither-2.jpg', credit: 'Author\'s own' }
      ]
    },
    sunWither: {
      en: 'Sun-Withering', cn: '晒青', short: 'Sun',
      meta: 'Oolong · stage one · 青茶第一段',
      body: 'Fresh leaves are spread in direct sunlight for a short time. The combined heat and light accelerate moisture loss and trigger early aroma development. This step is characteristic of oolong production.',
      bodyCn: '鲜叶短时置于阳光下,以光与热加速萎凋。为青茶(乌龙)之代表工序,为后续做青奠定基础。'
    },
    coolWither: {
      en: 'Cool-Withering', cn: '晾青', short: 'Cool',
      meta: 'Oolong · stage two · 青茶第二段',
      body: 'After sun-withering, the leaves are moved indoors to cool down. Moisture redistributes from the stem and interior back to the surface, restoring an even moisture profile and preparing the leaves for the shaking step.',
      bodyCn: '晒青后的茶叶移入室内,降温并回潮,令叶内水分与化学反应趋于平衡,为做青做准备。'
    },
    shake: {
      en: 'Shaking · Bruising', cn: '做青', short: 'Shake',
      meta: 'Oolong · stage three · 青茶第三段',
      body: 'Not a single act but a cycle: leaves are gently tumbled in bamboo trays so their edges bruise against one another (摇青 · shaking), then laid out to rest for an hour or two while the wounded tissue oxidizes (a brief 晾青 · resting). The cycle repeats several times across an evening — each shake opens new wounds, each rest deepens the oxidation that follows. Because oxidation only begins where cell walls break, the result is partial, controlled oxidation confined to the leaf edges — the source of oolong\'s classical "red-rimmed green leaf" appearance and its complex aroma profile.',
      bodyCn: '做青非一时之举,实为循环往复:茶叶于竹筛中轻轻摇动、翻动(摇青),令叶缘彼此碰撞而破损,继而静置片刻,使破损处缓慢氧化(短暂的晾青)。如此反复数次,历夜而成 —— 每一摇开新伤,每一晾深氧化。氧化仅发生于细胞壁破损之处,故为可控的、局部的边缘氧化,造就青茶"绿叶红镶边"的叶相与馥郁多变的香气。',
      images: [
        { src: 'shake-1.jpg' }
      ]
    },
    killGreen: {
      en: 'Kill-Green · Fixation', cn: '杀青', short: 'Fix',
      meta: 'Halting the enzyme · 酶的终止',
      body: 'High heat — pan-firing in woks at 200–300°C, steaming, or roasting — quickly raises the leaf temperature past ~80°C, denaturing <strong>polyphenol oxidase</strong>, the enzyme that drives oxidation. Once destroyed, the enzyme can no longer brown the leaf, so its green color and vegetal compounds are locked in. Green, yellow, oolong, and dark teas all use this step; white and black teas skip it.',
      bodyCn: '以高温使多酚氧化酶失活 —— 炒锅约二三百度,叶温须迅速升至八十度以上,方能阻止进一步氧化褐变。可炒、可蒸、可烘。杀青与否,决定了茶的根本走向 —— 绿、黄、青、黑四类在此分流,而白、红则不经此道。',
      images: [
        { src: 'fix-1.jpg' },
        { src: 'fix-2.jpg' }
      ]
    },
    storeGreen: {
      en: 'Cooling · Resting', cn: '贮青', short: 'Rest',
      meta: 'Green tea · stabilizing · 绿茶 · 稳香',
      body: 'After kill-green and before rolling, the leaves are briefly cooled and rested so heat and moisture equalize across the batch. This avoids over-firing and helps preserve the fresh, grassy character of green tea.',
      bodyCn: '杀青后短暂摊凉贮放,使茶温与水分回归平衡,锁住绿茶鲜爽的草香与滋味。'
    },
    roll: {
      en: 'Rolling', cn: '揉捻', short: 'Roll',
      meta: 'Shaping the cell · 塑形与破壁',
      body: 'Leaves are kneaded and rolled, by hand or machine, until cell walls rupture and the internal juices coat the leaf surface. This shapes the leaf (curling, twisting, or pelleting) and exposes soluble compounds — flavors, aromas, caffeine — so they will dissolve quickly when brewed.',
      bodyCn: '以人工或机械揉捻茶叶,破坏叶细胞壁,使茶汁外溢、附着叶表。此举既塑其形,也决定了日后冲泡时滋味释放的速度。',
      images: [
        { src: 'roll-1.gif', credit: 'Author\'s own' },
        { src: 'roll-2.gif', credit: 'Author\'s own' }
      ]
    },
    ferment: {
      en: 'Oxidation · Fermentation', cn: '发酵', short: 'Oxidize',
      meta: 'Black tea · full oxidation · 红茶 · 全氧化',
      body: 'Rolled leaves are spread in warm, humid air (~25–30°C, 90% humidity) for several hours. Polyphenol oxidase converts catechins into <strong>theaflavins and thearubigins</strong>, which turn the leaf copper-red and create black tea\'s malty, sweet character. Note: despite the Chinese name 发酵, this is enzymatic oxidation, not microbial fermentation.',
      bodyCn: '揉捻后的茶叶置于温湿环境中,多酚氧化酶将儿茶素转化为茶黄素与茶红素,叶色转为铜红,滋味由青涩化为醇厚甘润,是红茶风味之本。',
      images: [
        { src: 'oxidize-1.jpg', credit: 'Author\'s own' }
      ]
    },
    yellow: {
      en: 'Sealed Yellowing', cn: '闷黄', short: 'Yellow',
      meta: 'Yellow tea · wet-heat transformation · 黄茶 · 湿热作用',
      body: 'After kill-green, the still-warm and damp leaves are wrapped in cloth or paper, or stacked in piles, for several hours to days. Residual heat and moisture slowly transform chlorophyll and soften polyphenols, turning the leaf yellow and easing grassy notes into something closer to cooked chestnut. This slow wet-heat transformation is what defines yellow tea.',
      bodyCn: '茶叶堆积或纸包,在温湿环境中缓慢作用,叶绿素渐变为叶黄素类,叶色由青转黄,青气褪去,显熟栗甘香。是黄茶独有之工序。',
      images: [
        { src: 'yellow-1.png' }
      ]
    },
    sunDry: {
      en: 'Sun-Drying', cn: '晒干', short: 'Sun-dry',
      meta: 'Dark tea · branching path · 黑茶 · 分路',
      body: 'In some dark-tea traditions (notably for sheng pu-erh), rolled leaves are sun-dried on bamboo mats before any pile-fermentation. This produces a stable raw tea (maocha) that can either be pressed and aged for decades, developing slowly through natural microbial activity, or sent on to wet piling for accelerated fermentation.',
      bodyCn: '部分黑茶工艺中,揉捻后茶叶先于竹席上日晒干燥,为较温和之分路,所制之毛茶更为清爽,利于后续陈化。'
    },
    pile: {
      en: 'Wet Piling', cn: '渥堆', short: 'Pile',
      meta: 'Dark tea · microbial · 黑茶 · 后发酵',
      body: 'Leaves are piled in thick heaps, dampened, and covered with cloth for weeks to months. Heat, moisture, and microbes — primarily <em>Aspergillus</em> molds — drive a true microbial fermentation that deeply transforms catechins. The tea develops earthy, woodsy notes. This is <em>post-fermentation</em>, and it is what makes dark tea distinct from all other categories.',
      bodyCn: '茶叶堆积成垛,洒水覆布,借温度、湿度与微生物共同作用,经数周至数月的后发酵。儿茶素深度转化,茶性温醇,香气陈厚,土木间或带药香。此为黑茶独有之工序,故称"后发酵茶"。',
      images: [
        { src: 'pile-1.jpg' },
        { src: 'pile-2.jpg' }
      ]
    },
    dry: {
      en: 'Final Drying', cn: '干燥', short: 'Dry',
      meta: 'Locking the leaf · 定形锁味',
      body: 'All six tea families end with a final drying step. Heat — through baking, roasting, or sun-drying — brings the leaf\'s moisture content down to around 3–5%. At this water level, enzymatic and microbial activity stops, locking in the tea\'s current state and making it stable for storage and shipping.',
      bodyCn: '六大茶类皆止于此。以烘、炒或晒将茶叶水分降至约5%,终止一切剩余化学反应。茶形既定,香味既锁,可藏、可运、可陈、可泡。它成为什么,已由之前的每一步决定。',
      images: [
        { src: 'dry-1.jpg', credit: 'Author\'s own' },
        { src: 'dry-2.jpg', credit: 'Author\'s own' }
      ]
    }
  };

  // ---------- Tea families ----------
  // Each family has a color (also exposed as a CSS variable in tokens.css),
  // an ordered processing path, and bilingual descriptive copy.

  const FAMILIES = [
    {
      id: 'white', en: 'White Tea', cn: '白茶',
      color: 'var(--white-tea)', colorHex: '#b8a971', colorStrong: '#8a7a4a',
      path: ['fresh', 'wither', 'dry'],
      oxidation: '8 – 15%',
      mouth: 'Delicate · hay, melon', mouthCn: '清雅 · 草甜瓜香',
      body: 'The simplest craft — withering and drying, nothing else. What you taste is the leaf itself, very slowly allowed to speak.',
      bodyCn: '工艺最简 —— 仅萎凋与干燥二步。所饮,是鲜叶本身缓慢低语的滋味。',
      examples: 'Bai Hao Yinzhen · Bai Mudan',
      examplesCn: '白毫银针 · 白牡丹'
    },
    {
      id: 'green', en: 'Green Tea', cn: '绿茶',
      color: 'var(--green-tea)', colorHex: '#6b8a3d', colorStrong: '#3f5130',
      path: ['fresh', 'killGreen', 'roll', 'storeGreen', 'dry'],
      oxidation: '< 5%',
      mouth: 'Fresh · grassy, marine', mouthCn: '鲜爽 · 青草海苔',
      body: 'The leaf\'s green is locked in immediately by kill-green. What remains is the fresh, vegetal character of <em>Camellia</em> itself — unoxidized, unmasked.',
      bodyCn: '杀青即刻锁色,保留茶叶本然的鲜绿与植物芬芳 —— 不经氧化,不加修饰。',
      examples: 'Longjing · Biluochun · Sencha',
      examplesCn: '龙井 · 碧螺春 · 煎茶'
    },
    {
      id: 'yellow', en: 'Yellow Tea', cn: '黄茶',
      color: 'var(--yellow-tea)', colorHex: '#b89635', colorStrong: '#8a6d15',
      path: ['fresh', 'killGreen', 'roll', 'yellow', 'dry'],
      oxidation: '≈ 10% (non-enzymatic)',
      mouth: 'Mellow · chestnut, honey', mouthCn: '甘醇 · 熟栗蜜香',
      body: 'A green tea\'s craft with one added step — sealed yellowing — where chlorophyll yields to gentler pigments and the grassy edge softens into cooked chestnut.',
      bodyCn: '绿茶工艺加一步闷黄:叶绿素缓解,青气转为熟栗之甘,色由青转黄。',
      examples: 'Junshan Yinzhen · Mengding Huangya',
      examplesCn: '君山银针 · 蒙顶黄芽'
    },
    {
      id: 'oolong', en: 'Oolong Tea · Blue-Green', cn: '青茶 · 乌龙',
      color: 'var(--oolong-tea)', colorHex: '#3f7360', colorStrong: '#2a5a48',
      path: ['fresh', 'sunWither', 'coolWither', 'shake', 'killGreen', 'roll', 'dry'],
      oxidation: '15 – 70% (variable)',
      mouth: 'Complex · orchid, roast', mouthCn: '复杂 · 兰香炭焙',
      body: 'The most intricate craft of all six. Sun, shade, shake, fix — partial oxidation at the leaf edge alone produces oolong\'s legendary "green leaf, red rim" and its spectrum of orchid-and-honey aromas.',
      bodyCn: '六大茶类中工艺最繁。晒青、晾青、做青、杀青,令叶缘局部氧化,成就"绿叶红镶边",香色变化万千。',
      examples: 'Tieguanyin · Da Hong Pao · Dongding',
      examplesCn: '铁观音 · 大红袍 · 冻顶'
    },
    {
      id: 'black', en: 'Black Tea · 红茶', cn: '红茶',
      color: 'var(--black-tea)', colorHex: '#a6502e', colorStrong: '#7a3a1e',
      path: ['fresh', 'wither', 'roll', 'ferment', 'dry'],
      oxidation: '80 – 100%',
      mouth: 'Rich · malt, stonefruit, honey', mouthCn: '浓醇 · 麦芽蜜韵',
      body: 'Withered, rolled, and fully oxidized — catechins become theaflavins and thearubigins, and the leaf turns copper. What Westerners call "black tea," China has always called "red" — for the color of the brew.',
      bodyCn: '经萎凋、揉捻、充分发酵,儿茶素化为茶黄素与茶红素,叶转铜红。西人以其叶色称"黑",华人以其汤色称"红"。',
      examples: 'Keemun · Lapsang · Assam · Darjeeling',
      examplesCn: '祁门 · 正山小种 · 阿萨姆'
    },
    {
      id: 'dark', en: 'Dark Tea · 黑茶', cn: '黑茶',
      color: 'var(--dark-tea)', colorHex: '#4a2f22', colorStrong: '#2e1c12',
      path: ['fresh', 'killGreen', 'roll', 'pile', 'dry'],
      pathAlt: ['fresh', 'killGreen', 'roll', 'sunDry', 'dry'],
      oxidation: 'Post-fermented (microbial)',
      mouth: 'Earthy · wood, date, camphor', mouthCn: '陈厚 · 木枣樟香',
      body: 'Uniquely post-fermented: after kill-green, rolling, and an initial sun-drying into maocha, the leaves are piled damp so that microbes — not enzymes — transform them over weeks. The result ages gracefully, deepening for decades.',
      bodyCn: '独有之"后发酵"茶:杀青、揉捻、初步晒干成毛茶后,再堆积渥堆,藉微生物而非酶进行转化,可陈放数十年而愈醇。',
      examples: 'Pu-erh (ripe) · Liu Bao · Anhua',
      examplesCn: '熟普洱 · 六堡 · 安化'
    }
  ];

  // ---------- Lane diagram layout ----------
  // One row per tea family. Cells map step IDs to columns.
  // Empty arrays render as a dotted "skip" connector.
  // keyStep is the move that distinguishes this family from all others.

  const FAMILY_LANES = [
    { id: 'white',  cells: { wither: ['wither'],     preFix: [],                      fix: [],            roll: [],         transform: [] },
                    keyStep: 'wither',    keyEn: 'Just wither & dry',          keyCn: '仅萎凋干燥' },
    { id: 'black',  cells: { wither: ['wither'],     preFix: [],                      fix: [],            roll: ['roll'],   transform: ['ferment'] },
                    keyStep: 'ferment',   keyEn: 'Full oxidation',             keyCn: '全发酵' },
    { id: 'green',  cells: { wither: [],             preFix: [],                      fix: ['killGreen'], roll: ['roll'],   transform: [] },
                    keyStep: 'killGreen', keyEn: 'Kill-green halts oxidation', keyCn: '杀青锁鲜' },
    { id: 'oolong', cells: { wither: ['sunWither'],  preFix: ['coolWither', 'shake'], fix: ['killGreen'], roll: ['roll'],   transform: [] },
                    keyStep: 'shake',     keyEn: 'Edge bruising · partial ox.', keyCn: '做青边氧化' },
    { id: 'yellow', cells: { wither: [],             preFix: [],                      fix: ['killGreen'], roll: ['roll'],   transform: ['yellow'] },
                    keyStep: 'yellow',    keyEn: 'Sealed yellowing',           keyCn: '闷黄' },
    { id: 'dark',   cells: { wither: [],             preFix: [],                      fix: ['killGreen'], roll: ['roll'],   transform: ['sunDry', 'pile'] },
                    keyStep: 'pile',      keyEn: 'Microbial post-ferment',     keyCn: '渥堆后发酵' }
  ];

  const COL_ORDER = ['wither', 'preFix', 'fix', 'roll', 'transform'];

  // Steps shared across many families render as a single tall block
  // spanning the rows that share them (Fresh Leaf and Drying are
  // similar tall blocks but those are hard-wired as fresh/dry tall cells).
  const UNIFIED_STEP_IDS = new Set(['killGreen', 'roll']);
  const UNIFIED_BLOCKS = [
    { stepId: 'killGreen', col: 'fix',  rowStart: 3, rowSpan: 4 }, // dark, yellow, green, oolong
    { stepId: 'roll',      col: 'roll', rowStart: 2, rowSpan: 5 }  // black, dark, yellow, green, oolong
  ];

  // Reverse index: stepId -> Set of family ids that use the step.
  // Used by family-highlight to dim/light up unified blocks correctly.
  const STEP_TO_FAMILIES = {};
  FAMILY_LANES.forEach(lane => {
    Object.values(lane.cells).flat().forEach(stepId => {
      (STEP_TO_FAMILIES[stepId] = STEP_TO_FAMILIES[stepId] || new Set()).add(lane.id);
    });
  });

  // ---------- Public API ----------
  window.TeaData = {
    STEPS,
    FAMILIES,
    FAMILY_LANES,
    COL_ORDER,
    UNIFIED_STEP_IDS,
    UNIFIED_BLOCKS,
    STEP_TO_FAMILIES
  };
})();
