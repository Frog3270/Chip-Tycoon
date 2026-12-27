/* script.js — CHIP TYCOON · индустриальный цех.
   Единый интерфейс ПК/телефон, ландшафтный фуллскрин, гул фермы, RU/EN. */
'use strict';

/* ==================== I18N ==================== */
const I18N={
ru:{
  appTitle:'CHIP TYCOON — цех №7',logoSmall:'Цех №7 · линия CT-100 · смена B',
  langTitle:'Switch to English',fsIn:'Полный экран — горизонтально (F)',fsOut:'Выйти из полного экрана (F)',muteOn:'Звук: включён',muteOff:'Звук: выключен',
  rotate:'Поверните телефон горизонтально',
  tabs:{crystal:'Кристалл',upgrades:'Апгрейды',test:'Тест',awards:'Награды'},
  win:{die:'Пост сборки CT-100',chip:'Пульт чипа',dock:'Цеховой журнал'},
  cap:{min:'Свернуть',max:'Развернуть',close:'Закрыть'},
  stat:{bal:'баланс SIC',inc:'доход/с'},
  statTitle:{bal:'Баланс крипты SiCoin (◈)',hash:'Хешрейт = ядра × эфф.частота × (1+ПС×0.01) × 0.08 × тензор-буст',inc:'Доход = хешрейт × курс SiCoin',temp:'Температура кристалла. 100°C — сгорание'},
  status:{off:'ВЫКЛ',idle:'ПРОСТОЙ',mine:'МАЙНИНГ',test:'ТЕСТ',dead:'СГОРЕЛ'},
  zone:{ok:'норма',warm:'тепло',hot:'троттлинг',crit:'перегрев!',dead:'сгорел'},
  u:{mhz:'МГц',gb:'ГБ',mb:'МБ',gbs:'ГБ/с',cs:'°C/с',w:'Вт',nm:'нм',v:'В',pcs:'шт'},
  time:{h:'ч',m:'м',s:'с'},
  die:{demolish:'🗑',clear:'✕',clearArm:'Точно? +{n}',demolishTitle:'Режим сноса: клик по блоку удаляет его (+50% возврат)',clearTitle:'Убрать все блоки с возвратом 50%',gridTitle:'Тяните блок из палитры. ПКМ по блоку — удалить. Перетаскивание — перенос.'},
  pal:{title:'Склад блоков · 8 типов'},
  burn:{title:'💀 Авария: чип сгорел',text:'Блоки уничтожены. Соберите новый или восстановите прежний.',repair:'🔧 Ремонт за {n} ◈',repairTitle:'Восстановить блоки (разгон сбросится)',repairPoor:'Не хватает ◈ — соберите чип с нуля'},
  warn:{vram:'⚠ VRAM не работает: нужен контроллер памяти.',cores:'Разместите ядра, чтобы майнить и тестировать.',crit:'🔥 Критический нагрев! Выключите нагрузку или улучшите охлаждение.',hot:'🟠 Троттлинг −15%: чипу жарко. Охлаждение или андервольт помогут.'},
  chip:{power:'⚡ Питание',cool:'❄ Охлаждение',coolNone:'не куплено',coolOn:'включено',coolOff:'выключено',mine:'⛏ Майнинг',test:'▶ Тест',testRun:'⏹ Тест идёт',
    freq:'Частота',volt:'Напряжение',base:'база',max:'макс',limit:'лимит',at:'при',undervolt:'0.85 В — андервольт',pll:'PLL+{n}',
    market:'Курс SIC',powerTitle:'Питание чипа. Без питания майнинг и тест недоступны',coolTitle:'Охлаждение. Работает после покупки апгрейда',
    mineTitle:'Майнинг: пассивный доход, но чип греется',testTitle:'Тест: рендер куба с честным FPS от параметров чипа',marketTitle:'Курс SiCoin слегка колеблется',
    heatTitle:'Нагрев = ядра × МГц × В / нм × K_heat × растекание',dissTitle:'Отвод растёт с температурой. Паспортный = уровень × 5.5 °C/с'},
  spec:{cores:'Ядра',freq:'Частота',volt:'Напр., В',proc:'Узел, нм',vram:'VRAM, ГБ',cache:'Кэш, МБ',bw:'ПС, ГБ/с',boost:'Бусты %',spread:'Растек. %',cool:'Охл.',tdp:'TDP, Вт',hash:'Хеш MH/s',fps:'FPS',rate:'Курс',
    boostTitle:'Тензорные блоки ускоряют хешрейт, ROP — FPS',spreadTitle:'Теплораспределители снижают нагрев всего чипа',hashTitle:'Хешрейт = ядра × эфф.МГц × (1+ПС×0.01) × 0.08 × (1+0.12×тензоры)'},
  up:{max:'МАКС',lvl:'Ур.'},
  cools:['Нет','Воздух','Радиатор','Жидкость','Азот'],
  stats:{mined:'Добыто',placed:'Блоков',burns:'Аварий',repairs:'Ремонтов',time:'В работе'},
  test:{frame:'кадр {ms} мс',frameNone:'кадр —',actual:'факт {n} к/с',stop:'⏹',stopTitle:'Остановить тест',faces:'Грани',trails:'Шлейф',rot:'Вращ.',shot:'📷',shotTitle:'Сохранить кадр в PNG',
    facesTitle:'Полупрозрачные грани куба',trailsTitle:'Шлейф подчёркивает низкий FPS',rotTitle:'Скорость вращения (только визуал)',formulaTitle:'FPS считается из параметров чипа, а не из железа вашего компьютера',
    formula:'FPS = min(60, {c}×{f}МГц×({v}ГБ+{k}×0.1)×{K}×{m}) = {r}',throttled:' · троттлинг ×{k}',
    ovBurn:'💀 Чип сгорел. Отремонтируйте его на посту сборки.',ovPower:'Чип выключен — тест недоступен.',ovCores:'Нет ядер — рендерить нечем.',ovStop:'Тест остановлен. Куб вращается с честным FPS от параметров чипа.',ovMem:'0 FPS: нет видеопамяти. Поставьте VRAM (+контроллер) или кэш.',
    actCrystal:'К посту сборки',actPower:'⚡ Включить и тест',actStart:'▶ Запустить тест',hudBit:'CT-100 · 1280×800 · 32 бит',hudStop:'— рендер остановлен —',hudThr:'ТРОТТЛИНГ ×{k}'},
  task:{power:'Пит.',cool:'Охл.',mine:'Майн',test:'Тест',trayTitle:'Температура кристалла'},
  sys:{title:'Щит управления',ok:'Принято',reset:'Новая смена…',resetArm:'Точно сбросить всё?',
    body:'<b>CHIP TYCOON</b> · цех №7 · ревизия 5.0<br>Симулятор чипмейкера: 8 типов блоков, майнинг, разгон и честный FPS.<br><br>Ваш чип: {cores} ядер · {mhz} МГц · {nm} нм · {blocks} блоков<br>Добыто: {mined} ◈ · аварий: {burns}<br>Чистые HTML/CSS/JS · без библиотек<br>Вентиляция цеха: в норме'},
  off:{title:'⛏ Ночная смена',text:'Пока вас не было (<b>{time}</b>), цех продолжал майнить.',note:'Хешрейт {hash} MH/s · курс {rate} ◈/MH·с',cap:'Учтён лимит 8 часов. ',ok:'Принято'},
  foot:{keys:'P питание · M майнинг · T тест · O охлаждение · D снос · F экран · L язык · Esc отмена',saved:'💾 журнал записан',note:'данные смены хранятся локально · рев. 5.0 · без зависимостей'},
  toast:{welcome:'👋 Смена началась. Включите питание, запустите майнинг — и следите за температурой.',
    land:'↻ Цех работает в горизонтальном режиме.',
    grant:'🏭 Касса цеха выдала грант: 15 ◈. Соберите новый чип!',noMoneyRepair:'Не хватает ◈ на ремонт. Соберите чип с нуля.',
    repaired:'🔧 Чип восстановлен! Разгон сброшен к базовым значениям.',newDie:'🌱 Новый кристалл заложен. Удачной смены!',
    removed:'♻ {name} снят: +{n} ◈',noCores:'Нет ядер — нагрузка остановлена.',
    warm:'🟡 Тепло: 70°C+. Впереди троттлинг.',hot:'🟠 Троттлинг: доход и FPS −15%. Снизьте частоту/напряжение или улучшите охлаждение!',
    crit:'🔴 КРИТИЧЕСКИЙ НАГРЕВ! 100°C — чип сгорит. Срочно выключите нагрузку!',burned:'💀 Чип сгорел при 100°C! Блоки уничтожены.',
    coolBought:'❄ Охлаждение куплено и включено!',upgraded:'{icon} {name}: уровень {lvl}',ach:'🏆 Награда «{name}»! +{n} ◈',
    soundOn:'🔊 Звук цеха включён',soundOff:'🔇 Звук цеха выключен',pseudoFs:'⛶ Полный экран недоступен — цех развёрнут горизонтально на весь экран.',
    noSave:'⚠ Журнал недоступен — данные только до закрытия вкладки.',corrupt:'Журнал повреждён — начата новая смена.',
    reset:'🏭 Цех сброшен. Новая смена!',shot:'📷 Кадр сохранён.',shotFail:'Не удалось сохранить кадр.',
    noMoneyBlock:'Не хватает ◈ для покупки блока.',occupied:'Здесь нельзя разместить блок.',returned:'Здесь занято — блок вернулся на место.',
    noMoney:'Не хватает ◈.',noMoneyUp:'Не хватает ◈ на этот апгрейд.',coolFirst:'Сначала купите охлаждение в апгрейдах.',
    powerFirst:'Сначала включите питание чипа.',needCore:'Нужно хотя бы одно ядро на кристалле.',burnedPower:'Чип сгорел — отремонтируйте или соберите новый.',
    placeFirst:'Сначала разместите блоки на кристалле.',cleared:'♻ Пост очищен: +{n} ◈',armed:'{name}: {desc}. Кликайте по кристаллу · ПКМ/Esc — отмена',lang:'🌐 Язык: русский'},
  tip:{price:'цена {n} ◈',onDie:'на кристалле {n} шт',del:'ПКМ — снять (+{n} ◈)',drag:'тяните — перенос',palHint:'тяните на кристалл или кликните и ставьте кликами',upMax:'МАКС'},
  blocks:{
    core:{name:'Ядро',short:'Ядро',eff:'+1 ядро',desc:'+1 ядро',info:'Вычислительное ядро — главная рабочая сила чипа. Умножает и хешрейт, и FPS. Больше ядер = больше доход и кадры, но и больше тепла.'},
    vram:{name:'VRAM',short:'VRAM',eff:'+2 ГБ',desc:'+2 ГБ видеопамяти',info:'Видеопамять хранит данные для рендера: +2 ГБ к формуле FPS. Не работает без хотя бы одного контроллера памяти.'},
    cache:{name:'Кэш L2',short:'Кэш',eff:'+1 МБ',desc:'+1 МБ кэша (FPS)',info:'Сверхбыстрая память рядом с ядрами. Каждый МБ добавляет 0.1 к множителю памяти в формуле FPS.'},
    mc:{name:'Контроллер памяти',short:'MC',eff:'+28 ГБ/с',desc:'+28 ГБ/с, включает VRAM',info:'Мост между ядрами и VRAM: +28 ГБ/с пропускной способности (бонус к хешрейту и FPS) и оживляет всю VRAM.'},
    tensor:{name:'Тензорный блок',short:'TNS',eff:'+12% хеш',desc:'+12% к хешрейту',info:'Матричный ускоритель для хеш-алгоритмов: +12% к хешрейту всего чипа. FPS не меняется.'},
    rop:{name:'Видеовыход (ROP)',short:'ROP',eff:'+15% FPS',desc:'+15% к FPS',info:'Блок растеризации собирает готовые пиксели: +15% к FPS в тесте куба. На майнинг не влияет.'},
    spreader:{name:'Теплораспределитель',short:'HS',eff:'−8% тепла',desc:'−8% нагрева чипа',info:'Медная крышка растекает тепло: −8% тепловыделения всего чипа (множится). Занимает 2×2 клетки.'},
    pll:{name:'Тактовый генератор',short:'PLL',eff:'+25 МГц',desc:'+25 МГц к базе',info:'PLL синхронизирует кристалл: +25 МГц к базовой частоте. Разгон тянется от новой базы.'}},
  ups:{freq:{name:'Тактовая частота',desc:'+50 МГц к базовой частоте'},proc:{name:'Техпроцесс',desc:'Тоньше узел — холоднее и быстрее',next:'−тепло, +{n} МГц'},
    cool:{name:'Охлаждение',desc:'Отвод тепла под нагрузкой'},volt:{name:'Лимит напряжения',desc:'Выше лимит — выше разгон (и жар)'},
    dCore:{name:'Скидка на ядра',desc:'−8% к цене блока «Ядро»'},dVram:{name:'Скидка на VRAM',desc:'−8% к цене блока VRAM'}},
  achs:{power:{name:'Первый пуск',desc:'Включить питание'},trick:{name:'Ручеёк монет',desc:'Доход 1 ◈/с'},cool:{name:'Холодный расчёт',desc:'Купить охлаждение'},
    core8:{name:'Многоядерность',desc:'8 ядер'},p14:{name:'Тонкая плёнка',desc:'14 нм'},fps60:{name:'Полный кадр',desc:'60 FPS в тесте'},
    all8:{name:'Полный набор',desc:'Все 8 типов блоков'},tens6:{name:'Тензорная ферма',desc:'6 тензорных блоков'},
    core24:{name:'Кремниевый цех',desc:'24 ядра'},h1k:{name:'Криптоферма',desc:'1000 MH/s'},p5:{name:'Пять нанометров',desc:'5 нм'},
    nitro:{name:'Азотный монстр',desc:'Азотное охлаждение'},phnx:{name:'Феникс',desc:'Отремонтировать чип'},lesson:{name:'Урок термодинамики',desc:'Первая авария'}}
},
en:{
  appTitle:'CHIP TYCOON — shop floor 7',logoSmall:'Shop 7 · line CT-100 · shift B',
  langTitle:'Переключить на русский',fsIn:'Fullscreen — landscape (F)',fsOut:'Exit fullscreen (F)',muteOn:'Sound: on',muteOff:'Sound: off',
  rotate:'Rotate your phone to landscape',
  tabs:{crystal:'Die',upgrades:'Upgrades',test:'Test',awards:'Awards'},
  win:{die:'Assembly station CT-100',chip:'Chip console',dock:'Shop log'},
  cap:{min:'Minimize',max:'Maximize',close:'Close'},
  stat:{bal:'SIC balance',inc:'income/s'},
  statTitle:{bal:'SiCoin balance (◈)',hash:'Hashrate = cores × eff.clock × (1+BW×0.01) × 0.08 × tensor boost',inc:'Income = hashrate × SiCoin rate',temp:'Die temperature. 100°C = burnout'},
  status:{off:'OFF',idle:'IDLE',mine:'MINING',test:'TEST',dead:'BURNED'},
  zone:{ok:'normal',warm:'warm',hot:'throttling',crit:'overheat!',dead:'burned'},
  u:{mhz:'MHz',gb:'GB',mb:'MB',gbs:'GB/s',cs:'°C/s',w:'W',nm:'nm',v:'V',pcs:'pcs'},
  time:{h:'h',m:'m',s:'s'},
  die:{demolish:'🗑',clear:'✕',clearArm:'Sure? +{n}',demolishTitle:'Demolish mode: click a block to remove (+50% refund)',clearTitle:'Remove all blocks with 50% refund',gridTitle:'Drag a block from the palette. Right-click removes. Drag to move.'},
  pal:{title:'Parts store · 8 types'},
  burn:{title:'💀 Failure: chip burned',text:'All blocks destroyed. Build a new one or restore.',repair:'🔧 Repair for {n} ◈',repairTitle:'Restore blocks (overclock resets)',repairPoor:'Not enough ◈ — rebuild from scratch'},
  warn:{vram:'⚠ VRAM inactive: you need a memory controller.',cores:'Place cores to mine and test.',crit:'🔥 Critical heat! Stop the load or improve cooling.',hot:'🟠 Throttling −15%: chip is hot. Cooling or undervolt helps.'},
  chip:{power:'⚡ Power',cool:'❄ Cooling',coolNone:'not bought',coolOn:'on',coolOff:'off',mine:'⛏ Mining',test:'▶ Test',testRun:'⏹ Running',
    freq:'Clock',volt:'Voltage',base:'base',max:'max',limit:'limit',at:'at',undervolt:'0.85 V — undervolt',pll:'PLL+{n}',
    market:'SIC rate',powerTitle:'Chip power. Mining and test require power',coolTitle:'Cooling. Works after buying the upgrade',
    mineTitle:'Mining: passive income, chip heats up',testTitle:'Test: cube render with honest FPS from chip parameters',marketTitle:'SiCoin rate fluctuates slightly',
    heatTitle:'Heat = cores × MHz × V / nm × K_heat × spreading',dissTitle:'Dissipation grows with temperature. Rated = level × 5.5 °C/s'},
  spec:{cores:'Cores',freq:'Clock',volt:'Volt, V',proc:'Node, nm',vram:'VRAM, GB',cache:'Cache, MB',bw:'BW, GB/s',boost:'Boosts %',spread:'Spread %',cool:'Cool',tdp:'TDP, W',hash:'Hash MH/s',fps:'FPS',rate:'Rate',
    boostTitle:'Tensor blocks boost hashrate, ROP boosts FPS',spreadTitle:'Heat spreaders reduce total chip heat',hashTitle:'Hashrate = cores × eff.MHz × (1+BW×0.01) × 0.08 × (1+0.12×tensors)'},
  up:{max:'MAX',lvl:'Lv.'},
  cools:['None','Air','Heatsink','Liquid','Nitrogen'],
  stats:{mined:'Mined',placed:'Blocks',burns:'Failures',repairs:'Repairs',time:'Uptime'},
  test:{frame:'frame {ms} ms',frameNone:'frame —',actual:'actual {n} fps',stop:'⏹',stopTitle:'Stop the test',faces:'Faces',trails:'Trails',rot:'Spin',shot:'📷',shotTitle:'Save frame as PNG',
    facesTitle:'Translucent cube faces',trailsTitle:'Trails emphasize low FPS',rotTitle:'Rotation speed (visual only)',formulaTitle:'FPS is computed from chip parameters, not your real hardware',
    formula:'FPS = min(60, {c}×{f}MHz×({v}GB+{k}×0.1)×{K}×{m}) = {r}',throttled:' · throttling ×{k}',
    ovBurn:'💀 Chip burned out. Repair it at the assembly station.',ovPower:'Chip is off — test unavailable.',ovCores:'No cores — nothing to render with.',ovStop:'Test stopped. The cube spins at honest FPS from chip parameters.',ovMem:'0 FPS: no video memory. Add VRAM (+controller) or cache.',
    actCrystal:'To assembly',actPower:'⚡ Power on & test',actStart:'▶ Start test',hudBit:'CT-100 · 1280×800 · 32-bit',hudStop:'— render stopped —',hudThr:'THROTTLED ×{k}'},
  task:{power:'Pwr',cool:'Cool',mine:'Mine',test:'Test',trayTitle:'Die temperature'},
  sys:{title:'Control cabinet',ok:'Acknowledge',reset:'New shift…',resetArm:'Really reset everything?',
    body:'<b>CHIP TYCOON</b> · shop floor 7 · revision 5.0<br>Chipmaker simulator: 8 block types, mining, overclocking and honest FPS.<br><br>Your chip: {cores} cores · {mhz} MHz · {nm} nm · {blocks} blocks<br>Mined: {mined} ◈ · failures: {burns}<br>Pure HTML/CSS/JS · no libraries<br>Shop ventilation: nominal'},
  off:{title:'⛏ Night shift',text:'While you were away (<b>{time}</b>), the shop kept mining.',note:'Hashrate {hash} MH/s · rate {rate} ◈/MH·s',cap:'8-hour cap applied. ',ok:'Acknowledge'},
  foot:{keys:'P power · M mining · T test · O cooling · D demolish · F screen · L lang · Esc cancel',saved:'💾 log written',note:'shift data stored locally · rev. 5.0 · no dependencies'},
  toast:{welcome:'👋 Shift started. Power on, start mining — and watch the temperature.',
    land:'↻ The shop runs in landscape mode.',
    grant:'🏭 The shop fund issued a grant: 15 ◈. Build a new chip!',noMoneyRepair:'Not enough ◈ to repair. Build from scratch.',
    repaired:'🔧 Chip restored! Overclock reset to base.',newDie:'🌱 New die laid down. Good shift!',
    removed:'♻ {name} removed: +{n} ◈',noCores:'No cores — load stopped.',
    warm:'🟡 Warm: 70°C+. Throttling ahead.',hot:'🟠 Throttling: income and FPS −15%. Lower clock/voltage or improve cooling!',
    crit:'🔴 CRITICAL HEAT! 100°C burns the chip. Stop the load now!',burned:'💀 Chip burned at 100°C! All blocks destroyed.',
    coolBought:'❄ Cooling purchased and enabled!',upgraded:'{icon} {name}: level {lvl}',ach:'🏆 Award “{name}”! +{n} ◈',
    soundOn:'🔊 Shop sound on',soundOff:'🔇 Shop sound off',pseudoFs:'⛶ Fullscreen unavailable — the shop is stretched landscape across the screen.',
    noSave:'⚠ Log unavailable — data lasts until the tab closes.',corrupt:'Log corrupted — new shift started.',
    reset:'🏭 Shop reset. New shift!',shot:'📷 Frame saved.',shotFail:'Could not save frame.',
    noMoneyBlock:'Not enough ◈ to buy the block.',occupied:'Cannot place a block here.',returned:'Occupied — block returned to its place.',
    noMoney:'Not enough ◈.',noMoneyUp:'Not enough ◈ for this upgrade.',coolFirst:'Buy cooling in Upgrades first.',
    powerFirst:'Turn on chip power first.',needCore:'You need at least one core.',burnedPower:'Chip burned — repair or build a new one.',
    placeFirst:'Place blocks on the die first.',cleared:'♻ Station cleared: +{n} ◈',armed:'{name}: {desc}. Click the die to place · RMB/Esc — cancel',lang:'🌐 Language: English'},
  tip:{price:'price {n} ◈',onDie:'on die: {n} pcs',del:'RMB — remove (+{n} ◈)',drag:'drag to move',palHint:'drag onto the die, or click and place with clicks',upMax:'MAX'},
  blocks:{
    core:{name:'Core',short:'Core',eff:'+1 core',desc:'+1 core',info:'A compute core — the main workforce. Multiplies both hashrate and FPS. More cores = more income and frames, but more heat.'},
    vram:{name:'VRAM',short:'VRAM',eff:'+2 GB',desc:'+2 GB video memory',info:'Video memory stores render data: +2 GB in the FPS formula. Inactive without a memory controller.'},
    cache:{name:'L2 cache',short:'Cache',eff:'+1 MB',desc:'+1 MB cache (FPS)',info:'Ultra-fast memory next to the cores. Each MB adds 0.1 to the memory multiplier in the FPS formula.'},
    mc:{name:'Memory controller',short:'MC',eff:'+28 GB/s',desc:'+28 GB/s, enables VRAM',info:'Bridge between cores and VRAM: +28 GB/s bandwidth (bonus to hashrate and FPS) and activates all VRAM.'},
    tensor:{name:'Tensor unit',short:'TNS',eff:'+12% hash',desc:'+12% hashrate',info:'Matrix accelerator for hash algorithms: +12% total hashrate. FPS unchanged.'},
    rop:{name:'Render output (ROP)',short:'ROP',eff:'+15% FPS',desc:'+15% FPS',info:'Raster operations unit assembles pixels: +15% FPS in the cube test. No effect on mining.'},
    spreader:{name:'Heat spreader',short:'HS',eff:'−8% heat',desc:'−8% chip heat',info:'A copper lid spreads heat: −8% total heat output (multiplicative). Occupies 2×2 cells.'},
    pll:{name:'Clock generator',short:'PLL',eff:'+25 MHz',desc:'+25 MHz base',info:'The PLL synchronizes the die: +25 MHz base clock. The overclock slider stretches from the new base.'}},
  ups:{freq:{name:'Base clock',desc:'+50 MHz to base clock'},proc:{name:'Process node',desc:'Smaller node — cooler, faster',next:'−heat, +{n} MHz'},
    cool:{name:'Cooling',desc:'Heat dissipation under load'},volt:{name:'Voltage limit',desc:'Higher limit — more overclock (and heat)'},
    dCore:{name:'Core discount',desc:'−8% core block price'},dVram:{name:'VRAM discount',desc:'−8% VRAM block price'}},
  achs:{power:{name:'First start',desc:'Turn on power'},trick:{name:'Coin trickle',desc:'Income 1 ◈/s'},cool:{name:'Cold calculation',desc:'Buy cooling'},
    core8:{name:'Multi-core',desc:'8 cores'},p14:{name:'Thin film',desc:'14 nm'},fps60:{name:'Full frame',desc:'60 FPS in test'},
    all8:{name:'Full set',desc:'All 8 block types'},tens6:{name:'Tensor farm',desc:'6 tensor units'},
    core24:{name:'Silicon shop',desc:'24 cores'},h1k:{name:'Crypto farm',desc:'1000 MH/s'},p5:{name:'Five nanometers',desc:'5 nm'},
    nitro:{name:'Nitrogen monster',desc:'Nitrogen cooling'},phnx:{name:'Phoenix',desc:'Repair a burned chip'},lesson:{name:'Thermodynamics lesson',desc:'First failure'}}
}};
function t(key,vars){
  const get=o=>key.split('.').reduce((a,k)=>a&&a[k],o);
  let s=get(I18N[state.lang]);if(s==null)s=get(I18N.ru);if(s==null)return key;
  if(vars)for(const k in vars)s=s.split('{'+k+'}').join(vars[k]);
  return s;
}
const U=k=>t('u.'+k),BL=k=>I18N[state.lang].blocks[k],UP=k=>I18N[state.lang].ups[k],AH=k=>I18N[state.lang].achs[k];
const coolName=i=>I18N[state.lang].cools[i];

/* ==================== STATE ==================== */
const SAVE_KEY='chipTycoonSave';
const GRID_W=12,GRID_H=8,FREQ_MIN=200;
const K_HEAT=.28,K_COOL=5.5,K_HASH=.08,K_FPS=.0038,BASE_RATE=.01;
const COL={amber:'#e8b21f',cyan:'#4fb3bf',green:'#79c04a'};
const PROCS=[{nm:28,freq:0},{nm:14,freq:100},{nm:7,freq:250},{nm:5,freq:450}];
const COOLS=[{p:0},{p:1},{p:3},{p:9},{p:28}];
const BLOCK_TYPES={
  core:{label:'CORE',w:1,h:1,price:12,color:'#5b87a8'},vram:{label:'VRAM',w:2,h:1,price:30,color:'#9a7ab0'},
  cache:{label:'L2',w:1,h:1,price:18,color:'#4fb3bf'},mc:{label:'MC',w:1,h:2,price:22,color:'#d9722a'},
  tensor:{label:'TNS',w:1,h:1,price:40,color:'#c05a4a'},rop:{label:'ROP',w:2,h:1,price:35,color:'#d9a520'},
  spreader:{label:'HS',w:2,h:2,price:50,color:'#9aa3a8'},pll:{label:'PLL',w:1,h:1,price:45,color:'#79a03a'}
};
const BLOCK_ORDER=['core','vram','cache','mc','tensor','rop','spreader','pll'];
const ZONE_IDX={ok:0,warm:1,hot:2,crit:3,dead:4};
const WINS=['die','chip','dock'];
function defaultState(){
  return{
    v:3,lang:'ru',balance:25,nextId:5,
    blocks:[{id:1,t:'mc',x:3,y:3},{id:2,t:'vram',x:4,y:2},{id:3,t:'core',x:4,y:3},{id:4,t:'cache',x:5,y:3}],
    up:{freq:0,proc:0,cool:0,volt:0,dCore:0,dVram:0},
    freq:500,volt:1,power:false,coolOn:false,load:'none',
    temp:25,burned:false,repair:null,ach:{},tut:0,grantAt:0,
    stats:{mined:0,burns:0,repairs:0,placed:0,time:0},
    view:{faces:true,trails:true,speed:1},
    wins:{die:{min:false,closed:false},chip:{min:false,closed:false},dock:{min:false,closed:false}},
    focus:null,muted:false,tab:'crystal',dock:'upgrades',rateT:0,savedAt:Date.now()
  };
}
let state=defaultState(),spec=null,fresh=true,storageOK=true,lastTick=performance.now(),prevZoneIdx=0;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const coarseMQ=matchMedia('(pointer:coarse)');
const lowPower=()=>coarseMQ.matches||innerWidth<760;

/* ---- геометрия сцены: при повороте в ландшафт координаты пересчитываем ---- */
const stageEl=$('stage');
const rotated=()=>document.body.classList.contains('force-land');
const vp=()=>rotated()?{w:innerHeight,h:innerWidth}:{w:innerWidth,h:innerHeight};
function pt(e){return rotated()?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};}
function srect(el){
  const r=el.getBoundingClientRect();
  if(!rotated())return{left:r.left,top:r.top,width:r.width,height:r.height,right:r.right,bottom:r.bottom};
  const left=r.top,top=innerWidth-r.left-r.width,width=r.height,height=r.width;
  return{left,top,width,height,right:left+width,bottom:top+height};
}
function fmt(n){if(!isFinite(n))n=0;if(n>=1e9)return(n/1e9).toFixed(2)+'B';if(n>=1e6)return(n/1e6).toFixed(2)+'M';if(n>=1e4)return(n/1e3).toFixed(1)+'K';if(n>=1e3)return(n/1e3).toFixed(2)+'K';if(n>=100)return n.toFixed(0);if(n>=10)return n.toFixed(1);return n.toFixed(2);}
const fmtPrice=n=>Math.round(n).toLocaleString(state.lang==='ru'?'ru-RU':'en-US');
function fmtDur(s){const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=Math.floor(s%60),T=t('time');if(h>0)return h+T.h+' '+m+T.m;if(m>0)return m+T.m+' '+sec+T.s;return sec+T.s;}
function setText(el,s){if(el&&el.__t!==s){el.__t=s;el.textContent=s;}}
function setCls(el,c,on){if(el&&el.__c!==c+on){el.__c=c+on;el.classList.toggle(c,on);}}
function blockPrice(tt){const d=tt==='core'?state.up.dCore:tt==='vram'?state.up.dVram:0;return Math.max(1,Math.round(BLOCK_TYPES[tt].price*(1-.08*d)));}
const throttleK=x=>x<80?1:x<90?.85:.55;
const zoneOf=x=>x<70?'ok':x<80?'warm':x<90?'hot':x<100?'crit':'dead';
const coolActive=()=>state.power&&state.coolOn&&state.up.cool>0;
const curRate=()=>BASE_RATE*(1+.18*Math.sin(state.rateT/40)+.07*Math.sin(state.rateT/9.7));

/* ==================== ORIENTATION ==================== */
function touchDevice(){return coarseMQ.matches||(navigator.maxTouchPoints>0&&Math.min(innerWidth,innerHeight)<900);}
function updateOrientation(){
  const force=touchDevice()&&innerHeight>innerWidth;
  const was=rotated();
  document.body.classList.toggle('force-land',force);
  if(force){
    stageEl.style.left=innerWidth+'px';stageEl.style.top='0px';
    stageEl.style.width=innerHeight+'px';stageEl.style.height=innerWidth+'px';
  }else{
    stageEl.style.left='';stageEl.style.top='';stageEl.style.width='';stageEl.style.height='';
  }
  if(force!==was){cancelDrag();hideTip();}
  fx.resize();fitDie();fitCube();cubeDirty=true;
  if(force&&!updateOrientation._hinted){updateOrientation._hinted=true;toast(t('rotate'),'info',5200);}
  if(!force)updateOrientation._hinted=false;
}
async function lockLandscape(){
  try{if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape');}catch(e){}
  updateOrientation();
}
function unlockOrientation(){try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}}

/* ==================== ECONOMY ==================== */
function computeSpec(){
  const c={core:0,vram:0,cache:0,mc:0,tensor:0,rop:0,spreader:0,pll:0};
  for(const b of state.blocks)c[b.t]++;
  const proc=PROCS[state.up.proc],nm=proc.nm;
  const baseFreq=500+state.up.freq*50+proc.freq+c.pll*25;
  const vMax=+(1+state.up.volt*.05).toFixed(2);
  const maxFreq=Math.max(FREQ_MIN,Math.round(baseFreq+(state.volt-1)*1500));
  state.volt=clamp(state.volt,.85,vMax);
  state.freq=clamp(Math.round(state.freq/10)*10,FREQ_MIN,maxFreq);
  const k=throttleK(state.temp),effFreq=state.freq*k;
  const vramRaw=c.vram*2,vramEff=c.mc>0?vramRaw:0,bw=c.mc*28+vramEff*2;
  const hashMul=1+.12*c.tensor,fpsMul=1+.15*c.rop,heatMul=Math.pow(.92,c.spreader);
  const hash=c.core*effFreq*(1+bw*.01)*K_HASH*hashMul,rate=curRate();
  const fps=Math.min(60,c.core*effFreq*(vramEff+c.cache*.1)*K_FPS*fpsMul);
  const heat=c.core*state.freq*state.volt/nm*(K_HEAT*Math.pow(nm/28,2))*heatMul;
  const dissRef=COOLS[state.up.cool].p*K_COOL;
  const dissNow=coolActive()?dissRef*Math.max(0,(state.temp-25)/50):0;
  spec={cores:c.core,vramRaw,vramEff,cache:c.cache,mc:c.mc,tensor:c.tensor,rop:c.rop,spreader:c.spreader,pll:c.pll,
    nm,baseFreq,maxFreq,vMax,k,effFreq,bw,hashMul,fpsMul,heatMul,spreadPct:Math.round((1-heatMul)*100),
    hash,rate,income:hash*rate,fps,heat,dissRef,dissNow,tdp:Math.round(heat*10),coolName:coolName(state.up.cool)};
}
function economyTick(dt){
  if(state.power&&!state.burned&&state.load==='mine'&&spec.cores>0){const g=spec.income*dt;state.balance+=g;state.stats.mined+=g;}
  state.rateT+=Math.min(dt,5);
}
function watchdog(){
  if(!state.blocks.length&&state.balance<blockPrice('core')&&Date.now()-state.grantAt>60000){
    state.grantAt=Date.now();state.balance=Math.max(state.balance,15);toast(t('toast.grant'),'info');
  }
}

/* ==================== THERMAL ==================== */
function thermalTick(dt){
  let x=state.temp;const steps=Math.max(1,Math.ceil(dt/.1)),h=dt/steps;
  for(let i=0;i<steps;i++){
    if(state.burned||!state.power)x+=(25-x)*Math.min(1,h*(coolActive()||state.coolOn&&state.up.cool>0?.8:.45));
    else if(state.load==='none'){const eq=coolActive()?35:50;x+=(eq-x)*Math.min(1,h*.3);}
    else{
      const diss=coolActive()?spec.dissRef*Math.max(0,(x-25)/50):0,net=spec.heat-diss;
      if(net>0)x+=Math.min(net,30)*h;else{const fl=coolActive()?35:50;x=Math.max(fl,x+Math.max(net,-25)*h);}
    }
    if(x>=100){state.temp=100;burnChip();return;}
  }
  state.temp=x;
}
function zoneWarnings(){
  const z=state.burned?'dead':zoneOf(state.temp),idx=ZONE_IDX[z];
  if(idx>prevZoneIdx&&!state.burned){
    if(z==='warm'){toast(t('toast.warm'),'warn');AudioFX.play('warn');}
    if(z==='hot'){toast(t('toast.hot'),'warn');AudioFX.play('warn');}
    if(z==='crit'){toast(t('toast.crit'),'danger',6000);AudioFX.play('crit');}
  }
  prevZoneIdx=idx;
}
function burnChip(){
  if(state.burned)return;
  const cost=Math.ceil(state.blocks.reduce((s,b)=>s+blockPrice(b.t),0)*.3);
  state.repair={blocks:state.blocks.map(b=>({...b})),cost};
  state.blocks=[];state.burned=true;state.power=false;state.load='none';
  state.freq=spec.baseFreq;state.volt=1;state.stats.burns++;
  renderBlocks();
  const r=srect(gridEl),v=vp();
  fx.burn(r.width>0&&r.left<v.w?r.left+r.width/2:v.w/2,r.height>0?r.top+r.height/2:120);
  $('app').classList.remove('shake');void $('app').offsetWidth;$('app').classList.add('shake');
  const bf=$('burnFlash');bf.classList.remove('on');void bf.offsetWidth;bf.classList.add('on');
  AudioFX.play('burn');toast(t('toast.burned'),'danger',7000);save();
}
function repairChip(){
  if(!state.repair)return;
  const{blocks,cost}=state.repair;
  if(state.balance<cost){toast(t('toast.noMoneyRepair'),'warn');AudioFX.play('error');return;}
  state.balance-=cost;state.blocks=blocks;state.repair=null;state.burned=false;state.temp=25;state.volt=1;
  computeSpec();state.freq=spec.baseFreq;state.stats.repairs++;
  renderBlocks();computeSpec();toast(t('toast.repaired'),'success');AudioFX.play('buy');save();
}

/* ==================== CRYSTAL ==================== */
const gridEl=$('grid'),blocksLayer=$('blocksLayer'),previewLayer=$('previewLayer'),ghost=$('dragGhost'),dieBox=$('dieBox');
let pvCells=[],demolish=false,drag=null;
function buildGrid(){const f=document.createDocumentFragment();for(let i=0;i<GRID_W*GRID_H;i++){const d=document.createElement('div');f.appendChild(d);pvCells.push(d);}previewLayer.appendChild(f);}
function fitDie(){
  const wrap=dieBox.querySelector('.die-wrap');
  const cw=dieBox.clientWidth-20,ch=dieBox.clientHeight-20;
  if(cw<40||ch<40)return;
  const w=Math.max(60,Math.min(cw,ch*1.5));
  gridEl.style.width=Math.round(w)+'px';gridEl.style.height=Math.round(w/1.5)+'px';
  wrap.style.width=Math.round(w+18)+'px';
}
function overlaps(a,b){const A=BLOCK_TYPES[a.t],B=BLOCK_TYPES[b.t];return a.x<b.x+B.w&&a.x+A.w>b.x&&a.y<b.y+B.h&&a.y+A.h>b.y;}
function canPlace(tt,x,y,ex){const b=BLOCK_TYPES[tt];if(x<0||y<0||x+b.w>GRID_W||y+b.h>GRID_H)return false;const p={t:tt,x,y};return!state.blocks.some(b=>b.id!==ex&&overlaps(p,b));}
function renderBlocks(){
  hideTip();blocksLayer.innerHTML='';
  state.blocks.forEach((b,i)=>{
    const bt=BLOCK_TYPES[b.t],el=document.createElement('div');
    el.className='block b-'+b.t;el.dataset.id=b.id;
    el.style.left=`calc(${b.x/GRID_W*100}% + 2px)`;el.style.top=`calc(${b.y/GRID_H*100}% + 2px)`;
    el.style.width=`calc(${bt.w/GRID_W*100}% - 4px)`;el.style.height=`calc(${bt.h/GRID_H*100}% - 4px)`;
    el.style.setProperty('--d',(i*.17%2.4)+'s');
    const sp=document.createElement('span');sp.textContent=bt.label;el.appendChild(sp);
    const del=document.createElement('button');del.className='del';del.textContent='✕';del.title=t('tip.del',{n:Math.floor(blockPrice(b.t)*.5)});el.appendChild(del);
    blocksLayer.appendChild(el);
  });
}
function placeBlock(tt,x,y){
  const price=blockPrice(tt);
  if(state.balance<price){toast(t('toast.noMoneyBlock'),'warn');AudioFX.play('error');return false;}
  if(!canPlace(tt,x,y)){toast(t('toast.occupied'),'warn');return false;}
  state.balance-=price;state.blocks.push({id:state.nextId++,t:tt,x,y});state.stats.placed++;
  if(state.burned){state.burned=false;state.repair=null;state.temp=25;prevZoneIdx=0;toast(t('toast.newDie'),'success');}
  renderBlocks();computeSpec();
  const r=srect(gridEl),bt=BLOCK_TYPES[tt];
  fx.sparkAt(r.left+(x+bt.w/2)*r.width/GRID_W,r.top+(y+bt.h/2)*r.height/GRID_H,bt.color,7);
  AudioFX.play('place');save();return true;
}
function removeBlock(id){
  const i=state.blocks.findIndex(b=>b.id===id);if(i<0)return;
  const b=state.blocks[i],refund=Math.floor(blockPrice(b.t)*.5);
  state.blocks.splice(i,1);state.balance+=refund;
  renderBlocks();computeSpec();autoStop();AudioFX.play('remove');
  toast(t('toast.removed',{name:BL(b.t).name,n:refund}),'info',1800);save();
}
function autoStop(){if(state.load!=='none'&&spec.cores===0){state.load='none';toast(t('toast.noCores'),'warn');}}
function startDrag(tt,fromId,e){
  cancelDrag();hideTip();const bt=BLOCK_TYPES[tt],p=pt(e);
  drag={t:tt,w:bt.w,h:bt.h,fromId:fromId??null,armed:false,downX:p.x,downY:p.y,moved:false,over:false,ax:0,ay:0,lastX:p.x,lastY:p.y};
  ghost.className='b-'+tt;ghost.id='dragGhost';ghost.querySelector('span').textContent=bt.label;ghost.style.display='flex';
  document.body.classList.add('dragging');
  if(fromId!=null){const el=blocksLayer.querySelector(`[data-id="${fromId}"]`);if(el)el.classList.add('lifting');}
  moveGhost(p.x,p.y);
}
function endDrag(){
  if(!drag)return;
  if(drag.fromId!=null){const el=blocksLayer.querySelector(`[data-id="${drag.fromId}"]`);if(el)el.classList.remove('lifting');}
  drag=null;ghost.style.display='none';clearPreview();document.body.classList.remove('dragging');
  document.querySelectorAll('.pal-item.armed-src').forEach(el=>el.classList.remove('armed-src'));
}
function cancelDrag(){endDrag();}
function clearPreview(){for(const c of pvCells)if(c.className)c.className='';}
function paintPreview(x,y,w,h,ok){clearPreview();for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++){const c=pvCells[(y+dy)*GRID_W+(x+dx)];if(c)c.className=ok?'pv-ok':'pv-bad';}}
function moveGhost(px,py){
  if(!drag)return;drag.lastX=px;drag.lastY=py;
  const r=srect(gridEl),over=r.width>0&&px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom,cw=r.width/GRID_W,ch=r.height/GRID_H;
  if(over){
    const cx=Math.floor((px-r.left)/cw),cy=Math.floor((py-r.top)/ch);
    const ax=clamp(cx-Math.floor((drag.w-1)/2),0,GRID_W-drag.w),ay=clamp(cy-Math.floor((drag.h-1)/2),0,GRID_H-drag.h);
    drag.ax=ax;drag.ay=ay;drag.over=true;
    const ok=canPlace(drag.t,ax,ay,drag.fromId),afford=drag.fromId!=null||state.balance>=blockPrice(drag.t);
    paintPreview(ax,ay,drag.w,drag.h,ok&&afford);
    ghost.style.left=(r.left+ax*cw+2)+'px';ghost.style.top=(r.top+ay*ch+2)+'px';
    ghost.style.width=(drag.w*cw-4)+'px';ghost.style.height=(drag.h*ch-4)+'px';
    ghost.classList.toggle('bad',!(ok&&afford));
    ghost.querySelector('i').textContent=!ok?'✕':!afford?t('toast.noMoney'):drag.fromId!=null?'↔':fmtPrice(blockPrice(drag.t))+' ◈';
  }else{
    drag.over=false;clearPreview();const s=Math.max(30,cw||36);
    ghost.style.left=(px-drag.w*s/2)+'px';ghost.style.top=(py-drag.h*s/2)+'px';
    ghost.style.width=drag.w*s+'px';ghost.style.height=drag.h*s+'px';ghost.classList.remove('bad');
    ghost.querySelector('i').textContent=BL(drag.t).short;
  }
}
function tryDrop(){
  const d=drag;
  if(!d.over){
    if(d.fromId==null&&!d.moved){
      d.armed=true;const src=document.querySelector(`.pal-item[data-block="${d.t}"]`);if(src)src.classList.add('armed-src');
      const bl=BL(d.t);toast(t('toast.armed',{name:bl.name,desc:bl.desc}),'info',3800);return;
    }
    endDrag();return;
  }
  const ok=canPlace(d.t,d.ax,d.ay,d.fromId);
  if(d.fromId!=null){
    if(ok){const b=state.blocks.find(x=>x.id===d.fromId);if(b){b.x=d.ax;b.y=d.ay;renderBlocks();computeSpec();AudioFX.play('place');save();}}
    else toast(t('toast.returned'),'warn',2000);
    endDrag();return;
  }
  if(!ok){toast(t('toast.occupied'),'warn',2000);endDrag();return;}
  if(state.balance<blockPrice(d.t)){toast(t('toast.noMoneyBlock'),'warn',2200);AudioFX.play('error');endDrag();return;}
  placeBlock(d.t,d.ax,d.ay);endDrag();
}

/* ==================== UPGRADES ==================== */
const UPGRADES=[
  {id:'freq',icon:'⚡',max:99,price:l=>Math.round(50*Math.pow(1.55,l)),
    now:l=>`${t('up.lvl')}${l} · ${t('chip.base')} ${500+l*50+PROCS[state.up.proc].freq+spec.pll*25}`,next:l=>`→ ${550+l*50+PROCS[state.up.proc].freq+spec.pll*25} ${U('mhz')}`},
  {id:'proc',icon:'🔬',max:3,price:l=>[150,600,2400][l],
    now:l=>`${PROCS[l].nm} ${U('nm')}`,next:l=>`→ ${PROCS[l+1].nm} ${U('nm')} · ${UP('proc').next.replace('{n}',PROCS[l+1].freq-PROCS[l].freq)}`},
  {id:'cool',icon:'❄',max:4,price:l=>[35,140,550,2200][l],
    now:l=>`${coolName(l)} · ${fmt(COOLS[l].p*K_COOL)}`,next:l=>`→ ${coolName(l+1)} · ${fmt(COOLS[l+1].p*K_COOL)} ${U('cs')}`},
  {id:'volt',icon:'🔌',max:7,price:l=>Math.round(60*Math.pow(1.7,l)),
    now:l=>`${t('chip.max')} ${(1+l*.05).toFixed(2)} ${U('v')}`,next:l=>`→ ${(1+(l+1)*.05).toFixed(2)} ${U('v')}`},
  {id:'dCore',icon:'🏷',max:5,price:l=>Math.round(80*Math.pow(1.9,l)),
    now:l=>`−${l*8}% · ${fmtPrice(blockPrice('core'))} ◈`,next:l=>`→ −${(l+1)*8}%`},
  {id:'dVram',icon:'🏷',max:5,price:l=>Math.round(70*Math.pow(1.9,l)),
    now:l=>`−${l*8}% · ${fmtPrice(blockPrice('vram'))} ◈`,next:l=>`→ −${(l+1)*8}%`}
];
const upRefs={};
function buildUpgrades(){
  const wrap=$('upList');wrap.innerHTML='';
  for(const u of UPGRADES){
    const card=document.createElement('div');card.className='up-card';card.dataset.up=u.id;
    card.innerHTML=`<div class="up-ico">${u.icon}</div><div class="up-info"><b>${UP(u.id).name}</b><span class="up-desc">${UP(u.id).desc}</span><span class="up-now"></span></div>`;
    const btn=document.createElement('button');btn.className='btn up-buy';btn.addEventListener('click',e=>buyUpgrade(u.id,e));
    card.appendChild(btn);wrap.appendChild(card);
    upRefs[u.id]={card,btn,now:card.querySelector('.up-now')};
  }
}
function buyUpgrade(id,e){
  const u=UPGRADES.find(x=>x.id===id),lvl=state.up[id];if(lvl>=u.max)return;
  const price=u.price(lvl);
  if(state.balance<price){toast(t('toast.noMoneyUp'),'warn',2000);AudioFX.play('error');return;}
  state.balance-=price;state.up[id]=lvl+1;
  if(id==='freq'||id==='proc'){computeSpec();state.freq=Math.max(state.freq,spec.baseFreq);}
  if(id==='cool'&&state.up.cool===1){state.coolOn=true;toast(t('toast.coolBought'),'success');}
  computeSpec();AudioFX.play('buy');
  if(e){const p=pt(e);fx.sparkAt(p.x,p.y,COL.cyan,10);}
  toast(t('toast.upgraded',{icon:u.icon,name:UP(id).name,lvl:state.up[id]}),'success',2400);save();
}
const ACHIEVEMENTS=[
  {id:'power',icon:'⚡',reward:10,test:()=>state.power},
  {id:'trick',icon:'🪙',reward:25,test:()=>state.load==='mine'&&spec.income>=1},
  {id:'cool',icon:'❄',reward:30,test:()=>state.up.cool>=1},
  {id:'core8',icon:'▦',reward:80,test:()=>spec.cores>=8},
  {id:'p14',icon:'🔬',reward:100,test:()=>state.up.proc>=1},
  {id:'fps60',icon:'🎞',reward:150,test:()=>state.load==='test'&&spec.fps>=59.5},
  {id:'all8',icon:'🧩',reward:250,test:()=>{const s=new Set();for(const b of state.blocks)s.add(b.t);return s.size>=8;}},
  {id:'tens6',icon:'🧮',reward:150,test:()=>spec.tensor>=6},
  {id:'core24',icon:'🏭',reward:300,test:()=>spec.cores>=24},
  {id:'h1k',icon:'📈',reward:400,test:()=>state.load==='mine'&&spec.hash>=1000},
  {id:'p5',icon:'🧪',reward:500,test:()=>state.up.proc>=3},
  {id:'nitro',icon:'🧊',reward:600,test:()=>state.up.cool>=4},
  {id:'phnx',icon:'🔥',reward:50,test:()=>state.stats.repairs>=1},
  {id:'lesson',icon:'💀',reward:15,test:()=>state.stats.burns>=1}
];
const achRefs={};
function buildAchievements(){
  const wrap=$('achList');wrap.innerHTML='';
  for(const a of ACHIEVEMENTS){
    const el=document.createElement('div');el.className='ach';
    el.title=AH(a.id).name+' — '+AH(a.id).desc;
    el.innerHTML=`<span class="ach-i">${a.icon}</span><div class="ach-b"><b>${AH(a.id).name}</b><span>${AH(a.id).desc}</span></div><span class="ach-r">+${a.reward}</span>`;
    wrap.appendChild(el);achRefs[a.id]=el;
  }
}
function achievementsCheck(){
  for(const a of ACHIEVEMENTS){
    if(!state.ach[a.id]&&a.test()){
      state.ach[a.id]=true;state.balance+=a.reward;
      toast(t('toast.ach',{name:AH(a.id).name,n:a.reward}),'success',5000);AudioFX.play('ach');
      const r=srect($('hBal'));fx.sparkAt(r.left+r.width/2,r.top+r.height/2,COL.amber,12);save();
    }
  }
}

/* ==================== AUDIO: гул цеха ==================== */
const AudioFX={
  ctx:null,master:null,n:{},last:{},
  ensure(){
    if(!this.ctx){
      try{
        const AC=window.AudioContext||window.webkitAudioContext;this.ctx=new AC();const c=this.ctx;
        this.master=c.createGain();this.master.gain.value=state.muted?0:.5;this.master.connect(c.destination);
        const humGain=c.createGain();humGain.gain.value=0;humGain.connect(this.master);
        const h50=c.createOscillator();h50.type='sine';h50.frequency.value=50;
        const h100=c.createOscillator();h100.type='sine';h100.frequency.value=100;
        const g100=c.createGain();g100.gain.value=.4;h50.connect(humGain);h100.connect(g100);g100.connect(humGain);
        const humLfo=c.createOscillator();humLfo.frequency.value=.31;const humLfoG=c.createGain();humLfoG.gain.value=.012;
        humLfo.connect(humLfoG);humLfoG.connect(humGain.gain);
        const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);
        for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
        const fanSrc=c.createBufferSource();fanSrc.buffer=nb;fanSrc.loop=true;
        const fanHp=c.createBiquadFilter();fanHp.type='highpass';fanHp.frequency.value=120;
        const fanLp=c.createBiquadFilter();fanLp.type='lowpass';fanLp.frequency.value=400;
        const fanGain=c.createGain();fanGain.gain.value=0;
        fanSrc.connect(fanHp);fanHp.connect(fanLp);fanLp.connect(fanGain);fanGain.connect(this.master);
        const fanLfo=c.createOscillator();fanLfo.frequency.value=.7;const fanLfoG=c.createGain();fanLfoG.gain.value=.008;
        fanLfo.connect(fanLfoG);fanLfoG.connect(fanGain.gain);
        const whOsc=c.createOscillator();whOsc.type='sine';whOsc.frequency.value=2300;
        const whGain=c.createGain();whGain.gain.value=0;whOsc.connect(whGain);whGain.connect(this.master);
        // вентиляция подвала — слышна всегда, едва
        const roomSrc=c.createBufferSource();roomSrc.buffer=nb;roomSrc.loop=true;
        const roomLp=c.createBiquadFilter();roomLp.type='lowpass';roomLp.frequency.value=180;
        const roomGain=c.createGain();roomGain.gain.value=0;roomSrc.connect(roomLp);roomLp.connect(roomGain);roomGain.connect(this.master);
        h50.start();h100.start();humLfo.start();fanSrc.start();fanLfo.start();whOsc.start();roomSrc.start();
        this.n={humGain,fanLp,fanGain,whOsc,whGain,roomGain};
      }catch(e){this.ctx=null;}
    }
    if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume();
  },
  set(p,v,tau){const k=p.__k||(p.__k=Math.random());if(this.last[k]!==v){this.last[k]=v;p.setTargetAtTime(v,this.ctx.currentTime,tau);}},
  ambience(){
    if(!this.ctx)return;const n=this.n;
    const on=state.power&&!state.burned&&!state.muted,load=on&&state.load!=='none',cool=on&&state.coolOn&&state.up.cool>0;
    const heat=clamp((state.temp-30)/70,0,1);
    this.set(n.roomGain.gain,state.muted?0:.009,1.2);
    this.set(n.humGain.gain,on?.05:0,.5);
    this.set(n.fanGain.gain,on?(.016+(cool?.05:0)+(load?.03:0)+heat*.05):0,.6);
    this.set(n.fanLp.frequency,350+heat*950+(cool?state.up.cool*130:0),.7);
    this.set(n.whGain.gain,load?.009:0,.4);
    this.set(n.whOsc.frequency,2200+Math.min(1400,spec.hash*.05),.5);
  },
  tone(f0,f1,dur,type,vol,when=0){
    if(!this.ctx||state.muted)return;const t0=this.ctx.currentTime+when;
    const o=this.ctx.createOscillator(),g=this.ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t0+dur);
    g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    o.connect(g);g.connect(this.master);o.start(t0);o.stop(t0+dur+.02);
  },
  noise(dur,f0,f1,vol){
    if(!this.ctx||state.muted)return;const t0=this.ctx.currentTime,n=Math.floor(this.ctx.sampleRate*dur);
    const buf=this.ctx.createBuffer(1,n,this.ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const src=this.ctx.createBufferSource();src.buffer=buf;
    const f=this.ctx.createBiquadFilter();f.type='bandpass';f.Q.value=.8;
    f.frequency.setValueAtTime(f0,t0);f.frequency.exponentialRampToValueAtTime(f1,t0+dur);
    const g=this.ctx.createGain();g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    src.connect(f);f.connect(g);g.connect(this.master);src.start(t0);src.stop(t0+dur);
  },
  play(name){
    if(!this.ctx||state.muted)return;
    switch(name){
      case 'click':this.tone(900,700,.04,'square',.06);break;
      case 'place':this.tone(300,420,.06,'triangle',.16);this.noise(.05,1400,600,.06);break;
      case 'remove':this.tone(220,130,.09,'triangle',.14);break;
      case 'buy':this.tone(523,523,.07,'triangle',.16);this.tone(784,784,.1,'triangle',.16,.07);break;
      case 'power':this.tone(50,170,.55,'sawtooth',.11);this.noise(1,180,900,.13);this.tone(392,392,.12,'triangle',.07,.12);this.tone(523,523,.16,'triangle',.07,.26);break;
      case 'poweroff':this.tone(170,45,.45,'sawtooth',.09);break;
      case 'test':this.tone(440,880,.18,'triangle',.14);break;
      case 'warn':this.tone(880,880,.09,'square',.1);this.tone(880,880,.09,'square',.1,.15);break;
      case 'crit':this.tone(1100,1100,.08,'square',.13);this.tone(1100,1100,.08,'square',.13,.12);this.tone(1100,1100,.08,'square',.13,.24);break;
      case 'burn':this.noise(.7,2600,280,.65);this.tone(120,30,.5,'sine',.5);break;
      case 'ach':this.tone(660,660,.09,'triangle',.15);this.tone(880,880,.09,'triangle',.15,.09);this.tone(1320,1320,.14,'triangle',.15,.18);break;
      case 'error':this.tone(150,110,.14,'square',.1);break;
      case 'relay':this.noise(.035,2200,700,.055);break;
    }
  },
  setMuted(m){if(this.master)this.master.gain.value=m?0:.5;this.last={};}
};

/* ==================== FX ==================== */
const fx={
  cv:$('fx'),ctx:null,parts:[],had:false,
  resize(){const v=vp(),d=Math.min(devicePixelRatio||1,lowPower()?1.25:1.5);this.cv.width=Math.round(v.w*d);this.cv.height=Math.round(v.h*d);this.cv.style.width=v.w+'px';this.cv.style.height=v.h+'px';this.ctx=this.cv.getContext('2d');this.ctx.setTransform(d,0,0,d,0,0);},
  burn(x,y){
    for(let i=0;i<70;i++){const a=Math.random()*Math.PI*2,s=120+Math.random()*420;this.parts.push({k:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-160,g:700,life:.4+Math.random()*.9,max:1.3,c:['#ffd60a','#ff9500','#e04b3a','#fff3d6'][i%4],r:1+Math.random()*2.2});}
    for(let i=0;i<26;i++)this.parts.push({k:'m',x:x+(Math.random()-.5)*80,y:y+(Math.random()-.5)*40,vx:(Math.random()-.5)*50,vy:-40-Math.random()*60,g:0,life:1.6+Math.random()*1.6,max:3.2,r:8+Math.random()*14});
    if(this.parts.length>450)this.parts.splice(0,this.parts.length-450);
  },
  sparkAt(x,y,color,n){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=50+Math.random()*160;this.parts.push({k:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,g:420,life:.3+Math.random()*.5,max:.8,c:color,r:1+Math.random()*1.6});}},
  step(dt){
    if(!this.ctx)return;const v=vp();
    if(!this.parts.length){if(this.had){this.ctx.clearRect(0,0,v.w,v.h);this.had=false;}return;}
    this.had=true;const c=this.ctx;c.clearRect(0,0,v.w,v.h);
    for(let i=this.parts.length-1;i>=0;i--){
      const p=this.parts[i];p.life-=dt;if(p.life<=0){this.parts.splice(i,1);continue;}
      p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const a=clamp(p.life/p.max,0,1);
      if(p.k==='s'){c.globalAlpha=a;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();}
      else{p.r+=16*dt;c.globalAlpha=a*.26;c.fillStyle='#8a857c';c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();}
    }
    c.globalAlpha=1;
  },
  clear(){this.parts.length=0;}
};

/* ==================== CUBE ==================== */
const cubeCv=$('cubeCanvas'),cubeWrap=$('cubeWrap'),cubeBox=$('cubeBox');
let cubeCtx=null,rotX=.5,rotY=.7,cubeAcc=0,fpsCount=0,fpsTimer=0,cubeDirty=true,prevRunning=false;
const CV=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
const CE=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
const CF=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
function fitCube(){
  const cw=cubeBox.clientWidth,ch=cubeBox.clientHeight;
  if(cw<40||ch<40)return;
  const w=Math.max(60,Math.min(cw,ch*1.6));
  cubeWrap.style.width=Math.round(w)+'px';cubeWrap.style.height=Math.round(w/1.6)+'px';
  cubeDirty=true;
}
function sizeCube(){
  const w=cubeWrap.clientWidth,h=cubeWrap.clientHeight,d=Math.min(devicePixelRatio||1,lowPower()?1.5:2);
  if(w<10||h<10)return false;
  if(cubeCv.width!==Math.round(w*d)||cubeCv.height!==Math.round(h*d)){
    cubeCv.width=Math.round(w*d);cubeCv.height=Math.round(h*d);
    cubeCtx=cubeCv.getContext('2d',{alpha:false});cubeCtx.setTransform(d,0,0,d,0,0);
    cubeCtx.fillStyle='#0a0d0b';cubeCtx.fillRect(0,0,w,h);cubeDirty=true;
  }
  return true;
}
function project(v,w,h){
  const[x,y,z]=v,cy=Math.cos(rotY),sy=Math.sin(rotY),x1=x*cy+z*sy,z1=-x*sy+z*cy,cx=Math.cos(rotX),sx=Math.sin(rotX),y1=y*cx-z1*sx,z2=y*sx+z1*cx;
  const p=3.1/(z2+4.6),S=Math.min(w,h)*.26;
  return{x:w/2+x1*p*S,y:h/2+y1*p*S,z:z2,n:clamp((1.8-z2)/3.6,0,1)};
}
const mixc=(a,b,x)=>`rgb(${Math.round(a[0]+(b[0]-a[0])*x)},${Math.round(a[1]+(b[1]-a[1])*x)},${Math.round(a[2]+(b[2]-a[2])*x)})`;
function drawCube(dim){
  if(!cubeCtx)return;
  const w=cubeWrap.clientWidth,h=cubeWrap.clientHeight,c=cubeCtx,Q=lowPower()?.3:.5;
  c.fillStyle=state.view.trails&&!dim?'rgba(10,13,11,0.45)':'#0a0d0b';c.fillRect(0,0,w,h);
  c.strokeStyle='rgba(232,178,31,0.05)';c.lineWidth=1;c.beginPath();
  for(let x=0;x<w;x+=28){c.moveTo(x,0);c.lineTo(x,h);}for(let y=0;y<h;y+=28){c.moveTo(0,y);c.lineTo(w,y);}c.stroke();
  const P=CV.map(v=>project(v,w,h)),base=dim?.35:1;
  if(state.view.faces){
    const faces=CF.map((f,i)=>({f,i,z:f.reduce((s,k)=>s+P[k].z,0)/4})).sort((a,b)=>b.z-a.z);
    for(const{f,i}of faces){const n=clamp((1.8-f.reduce((s,k)=>s+P[k].z,0)/4)/3.6,0,1);c.globalAlpha=(.05+.12*n)*base;c.fillStyle=i%2?'#9a7ab0':'#5b87a8';c.beginPath();c.moveTo(P[f[0]].x,P[f[0]].y);for(let k=1;k<4;k++)c.lineTo(P[f[k]].x,P[f[k]].y);c.closePath();c.fill();}
    c.globalAlpha=1;
  }
  const edges=CE.map(e=>({e,z:(P[e[0]].z+P[e[1]].z)/2})).sort((a,b)=>b.z-a.z);
  for(const{e}of edges){const a=P[e[0]],b=P[e[1]],n=clamp((1.8-(a.z+b.z)/2)/3.6,0,1);c.globalAlpha=(.3+.7*n)*base;c.strokeStyle=mixc([80,105,95],[240,226,190],n);c.lineWidth=1+2.2*n;c.shadowColor='rgba(232,178,31,0.28)';c.shadowBlur=4*n*Q*base;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
  c.shadowBlur=0;
  for(const p of P){c.globalAlpha=(.45+.55*p.n)*base;c.fillStyle='#f2ead6';c.beginPath();c.arc(p.x,p.y,2+2.5*p.n,0,7);c.fill();}
  c.globalAlpha=1;c.font='10px "Lucida Console",Consolas,monospace';c.fillStyle='rgba(200,190,160,0.85)';
  c.fillText(t('test.hudBit'),10,16);
  if(dim){c.textAlign='center';c.fillText(t('test.hudStop'),w/2,h-12);c.textAlign='left';}
  else{
    c.fillText(`FPS ${Math.round(spec.fps)} · ${state.freq} ${U('mhz')} · ${state.temp.toFixed(1)}°C`,10,h-10);
    if(spec.k<1){c.fillStyle='#e8963f';c.textAlign='right';c.fillText(t('test.hudThr',{k:spec.k}),w-10,16);c.textAlign='left';}
  }
}

/* ==================== FULLSCREEN ==================== */
const isRealFs=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
const isPseudoFs=()=>document.body.classList.contains('pseudo-fs');
function syncFs(){
  const on=isRealFs()||isPseudoFs();document.body.classList.toggle('fs-on',on);
  const b=$('fsBtn');b.title=on?t('fsOut'):t('fsIn');b.setAttribute('aria-pressed',on);
  updateOrientation();
}
function pseudoFs(){document.body.classList.add('pseudo-fs');lockLandscape();syncFs();toast(t('toast.pseudoFs'),'info',3400);}
async function toggleFs(){
  AudioFX.ensure();
  if(isRealFs()){
    unlockOrientation();
    const ex=document.exitFullscreen||document.webkitExitFullscreen;
    try{if(ex)await ex.call(document);}catch(e){}
    syncFs();return;
  }
  if(isPseudoFs()){document.body.classList.remove('pseudo-fs');unlockOrientation();syncFs();return;}
  const el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen;
  if(req){
    try{await req.call(el,{navigationUI:'hide'});await lockLandscape();}
    catch(e){pseudoFs();return;}
  }else pseudoFs();
  syncFs();
}

/* ==================== SAVE ==================== */
function save(){
  state.savedAt=Date.now();if(!storageOK)return;
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}
  catch(e){storageOK=false;toast(t('toast.noSave'),'warn',6000);return;}
  const si=$('saveInd');si.classList.add('flash');clearTimeout(save._t);save._t=setTimeout(()=>si.classList.remove('flash'),900);
}
function loadSave(){
  let raw=null;try{raw=localStorage.getItem(SAVE_KEY);}catch(e){storageOK=false;}
  if(!raw){fresh=true;return;}
  fresh=false;
  try{
    const s=JSON.parse(raw);if(!s||s.v!==3)throw new Error('bad');
    const d=defaultState();
    state={...d,...s,up:{...d.up,...s.up},stats:{...d.stats,...s.stats},view:{...d.view,...s.view},ach:{...(s.ach||{})}};
    state.wins={};for(const k of WINS)state.wins[k]={min:false,closed:false,...((s.wins||{})[k]||{})};
    const arr=(Array.isArray(s.blocks)?s.blocks:[]).filter(b=>b&&BLOCK_TYPES[b.t]&&Number.isInteger(b.x)&&Number.isInteger(b.y)&&b.x>=0&&b.y>=0&&b.x+BLOCK_TYPES[b.t].w<=GRID_W&&b.y+BLOCK_TYPES[b.t].h<=GRID_H);
    const kept=[];for(const b of arr)if(!kept.some(k=>overlaps(k,b)))kept.push({id:+b.id||0,t:b.t,x:b.x,y:b.y});
    state.blocks=kept;state.nextId=kept.reduce((m,b)=>Math.max(m,b.id+1),1);
    state.balance=Math.max(0,+state.balance||0);state.temp=clamp(+state.temp||25,25,99);
    state.freq=+state.freq||500;state.volt=+state.volt||1;state.lang=s.lang==='en'?'en':'ru';
    if(!['crystal','upgrades','test','awards'].includes(state.tab))state.tab='crystal';
    if(!['upgrades','test','awards'].includes(state.dock))state.dock='upgrades';
    if(!WINS.includes(state.focus))state.focus=null;
    if(state.burned||!state.power)state.load='none';
    if(state.load==='test')state.load='none';
    if(state.repair&&(!Array.isArray(state.repair.blocks)||!(state.repair.cost>=0)))state.repair=null;
  }catch(e){state=defaultState();fresh=true;toast(t('toast.corrupt'),'warn');}
}
function applyOffline(){
  if(fresh)return;
  const away=(Date.now()-(state.savedAt||Date.now()))/1000;if(away<60)return;
  if(!(state.power&&state.load==='mine'&&!state.burned&&spec.cores>0))return;
  const tm=Math.min(away,8*3600),gained=spec.hash*BASE_RATE*tm;if(gained<1)return;
  state.balance+=gained;state.stats.mined+=gained;
  setText($('offAmount'),'+'+fmt(gained)+' ◈');
  $('offText').innerHTML=t('off.text',{time:fmtDur(tm)});
  setText($('offNote'),(away>8*3600?t('off.cap'):'')+t('off.note',{hash:fmt(spec.hash),rate:BASE_RATE}));
  $('offlineModal').classList.remove('hidden');
}

/* ==================== UI ==================== */
const palRefs={};
function buildPalette(){
  const wrap=$('palette');wrap.innerHTML='';
  for(const tt of BLOCK_ORDER){
    const bt=BLOCK_TYPES[tt],bl=BL(tt),el=document.createElement('div');
    el.className='pal-item';el.dataset.block=tt;
    const sw=document.createElement('div');sw.className='swatch sw-'+tt;sw.style.gridTemplateColumns=`repeat(${bt.w},8px)`;
    for(let i=0;i<bt.w*bt.h;i++)sw.appendChild(document.createElement('i'));
    el.appendChild(sw);
    const info=document.createElement('div');info.className='p-info';
    info.innerHTML=`<span class="p-name">${bl.short}</span>`;
    const price=document.createElement('span');price.className='p-price';
    const pb=document.createElement('b'),ps=document.createElement('s');price.appendChild(ps);price.appendChild(pb);
    info.appendChild(price);el.appendChild(info);
    const size=document.createElement('span');size.className='p-size';size.textContent=bt.w+'×'+bt.h;el.appendChild(size);
    wrap.appendChild(el);palRefs[tt]={el,pb,ps};
  }
}
function toast(msg,type='info',ttl=4200){
  const wrap=$('toasts');while(wrap.children.length>=4)wrap.removeChild(wrap.firstChild);
  const el=document.createElement('div');el.className='toast '+type;el.textContent=msg;wrap.appendChild(el);
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),260);},ttl);
}
const tip=$('tip');let tipFor=null;
function showTip(el,p){
  if(drag)return;let html='';
  if(el.classList.contains('pal-item')){
    const tt=el.dataset.block,bt=BLOCK_TYPES[tt],bl=BL(tt);
    html=`<div class="tip-head"><i style="background:${bt.color}"></i><b>${bl.name}</b><span>${bt.w}×${bt.h}</span></div><p>${bl.info}</p><div class="tip-foot">${bl.eff} · ${t('tip.price',{n:fmtPrice(blockPrice(tt))})}<br>${t('tip.palHint')}</div>`;
  }else if(el.classList.contains('block')){
    const b=state.blocks.find(x=>x.id===+el.dataset.id);if(!b)return;
    const bt=BLOCK_TYPES[b.t],bl=BL(b.t),n=state.blocks.filter(x=>x.t===b.t).length;
    html=`<div class="tip-head"><i style="background:${bt.color}"></i><b>${bl.name}</b><span>${bt.w}×${bt.h}</span></div><p>${bl.info}</p><div class="tip-foot">${bl.eff} · ${t('tip.onDie',{n})}<br>${t('tip.del',{n:Math.floor(blockPrice(b.t)*.5)})} · ${t('tip.drag')}</div>`;
  }else if(el.classList.contains('up-card')){
    const u=UPGRADES.find(x=>x.id===el.dataset.up);if(!u)return;const lvl=state.up[u.id];
    html=`<div class="tip-head"><i style="background:${COL.amber}"></i><b>${u.icon} ${UP(u.id).name}</b><span>${t('up.lvl')}${lvl}</span></div><p>${UP(u.id).desc}</p><div class="tip-foot">${u.now(lvl)}${lvl<u.max?' · '+fmtPrice(u.price(lvl))+' ◈':' · '+t('up.max')}</div>`;
  }else return;
  tip.innerHTML=html;tip.classList.add('show');tipFor=el;placeTip(p.x,p.y);
}
function hideTip(){if(tipFor){tip.classList.remove('show');tipFor=null;}}
function placeTip(x,y){
  const v=vp(),w=tip.offsetWidth,h=tip.offsetHeight;
  let L=x+16,T=y+18;
  if(L+w>v.w-8)L=x-w-14;
  if(T+h>v.h-8)T=y-h-12;
  tip.style.left=Math.max(8,L)+'px';tip.style.top=Math.max(8,T)+'px';
}
function applyWindows(){
  for(const id of WINS){
    const w=state.wins[id],p=$('win-'+id);
    p.classList.toggle('min',w.min);p.classList.toggle('closed',w.closed);
    p.classList.toggle('focus-target',state.focus===id);
    p.classList.toggle('inactive',state.focus?state.focus!==id:(id==='dock'?state.tab==='crystal':state.tab!=='crystal'));
  }
  document.querySelector('.layout').classList.toggle('focus',!!state.focus);
  document.querySelectorAll('[data-act="max"]').forEach(b=>b.classList.toggle('active',state.focus===b.dataset.win));
  requestAnimationFrame(()=>{fitDie();fitCube();});
}
function applyView(){
  const dockTab=state.tab==='crystal'?state.dock:state.tab;
  for(const k of ['upgrades','test','awards'])$('dock-'+k).classList.toggle('hidden',k!==dockTab);
  document.querySelectorAll('.dtab').forEach(b=>b.classList.toggle('active',b.dataset.dock===dockTab));
  document.querySelectorAll('.task-btn').forEach(b=>b.classList.toggle('active',b.dataset.task===state.tab));
  applyWindows();
}
function setTab(tab){
  state.tab=tab;
  if(tab!=='crystal')state.dock=tab;
  if(tab==='crystal'){state.wins.die.closed=false;state.wins.die.min=false;state.wins.chip.closed=false;state.wins.chip.min=false;}
  else{state.wins.dock.closed=false;state.wins.dock.min=false;}
  if(state.focus==='dock'&&tab==='crystal')state.focus=null;
  if((state.focus==='die'||state.focus==='chip')&&tab!=='crystal')state.focus=null;
  cancelDrag();hideTip();applyView();
  if(tab==='test')cubeDirty=true;
}
function tryPower(on){
  if(on&&state.burned){toast(t('toast.burnedPower'),'warn');return false;}
  if(on&&!state.blocks.length){toast(t('toast.placeFirst'),'warn');return false;}
  state.power=on;if(!on)state.load='none';
  AudioFX.play(on?'power':'poweroff');return true;
}
function toggleCool(){if(state.up.cool===0){toast(t('toast.coolFirst'),'warn');return;}state.coolOn=!state.coolOn;AudioFX.play('click');}
function toggleMine(){
  if(state.load==='mine'){state.load='none';AudioFX.play('click');return;}
  if(!state.power){toast(t('toast.powerFirst'),'warn');AudioFX.play('error');pulsePower();return;}
  if(spec.cores===0){toast(t('toast.needCore'),'warn');AudioFX.play('error');return;}
  state.load='mine';AudioFX.play('click');
}
function toggleTest(){
  if(state.load==='test'){state.load='none';AudioFX.play('click');cubeDirty=true;return;}
  if(!state.power){toast(t('toast.powerFirst'),'warn');AudioFX.play('error');pulsePower();return;}
  if(spec.cores===0){toast(t('toast.needCore'),'warn');AudioFX.play('error');return;}
  state.load='test';AudioFX.play('test');setTab('test');cubeDirty=true;
}
function pulsePower(){const sw=$('powerTgl').closest('.chk');sw.classList.add('pulse');setTimeout(()=>sw.classList.remove('pulse'),3200);}
function openSys(){
  $('sysBody').innerHTML=t('sys.body',{cores:spec.cores,mhz:state.freq,nm:spec.nm,blocks:state.blocks.length,mined:fmt(state.stats.mined),burns:state.stats.burns});
  $('sysModal').classList.remove('hidden');AudioFX.play('click');
}
const closeSys=()=>$('sysModal').classList.add('hidden');
function applyLang(){
  document.documentElement.lang=state.lang;document.title=t('appTitle');
  document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-title]').forEach(el=>el.title=t(el.dataset.i18nTitle));
  setText($('langBtn'),state.lang.toUpperCase());
  buildPalette();buildUpgrades();buildAchievements();renderBlocks();
  syncFs();updateUI();save();
}
function toggleLang(){state.lang=state.lang==='ru'?'en':'ru';applyLang();toast(t('toast.lang'),'info',2000);AudioFX.play('click');}

const rateHist=[];let sparkAcc=0;
function updateUI(){
  const running=state.power&&!state.burned&&state.load==='test'&&spec.cores>0;
  const mining=state.power&&!state.burned&&state.load==='mine'&&spec.cores>0;
  const zone=state.burned?'dead':zoneOf(state.temp),per=state.lang==='ru'?'с':'s';
  document.body.dataset.zone=zone;
  document.body.dataset.load=state.power&&!state.burned?state.load:'none';
  document.body.dataset.power=state.power&&!state.burned?'1':'0';
  setText($('hBal'),fmt(state.balance));
  setText($('hHash'),fmt(mining?spec.hash:0));
  setText($('hInc'),(mining?'+'+fmt(spec.income):'0')+'/'+per);
  setText($('hTemp'),state.temp.toFixed(1)+'°');
  setText($('hZone'),t('zone.'+zone));
  const stKey=state.burned?'dead':!state.power?'off':state.load==='mine'?'mine':state.load==='test'?'test':'idle';
  const st=$('hStatus');setText(st,t('status.'+stKey));
  const sc='status st-'+stKey;if(st.__cl!==sc){st.__cl=sc;st.className=sc;}
  setText($('tempBig'),state.temp.toFixed(1));setText($('tempZoneLabel'),t('zone.'+zone));
  $('tempNeedle').style.left=clamp((state.temp-25)/75*100,0,100)+'%';
  const loadOn=state.power&&!state.burned&&state.load!=='none';
  setText($('heatVal'),loadOn?('+'+spec.heat.toFixed(1)+' '+U('cs')):'—');
  setText($('dissVal'),coolActive()?('−'+spec.dissNow.toFixed(1)+' '+U('cs')):'0');
  $('powerTgl').checked=state.power;
  $('coolTgl').checked=state.coolOn&&state.up.cool>0;$('coolTgl').disabled=state.up.cool===0;
  setText($('coolState'),state.up.cool===0?t('chip.coolNone'):state.coolOn?t('chip.coolOn'):t('chip.coolOff'));
  const mb=$('mineBtn'),tb=$('testBtn');
  setCls(mb,'active',state.load==='mine');setCls(tb,'active',state.load==='test');
  setCls(mb,'locked',!state.power||spec.cores===0);setCls(tb,'locked',!state.power||spec.cores===0);
  setText(mb,state.load==='mine'?`⛏ +${fmt(spec.income)}/${per}`:t('chip.mine'));
  setText(tb,state.load==='test'?t('chip.testRun'):t('chip.test'));
  setCls($('qPower'),'on',state.power);setCls($('qCool'),'on',state.coolOn&&state.up.cool>0);setCls($('qCool'),'off',state.up.cool===0);
  setCls($('qMine'),'on',state.load==='mine');setCls($('qTest'),'on',state.load==='test');
  setText($('qTemp'),state.temp.toFixed(0)+'°');setText($('qZone'),t('zone.'+zone));
  const qw=$('qTempWrap'),qc='q-temp z-'+zone;if(qw.__cl!==qc){qw.__cl=qc;qw.className=qc;}
  setText($('trayIcon'),state.burned?'💀':state.load==='mine'?'⛏':state.load==='test'?'▶':state.power?'⏻':'⭘');
  $('trayIcon').title=t('status.'+stKey);
  const loc=state.lang==='ru'?'ru-RU':'en-US',now=new Date();
  setText($('trayClock'),now.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit'}));
  $('trayClock').title=now.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const fs=$('freqSlider'),vs=$('voltSlider');
  fs.max=spec.maxFreq;vs.max=spec.vMax;
  if(document.activeElement!==fs)fs.value=state.freq;
  if(document.activeElement!==vs)vs.value=state.volt;
  setText($('freqVal'),state.freq+' '+U('mhz'));
  setText($('freqBase'),t('chip.base')+' '+spec.baseFreq+(spec.pll?' ('+t('chip.pll',{n:spec.pll*25})+')':''));
  setText($('freqMaxL'),t('chip.max')+' '+spec.maxFreq+' '+t('chip.at')+' '+state.volt.toFixed(2)+U('v'));
  setText($('voltVal'),state.volt.toFixed(2)+' '+U('v'));
  setText($('voltMaxL'),t('chip.limit')+' '+spec.vMax.toFixed(2)+' '+U('v'));
  const span=Math.max(1,spec.maxFreq-FREQ_MIN),pB=clamp((spec.baseFreq-FREQ_MIN)/span*100,0,100),pV=clamp((state.freq-FREQ_MIN)/span*100,0,100);
  const bg=`linear-gradient(90deg,#4a6b2c 0 ${Math.min(pB,pV)}%,#a8571f ${Math.min(pB,pV)}% ${pV}%,#101214 ${pV}% 100%)`;
  if(fs.__bg!==bg){fs.__bg=bg;fs.style.background=bg;}
  const vpct=clamp((state.volt-.85)/Math.max(.01,spec.vMax-.85)*100,0,100);
  const vbg=`linear-gradient(90deg,#4a6b2c 0 ${vpct}%,#101214 ${vpct}% 100%)`;
  if(vs.__bg!==vbg){vs.__bg=vbg;vs.style.background=vbg;}
  setText($('sCores'),String(spec.cores));
  setText($('sFreq'),state.freq+'→'+Math.round(spec.effFreq)+(spec.k<1?'×'+spec.k:''));
  setText($('sVolt'),state.volt.toFixed(2));
  setText($('sProc'),String(spec.nm));
  setText($('sVram'),spec.vramEff+'/'+spec.vramRaw);
  setText($('sCache'),String(spec.cache));
  setText($('sBw'),String(spec.bw));
  setText($('sBoost'),'+'+Math.round((spec.hashMul-1)*100)+'/'+Math.round((spec.fpsMul-1)*100));
  setText($('sSpread'),spec.spreadPct>0?'−'+spec.spreadPct:'0');
  setText($('sCool'),spec.coolName);
  setText($('sTdp'),fmtPrice(spec.tdp));
  setText($('sHash'),fmt(spec.hash));
  setText($('sFps'),spec.fps.toFixed(1));
  setText($('sRate'),spec.rate.toFixed(4));
  setText($('dieNm'),spec.nm+' '+U('nm'));
  setText($('rateVal'),spec.rate.toFixed(4));
  const dir=$('rateDir'),prev=rateHist.length>10?rateHist[rateHist.length-11]:spec.rate,d=spec.rate-prev;
  setText(dir,d>.00005?'▲':d<-.00005?'▼':'◆');dir.className='dir '+(d>.00005?'up':d<-.00005?'down':'');
  for(const tt in palRefs){const r=palRefs[tt],p=blockPrice(tt),base=BLOCK_TYPES[tt].price;setText(r.pb,fmtPrice(p)+'◈');setText(r.ps,p<base?fmtPrice(base):'');setCls(r.el,'poor',state.balance<p);}
  let canCount=0;
  for(const u of UPGRADES){
    const r=upRefs[u.id],lvl=state.up[u.id],maxed=lvl>=u.max,price=maxed?0:u.price(lvl),can=!maxed&&state.balance>=price;
    if(can)canCount++;
    setText(r.now,u.now(lvl)+(maxed?' · '+t('up.max'):' '+u.next(lvl)));
    setText(r.btn,maxed?t('up.max'):fmtPrice(price)+'◈');
    r.btn.disabled=maxed||!can;setCls(r.card,'can',can);setCls(r.card,'maxed',maxed);
  }
  const badge=$('tabUpBadge');setText(badge,String(canCount));setCls(badge,'hidden',canCount===0);
  for(const a of ACHIEVEMENTS)setCls(achRefs[a.id],'done',!!state.ach[a.id]);
  setText($('stMined'),fmt(state.stats.mined));setText($('stPlaced'),String(state.stats.placed));
  setText($('stBurns'),String(state.stats.burns));setText($('stRepairs'),String(state.stats.repairs));
  setText($('stTime'),fmtDur(state.stats.time));
  setCls(gridEl,'mining',mining);setCls(gridEl,'testing',state.load==='test'&&state.power&&!state.burned);
  setCls(gridEl,'burned',state.burned);setCls(gridEl,'demolish',demolish);setCls($('demolishBtn'),'active',demolish);
  setCls($('burnBanner'),'hidden',!state.burned);
  if(state.burned&&state.repair){
    const rb=$('repairBtn');setText(rb,t('burn.repair',{n:fmtPrice(state.repair.cost)}));
    setCls(rb,'locked',state.balance<state.repair.cost);
    rb.title=state.balance<state.repair.cost?t('burn.repairPoor'):t('burn.repairTitle');
  }
  const warn=$('crystalWarn');let wt='';
  if(!state.burned){
    if(spec.vramRaw>0&&spec.mc===0)wt=t('warn.vram');
    else if(spec.cores===0)wt=t('warn.cores');
    else if(zone==='crit')wt=t('warn.crit');
    else if(zone==='hot')wt=t('warn.hot');
  }
  setText(warn,wt);setCls(warn,'hidden',!wt);
  if(state.power)state.tut|=1;if(state.load==='mine')state.tut|=2;if(state.up.cool>0)state.tut|=4;
  const fb=$('fpsBox'),fv=running?Math.round(spec.fps):0;
  setText($('fpsBig'),running?String(fv):'—');
  const fc='fps-box sunken '+(fv<15?'fps-red':fv<=30?'fps-yellow':'fps-green');
  if(fb.__cl!==fc){fb.__cl=fc;fb.className=fc;}
  setText($('fpsFrame'),running&&spec.fps>.05?t('test.frame',{ms:(1000/spec.fps).toFixed(1)}):t('test.frameNone'));
  setText($('fpsFormula'),t('test.formula',{c:spec.cores,f:Math.round(spec.effFreq),v:spec.vramEff,k:spec.cache,K:K_FPS,m:spec.fpsMul.toFixed(2),r:spec.fps.toFixed(1)})+(spec.k<1?t('test.throttled',{k:spec.k}):''));
  const ov=$('cubeOverlay'),ca=$('cubeAction');let msg='',btn='',mode='';
  if(state.burned){msg=t('test.ovBurn');btn=t('test.actCrystal');mode='crystal';}
  else if(!state.power){msg=t('test.ovPower');btn=t('test.actPower');mode='power';}
  else if(spec.cores===0){msg=t('test.ovCores');btn=t('test.actCrystal');mode='crystal';}
  else if(state.load!=='test'){msg=t('test.ovStop');btn=t('test.actStart');mode='start';}
  else if(spec.fps<.05){msg=t('test.ovMem');btn=t('test.actCrystal');mode='crystal';}
  setCls(ov,'hidden',!msg);
  if(msg){setText($('cubeMsg'),msg);setText(ca,btn);ca.dataset.mode=mode;}
  if(document.activeElement!==$('vSpeed'))$('vSpeed').value=state.view.speed;
  $('vFaces').checked=state.view.faces;$('vTrails').checked=state.view.trails;
  setText($('vSpeedVal'),'×'+(+state.view.speed).toFixed(1));
  const mu=$('muteBtn');setText(mu,state.muted?'🔇':'🔊');setCls(mu,'muted',state.muted);mu.title=state.muted?t('muteOff'):t('muteOn');
  AudioFX.ambience();
}
function drawSpark(){
  const cv=$('rateCanvas'),c=cv.getContext('2d'),d=Math.min(devicePixelRatio||1,2);
  if(cv.width!==120*d){cv.width=120*d;cv.height=26*d;c.setTransform(d,0,0,d,0,0);}
  c.clearRect(0,0,120,26);if(rateHist.length<2)return;
  const min=Math.min(...rateHist),max=Math.max(...rateHist),span=Math.max(1e-6,max-min);
  c.beginPath();rateHist.forEach((v,i)=>{const x=i/(rateHist.length-1)*118+1,y=23-((v-min)/span)*20;i?c.lineTo(x,y):c.moveTo(x,y);});
  c.strokeStyle=COL.amber;c.lineWidth=1.4;c.stroke();
  c.lineTo(119,25);c.lineTo(1,25);c.closePath();
  const g=c.createLinearGradient(0,0,0,26);g.addColorStop(0,'rgba(232,178,31,0.28)');g.addColorStop(1,'rgba(232,178,31,0)');c.fillStyle=g;c.fill();
}

/* ==================== INPUT ==================== */
function bindUI(){
  document.querySelectorAll('.dtab').forEach(b=>b.addEventListener('click',()=>{setTab(b.dataset.dock);AudioFX.play('click');}));
  document.querySelectorAll('.task-btn').forEach(b=>b.addEventListener('click',()=>{setTab(b.dataset.task);AudioFX.play('click');}));
  document.addEventListener('click',e=>{
    const wb=e.target.closest('[data-win]');
    if(wb){
      const id=wb.dataset.win,act=wb.dataset.act,w=state.wins[id];
      if(act==='min'){w.min=!w.min;if(w.min&&state.focus===id)state.focus=null;}
      else if(act==='max'){state.focus=state.focus===id?null:id;w.min=false;w.closed=false;if(id==='dock'&&state.tab==='crystal')state.tab=state.dock;}
      else if(act==='close'){
        w.closed=true;if(state.focus===id)state.focus=null;
        if(id==='dock'&&state.tab!=='crystal')state.tab='crystal';
        else if(id!=='dock'&&state.tab==='crystal'&&!['die','chip'].some(k=>!state.wins[k].closed))state.tab=state.dock;
      }
      applyView();AudioFX.play('click');save();return;
    }
    const del=e.target.closest('.del');
    if(del){const bl=del.closest('.block');if(bl){removeBlock(+bl.dataset.id);updateUI();}}
  });
  $('powerTgl').addEventListener('change',e=>{if(!tryPower(e.target.checked))e.target.checked=state.power;updateUI();});
  $('coolTgl').addEventListener('change',e=>{if(state.up.cool===0){e.target.checked=false;toast(t('toast.coolFirst'),'warn');return;}state.coolOn=e.target.checked;AudioFX.play('click');});
  $('mineBtn').addEventListener('click',()=>{toggleMine();updateUI();});
  $('testBtn').addEventListener('click',()=>{toggleTest();updateUI();});
  $('repairBtn').addEventListener('click',()=>{repairChip();updateUI();});
  $('freqSlider').addEventListener('input',e=>{state.freq=+e.target.value;computeSpec();updateUI();});
  $('voltSlider').addEventListener('input',e=>{state.volt=+e.target.value;computeSpec();updateUI();});
  $('demolishBtn').addEventListener('click',()=>{demolish=!demolish;cancelDrag();AudioFX.play('click');updateUI();});
  const cb=$('clearBtn');
  cb.addEventListener('click',()=>{
    if(!state.blocks.length)return;
    if(!cb.dataset.armed){
      const refund=Math.floor(state.blocks.reduce((s,b)=>s+blockPrice(b.t)*.5,0));
      cb.dataset.armed='1';cb.textContent=t('die.clearArm',{n:fmtPrice(refund)});cb.classList.add('armed');
      clearTimeout(cb._t);cb._t=setTimeout(()=>{delete cb.dataset.armed;cb.textContent=t('die.clear');cb.classList.remove('armed');},3000);return;
    }
    clearTimeout(cb._t);delete cb.dataset.armed;cb.textContent=t('die.clear');cb.classList.remove('armed');
    const refund=Math.floor(state.blocks.reduce((s,b)=>s+blockPrice(b.t)*.5,0));
    state.blocks=[];state.balance+=refund;renderBlocks();computeSpec();autoStop();
    AudioFX.play('remove');toast(t('toast.cleared',{n:fmtPrice(refund)}),'info');save();updateUI();
  });
  $('stopTestBtn').addEventListener('click',()=>{if(state.load==='test'){state.load='none';cubeDirty=true;AudioFX.play('click');updateUI();}});
  $('cubeAction').addEventListener('click',e=>{
    const m=e.target.dataset.mode;
    if(m==='start')toggleTest();
    else if(m==='power'){if(tryPower(true)){state.load='test';AudioFX.play('test');setTab('test');cubeDirty=true;}}
    else if(m==='crystal')setTab('crystal');
    updateUI();
  });
  $('vFaces').addEventListener('change',e=>{state.view.faces=e.target.checked;cubeDirty=true;});
  $('vTrails').addEventListener('change',e=>{state.view.trails=e.target.checked;cubeDirty=true;});
  $('vSpeed').addEventListener('input',e=>{state.view.speed=+e.target.value;});
  $('shotBtn').addEventListener('click',()=>{
    try{
      if(!cubeCtx||cubeDirty){sizeCube();drawCube(!(state.load==='test'&&state.power));}
      const a=document.createElement('a');a.download='chip-tycoon-test.png';a.href=cubeCv.toDataURL('image/png');a.click();
      toast(t('toast.shot'),'success',2200);AudioFX.play('click');
    }catch(err){toast(t('toast.shotFail'),'warn');}
  });
  $('muteBtn').addEventListener('click',()=>{state.muted=!state.muted;AudioFX.setMuted(state.muted);toast(state.muted?t('toast.soundOff'):t('toast.soundOn'),'info',1600);save();updateUI();});
  $('fsBtn').addEventListener('click',toggleFs);
  $('langBtn').addEventListener('click',toggleLang);
  $('sysBtn').addEventListener('click',openSys);
  $('sysOk').addEventListener('click',closeSys);$('sysX').addEventListener('click',closeSys);
  $('sysModal').addEventListener('click',e=>{if(e.target===$('sysModal'))closeSys();});
  document.addEventListener('fullscreenchange',syncFs);document.addEventListener('webkitfullscreenchange',syncFs);
  const rb=$('sysReset');
  rb.addEventListener('click',()=>{
    if(!rb.dataset.armed){
      rb.dataset.armed='1';setText($('sysResetLbl'),t('sys.resetArm'));rb.classList.add('armed');
      clearTimeout(rb._t);rb._t=setTimeout(()=>{delete rb.dataset.armed;setText($('sysResetLbl'),t('sys.reset'));rb.classList.remove('armed');},3500);return;
    }
    clearTimeout(rb._t);delete rb.dataset.armed;setText($('sysResetLbl'),t('sys.reset'));rb.classList.remove('armed');
    try{localStorage.removeItem(SAVE_KEY);}catch(e){}
    const lang=state.lang;state=defaultState();state.lang=lang;fresh=true;prevZoneIdx=0;demolish=false;fx.clear();cancelDrag();hideTip();closeSys();
    lastTick=performance.now();rateHist.length=0;
    computeSpec();applyLang();setTab('crystal');applyView();
    toast(t('toast.reset'),'info');save();
  });
  $('qPower').addEventListener('click',()=>{tryPower(!state.power);updateUI();});
  $('qCool').addEventListener('click',()=>{toggleCool();updateUI();});
  $('qMine').addEventListener('click',()=>{toggleMine();updateUI();});
  $('qTest').addEventListener('click',()=>{toggleTest();updateUI();});
  const closeOff=()=>{$('offlineModal').classList.add('hidden');AudioFX.play('buy');};
  $('offClose').addEventListener('click',closeOff);$('offX').addEventListener('click',closeOff);
  $('offlineModal').addEventListener('click',e=>{if(e.target===$('offlineModal'))closeOff();});
  document.addEventListener('pointerover',e=>{
    if(e.pointerType==='touch'){hideTip();return;}
    const m=e.target.closest('.pal-item,.block,.up-card'),p=pt(e);
    if(m){if(m!==tipFor)showTip(m,p);else placeTip(p.x,p.y);}
    else if(tipFor&&!(e.relatedTarget&&tipFor.contains(e.relatedTarget)))hideTip();
  });
  document.addEventListener('pointerout',e=>{if(tipFor&&(!e.relatedTarget||!tipFor.contains(e.relatedTarget)))hideTip();});
  document.addEventListener('pointerdown',e=>{
    AudioFX.ensure();hideTip();
    if(e.button===2){if(drag)cancelDrag();return;}
    if(e.button!==0)return;
    if(drag&&drag.armed){
      const pal=e.target.closest('.pal-item');
      if(pal){startDrag(pal.dataset.block,null,e);e.preventDefault();return;}
      if(drag.over){
        if(canPlace(drag.t,drag.ax,drag.ay)&&state.balance>=blockPrice(drag.t)){placeBlock(drag.t,drag.ax,drag.ay);moveGhost(drag.lastX,drag.lastY);updateUI();}
        else{toast(canPlace(drag.t,drag.ax,drag.ay)?t('toast.noMoney'):t('toast.occupied'),'warn',1800);AudioFX.play('error');}
        e.preventDefault();return;
      }
      cancelDrag();return;
    }
    if(e.target.closest('.del'))return;
    const pal=e.target.closest('.pal-item');
    if(pal){startDrag(pal.dataset.block,null,e);e.preventDefault();return;}
    const bl=e.target.closest('.block');
    if(bl){
      const id=+bl.dataset.id;
      if(demolish){removeBlock(id);updateUI();e.preventDefault();return;}
      const b=state.blocks.find(x=>x.id===id);
      if(b){startDrag(b.t,id,e);e.preventDefault();}
    }
  },{passive:false});
  document.addEventListener('pointermove',e=>{
    const p=pt(e);
    if(tipFor&&!drag)placeTip(p.x,p.y);
    if(!drag)return;
    if(Math.abs(p.x-drag.downX)+Math.abs(p.y-drag.downY)>6)drag.moved=true;
    moveGhost(p.x,p.y);
  });
  document.addEventListener('pointerup',e=>{if(!drag||drag.armed)return;const p=pt(e);moveGhost(p.x,p.y);tryDrop();updateUI();});
  document.addEventListener('pointercancel',()=>cancelDrag());
  document.addEventListener('contextmenu',e=>{
    const bl=e.target.closest('.block');
    if(bl){e.preventDefault();hideTip();removeBlock(+bl.dataset.id);updateUI();return;}
    if(e.target.closest('#grid')||e.target.closest('.pal-item')){e.preventDefault();cancelDrag();}
  });
  document.addEventListener('keydown',e=>{
    AudioFX.ensure();if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
    switch(e.code){
      case 'KeyP':if(tryPower(!state.power))updateUI();break;
      case 'KeyM':toggleMine();updateUI();break;
      case 'KeyT':toggleTest();updateUI();break;
      case 'KeyO':toggleCool();updateUI();break;
      case 'KeyD':demolish=!demolish;cancelDrag();updateUI();break;
      case 'KeyF':toggleFs();break;
      case 'KeyL':toggleLang();break;
      case 'Escape':
        cancelDrag();hideTip();closeSys();
        if(demolish){demolish=false;updateUI();}
        if(state.focus){state.focus=null;applyView();}
        if(isPseudoFs()){document.body.classList.remove('pseudo-fs');unlockOrientation();syncFs();}
        break;
    }
  });
  const onResize=()=>{updateOrientation();applyView();hideTip();};
  window.addEventListener('resize',onResize);
  window.addEventListener('orientationchange',()=>setTimeout(onResize,120));
  if(window.visualViewport)visualViewport.addEventListener('resize',onResize);
  if(window.ResizeObserver){
    const ro=new ResizeObserver(en=>{for(const x of en){if(x.target===dieBox)fitDie();else if(x.target===cubeBox)fitCube();}});
    ro.observe(dieBox);ro.observe(cubeBox);
  }
  window.addEventListener('beforeunload',save);window.addEventListener('pagehide',save);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
}

/* ==================== LOOP ==================== */
let lastFrame=performance.now();
function tick(){
  const now=performance.now();let dt=(now-lastTick)/1000;lastTick=now;dt=clamp(dt,0,3600);
  computeSpec();autoStop();economyTick(dt);thermalTick(Math.min(dt,5));computeSpec();
  zoneWarnings();achievementsCheck();watchdog();
  state.stats.time+=Math.min(dt,5);
  if(state.power)state.tut|=1;
  if(state.load==='mine'&&Math.random()<dt*.5)AudioFX.play('relay');
  sparkAcc+=dt;
  if(sparkAcc>=1){sparkAcc=0;rateHist.push(spec.rate);if(rateHist.length>90)rateHist.shift();drawSpark();}
  updateUI();
}
function frame(now){
  requestAnimationFrame(frame);
  let dt=(now-lastFrame)/1000;lastFrame=now;if(dt>.25)dt=.25;
  fx.step(dt);
  const dockTab=state.tab==='crystal'?state.dock:state.tab;
  const visible=dockTab==='test'&&!state.wins.dock.closed&&!state.wins.dock.min;
  const running=state.power&&!state.burned&&state.load==='test'&&spec.cores>0&&spec.fps>.05;
  if(visible&&sizeCube()){
    if(running){
      const interval=1/spec.fps;
      cubeAcc=Math.min(cubeAcc+dt,interval*2);
      if(cubeAcc>=interval){cubeAcc-=interval;rotX+=interval*.9*state.view.speed;rotY+=interval*1.35*state.view.speed;drawCube(false);fpsCount++;cubeDirty=false;}
      prevRunning=true;
    }else{
      if(prevRunning||cubeDirty){drawCube(true);cubeDirty=false;}
      prevRunning=false;cubeAcc=0;
    }
  }
  fpsTimer+=dt;
  if(fpsTimer>=1){setText($('fpsReal'),t('test.actual',{n:fpsCount}));fpsCount=0;fpsTimer=0;}
}
function boot(){
  buildGrid();loadSave();computeSpec();
  buildPalette();buildUpgrades();buildAchievements();bindUI();
  applyLang();renderBlocks();applyView();applyOffline();
  prevZoneIdx=ZONE_IDX[state.burned?'dead':zoneOf(state.temp)];
  updateOrientation();syncFs();updateUI();
  lastTick=performance.now();lastFrame=lastTick;
  setInterval(tick,100);setInterval(save,5000);requestAnimationFrame(frame);
  if(fresh)toast(t('toast.welcome'),'info',7000);
}
boot();