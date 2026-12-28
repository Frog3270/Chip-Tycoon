/* script.js — CHIP TYCOON
Два режима: Цех (обычный, цели и экономика) и Лаборатория (блоки бесплатны,
4 размера кристалла: малый/средний/большой/гигант, техпроцесс и лимиты свободные).
Цены блоков повышены — прокачка медленнее. Палитра в фулл-скрин сборке — горизонтально снизу. */
'use strict';
/* ==================== I18N ==================== */
const I18N={
ru:{
appTitle:'CHIP TYCOON',logoSmall:'цех №7 · линия CT-100',
langTitle:'Switch to English',fsIn:'Полный экран — горизонтально (F)',fsOut:'Выйти из полного экрана (F)',
muteOn:'Звук: включён',muteOff:'Звук: выключен',rotate:'Поверните телефон горизонтально',
mode:{shop:'Цех',lab:'Лаб',shopTitle:'Обычный режим: цели, экономика и прогресс',labTitle:'Лаборатория: свободная сборка без лимитов'},
lab:{title:'Лаборатория',size:'Размер кристалла',node:'Техпроцесс',free:'даром',trash:'Снести',
sizes:{s:'Малый',m:'Средний',l:'Большой',g:'Гигант'},
hint:'Свободный режим: блоки бесплатны, напряжение до 1.60 В, разгон ×4. Прогресс цеха не затрагивается.',
repairFree:'Восстановить чип',clearArm:'Точно очистить?',cleared:'Кристалл очищен.'},
win:{die:'Пост сборки',chip:'Пульт чипа',test:'Тест куба',chart:'Курс SiCoin'},
tab:{chip:'Чип',test:'Тест',chart:'Курс'},
goal:{title:'Цель',done:'Все цели выполнены'},
cap:{close:'Закрыть'},
stat:{bal:'баланс ◈',inc:'доход/с'},
statTitle:{bal:'Баланс крипты SiCoin (◈)',hash:'Хешрейт = ядра × эфф.частота × (1+ПС×0.01) × 0.08 × тензор-буст',
inc:'Доход = хешрейт × курс SiCoin',temp:'Температура кристалла. 100°C — сгорание'},
status:{off:'ВЫКЛ',idle:'ПРОСТОЙ',mine:'МАЙНИНГ',test:'ТЕСТ',dead:'СГОРЕЛ'},
zone:{ok:'норма',warm:'тепло',hot:'троттлинг',crit:'перегрев',dead:'сгорел'},
u:{mhz:'МГц',gb:'ГБ',mb:'МБ',gbs:'ГБ/с',cs:'°C/с',w:'Вт',nm:'нм',v:'В'},
time:{h:'ч',m:'м',s:'с'},
die:{demolish:'Снос',clear:'Очистить',clearArm:'Точно? +{n}',
max:'Развернуть пост сборки на весь экран (B)',min:'Свернуть пост сборки (B / Esc)',
trash:'Снести · +{n} ◈',
demolishTitle:'Режим сноса: клик по блоку удаляет его (+50% возврат)',
clearTitle:'Убрать все блоки с возвратом 50%',
gridTitle:'Тяните блок из палитры. Перенос — перетаскиванием. Снос: режим «Снос», ПКМ или перетащите блок в корзину.'},
pal:{title:'Блоки · 10 типов'},
burn:{title:'Чип сгорел',text:'Блоки уничтожены. Соберите новый или восстановите прежний.',
repair:'Ремонт за {n} ◈',repairTitle:'Восстановить блоки (разгон сбросится)',repairPoor:'Не хватает ◈ — соберите чип с нуля'},
warn:{vram:'VRAM не работает: нужен контроллер памяти.',cores:'Разместите ядра, чтобы майнить и тестировать.',
crit:'Критический нагрев. Выключите нагрузку или добавьте охладители (FAN).',
hot:'Троттлинг −15%: чипу жарко. Охладители (FAN) или андервольт помогут.'},
chip:{power:'Питание',cool:'Охлаждение',coolNone:'нет охладителей',coolOn:'включено',coolOff:'выключено',
mine:'Майнинг',test:'Тест',testRun:'Тест идёт',freq:'Частота',volt:'Напряжение',
base:'база',max:'макс',limit:'лимит',at:'при',undervolt:'0.85 В — андервольт',pll:'PLL+{n}',
heatShort:'нагрев',dissShort:'отвод',
powerTitle:'Питание чипа. Без питания майнинг и тест недоступны',
coolTitle:'Охлаждение. Работает, когда на кристалле есть охладители (FAN)',
mineTitle:'Майнинг: пассивный доход, но чип греется',testTitle:'Тест: рендер куба с честным FPS от параметров чипа',
heatTitle:'Нагрев = ядра × МГц × В / нм × K_heat × растекание',
dissTitle:'Отвод = охладители × 4 °C/с, растёт с температурой'},
spec:{cores:'Ядра',freq:'Частота',volt:'Напр., В',proc:'Узел, нм',vram:'VRAM, ГБ',cache:'Кэш, МБ',
bw:'ПС, ГБ/с',boost:'Бусты %',spread:'Растек. %',cool:'Охл.',tdp:'TDP, Вт',hash:'Хеш MH/s',fps:'FPS',rate:'Курс',
boostTitle:'Тензорные блоки ускоряют хешрейт, ROP — FPS',spreadTitle:'Теплораспределители снижают нагрев всего чипа',
hashTitle:'Хешрейт = ядра × эфф.МГц × (1+ПС×0.01) × 0.08 × (1+0.12×тензоры)'},
chart:{max:'МАКС',min:'МИН',avg:'СРЕД',o:'О',h:'В',l:'Н',c:'З',
title:'Свечи по 5 секунд курса SiCoin. Наведите курсор — увидите значения свечи.'},
stats:{mined:'Добыто всего',placed:'Блоков поставлено',burns:'Аварий',repairs:'Ремонтов',time:'В работе'},
test:{frame:'кадр {ms} мс',frameNone:'кадр —',actual:'факт {n} к/с',stop:'Стоп',stopTitle:'Остановить тест',
faces:'Грани',trails:'Шлейф',rot:'Вращ.',shot:'Кадр',shotTitle:'Сохранить кадр в PNG',
facesTitle:'Полупрозрачные грани куба',trailsTitle:'Шлейф подчёркивает низкий FPS',
rotTitle:'Скорость вращения (только визуал)',formulaTitle:'FPS считается из параметров чипа, а не из железа вашего компьютера',
formula:'FPS = min(60, {c}×{f}МГц×({v}ГБ+{k}×0.1)×{K}×{m}) = {r}',throttled:' · троттлинг ×{k}',
ovBurn:'Чип сгорел. Отремонтируйте его или соберите новый.',ovPower:'Чип выключен — тест недоступен.',
ovCores:'Нет ядер — рендерить нечем.',ovStop:'Тест остановлен. Куб вращается с честным FPS от параметров чипа.',
ovMem:'0 FPS: нет видеопамяти. Поставьте VRAM (+контроллер) или кэш.',
actRepair:'Ремонт за {n} ◈',actCore:'Поставить ядро',actVram:'Поставить VRAM',
actPower:'Включить и тест',actStart:'Запустить тест',
hudBit:'CT-100',hudStop:'рендер остановлен',hudThr:'ТРОТТЛИНГ ×{k}'},
task:{power:'Пит.',cool:'Охл.',mine:'Майн',test:'Тест'},
sys:{title:'Система',ok:'Принято',reset:'Новая смена…',resetArm:'Точно сбросить всё?',
body:'<b>CHIP TYCOON</b> · цех №7<br>10 типов блоков, майнинг, разгон и честный FPS.<br>Два режима: Цех — цели и экономика; Лаборатория — свободная сборка любых кристаллов.<br><br>Чип: {cores} ядер · {mhz} МГц · {nm} нм · {blocks} блоков<br>Охладители: {coolers} · VRM: {vrms}<br>Добыто: {mined} ◈ · аварий: {burns} · ремонтов: {repairs}<br>Блоков поставлено: {placed} · в работе: {time}<br>Чистые HTML/CSS/JS · без библиотек'},
off:{title:'Ночная смена',text:'Пока вас не было (<b>{time}</b>), цех продолжал майнить.',
note:'Хешрейт {hash} MH/s · курс {rate} ◈/MH·с',cap:'Учтён лимит 8 часов. ',ok:'Принято'},
foot:{keys:'P питание · M майнинг · T тест · O охл. · D снос · B сборка · F экран · L язык · 1–3 вкладки · Esc отмена',saved:'сохранено'},
toast:{welcome:'Смена началась. Включите питание и майнинг, следите за температурой. Охладители (FAN) спасают от перегрева.',
grant:'Касса цеха выдала грант: 80 ◈. Соберите новый чип!',noMoneyRepair:'Не хватает ◈ на ремонт. Соберите чип с нуля.',
repaired:'Чип восстановлен. Разгон сброшен к базовым значениям.',newDie:'Новый кристалл заложен.',
removed:'{name} снят: +{n} ◈',noCores:'Нет ядер — нагрузка остановлена.',
warm:'Тепло: 70°C+. Впереди троттлинг.',hot:'Троттлинг: доход и FPS −15%. Снизьте частоту/напряжение или добавьте FAN.',
crit:'КРИТИЧЕСКИЙ НАГРЕВ. 100°C — чип сгорит. Выключите нагрузку.',burned:'Чип сгорел при 100°C. Блоки уничтожены.',
goal:'Цель «{name}» выполнена: +{n} ◈',node:'Линия модернизирована: {nm} нм. Меньше тепла, выше базовая частота.',
migrate:'Апгрейды упразднены: цех вернул {n} ◈. Всё развитие теперь — блоки на кристалле.',
offUnsafe:'Ночная смена остановлена: без присмотра чип перегрелся бы. Добавьте охладители (FAN).',
soundOn:'Звук включён',soundOff:'Звук выключен',pseudoFs:'Полный экран недоступен — цех развёрнут горизонтально на весь экран.',
noSave:'Сохранение недоступно — данные только до закрытия вкладки.',corrupt:'Сохранение повреждено — начата новая смена.',
reset:'Цех сброшен. Новая смена.',shot:'Кадр сохранён.',shotFail:'Не удалось сохранить кадр.',
noMoneyBlock:'Не хватает ◈ для покупки блока.',occupied:'Здесь нельзя разместить блок.',returned:'Здесь занято — блок вернулся на место.',
noMoney:'Не хватает ◈.',coolFirst:'Сначала поставьте охладитель (FAN) на кристалл.',
powerFirst:'Сначала включите питание чипа.',needCore:'Нужно хотя бы одно ядро на кристалле.',
burnedPower:'Чип сгорел — отремонтируйте или соберите новый.',placeFirst:'Сначала разместите блоки на кристалле.',
cleared:'Кристалл очищен: +{n} ◈',armed:'{name}: {desc}. Кликайте по кристаллу · повторный тап по блоку / ПКМ / Esc — отмена',lang:'Язык: русский',
labOn:'Лаборатория: блоки бесплатны, лимиты сняты. Прогресс цеха сохранён.',
shopOn:'Цех: прогресс и цели на месте.',
labSize:'Кристалл: {name} · {w}×{h}',labNode:'Техпроцесс лаборатории: {nm} нм.'},
tip:{price:'цена {n} ◈',onDie:'на кристалле {n} шт',del:'ПКМ / корзина — снять (+{n} ◈)',drag:'тяните — перенос',
palHint:'тяните на кристалл или кликните и ставьте кликами'},
blocks:{
core:{name:'Ядро',short:'Ядро',eff:'+1 ядро',desc:'+1 ядро',info:'Вычислительное ядро — главная рабочая сила чипа. Умножает и хешрейт, и FPS. Больше ядер = больше доход и кадры, но и больше тепла.'},
vram:{name:'VRAM',short:'VRAM',eff:'+2 ГБ',desc:'+2 ГБ видеопамяти',info:'Видеопамять хранит данные для рендера: +2 ГБ к формуле FPS. Не работает без хотя бы одного контроллера памяти.'},
cache:{name:'Кэш L2',short:'Кэш',eff:'+1 МБ',desc:'+1 МБ кэша (FPS)',info:'Сверхбыстрая память рядом с ядрами. Каждый МБ добавляет 0.1 к множителю памяти в формуле FPS.'},
mc:{name:'Контроллер памяти',short:'MC',eff:'+28 ГБ/с',desc:'+28 ГБ/с, включает VRAM',info:'Мост между ядрами и VRAM: +28 ГБ/с пропускной способности (бонус к хешрейту и FPS) и оживляет всю VRAM.'},
tensor:{name:'Тензорный блок',short:'TNS',eff:'+12% хеш',desc:'+12% к хешрейту',info:'Матричный ускоритель для хеш-алгоритмов: +12% к хешрейту всего чипа. FPS не меняется.'},
rop:{name:'Видеовыход (ROP)',short:'ROP',eff:'+15% FPS',desc:'+15% к FPS',info:'Блок растеризации собирает готовые пиксели: +15% к FPS в тесте куба. На майнинг не влияет.'},
spreader:{name:'Теплораспределитель',short:'HS',eff:'−8% тепла',desc:'−8% нагрева чипа',info:'Медная крышка растекает тепло: −8% тепловыделения всего чипа (множится). Занимает 2×2 клетки.'},
pll:{name:'Тактовый генератор',short:'PLL',eff:'+25 МГц',desc:'+25 МГц к базе',info:'PLL синхронизирует кристалл: +25 МГц к базовой частоте. Разгон тянется от новой базы.'},
cooler:{name:'Охладитель',short:'FAN',eff:'+4 °C/с',desc:'+4 °C/с отвода тепла',info:'Активный отвод тепла с кристалла: +4 °C/с (растёт с температурой). Работает при включённом питании и тумблере «Охлаждение». Ставьте столько, сколько нужно — место на кристалле решает всё.'},
vrm:{name:'Стабилизатор питания',short:'VRM',eff:'+0.05 В',desc:'+0.05 В к лимиту',info:'VRM поднимает потолок напряжения на 0.05 В (до 1.40 В). Выше напряжение — выше разгон и нагрев. Каждый VRM занимает клетку.'}},
goals:{power:{name:'Первый пуск',desc:'Включить питание'},trick:{name:'Ручеёк монет',desc:'Доход 1 ◈/с'},
cool1:{name:'Первый холод',desc:'Поставить охладитель'},core8:{name:'Многоядерность',desc:'8 ядер'},
fps60:{name:'Полный кадр',desc:'60 FPS в тесте'},all10:{name:'Полный набор',desc:'Все 10 типов блоков'},
tens6:{name:'Тензорная ферма',desc:'6 тензорных блоков'},core24:{name:'Кремниевый цех',desc:'24 ядра'},
h1k:{name:'Криптоферма',desc:'1000 MH/s'},volt13:{name:'Силовая линия',desc:'6 VRM (лимит 1.30 В)'},
phnx:{name:'Феникс',desc:'Отремонтировать чип'},lesson:{name:'Урок термодинамики',desc:'Первая авария'}}
},
en:{
appTitle:'CHIP TYCOON',logoSmall:'shop 7 · line CT-100',
langTitle:'Переключить на русский',fsIn:'Fullscreen — landscape (F)',fsOut:'Exit fullscreen (F)',
muteOn:'Sound: on',muteOff:'Sound: off',rotate:'Rotate your phone to landscape',
mode:{shop:'Shop',lab:'Lab',shopTitle:'Normal mode: goals, economy and progression',labTitle:'Laboratory: free building without limits'},
lab:{title:'Laboratory',size:'Die size',node:'Process node',free:'free',trash:'Remove',
sizes:{s:'Small',m:'Medium',l:'Large',g:'Giant'},
hint:'Sandbox: blocks are free, voltage up to 1.60 V, overclock ×4. Shop progress is untouched.',
repairFree:'Restore chip',clearArm:'Really clear?',cleared:'Die cleared.'},
win:{die:'Assembly',chip:'Chip console',test:'Cube test',chart:'SiCoin rate'},
tab:{chip:'Chip',test:'Test',chart:'Rate'},
goal:{title:'Goal',done:'All goals complete'},
cap:{close:'Close'},
stat:{bal:'balance ◈',inc:'income/s'},
statTitle:{bal:'SiCoin balance (◈)',hash:'Hashrate = cores × eff.clock × (1+BW×0.01) × 0.08 × tensor boost',
inc:'Income = hashrate × SiCoin rate',temp:'Die temperature. 100°C = burnout'},
status:{off:'OFF',idle:'IDLE',mine:'MINING',test:'TEST',dead:'BURNED'},
zone:{ok:'normal',warm:'warm',hot:'throttling',crit:'overheat',dead:'burned'},
u:{mhz:'MHz',gb:'GB',mb:'MB',gbs:'GB/s',cs:'°C/s',w:'W',nm:'nm',v:'V'},
time:{h:'h',m:'m',s:'s'},
die:{demolish:'Remove',clear:'Clear',clearArm:'Sure? +{n}',
max:'Expand assembly to full screen (B)',min:'Collapse assembly (B / Esc)',
trash:'Remove · +{n} ◈',
demolishTitle:'Demolish mode: click a block to remove (+50% refund)',clearTitle:'Remove all blocks with 50% refund',
gridTitle:'Drag a block from the palette. Drag to move. Remove: Demolish mode, right-click, or drop the block on the trash.'},
pal:{title:'Blocks · 10 types'},
burn:{title:'Chip burned out',text:'All blocks destroyed. Build a new one or restore.',
repair:'Repair for {n} ◈',repairTitle:'Restore blocks (overclock resets)',repairPoor:'Not enough ◈ — rebuild from scratch'},
warn:{vram:'VRAM inactive: you need a memory controller.',cores:'Place cores to mine and test.',
crit:'Critical heat. Stop the load or add coolers (FAN).',hot:'Throttling −15%: chip is hot. Coolers (FAN) or undervolt help.'},
chip:{power:'Power',cool:'Cooling',coolNone:'no coolers',coolOn:'on',coolOff:'off',
mine:'Mining',test:'Test',testRun:'Running',freq:'Clock',volt:'Voltage',
base:'base',max:'max',limit:'limit',at:'at',undervolt:'0.85 V — undervolt',pll:'PLL+{n}',
heatShort:'heat',dissShort:'cool',
powerTitle:'Chip power. Mining and test require power',coolTitle:'Cooling. Works when coolers (FAN) are placed on the die',
mineTitle:'Mining: passive income, chip heats up',testTitle:'Test: cube render with honest FPS from chip parameters',
heatTitle:'Heat = cores × MHz × V / nm × K_heat × spreading',
dissTitle:'Dissipation = coolers × 4 °C/s, grows with temperature'},
spec:{cores:'Cores',freq:'Clock',volt:'Volt, V',proc:'Node, nm',vram:'VRAM, GB',cache:'Cache, MB',
bw:'BW, GB/s',boost:'Boosts %',spread:'Spread %',cool:'Cool',tdp:'TDP, W',hash:'Hash MH/s',fps:'FPS',rate:'Rate',
boostTitle:'Tensor blocks boost hashrate, ROP boosts FPS',spreadTitle:'Heat spreaders reduce total chip heat',
hashTitle:'Hashrate = cores × eff.MHz × (1+BW×0.01) × 0.08 × (1+0.12×tensors)'},
chart:{max:'HIGH',min:'LOW',avg:'AVG',o:'O',h:'H',l:'L',c:'C',
title:'5-second SiCoin candles. Hover to read a candle.'},
stats:{mined:'Total mined',placed:'Blocks placed',burns:'Failures',repairs:'Repairs',time:'Uptime'},
test:{frame:'frame {ms} ms',frameNone:'frame —',actual:'actual {n} fps',stop:'Stop',stopTitle:'Stop the test',
faces:'Faces',trails:'Trails',rot:'Spin',shot:'Frame',shotTitle:'Save frame as PNG',
facesTitle:'Translucent cube faces',trailsTitle:'Trails emphasize low FPS',rotTitle:'Rotation speed (visual only)',
formulaTitle:'FPS is computed from chip parameters, not your real hardware',
formula:'FPS = min(60, {c}×{f}MHz×({v}GB+{k}×0.1)×{K}×{m}) = {r}',throttled:' · throttling ×{k}',
ovBurn:'Chip burned out. Repair it or build a new one.',ovPower:'Chip is off — test unavailable.',
ovCores:'No cores — nothing to render with.',ovStop:'Test stopped. The cube spins at honest FPS from chip parameters.',
ovMem:'0 FPS: no video memory. Add VRAM (+controller) or cache.',
actRepair:'Repair for {n} ◈',actCore:'Place a core',actVram:'Place VRAM',
actPower:'Power on & test',actStart:'Start test',
hudBit:'CT-100',hudStop:'render stopped',hudThr:'THROTTLED ×{k}'},
task:{power:'Pwr',cool:'Cool',mine:'Mine',test:'Test'},
sys:{title:'System',ok:'Acknowledge',reset:'New shift…',resetArm:'Really reset everything?',
body:'<b>CHIP TYCOON</b> · shop floor 7<br>10 block types, mining, overclocking and honest FPS.<br>Two modes: Shop — goals and economy; Lab — free building of any die.<br><br>Chip: {cores} cores · {mhz} MHz · {nm} nm · {blocks} blocks<br>Coolers: {coolers} · VRM: {vrms}<br>Mined: {mined} ◈ · failures: {burns} · repairs: {repairs}<br>Blocks placed: {placed} · uptime: {time}<br>Pure HTML/CSS/JS · no libraries'},
off:{title:'Night shift',text:'While you were away (<b>{time}</b>), the shop kept mining.',
note:'Hashrate {hash} MH/s · rate {rate} ◈/MH·s',cap:'8-hour cap applied. ',ok:'Acknowledge'},
foot:{keys:'P power · M mining · T test · O cool · D demolish · B build · F screen · L lang · 1–3 tabs · Esc cancel',saved:'saved'},
toast:{welcome:'Shift started. Power on, start mining — and watch the temperature. Coolers (FAN) save the chip.',
grant:'The shop fund issued a grant: 80 ◈. Build a new chip!',noMoneyRepair:'Not enough ◈ to repair. Build from scratch.',
repaired:'Chip restored. Overclock reset to base.',newDie:'New die laid down.',
removed:'{name} removed: +{n} ◈',noCores:'No cores — load stopped.',
warm:'Warm: 70°C+. Throttling ahead.',hot:'Throttling: income and FPS −15%. Lower clock/voltage or add FAN.',
crit:'CRITICAL HEAT. 100°C burns the chip. Stop the load.',burned:'Chip burned at 100°C. All blocks destroyed.',
goal:'Goal “{name}” complete: +{n} ◈',node:'Line modernized: {nm} nm. Less heat, higher base clock.',
migrate:'Upgrades retired: the shop refunded {n} ◈. All progression is now blocks on the die.',
offUnsafe:'Night shift stopped: the chip would overheat unattended. Add coolers (FAN).',
soundOn:'Sound on',soundOff:'Sound off',pseudoFs:'Fullscreen unavailable — the shop is stretched landscape across the screen.',
noSave:'Saving unavailable — data lasts until the tab closes.',corrupt:'Save corrupted — new shift started.',
reset:'Shop reset. New shift.',shot:'Frame saved.',shotFail:'Could not save frame.',
noMoneyBlock:'Not enough ◈ to buy the block.',occupied:'Cannot place a block here.',returned:'Occupied — block returned to its place.',
noMoney:'Not enough ◈.',coolFirst:'Place a cooler (FAN) on the die first.',
powerFirst:'Turn on chip power first.',needCore:'You need at least one core.',burnedPower:'Chip burned — repair or build a new one.',
placeFirst:'Place blocks on the die first.',cleared:'Die cleared: +{n} ◈',
armed:'{name}: {desc}. Click the die to place · tap the block again / RMB / Esc — cancel',lang:'Language: English',
labOn:'Laboratory: blocks are free, limits removed. Shop progress is saved.',
shopOn:'Shop: progress and goals intact.',
labSize:'Die: {name} · {w}×{h}',labNode:'Lab process node: {nm} nm.'},
tip:{price:'price {n} ◈',onDie:'on die: {n} pcs',del:'RMB / trash — remove (+{n} ◈)',drag:'drag to move',
palHint:'drag onto the die, or click and place with clicks'},
blocks:{
core:{name:'Core',short:'Core',eff:'+1 core',desc:'+1 core',info:'A compute core — the main workforce. Multiplies both hashrate and FPS. More cores = more income and frames, but more heat.'},
vram:{name:'VRAM',short:'VRAM',eff:'+2 GB',desc:'+2 GB video memory',info:'Video memory stores render data: +2 GB in the FPS formula. Inactive without a memory controller.'},
cache:{name:'L2 cache',short:'Cache',eff:'+1 MB',desc:'+1 MB cache (FPS)',info:'Ultra-fast memory next to the cores. Each MB adds 0.1 to the memory multiplier in the FPS formula.'},
mc:{name:'Memory controller',short:'MC',eff:'+28 GB/s',desc:'+28 GB/s, enables VRAM',info:'Bridge between cores and VRAM: +28 GB/s bandwidth (bonus to hashrate and FPS) and activates all VRAM.'},
tensor:{name:'Tensor unit',short:'TNS',eff:'+12% hash',desc:'+12% hashrate',info:'Matrix accelerator for hash algorithms: +12% total hashrate. FPS unchanged.'},
rop:{name:'Render output (ROP)',short:'ROP',eff:'+15% FPS',desc:'+15% FPS',info:'Raster operations unit assembles pixels: +15% FPS in the cube test. No effect on mining.'},
spreader:{name:'Heat spreader',short:'HS',eff:'−8% heat',desc:'−8% chip heat',info:'A copper lid spreads heat: −8% total heat output (multiplicative). Occupies 2×2 cells.'},
pll:{name:'Clock generator',short:'PLL',eff:'+25 MHz',desc:'+25 MHz base',info:'The PLL synchronizes the die: +25 MHz base clock. The overclock slider stretches from the new base.'},
cooler:{name:'Cooler',short:'FAN',eff:'+4 °C/s',desc:'+4 °C/s dissipation',info:'Active heat removal: +4 °C/s (grows with temperature). Works with power and the Cooling toggle on. Stack as many as needed — die space is the real currency.'},
vrm:{name:'Voltage regulator',short:'VRM',eff:'+0.05 V',desc:'+0.05 V limit',info:'A VRM raises the voltage ceiling by 0.05 V (up to 1.40 V). Higher voltage = more overclock and more heat. Each VRM takes one cell.'}},
goals:{power:{name:'First start',desc:'Turn on power'},trick:{name:'Coin trickle',desc:'Income 1 ◈/s'},
cool1:{name:'First chill',desc:'Place a cooler'},core8:{name:'Multi-core',desc:'8 cores'},
fps60:{name:'Full frame',desc:'60 FPS in test'},all10:{name:'Full set',desc:'All 10 block types'},
tens6:{name:'Tensor farm',desc:'6 tensor units'},core24:{name:'Silicon shop',desc:'24 cores'},
h1k:{name:'Crypto farm',desc:'1000 MH/s'},volt13:{name:'Power line',desc:'6 VRM (1.30 V limit)'},
phnx:{name:'Phoenix',desc:'Repair a burned chip'},lesson:{name:'Thermodynamics lesson',desc:'First failure'}}
}};
function t(key,vars){
const get=o=>key.split('.').reduce((a,k)=>a&&a[k],o);
let s=get(I18N[state.lang]);if(s==null)s=get(I18N.ru);if(s==null)return key;
if(vars)for(const k in vars)s=s.split('{'+k+'}').join(vars[k]);
return s;
}
const U=k=>t('u.'+k),BL=k=>I18N[state.lang].blocks[k],GL=k=>I18N[state.lang].goals[k];
/* ==================== STATE ==================== */
const SAVE_KEY='chipTycoonSave';
const FREQ_MIN=200;
const K_HEAT=.28,K_COOL=4,K_HASH=.08,K_FPS=.0038,BASE_RATE=.01;
const COL={accent:'#d9a441',info:'#5f9ea8',ok:'#6ea850',danger:'#cf5349'};
const PROCS=[{nm:28,freq:0},{nm:14,freq:100},{nm:7,freq:250},{nm:5,freq:450}];
const SIZES={s:{w:12,h:8},m:{w:16,h:10},l:{w:24,h:14},g:{w:32,h:20}};
let GRID_W=16,GRID_H=10;
const BLOCK_TYPES={
core:{label:'CORE',w:1,h:1,price:35,color:'#5a83a3'},
vram:{label:'VRAM',w:2,h:1,price:80,color:'#8d76a5'},
cache:{label:'L2',w:1,h:1,price:45,color:'#4c9fa8'},
mc:{label:'MC',w:1,h:2,price:60,color:'#c9762f'},
tensor:{label:'TNS',w:1,h:1,price:110,color:'#b25c50'},
rop:{label:'ROP',w:2,h:1,price:95,color:'#c19a35'},
spreader:{label:'HS',w:2,h:2,price:140,color:'#8b9297'},
pll:{label:'PLL',w:1,h:1,price:90,color:'#75953f'},
cooler:{label:'FAN',w:1,h:2,price:45,color:'#5fa8c9'},
vrm:{label:'VRM',w:1,h:1,price:120,color:'#b06a8f'}
};
const BLOCK_ORDER=['core','vram','cache','mc','tensor','rop','spreader','pll','cooler','vrm'];
const ZONE_IDX={ok:0,warm:1,hot:2,crit:3,dead:4};
function defaultShop(){
return{
mode:'shop',lang:'ru',balance:25,nextId:6,node:0,
blocks:[{id:1,t:'mc',x:3,y:3},{id:2,t:'vram',x:4,y:2},{id:3,t:'core',x:4,y:3},
{id:4,t:'cache',x:5,y:3},{id:5,t:'cooler',x:2,y:3}],
freq:500,volt:1,power:false,coolOn:true,load:'none',tab:'chip',
temp:25,burned:false,repair:null,goals:{},grantAt:0,
stats:{mined:0,burns:0,repairs:0,placed:0,time:0},
view:{faces:true,trails:false,speed:1,dieMax:false},
muted:false,rateT:0,savedAt:Date.now()
};
}
function defaultLab(){
return{
mode:'lab',size:'m',lang:'ru',balance:0,nextId:1,node:0,blocks:[],
freq:500,volt:1,power:false,coolOn:true,load:'none',tab:'chip',
temp:25,burned:false,repair:null,goals:{},grantAt:0,
stats:{mined:0,burns:0,repairs:0,placed:0,time:0},
view:{faces:true,trails:false,speed:1,dieMax:false},
muted:false,rateT:0,savedAt:Date.now()
};
}
let modes={shop:defaultShop(),lab:defaultLab()};
let state=modes.shop,spec=null,fresh=true,storageOK=true,lastTick=performance.now(),prevZoneIdx=0;
let bootSavedAt=Date.now(),migratedRefund=0;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const coarseMQ=matchMedia('(pointer:coarse)');
const lowPower=()=>coarseMQ.matches||innerWidth<760;
const buzz=p=>{try{if(navigator.vibrate)navigator.vibrate(p);}catch(e){}};
const isLab=()=>state.mode==='lab';
function applyGridDims(){
const d=isLab()?SIZES[state.size]||SIZES.m:{w:16,h:10};
GRID_W=d.w;GRID_H=d.h;
dieEl.dataset.size=isLab()?state.size:'m';
}
/* геометрия сцены */
const stageEl=$('stage');
const rotated=()=>document.body.classList.contains('force-land');
const vp=()=>rotated()?{w:innerHeight,h:innerWidth}:{w:innerWidth,h:innerHeight};
const pt=e=>rotated()?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};
function srect(el){
const r=el.getBoundingClientRect();
if(!rotated())return{left:r.left,top:r.top,width:r.width,height:r.height,right:r.right,bottom:r.bottom};
const left=r.top,top=innerWidth-r.left-r.width,width=r.height,height=r.width;
return{left,top,width,height,right:left+width,bottom:top+height};
}
function fmt(n){
if(!isFinite(n))n=0;
if(n>=1e9)return(n/1e9).toFixed(2)+'B';
if(n>=1e6)return(n/1e6).toFixed(2)+'M';
if(n>=1e4)return(n/1e3).toFixed(1)+'K';
if(n>=1e3)return(n/1e3).toFixed(2)+'K';
if(n>=100)return n.toFixed(0);
if(n>=10)return n.toFixed(1);
return n.toFixed(2);
}
const fmtPrice=n=>Math.round(n).toLocaleString(state.lang==='ru'?'ru-RU':'en-US');
function fmtDur(s){
const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=Math.floor(s%60),T=t('time');
if(h>0)return h+T.h+' '+m+T.m;
if(m>0)return m+T.m+' '+sec+T.s;
return sec+T.s;
}
function setText(el,s){if(el&&el.__t!==s){el.__t=s;el.textContent=s;}}
function setCls(el,c,on){if(!el)return;const m=el.__cls||(el.__cls={});if(m[c]!==on){m[c]=on;el.classList.toggle(c,on);}}
const blockPrice=tt=>isLab()?0:BLOCK_TYPES[tt].price;
const throttleK=x=>x<80?1:x<90?.85:.55;
const zoneOf=x=>x<70?'ok':x<80?'warm':x<90?'hot':x<100?'crit':'dead';
const coolActive=()=>state.power&&state.coolOn&&spec&&spec.cooler>0;
const rateAt=rt=>BASE_RATE*(1+.18*Math.sin(rt/40)+.07*Math.sin(rt/9.7));
const curRate=()=>rateAt(state.rateT);
const isCompact=()=>document.body.classList.contains('compact');
/* ==================== LAYOUT ==================== */
function syncLayoutClass(){
const v=vp();
document.body.classList.toggle('compact',v.w<1100||v.h<560);
document.body.classList.toggle('tiny',v.h<430);
}
function fitAll(){requestAnimationFrame(()=>{fitDie();fitCube();fitChart();});}
function applyDieMax(on){
document.body.classList.toggle('die-max',on);
state.view.dieMax=on;
const b=$('dieMaxBtn');
b.setAttribute('aria-pressed',on);
b.title=on?t('die.min'):t('die.max');
cancelDrag();hideTip();fitAll();
}
function toggleDieMax(){
applyDieMax(!document.body.classList.contains('die-max'));
AudioFX.play('click');save();
}
function setTab(tb){
if(tb!=='chip'&&document.body.classList.contains('die-max'))applyDieMax(false);
state.tab=tb;document.body.dataset.tab=tb;
document.querySelectorAll('#sideTabs .st-btn').forEach(b=>b.classList.toggle('on',b.dataset.tab===tb));
fitAll();
}
/* ==================== MODES ==================== */
function switchMode(m){
if(state.mode===m)return;
cancelDrag();hideTip();demolish=false;
const lang=state.lang,muted=state.muted;
state=modes[m];state.lang=lang;state.muted=muted;
applyGridDims();buildGrid();renderBlocks();
computeSpec();
prevZoneIdx=ZONE_IDX[state.burned?'dead':zoneOf(state.temp)];
seedRates();
document.body.dataset.mode=state.mode;
applyDieMax(document.body.classList.contains('die-max'));
setTab(state.tab);
updateUI();save();
AudioFX.play('click');
toast(t(m==='lab'?'toast.labOn':'toast.shopOn'),'info',4200);
}
function setLabSize(sz){
if(!isLab()||state.size===sz||!SIZES[sz])return;
state.size=sz;applyGridDims();
state.blocks=state.blocks.filter(b=>{const bt=BLOCK_TYPES[b.t];return b.x+bt.w<=GRID_W&&b.y+bt.h<=GRID_H;});
if(state.repair)state.repair=null;
buildGrid();renderBlocks();computeSpec();autoStop();fitAll();updateUI();save();
AudioFX.play('place');buzz(10);
toast(t('toast.labSize',{name:t('lab.sizes.'+sz),w:GRID_W,h:GRID_H}),'info',2600);
}
function setLabNode(i){
if(!isLab())return;
i=clamp(Math.round(i),0,3);
if(state.node===i)return;
state.node=i;computeSpec();updateUI();save();
AudioFX.play('click');
toast(t('toast.labNode',{nm:PROCS[i].nm}),'info',2400);
}
/* ==================== ORIENTATION ==================== */
function touchDevice(){return coarseMQ.matches||(navigator.maxTouchPoints>0&&Math.min(innerWidth,innerHeight)<900);}
function updateOrientation(){
const force=touchDevice()&&innerHeight>innerWidth,was=rotated();
document.body.classList.toggle('force-land',force);
if(force){
stageEl.style.left=innerWidth+'px';stageEl.style.top='0px';
stageEl.style.width=innerHeight+'px';stageEl.style.height=innerWidth+'px';
}else{stageEl.style.left='';stageEl.style.top='';stageEl.style.width='';stageEl.style.height='';}
if(force!==was){cancelDrag();hideTip();}
syncLayoutClass();fx.resize();fitAll();
if(force&&!updateOrientation._h){updateOrientation._h=true;toast(t('rotate'),'info',5200);}
if(!force)updateOrientation._h=false;
}
async function lockLandscape(){
try{if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape');}catch(e){}
updateOrientation();
}
function unlockOrientation(){try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}}
/* ==================== ECONOMY ==================== */
function computeSpec(){
const c={core:0,vram:0,cache:0,mc:0,tensor:0,rop:0,spreader:0,pll:0,cooler:0,vrm:0};
for(const b of state.blocks)c[b.t]++;
const lab=isLab();
const proc=PROCS[state.node],nm=proc.nm;
const baseFreq=500+proc.freq+c.pll*25;
const vMax=lab?1.6:+(1+Math.min(c.vrm,8)*.05).toFixed(2);
const maxFreq=Math.max(FREQ_MIN,Math.round(baseFreq+(state.volt-1)*(lab?4000:1500)));
state.volt=clamp(state.volt,.85,vMax);
state.freq=clamp(Math.round(state.freq/10)*10,FREQ_MIN,maxFreq);
const k=throttleK(state.temp),effFreq=state.freq*k;
const vramRaw=c.vram*2,vramEff=c.mc>0?vramRaw:0,bw=c.mc*28+vramEff*2;
const hashMul=1+.12*c.tensor,fpsMul=1+.15*c.rop,heatMul=Math.pow(.92,c.spreader);
const hash=c.core*effFreq*(1+bw*.01)*K_HASH*hashMul,rate=curRate();
const fps=Math.min(60,c.core*effFreq*(vramEff+c.cache*.1)*K_FPS*fpsMul);
const heat=c.core*state.freq*state.volt/nm*(K_HEAT*Math.pow(nm/28,2))*heatMul;
const dissRef=c.cooler*K_COOL;
const dissNow=(state.power&&state.coolOn)?dissRef*Math.max(0,(state.temp-25)/50):0;
spec={cores:c.core,vram:c.vram,cache:c.cache,mc:c.mc,tensor:c.tensor,rop:c.rop,spreader:c.spreader,
pll:c.pll,cooler:c.cooler,vrm:c.vrm,vramRaw,vramEff,
nm,baseFreq,maxFreq,vMax,k,effFreq,bw,hashMul,fpsMul,heatMul,spreadPct:Math.round((1-heatMul)*100),
hash,rate,income:hash*rate,fps,heat,dissRef,dissNow,tdp:Math.round(heat*10)};
}
function economyTick(dt){
if(state.power&&!state.burned&&state.load==='mine'&&spec.cores>0){
const g=spec.income*dt;
if(!isLab())state.balance+=g;
state.stats.mined+=g;
}
state.rateT+=Math.min(dt,5);
}
function watchdog(){
if(isLab())return;
if(!state.blocks.length&&state.balance<blockPrice('core')&&Date.now()-state.grantAt>60000){
state.grantAt=Date.now();state.balance=Math.max(state.balance,80);toast(t('toast.grant'),'info');
}
}
/* ==================== THERMAL ==================== */
function thermalTick(dt){
let x=state.temp;
const steps=Math.max(1,Math.ceil(dt/.1)),h=dt/steps;
for(let i=0;i<steps;i++){
if(state.burned||!state.power){
x+=(25-x)*Math.min(1,h*(coolActive()||(state.coolOn&&spec.cooler>0)?.8:.45));
}else if(state.load==='none'){
const eq=coolActive()?35:50;x+=(eq-x)*Math.min(1,h*.3);
}else{
const diss=coolActive()?spec.dissRef*Math.max(0,(x-25)/50):0,net=spec.heat-diss;
if(net>0)x+=Math.min(net,30)*h;
else{const fl=coolActive()?35:50;x=Math.max(fl,x+Math.max(net,-25)*h);}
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
if(z==='crit'){toast(t('toast.crit'),'danger',6000);AudioFX.play('crit');buzz(40);}
}
prevZoneIdx=idx;
}
function burnChip(){
if(state.burned)return;
const cost=isLab()?0:Math.ceil(state.blocks.reduce((s,b)=>s+blockPrice(b.t),0)*.3);
state.repair={blocks:state.blocks.map(b=>({...b})),cost};
state.blocks=[];state.burned=true;state.power=false;state.load='none';
state.freq=spec.baseFreq;state.volt=1;state.stats.burns++;
renderBlocks();
const r=srect(dieEl),v=vp();
fx.burn(r.width>0&&r.left<v.w?r.left+r.width/2:v.w/2,r.height>0?r.top+r.height/2:120);
const app=$('app');app.classList.remove('shake');void app.offsetWidth;app.classList.add('shake');
const bf=$('burnFlash');bf.classList.remove('on');void bf.offsetWidth;bf.classList.add('on');
AudioFX.play('burn');buzz([60,40,80]);toast(t('toast.burned'),'danger',7000);save();
}
function repairChip(){
if(!state.repair)return;
const{blocks,cost}=state.repair;
if(state.balance<cost){toast(t('toast.noMoneyRepair'),'warn');AudioFX.play('error');return;}
state.balance-=cost;state.blocks=blocks;state.repair=null;state.burned=false;state.temp=25;state.volt=1;
computeSpec();state.freq=spec.baseFreq;state.stats.repairs++;
renderBlocks();computeSpec();toast(t('toast.repaired'),'success');AudioFX.play('buy');buzz(20);save();
}
/* ==================== CRYSTAL ==================== */
const dieEl=$('die'),blocksLayer=$('blocksLayer'),previewLayer=$('previewLayer'),ghost=$('dragGhost'),dieBox=$('dieBox');
const palZone=$('palZone'),trashZone=$('trashZone'),trashLbl=$('trashLbl');
let pvCells=[],demolish=false,drag=null;
function buildGrid(){
previewLayer.innerHTML='';pvCells=[];
previewLayer.style.gridTemplateColumns=`repeat(${GRID_W},1fr)`;
previewLayer.style.gridTemplateRows=`repeat(${GRID_H},1fr)`;
const f=document.createDocumentFragment();
for(let i=0;i<GRID_W*GRID_H;i++){const d=document.createElement('div');f.appendChild(d);pvCells.push(d);}
previewLayer.appendChild(f);
const bs=(100/GRID_W)+'% '+(100/GRID_H)+'%';
dieEl.style.backgroundSize=bs+','+bs;
}
function fitDie(){
const wrap=dieBox.querySelector('.die-frame');
const pad=parseFloat(getComputedStyle(wrap).paddingLeft)||6;
const cw=dieBox.clientWidth-pad*2,ch=dieBox.clientHeight-pad*2;
if(cw<36||ch<24)return;
const ratio=GRID_W/GRID_H;
const w=Math.max(48,Math.min(cw,ch*ratio));
dieEl.style.width=Math.round(w)+'px';
dieEl.style.height=Math.round(w/ratio)+'px';
wrap.style.width=Math.round(w+pad*2)+'px';
}
const overlaps=(a,b)=>{
const A=BLOCK_TYPES[a.t],B=BLOCK_TYPES[b.t];
return a.x<b.x+B.w&&a.x+A.w>b.x&&a.y<b.y+B.h&&a.y+A.h>b.y;
};
function canPlace(tt,x,y,ex){
const b=BLOCK_TYPES[tt];
if(x<0||y<0||x+b.w>GRID_W||y+b.h>GRID_H)return false;
const p={t:tt,x,y};
return!state.blocks.some(b=>b.id!==ex&&overlaps(p,b));
}
function renderBlocks(){
hideTip();blocksLayer.innerHTML='';
state.blocks.forEach(b=>{
const bt=BLOCK_TYPES[b.t],el=document.createElement('div');
el.className='block b-'+b.t;el.dataset.id=b.id;
el.style.left=`calc(${b.x/GRID_W*100}% + 1px)`;
el.style.top=`calc(${b.y/GRID_H*100}% + 1px)`;
el.style.width=`calc(${bt.w/GRID_W*100}% - 2px)`;
el.style.height=`calc(${bt.h/GRID_H*100}% - 2px)`;
const sp=document.createElement('span');sp.textContent=bt.label;el.appendChild(sp);
blocksLayer.appendChild(el);
});
}
function placeBlock(tt,x,y){
const price=blockPrice(tt);
if(state.balance<price){toast(t('toast.noMoneyBlock'),'warn');AudioFX.play('error');buzz(30);return false;}
if(!canPlace(tt,x,y)){toast(t('toast.occupied'),'warn');return false;}
state.balance-=price;
state.blocks.push({id:state.nextId++,t:tt,x,y});state.stats.placed++;
if(state.burned){
state.burned=false;state.repair=null;state.temp=25;prevZoneIdx=0;
toast(t('toast.newDie'),'success');
}
renderBlocks();computeSpec();
const r=srect(dieEl),bt=BLOCK_TYPES[tt];
fx.sparkAt(r.left+(x+bt.w/2)*r.width/GRID_W,r.top+(y+bt.h/2)*r.height/GRID_H,bt.color,6);
AudioFX.play('place');buzz(12);save();return true;
}
function removeBlock(id){
const i=state.blocks.findIndex(b=>b.id===id);if(i<0)return;
const b=state.blocks[i],refund=Math.floor(blockPrice(b.t)*.5);
const r=srect(dieEl),bt=BLOCK_TYPES[b.t];
fx.sparkAt(r.left+(b.x+bt.w/2)*r.width/GRID_W,r.top+(b.y+bt.h/2)*r.height/GRID_H,COL.danger,8);
state.blocks.splice(i,1);state.balance+=refund;
renderBlocks();computeSpec();autoStop();AudioFX.play('remove');buzz(15);
if(!isLab())toast(t('toast.removed',{name:BL(b.t).name,n:refund}),'info',1800);
save();
}
function autoStop(){
if(state.load!=='none'&&spec.cores===0){state.load='none';toast(t('toast.noCores'),'warn');}
}
/* --- перетаскивание --- */
function startDrag(tt,fromId,e){
cancelDrag();hideTip();
const bt=BLOCK_TYPES[tt],p=pt(e);
drag={t:tt,w:bt.w,h:bt.h,fromId:fromId??null,armed:false,downX:p.x,downY:p.y,
moved:false,over:false,trash:false,ax:0,ay:0,lastX:p.x,lastY:p.y};
ghost.className='b-'+tt;ghost.id='dragGhost';
ghost.querySelector('span').textContent=bt.label;ghost.style.display='flex';
document.body.classList.add('dragging');
if(fromId!=null){
const el=blocksLayer.querySelector(`[data-id="${fromId}"]`);
if(el)el.classList.add('lifting');
trashLbl.textContent=isLab()?t('lab.trash'):t('die.trash',{n:Math.floor(blockPrice(tt)*.5)});
trashZone.classList.remove('hidden');
palZone.classList.add('trashing');
}
moveGhost(p.x,p.y);
}
function armBlock(tt){
cancelDrag();hideTip();
const bt=BLOCK_TYPES[tt];
drag={t:tt,w:bt.w,h:bt.h,fromId:null,armed:true,downX:0,downY:0,moved:true,
over:false,trash:false,ax:0,ay:0,lastX:-9999,lastY:-9999};
ghost.className='b-'+tt;ghost.id='dragGhost';
ghost.querySelector('span').textContent=bt.label;
ghost.style.display='flex';ghost.style.left='-9999px';ghost.style.top='-9999px';
document.body.classList.add('dragging');
const src=document.querySelector(`.pal-item[data-block="${tt}"]`);
if(src)src.classList.add('armed-src');
const bl=BL(tt);
toast(t('toast.armed',{name:bl.name,desc:bl.desc}),'info',3600);
}
function endDrag(){
if(!drag)return;
if(drag.fromId!=null){
const el=blocksLayer.querySelector(`[data-id="${drag.fromId}"]`);
if(el)el.classList.remove('lifting');
}
drag=null;ghost.style.display='none';clearPreview();
trashZone.classList.add('hidden');trashZone.classList.remove('hot');
palZone.classList.remove('trashing');
document.body.classList.remove('dragging');
document.querySelectorAll('.pal-item.armed-src').forEach(el=>el.classList.remove('armed-src'));
}
function cancelDrag(){endDrag();}
function clearPreview(){for(const c of pvCells)if(c.className)c.className='';}
function paintPreview(x,y,w,h,ok){
clearPreview();
for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++){
const c=pvCells[(y+dy)*GRID_W+(x+dx)];
if(c)c.className=ok?'pv-ok':'pv-bad';
}
}
function moveGhost(px,py){
if(!drag)return;
drag.lastX=px;drag.lastY=py;
const r=srect(dieEl);
const over=r.width>0&&px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom;
const cw=r.width/GRID_W,ch=r.height/GRID_H;
let overTrash=false;
if(drag.fromId!=null&&!over){
const tr=srect(palZone);
overTrash=tr.width>0&&px>=tr.left&&px<=tr.right&&py>=tr.top&&py<=tr.bottom;
}
drag.trash=overTrash;
trashZone.classList.toggle('hot',overTrash);
if(over){
const cx=Math.floor((px-r.left)/cw),cy=Math.floor((py-r.top)/ch);
const ax=clamp(cx-Math.floor((drag.w-1)/2),0,GRID_W-drag.w);
const ay=clamp(cy-Math.floor((drag.h-1)/2),0,GRID_H-drag.h);
drag.ax=ax;drag.ay=ay;drag.over=true;
const ok=canPlace(drag.t,ax,ay,drag.fromId);
const afford=drag.fromId!=null||state.balance>=blockPrice(drag.t);
paintPreview(ax,ay,drag.w,drag.h,ok&&afford);
ghost.style.left=(r.left+ax*cw+1)+'px';ghost.style.top=(r.top+ay*ch+1)+'px';
ghost.style.width=(drag.w*cw-2)+'px';ghost.style.height=(drag.h*ch-2)+'px';
ghost.classList.toggle('bad',!(ok&&afford));
ghost.querySelector('i').textContent=!ok?'✕':!afford?t('toast.noMoney'):
drag.fromId!=null?'↔':isLab()?t('lab.free'):fmtPrice(blockPrice(drag.t))+' ◈';
}else{
drag.over=false;clearPreview();
const s=Math.max(26,cw||32);
ghost.style.left=(px-drag.w*s/2)+'px';ghost.style.top=(py-drag.h*s/2)+'px';
ghost.style.width=drag.w*s+'px';ghost.style.height=drag.h*s+'px';
ghost.classList.toggle('bad',overTrash);
ghost.querySelector('i').textContent=overTrash
?(isLab()?t('lab.trash'):t('die.trash',{n:Math.floor(blockPrice(drag.t)*.5)}))
:BL(drag.t).short;
}
}
function tryDrop(){
const d=drag;
if(d.trash&&d.fromId!=null){
const id=d.fromId;endDrag();removeBlock(id);return;
}
if(!d.over){
if(d.fromId==null&&!d.moved){
d.armed=true;
const src=document.querySelector(`.pal-item[data-block="${d.t}"]`);
if(src)src.classList.add('armed-src');
const bl=BL(d.t);
toast(t('toast.armed',{name:bl.name,desc:bl.desc}),'info',3600);
return;
}
endDrag();return;
}
const ok=canPlace(d.t,d.ax,d.ay,d.fromId);
if(d.fromId!=null){
if(ok){
const b=state.blocks.find(x=>x.id===d.fromId);
if(b){b.x=d.ax;b.y=d.ay;renderBlocks();computeSpec();AudioFX.play('place');save();}
}else toast(t('toast.returned'),'warn',2000);
endDrag();return;
}
if(!ok){toast(t('toast.occupied'),'warn',2000);endDrag();return;}
if(state.balance<blockPrice(d.t)){toast(t('toast.noMoneyBlock'),'warn',2200);AudioFX.play('error');endDrag();return;}
placeBlock(d.t,d.ax,d.ay);endDrag();
}
/* ==================== GOALS ==================== */
const GOALS=[
{id:'power',reward:10,test:()=>state.power,prog:()=>state.power?1:0},
{id:'trick',reward:25,test:()=>state.load==='mine'&&spec.income>=1,prog:()=>clamp(spec.income,0,1)},
{id:'cool1',reward:30,test:()=>spec.cooler>=1,prog:()=>clamp(spec.cooler,0,1)},
{id:'core8',reward:80,node:1,test:()=>spec.cores>=8,prog:()=>spec.cores/8},
{id:'fps60',reward:150,test:()=>state.load==='test'&&spec.fps>=59.5,prog:()=>spec.fps/60},
{id:'all10',reward:250,test:()=>new Set(state.blocks.map(b=>b.t)).size>=10,
prog:()=>new Set(state.blocks.map(b=>b.t)).size/10},
{id:'tens6',reward:150,test:()=>spec.tensor>=6,prog:()=>spec.tensor/6},
{id:'core24',reward:300,node:2,test:()=>spec.cores>=24,prog:()=>spec.cores/24},
{id:'h1k',reward:400,node:3,test:()=>state.load==='mine'&&spec.hash>=1000,prog:()=>spec.hash/1000},
{id:'volt13',reward:200,test:()=>spec.vrm>=6,prog:()=>spec.vrm/6},
{id:'phnx',reward:50,test:()=>state.stats.repairs>=1,prog:()=>state.stats.repairs>=1?1:0},
{id:'lesson',reward:15,test:()=>state.stats.burns>=1,prog:()=>state.stats.burns>=1?1:0}
];
function goalsCheck(){
if(isLab())return;
for(const g of GOALS){
if(!state.goals[g.id]&&g.test()){
state.goals[g.id]=true;state.balance+=g.reward;
toast(t('toast.goal',{name:GL(g.id).name,n:g.reward}),'success',5000);
AudioFX.play('ach');buzz(20);
if(g.node&&state.node<g.node){
state.node=g.node;computeSpec();
toast(t('toast.node',{nm:PROCS[g.node].nm}),'success',6500);
}
const r=srect($('hBal'));
fx.sparkAt(r.left+r.width/2,r.top+r.height/2,COL.accent,10);save();
}
}
}
function updateGoal(){
if(isLab())return;
const g=GOALS.find(x=>!state.goals[x.id]);
if(!g){
setText($('goalText'),t('goal.done'));
$('goalBar').style.width='100%';
return;
}
const nodeHint=g.node?' → '+PROCS[g.node].nm+' '+U('nm'):'';
setText($('goalText'),`${GL(g.id).desc}${nodeHint} · +${g.reward}◈`);
$('goalBar').style.width=Math.round(clamp(g.prog(),0,1)*100)+'%';
}
/* ==================== AUDIO ==================== */
const AudioFX={
ctx:null,master:null,n:{},last:{},
ensure(){
if(!this.ctx){
try{
const AC=window.AudioContext||window.webkitAudioContext;
this.ctx=new AC();const c=this.ctx;
this.master=c.createGain();this.master.gain.value=state.muted?0:.5;
this.master.connect(c.destination);
const humGain=c.createGain();humGain.gain.value=0;humGain.connect(this.master);
const h50=c.createOscillator();h50.type='sine';h50.frequency.value=50;
const h100=c.createOscillator();h100.type='sine';h100.frequency.value=100;
const g100=c.createGain();g100.gain.value=.4;
h50.connect(humGain);h100.connect(g100);g100.connect(humGain);
const humLfo=c.createOscillator();humLfo.frequency.value=.31;
const humLfoG=c.createGain();humLfoG.gain.value=.01;
humLfo.connect(humLfoG);humLfoG.connect(humGain.gain);
const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);
for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
const fanSrc=c.createBufferSource();fanSrc.buffer=nb;fanSrc.loop=true;
const fanHp=c.createBiquadFilter();fanHp.type='highpass';fanHp.frequency.value=120;
const fanLp=c.createBiquadFilter();fanLp.type='lowpass';fanLp.frequency.value=400;
const fanGain=c.createGain();fanGain.gain.value=0;
fanSrc.connect(fanHp);fanHp.connect(fanLp);fanLp.connect(fanGain);fanGain.connect(this.master);
const fanLfo=c.createOscillator();fanLfo.frequency.value=.7;
const fanLfoG=c.createGain();fanLfoG.gain.value=.007;
fanLfo.connect(fanLfoG);fanLfoG.connect(fanGain.gain);
const whOsc=c.createOscillator();whOsc.type='sine';whOsc.frequency.value=2300;
const whGain=c.createGain();whGain.gain.value=0;
whOsc.connect(whGain);whGain.connect(this.master);
const roomSrc=c.createBufferSource();roomSrc.buffer=nb;roomSrc.loop=true;
const roomLp=c.createBiquadFilter();roomLp.type='lowpass';roomLp.frequency.value=180;
const roomGain=c.createGain();roomGain.gain.value=0;
roomSrc.connect(roomLp);roomLp.connect(roomGain);roomGain.connect(this.master);
h50.start();h100.start();humLfo.start();fanSrc.start();fanLfo.start();whOsc.start();roomSrc.start();
this.n={humGain,fanLp,fanGain,whOsc,whGain,roomGain};
}catch(e){this.ctx=null;}
}
if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume();
},
set(p,v,tau){
const k=p.__k||(p.__k=Math.random());
if(this.last[k]!==v){this.last[k]=v;p.setTargetAtTime(v,this.ctx.currentTime,tau);}
},
ambience(){
if(!this.ctx)return;
const n=this.n;
const on=state.power&&!state.burned&&!state.muted;
const load=on&&state.load!=='none',cool=on&&state.coolOn&&spec.cooler>0;
const heat=clamp((state.temp-30)/70,0,1);
this.set(n.roomGain.gain,state.muted?0:.008,1.2);
this.set(n.humGain.gain,on?.05:0,.5);
this.set(n.fanGain.gain,on?(.015+(cool?.05:0)+(load?.03:0)+heat*.05):0,.6);
this.set(n.fanLp.frequency,350+heat*950+(cool?Math.min(spec.cooler,8)*60:0),.7);
this.set(n.whGain.gain,load?.008:0,.4);
this.set(n.whOsc.frequency,2200+Math.min(1400,spec.hash*.05),.5);
},
tone(f0,f1,dur,type,vol,when=0){
if(!this.ctx||state.muted)return;
const t0=this.ctx.currentTime+when;
const o=this.ctx.createOscillator(),g=this.ctx.createGain();
o.type=type;o.frequency.setValueAtTime(f0,t0);
o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t0+dur);
g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
o.connect(g);g.connect(this.master);o.start(t0);o.stop(t0+dur+.02);
},
noise(dur,f0,f1,vol){
if(!this.ctx||state.muted)return;
const t0=this.ctx.currentTime,n=Math.floor(this.ctx.sampleRate*dur);
const buf=this.ctx.createBuffer(1,n,this.ctx.sampleRate),d=buf.getChannelData(0);
for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
const src=this.ctx.createBufferSource();src.buffer=buf;
const f=this.ctx.createBiquadFilter();f.type='bandpass';f.Q.value=.8;
f.frequency.setValueAtTime(f0,t0);f.frequency.exponentialRampToValueAtTime(f1,t0+dur);
const g=this.ctx.createGain();g.gain.setValueAtTime(vol,t0);
g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
src.connect(f);f.connect(g);g.connect(this.master);src.start(t0);src.stop(t0+dur);
},
play(name){
if(!this.ctx||state.muted)return;
switch(name){
case 'click':this.tone(880,700,.035,'square',.05);break;
case 'place':this.tone(300,420,.05,'triangle',.14);break;
case 'remove':this.tone(220,130,.08,'triangle',.12);break;
case 'buy':this.tone(523,523,.06,'triangle',.14);this.tone(784,784,.09,'triangle',.14,.06);break;
case 'power':this.tone(50,170,.5,'sawtooth',.1);this.noise(.9,180,900,.1);break;
case 'poweroff':this.tone(170,45,.4,'sawtooth',.08);break;
case 'test':this.tone(440,880,.16,'triangle',.12);break;
case 'warn':this.tone(880,880,.08,'square',.09);this.tone(880,880,.08,'square',.09,.14);break;
case 'crit':this.tone(1100,1100,.07,'square',.12);this.tone(1100,1100,.07,'square',.12,.11);this.tone(1100,1100,.07,'square',.12,.22);break;
case 'burn':this.noise(.7,2600,280,.6);this.tone(120,30,.5,'sine',.45);break;
case 'ach':this.tone(660,660,.08,'triangle',.13);this.tone(880,880,.08,'triangle',.13,.08);this.tone(1320,1320,.12,'triangle',.13,.16);break;
case 'error':this.tone(150,110,.12,'square',.09);break;
case 'relay':this.noise(.03,2200,700,.045);break;
}
},
setMuted(m){if(this.master)this.master.gain.value=m?0:.5;this.last={};}
};
/* ==================== FX ==================== */
const fx={
cv:$('fx'),ctx:null,parts:[],had:false,
resize(){
const v=vp(),d=Math.min(devicePixelRatio||1,lowPower()?1.25:1.5);
this.cv.width=Math.round(v.w*d);this.cv.height=Math.round(v.h*d);
this.cv.style.width=v.w+'px';this.cv.style.height=v.h+'px';
this.ctx=this.cv.getContext('2d');this.ctx.setTransform(d,0,0,d,0,0);
},
burn(x,y){
for(let i=0;i<44;i++){
const a=Math.random()*Math.PI*2,s=110+Math.random()*380;
this.parts.push({k:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-150,g:700,
life:.4+Math.random()*.8,max:1.2,c:['#d9a441','#cf7a3a','#cf5349','#e8eaec'][i%4],r:1+Math.random()*1.8});
}
for(let i=0;i<14;i++)
this.parts.push({k:'m',x:x+(Math.random()-.5)*70,y:y+(Math.random()-.5)*36,
vx:(Math.random()-.5)*44,vy:-36-Math.random()*54,g:0,life:1.5+Math.random()*1.4,max:2.9,r:7+Math.random()*12});
if(this.parts.length>320)this.parts.splice(0,this.parts.length-320);
},
sparkAt(x,y,color,n){
for(let i=0;i<n;i++){
const a=Math.random()*Math.PI*2,s=45+Math.random()*140;
this.parts.push({k:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-55,g:400,
life:.25+Math.random()*.45,max:.7,c:color,r:1+Math.random()*1.4});
}
},
step(dt){
if(!this.ctx)return;
const v=vp();
if(!this.parts.length){
if(this.had){this.ctx.clearRect(0,0,v.w,v.h);this.had=false;}
return;
}
this.had=true;
const c=this.ctx;c.clearRect(0,0,v.w,v.h);
for(let i=this.parts.length-1;i>=0;i--){
const p=this.parts[i];p.life-=dt;
if(p.life<=0){this.parts.splice(i,1);continue;}
p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
const a=clamp(p.life/p.max,0,1);
if(p.k==='s'){c.globalAlpha=a;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();}
else{p.r+=14*dt;c.globalAlpha=a*.2;c.fillStyle='#8a8f94';c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();}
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
if(cw<30||ch<20)return;
const w=Math.max(48,Math.min(cw,ch*1.5));
cubeWrap.style.width=Math.round(w)+'px';
cubeWrap.style.height=Math.round(w/1.5)+'px';
cubeDirty=true;
}
function sizeCube(){
const w=cubeWrap.clientWidth,h=cubeWrap.clientHeight;
const d=Math.min(devicePixelRatio||1,lowPower()?1.5:2);
if(w<10||h<10)return false;
if(cubeCv.width!==Math.round(w*d)||cubeCv.height!==Math.round(h*d)){
cubeCv.width=Math.round(w*d);cubeCv.height=Math.round(h*d);
cubeCtx=cubeCv.getContext('2d',{alpha:false});
cubeCtx.setTransform(d,0,0,d,0,0);
cubeCtx.fillStyle='#0c0f0d';cubeCtx.fillRect(0,0,w,h);
cubeDirty=true;
}
return true;
}
function project(v,w,h){
const[x,y,z]=v;
const cy=Math.cos(rotY),sy=Math.sin(rotY);
const x1=x*cy+z*sy,z1=-x*sy+z*cy;
const cx=Math.cos(rotX),sx=Math.sin(rotX);
const y1=y*cx-z1*sx,z2=y*sx+z1*cx;
const p=3.1/(z2+4.6),S=Math.min(w,h)*.26;
return{x:w/2+x1*p*S,y:h/2+y1*p*S,z:z2,n:clamp((1.8-z2)/3.6,0,1)};
}
const mixc=(a,b,x)=>`rgb(${Math.round(a[0]+(b[0]-a[0])*x)},${Math.round(a[1]+(b[1]-a[1])*x)},${Math.round(a[2]+(b[2]-a[2])*x)})`;
function drawCube(dim){
if(!cubeCtx)return;
const w=cubeWrap.clientWidth,h=cubeWrap.clientHeight,c=cubeCtx;
c.fillStyle=state.view.trails&&!dim?'rgba(12,15,13,0.4)':'#0c0f0d';
c.fillRect(0,0,w,h);
const P=CV.map(v=>project(v,w,h)),base=dim?.3:1;
if(state.view.faces){
const faces=CF.map((f,i)=>({f,i,z:f.reduce((s,k)=>s+P[k].z,0)/4})).sort((a,b)=>b.z-a.z);
for(const{f,i}of faces){
const n=clamp((1.8-f.reduce((s,k)=>s+P[k].z,0)/4)/3.6,0,1);
c.globalAlpha=(.04+.1*n)*base;
c.fillStyle=i%2?'#8d76a5':'#5a83a3';
c.beginPath();c.moveTo(P[f[0]].x,P[f[0]].y);
for(let k=1;k<4;k++)c.lineTo(P[f[k]].x,P[f[k]].y);
c.closePath();c.fill();
}
c.globalAlpha=1;
}
const edges=CE.map(e=>({e,z:(P[e[0]].z+P[e[1]].z)/2})).sort((a,b)=>b.z-a.z);
for(const{e}of edges){
const a=P[e[0]],b=P[e[1]],n=clamp((1.8-(a.z+b.z)/2)/3.6,0,1);
c.globalAlpha=(.25+.75*n)*base;
c.strokeStyle=mixc([70,88,80],[230,232,234],n);
c.lineWidth=1+1.6*n;
c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
}
for(const p of P){
c.globalAlpha=(.4+.6*p.n)*base;c.fillStyle='#e8eaec';
c.beginPath();c.arc(p.x,p.y,1.4+1.8*p.n,0,7);c.fill();
}
c.globalAlpha=1;
const small=w<170;
c.font=(small?'8px':'10px')+' ui-monospace,Consolas,monospace';
c.fillStyle='rgba(152,160,166,.9)';
if(!small)c.fillText(t('test.hudBit'),8,14);
if(dim){
c.textAlign='center';c.fillText(t('test.hudStop'),w/2,h-8);c.textAlign='left';
}else{
c.fillText(`${Math.round(spec.fps)} FPS · ${state.temp.toFixed(0)}°`,8,h-8);
if(spec.k<1){
c.fillStyle='#cf7a3a';c.textAlign='right';
c.fillText('×'+spec.k,w-8,small?12:14);c.textAlign='left';
}
}
}
/* ==================== CHART ==================== */
const chartCv=$('chartCanvas'),chartBox=$('chartBox');
let chartCtx=null,chartHover=-1,chartGeom=null;
const rateHist=[],candles=[];
let curCandle=null,candleTicks=0;
function pushRate(r){
rateHist.push(r);if(rateHist.length>240)rateHist.shift();
if(!curCandle)curCandle={o:r,h:r,l:r,c:r};
else{
if(r>curCandle.h)curCandle.h=r;
if(r<curCandle.l)curCandle.l=r;
curCandle.c=r;
}
candleTicks++;
if(candleTicks>=5){
candles.push(curCandle);curCandle=null;candleTicks=0;
if(candles.length>44)candles.shift();
}
}
function seedRates(){
rateHist.length=0;candles.length=0;curCandle=null;candleTicks=0;
for(let i=240;i>0;i--)pushRate(rateAt(state.rateT-i));
}
const chartList=()=>curCandle?candles.concat([curCandle]):candles.slice();
function fitChart(){
const w=chartBox.clientWidth,h=chartBox.clientHeight;
if(w<24||h<20)return;
const d=Math.min(devicePixelRatio||1,2);
if(chartCv.width!==Math.round(w*d)||chartCv.height!==Math.round(h*d)){
chartCv.width=Math.round(w*d);chartCv.height=Math.round(h*d);
chartCv.style.width=w+'px';chartCv.style.height=h+'px';
chartCtx=chartCv.getContext('2d');
chartCtx.setTransform(d,0,0,d,0,0);
}
drawChart();
}
function drawChart(){
if(!chartCtx)return;
const w=chartBox.clientWidth,h=chartBox.clientHeight;
if(w<24||h<20)return;
const c=chartCtx;
c.clearRect(0,0,w,h);
const list=chartList();
if(list.length<2){chartGeom=null;return;}
const small=w<170;
const padR=small?0:44,padT=4,padB=small?4:10;
const cw=Math.max(10,w-padR-2),ch=Math.max(10,h-padT-padB);
let hi=-Infinity,lo=Infinity;
for(const k of list){if(k.h>hi)hi=k.h;if(k.l<lo)lo=k.l;}
const span=Math.max(1e-9,hi-lo);
hi+=span*.14;lo-=span*.14;
const Y=v=>padT+ch-(v-lo)/(hi-lo)*ch;
const n=list.length,step=cw/n;
chartGeom={cw,step,n,padT,ch};
c.strokeStyle='rgba(255,255,255,.045)';c.lineWidth=1;
for(let i=0;i<=3;i++){
const y=Math.round(padT+ch*i/3)+.5;
c.beginPath();c.moveTo(0,y);c.lineTo(cw,y);c.stroke();
}
const bw=Math.max(1.4,Math.min(9,step*.62));
list.forEach((k,i)=>{
const x=Math.round(i*step+step/2)+.5;
const up=k.c>=k.o;
const col=up?COL.ok:COL.danger;
c.globalAlpha=(i===n-1&&curCandle)?.7:1;
c.strokeStyle=col;c.fillStyle=col;c.lineWidth=1;
c.beginPath();c.moveTo(x,Y(k.h));c.lineTo(x,Y(k.l));c.stroke();
const y0=Y(Math.max(k.o,k.c)),y1=Y(Math.min(k.o,k.c));
c.fillRect(x-bw/2,y0,bw,Math.max(1,y1-y0));
c.globalAlpha=1;
});
if(n>=6){
c.beginPath();
for(let i=5;i<n;i++){
let s=0;for(let j=i-5;j<=i;j++)s+=list[j].c;
const x=i*step+step/2,y=Y(s/6);
i===5?c.moveTo(x,y):c.lineTo(x,y);
}
c.strokeStyle='rgba(217,164,65,.75)';c.lineWidth=1.2;c.stroke();
}
const last=list[n-1].c,ly=Y(last);
c.setLineDash([3,3]);
c.strokeStyle='rgba(217,164,65,.45)';c.lineWidth=1;
c.beginPath();c.moveTo(0,ly);c.lineTo(cw,ly);c.stroke();
c.setLineDash([]);
c.fillStyle=COL.accent;
c.beginPath();c.arc(cw-1,ly,2,0,7);c.fill();
if(!small){
c.font='8px ui-monospace,Consolas,monospace';
c.fillStyle='rgba(110,118,124,.95)';c.textAlign='left';
c.fillText(hi.toFixed(4),cw+5,padT+7);
c.fillText(lo.toFixed(4),cw+5,padT+ch);
c.fillStyle=COL.accent;
c.fillText(last.toFixed(4),cw+5,clamp(ly+3,padT+16,padT+ch-8));
}
if(chartHover>=0&&chartHover<n){
const x=Math.round(chartHover*step+step/2)+.5;
c.strokeStyle='rgba(232,234,236,.28)';c.lineWidth=1;
c.beginPath();c.moveTo(x,0);c.lineTo(x,padT+ch);c.stroke();
}
}
function updateChartInfo(){
const list=chartList(),el=$('chartInfo');
if(!list.length){setText(el,'');return;}
if(chartHover>=0&&chartHover<list.length){
const k=list[chartHover];
setText(el,`${t('chart.o')} ${k.o.toFixed(4)} ${t('chart.h')} ${k.h.toFixed(4)} ${t('chart.l')} ${k.l.toFixed(4)} ${t('chart.c')} ${k.c.toFixed(4)}`);
return;
}
let hi=-Infinity,lo=Infinity,sum=0;
for(const k of list){if(k.h>hi)hi=k.h;if(k.l<lo)lo=k.l;sum+=k.c;}
setText(el,`${t('chart.max')} ${hi.toFixed(4)} · ${t('chart.min')} ${lo.toFixed(4)} · ${t('chart.avg')} ${(sum/list.length).toFixed(4)}`);
}
function updateChartHead(){
const list=chartList();
setText($('rateVal'),spec.rate.toFixed(4));
const chg=$('chartChg');
if(list.length>1){
const first=list[0].o,d=(spec.rate-first)/first*100;
setText(chg,(d>=0?'+':'')+d.toFixed(2)+'%');
chg.className='chg '+(d>.02?'up':d<-.02?'down':'');
}else{setText(chg,'0.00%');chg.className='chg';}
const dir=$('rateDir');
const prev=rateHist.length>10?rateHist[rateHist.length-11]:spec.rate,dd=spec.rate-prev;
setText(dir,dd>.00005?'▲':dd<-.00005?'▼':'·');
dir.className='dir '+(dd>.00005?'up':dd<-.00005?'down':'');
}
/* ==================== FULLSCREEN ==================== */
const isRealFs=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
const isPseudoFs=()=>document.body.classList.contains('pseudo-fs');
function syncFs(){
const on=isRealFs()||isPseudoFs();
document.body.classList.toggle('fs-on',on);
const b=$('fsBtn');
b.title=on?t('fsOut'):t('fsIn');
b.setAttribute('aria-pressed',on);
updateOrientation();
}
function pseudoFs(){
document.body.classList.add('pseudo-fs');
lockLandscape();syncFs();
toast(t('toast.pseudoFs'),'info',3400);
}
async function toggleFs(){
AudioFX.ensure();
if(isRealFs()){
unlockOrientation();
const ex=document.exitFullscreen||document.webkitExitFullscreen;
try{if(ex)await ex.call(document);}catch(e){}
syncFs();return;
}
if(isPseudoFs()){
document.body.classList.remove('pseudo-fs');
unlockOrientation();syncFs();return;
}
const el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen;
if(req){
try{await req.call(el,{navigationUI:'hide'});await lockLandscape();}
catch(e){pseudoFs();return;}
}else pseudoFs();
syncFs();
}
/* ==================== SAVE ==================== */
function save(){
const now=Date.now();state.savedAt=now;
if(!storageOK)return;
try{
localStorage.setItem(SAVE_KEY,JSON.stringify({v:8,active:state.mode,lang:state.lang,muted:state.muted,savedAt:now,shop:modes.shop,lab:modes.lab}));
}catch(e){storageOK=false;toast(t('toast.noSave'),'warn',6000);return;}
const si=$('saveInd');
si.classList.add('flash');
clearTimeout(save._t);save._t=setTimeout(()=>si.classList.remove('flash'),900);
}
function migrate6(s){
const up=s.up||{};let refund=0;
const sum=(base,k,l)=>{let x=0;for(let i=0;i<(l||0);i++)x+=Math.round(base*Math.pow(k,i));return x;};
refund+=sum(50,1.55,up.freq);
refund+=sum(60,1.7,up.volt);
refund+=sum(80,1.9,up.dCore);
refund+=sum(70,1.9,up.dVram);
const cp=[35,140,550,2200];for(let i=0;i<(up.cool||0);i++)refund+=cp[i];
s.node=clamp(up.proc||0,0,3);
s.balance=(+s.balance||0)+refund;
migratedRefund=refund;
delete s.up;
return s;
}
function sanitizeState(s,d){
if(!s||typeof s!=='object')s={};
const st={...d,...s,
stats:{...d.stats,...(s.stats||{})},
view:{...d.view,...(s.view||{})},
goals:{...(s.goals||{})}};
st.mode=d.mode;
if(st.mode==='lab')st.size=SIZES[s.size]?s.size:'m';
const dim=st.mode==='lab'?SIZES[st.size]:{w:16,h:10};
const arr=(Array.isArray(s.blocks)?s.blocks:[]).filter(b=>
b&&BLOCK_TYPES[b.t]&&Number.isInteger(b.x)&&Number.isInteger(b.y)&&
b.x>=0&&b.y>=0&&b.x+BLOCK_TYPES[b.t].w<=dim.w&&b.y+BLOCK_TYPES[b.t].h<=dim.h);
const kept=[];
for(const b of arr)if(!kept.some(k=>overlaps(k,b)))kept.push({id:+b.id||0,t:b.t,x:b.x,y:b.y});
st.blocks=kept;
st.nextId=kept.reduce((m,b)=>Math.max(m,b.id+1),1);
st.balance=Math.max(0,+st.balance||0);
st.temp=clamp(+st.temp||25,25,99);
st.freq=+st.freq||500;st.volt=+st.volt||1;
st.node=clamp(Math.round(+st.node||0),0,3);
if(!['chip','test','chart'].includes(st.tab))st.tab='chip';
if(st.burned||!st.power)st.load='none';
if(st.load==='test')st.load='none';
if(!['none','mine','test'].includes(st.load))st.load='none';
if(st.repair&&Array.isArray(st.repair.blocks)&&st.repair.cost>=0){
st.repair.blocks=st.repair.blocks.filter(b=>
b&&BLOCK_TYPES[b.t]&&Number.isInteger(b.x)&&Number.isInteger(b.y)&&
b.x>=0&&b.y>=0&&b.x+BLOCK_TYPES[b.t].w<=dim.w&&b.y+BLOCK_TYPES[b.t].h<=dim.h);
}else st.repair=null;
delete st.wins;delete st.focus;delete st.dock;delete st.tut;delete st.ach;delete st.up;delete st.v;delete st.ach;
return st;
}
function loadSave(){
let raw=null;
try{raw=localStorage.getItem(SAVE_KEY);}catch(e){storageOK=false;}
if(!raw){fresh=true;bootSavedAt=Date.now();return;}
fresh=false;
try{
let p=JSON.parse(raw);
if(!p||typeof p!=='object')throw new Error('bad');
let shopRaw=null,labRaw=null,active='shop',lang='ru',muted=false;
if(p.v===8){
shopRaw=p.shop;labRaw=p.lab;active=p.active==='lab'?'lab':'shop';
lang=p.lang;muted=!!p.muted;bootSavedAt=+p.savedAt||Date.now();
}else if(p.v===6||p.v===7){
if(p.v===6)p=migrate6(p);
shopRaw=p;lang=p.lang;muted=!!p.muted;bootSavedAt=+p.savedAt||Date.now();
}else throw new Error('bad');
modes.shop=sanitizeState(shopRaw,defaultShop());
modes.lab=sanitizeState(labRaw,defaultLab());
lang=lang==='en'?'en':'ru';
modes.shop.lang=modes.lab.lang=lang;
modes.shop.muted=modes.lab.muted=muted;
state=modes[active];
}catch(e){
modes={shop:defaultShop(),lab:defaultLab()};state=modes.shop;
fresh=true;bootSavedAt=Date.now();
toast(t('toast.corrupt'),'warn');
}
}
function applyOffline(){
if(fresh||isLab())return;
const away=(Date.now()-bootSavedAt)/1000;
if(away<60)return;
if(!(state.power&&state.load==='mine'&&!state.burned&&spec.cores>0))return;
const dr=state.coolOn?spec.dissRef:0;
const eq=dr>0?25+50*spec.heat/dr:Infinity;
if(eq>=95){
state.load='none';
toast(t('toast.offUnsafe'),'warn',6500);
return;
}
const tm=Math.min(away,8*3600),gained=spec.hash*BASE_RATE*tm;
if(gained<1)return;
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
const sw=document.createElement('div');sw.className='swatch sw-'+tt;
sw.style.gridTemplateColumns=`repeat(${bt.w},7px)`;
for(let i=0;i<bt.w*bt.h;i++)sw.appendChild(document.createElement('i'));
el.appendChild(sw);
const info=document.createElement('div');info.className='p-info';
const nm=document.createElement('span');nm.className='p-name';nm.textContent=bl.short;
const price=document.createElement('span');price.className='p-price';
const ps=document.createElement('s'),pb=document.createElement('b');
price.appendChild(ps);price.appendChild(pb);
info.appendChild(nm);info.appendChild(price);el.appendChild(info);
wrap.appendChild(el);
palRefs[tt]={el,pb,ps};
}
}
function toast(msg,type='info',ttl=4200){
const wrap=$('toasts');
while(wrap.children.length>=4)wrap.removeChild(wrap.firstChild);
const el=document.createElement('div');
el.className='toast '+type;el.textContent=msg;wrap.appendChild(el);
setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),240);},ttl);
}
const tip=$('tip');let tipFor=null;
function showTip(el,p){
if(drag)return;
let html='';
if(el.classList.contains('pal-item')){
const tt=el.dataset.block,bt=BLOCK_TYPES[tt],bl=BL(tt);
const priceLine=isLab()?t('lab.free'):t('tip.price',{n:fmtPrice(blockPrice(tt))});
html=`<div class="tip-head"><i style="background:${bt.color}"></i><b>${bl.name}</b><span>${bt.w}×${bt.h}</span></div><p>${bl.info}</p><div class="tip-foot">${bl.eff} · ${priceLine}<br>${t('tip.palHint')}</div>`;
}else if(el.classList.contains('block')){
const b=state.blocks.find(x=>x.id===+el.dataset.id);if(!b)return;
const bt=BLOCK_TYPES[b.t],bl=BL(b.t),n=state.blocks.filter(x=>x.t===b.t).length;
const delLine=isLab()?t('lab.trash'):t('tip.del',{n:Math.floor(blockPrice(b.t)*.5)});
html=`<div class="tip-head"><i style="background:${bt.color}"></i><b>${bl.name}</b><span>${bt.w}×${bt.h}</span></div><p>${bl.info}</p><div class="tip-foot">${bl.eff} · ${t('tip.onDie',{n})}<br>${delLine} · ${t('tip.drag')}</div>`;
}else return;
tip.innerHTML=html;tip.classList.add('show');tipFor=el;placeTip(p.x,p.y);
}
function hideTip(){if(tipFor){tip.classList.remove('show');tipFor=null;}}
function placeTip(x,y){
const v=vp(),w=tip.offsetWidth,h=tip.offsetHeight;
let L=x+16,T=y+18;
if(L+w>v.w-8)L=x-w-14;
if(T+h>v.h-8)T=y-h-12;
tip.style.left=Math.max(8,L)+'px';
tip.style.top=Math.max(8,T)+'px';
}
function tryPower(on){
if(on&&state.burned){toast(t('toast.burnedPower'),'warn');return false;}
if(on&&!state.blocks.length){toast(t('toast.placeFirst'),'warn');return false;}
state.power=on;
if(!on)state.load='none';
AudioFX.play(on?'power':'poweroff');
return true;
}
function toggleCool(){
if(spec.cooler===0){toast(t('toast.coolFirst'),'warn');return;}
state.coolOn=!state.coolOn;AudioFX.play('click');
}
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
state.load='test';AudioFX.play('test');cubeDirty=true;
if(isCompact())setTab('test');
}
function pulsePower(){
const sw=$('powerTgl').closest('.chk');
sw.classList.add('pulse');
setTimeout(()=>sw.classList.remove('pulse'),3000);
}
function openSys(){
$('sysBody').innerHTML=t('sys.body',{cores:spec.cores,mhz:state.freq,nm:spec.nm,
blocks:state.blocks.length,coolers:spec.cooler,vrms:spec.vrm,
mined:fmt(state.stats.mined),burns:state.stats.burns,
repairs:state.stats.repairs,placed:state.stats.placed,time:fmtDur(state.stats.time)});
$('sysModal').classList.remove('hidden');AudioFX.play('click');
}
const closeSys=()=>$('sysModal').classList.add('hidden');
function applyLang(){
document.documentElement.lang=state.lang;
document.title=t('appTitle');
document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
document.querySelectorAll('[data-i18n-title]').forEach(el=>el.title=t(el.dataset.i18nTitle));
setText($('langBtn'),state.lang.toUpperCase());
$('chartBox').title=t('chart.title');
buildPalette();renderBlocks();
syncFs();updateUI();save();
}
function toggleLang(){
state.lang=state.lang==='ru'?'en':'ru';
modes.shop.lang=modes.lab.lang=state.lang;
applyLang();toast(t('toast.lang'),'info',2000);AudioFX.play('click');
}
let sampleAcc=0;
function updateUI(){
const lab=isLab();
const running=state.power&&!state.burned&&state.load==='test'&&spec.cores>0;
const mining=state.power&&!state.burned&&state.load==='mine'&&spec.cores>0;
const zone=state.burned?'dead':zoneOf(state.temp);
const per=state.lang==='ru'?'с':'s';
document.body.dataset.zone=zone;
document.body.dataset.mode=state.mode;
setCls($('modeShopBtn'),'on',!lab);
setCls($('modeLabBtn'),'on',lab);
setText($('hBal'),lab?'∞':fmt(state.balance));
setText($('hHash'),fmt(mining?spec.hash:0));
setText($('hInc'),(mining?'+'+fmt(spec.income):'0')+'/'+per);
setText($('hTemp'),state.temp.toFixed(1)+'°');
setText($('hZone'),t('zone.'+zone));
const stKey=state.burned?'dead':!state.power?'off':state.load==='mine'?'mine':state.load==='test'?'test':'idle';
const st=$('hStatus');
setText(st,t('status.'+stKey));
const sc='status st-'+stKey;
if(st.__cl!==sc){st.__cl=sc;st.className=sc;}
setText($('tempBig'),state.temp.toFixed(1));
setText($('tempZoneLabel'),t('zone.'+zone));
$('tempNeedle').style.left=clamp((state.temp-25)/75*100,0,100)+'%';
const loadOn=state.power&&!state.burned&&state.load!=='none';
setText($('heatVal'),loadOn?('+'+spec.heat.toFixed(1)+' '+U('cs')):'—');
setText($('dissVal'),coolActive()?('−'+spec.dissNow.toFixed(1)+' '+U('cs')):'0');
$('powerTgl').checked=state.power;
$('coolTgl').checked=state.coolOn&&spec.cooler>0;
$('coolTgl').disabled=spec.cooler===0;
setText($('coolState'),spec.cooler===0?t('chip.coolNone'):state.coolOn?t('chip.coolOn'):t('chip.coolOff'));
const mb=$('mineBtn'),tb=$('testBtn');
setCls(mb,'on',state.load==='mine');setCls(tb,'on',state.load==='test');
setCls(mb,'locked',!state.power||spec.cores===0);
setCls(tb,'locked',!state.power||spec.cores===0);
setText(mb,state.load==='mine'?`+${fmt(spec.income)}/${per}`:t('chip.mine'));
setText(tb,state.load==='test'?t('chip.testRun'):t('chip.test'));
setCls($('qPower'),'on',state.power);
setCls($('qCool'),'on',state.coolOn&&spec.cooler>0);
setCls($('qCool'),'off',spec.cooler===0);
setCls($('qMine'),'on',state.load==='mine');
setCls($('qTest'),'on',state.load==='test');
const dmb=$('dieMaxBtn'),dmOn=document.body.classList.contains('die-max');
dmb.title=dmOn?t('die.min'):t('die.max');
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
const span=Math.max(1,spec.maxFreq-FREQ_MIN);
const pB=clamp((spec.baseFreq-FREQ_MIN)/span*100,0,100);
const pV=clamp((state.freq-FREQ_MIN)/span*100,0,100);
const bg=`linear-gradient(90deg,#41533a 0 ${Math.min(pB,pV)}%,#7d4d29 ${Math.min(pB,pV)}% ${pV}%,#2a2e33 ${pV}% 100%)`;
if(fs.__bg!==bg){fs.__bg=bg;fs.style.background=bg;}
const vpc=clamp((state.volt-.85)/Math.max(.01,spec.vMax-.85)*100,0,100);
const vbg=`linear-gradient(90deg,#41533a 0 ${vpc}%,#2a2e33 ${vpc}% 100%)`;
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
setText($('sCool'),spec.cooler?spec.cooler+'×'+K_COOL:'—');
setText($('sTdp'),fmtPrice(spec.tdp));
setText($('sHash'),fmt(spec.hash));
setText($('sFps'),spec.fps.toFixed(1));
setText($('sRate'),spec.rate.toFixed(4));
setText($('dieNm'),spec.nm+' '+U('nm')+(lab?' · '+GRID_W+'×'+GRID_H:''));
document.querySelectorAll('.lab-chip[data-size]').forEach(b=>b.classList.toggle('on',lab&&b.dataset.size===state.size));
document.querySelectorAll('.lab-chip[data-node]').forEach(b=>{
const i=+b.dataset.node;
b.classList.toggle('on',lab&&i===state.node);
setText(b,PROCS[i].nm+' '+U('nm'));
});
updateChartHead();
updateChartInfo();
updateGoal();
for(const tt in palRefs){
const r=palRefs[tt],p=blockPrice(tt),base=BLOCK_TYPES[tt].price;
setText(r.pb,lab?t('lab.free'):fmtPrice(p)+'◈');
setText(r.ps,(!lab&&p<base)?fmtPrice(base):'');
setCls(r.el,'poor',!lab&&state.balance<p);
}
setText($('stMined'),fmt(state.stats.mined));
setText($('stBurns'),String(state.stats.burns));
setText($('stTime'),fmtDur(state.stats.time));
setCls(dieEl,'burned',state.burned);
setCls(dieEl,'demolish',demolish);
setCls($('demolishBtn'),'active',demolish);
setCls($('burnBanner'),'hidden',!state.burned);
if(state.burned&&state.repair){
const rb=$('repairBtn');
setText(rb,lab?t('lab.repairFree'):t('burn.repair',{n:fmtPrice(state.repair.cost)}));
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
const fb=$('fpsBox'),fv=running?Math.round(spec.fps):0;
setText($('fpsBig'),running?String(fv):'—');
const fc='fps '+(fv<15?'fps-red':fv<=30?'fps-yellow':'fps-green');
if(fb.__cl!==fc){fb.__cl=fc;fb.className=fc;}
setText($('fpsFrame'),running&&spec.fps>.05?t('test.frame',{ms:(1000/spec.fps).toFixed(1)}):t('test.frameNone'));
setText($('fpsFormula'),
t('test.formula',{c:spec.cores,f:Math.round(spec.effFreq),v:spec.vramEff,k:spec.cache,
K:K_FPS,m:spec.fpsMul.toFixed(2),r:spec.fps.toFixed(1)})+(spec.k<1?t('test.throttled',{k:spec.k}):''));
const ov=$('cubeOverlay'),ca=$('cubeAction');
let msg='',btn='',mode='';
if(state.burned){
msg=t('test.ovBurn');
if(state.repair&&state.balance>=state.repair.cost){
btn=lab?t('lab.repairFree'):t('test.actRepair',{n:fmtPrice(state.repair.cost)});mode='repair';
}else{btn=t('test.actCore');mode='core';}
}
else if(!state.power){msg=t('test.ovPower');btn=t('test.actPower');mode='power';}
else if(spec.cores===0){msg=t('test.ovCores');btn=t('test.actCore');mode='core';}
else if(state.load!=='test'){msg=t('test.ovStop');btn=t('test.actStart');mode='start';}
else if(spec.fps<.05){msg=t('test.ovMem');btn=t('test.actVram');mode='vram';}
setCls(ov,'hidden',!msg);
if(msg){setText($('cubeMsg'),msg);setText(ca,btn);ca.dataset.mode=mode;}
if(document.activeElement!==$('vSpeed'))$('vSpeed').value=state.view.speed;
$('vFaces').checked=state.view.faces;
$('vTrails').checked=state.view.trails;
setText($('vSpeedVal'),'×'+(+state.view.speed).toFixed(1));
const mu=$('muteBtn');
setText(mu,state.muted?'🔇':'🔊');
setCls(mu,'muted',state.muted);
mu.title=state.muted?t('muteOff'):t('muteOn');
AudioFX.ambience();
}
/* ==================== INPUT ==================== */
function bindUI(){
$('modeShopBtn').addEventListener('click',()=>switchMode('shop'));
$('modeLabBtn').addEventListener('click',()=>switchMode('lab'));
document.querySelectorAll('.lab-chip[data-size]').forEach(b=>
b.addEventListener('click',()=>setLabSize(b.dataset.size)));
document.querySelectorAll('.lab-chip[data-node]').forEach(b=>
b.addEventListener('click',()=>setLabNode(+b.dataset.node)));
$('powerTgl').addEventListener('change',e=>{
if(!tryPower(e.target.checked))e.target.checked=state.power;
updateUI();
});
$('coolTgl').addEventListener('change',e=>{
if(spec.cooler===0){e.target.checked=false;toast(t('toast.coolFirst'),'warn');return;}
state.coolOn=e.target.checked;AudioFX.play('click');
});
$('mineBtn').addEventListener('click',()=>{toggleMine();updateUI();});
$('testBtn').addEventListener('click',()=>{toggleTest();updateUI();});
$('repairBtn').addEventListener('click',()=>{repairChip();updateUI();});
$('dieMaxBtn').addEventListener('click',toggleDieMax);
$('freqSlider').addEventListener('input',e=>{state.freq=+e.target.value;computeSpec();updateUI();});
$('voltSlider').addEventListener('input',e=>{state.volt=+e.target.value;computeSpec();updateUI();});
$('demolishBtn').addEventListener('click',()=>{
demolish=!demolish;cancelDrag();AudioFX.play('click');updateUI();
});
const cb=$('clearBtn');
cb.addEventListener('click',()=>{
if(!state.blocks.length)return;
if(!cb.dataset.armed){
const refund=Math.floor(state.blocks.reduce((s,b)=>s+blockPrice(b.t)*.5,0));
cb.dataset.armed='1';
cb.textContent=isLab()?t('lab.clearArm'):t('die.clearArm',{n:fmtPrice(refund)});
cb.classList.add('armed');
clearTimeout(cb._t);
cb._t=setTimeout(()=>{
delete cb.dataset.armed;cb.textContent=t('die.clear');cb.classList.remove('armed');
},3000);
return;
}
clearTimeout(cb._t);delete cb.dataset.armed;
cb.textContent=t('die.clear');cb.classList.remove('armed');
const refund=Math.floor(state.blocks.reduce((s,b)=>s+blockPrice(b.t)*.5,0));
state.blocks=[];state.balance+=refund;
renderBlocks();computeSpec();autoStop();
AudioFX.play('remove');
toast(isLab()?t('lab.cleared'):t('toast.cleared',{n:fmtPrice(refund)}),'info');
save();updateUI();
});
$('stopTestBtn').addEventListener('click',()=>{
if(state.load==='test'){state.load='none';cubeDirty=true;AudioFX.play('click');updateUI();}
});
$('cubeAction').addEventListener('click',e=>{
const m=e.target.dataset.mode;
if(m==='start')toggleTest();
else if(m==='power'){
if(tryPower(true)){state.load='test';AudioFX.play('test');cubeDirty=true;if(isCompact())setTab('test');}
}
else if(m==='repair')repairChip();
else if(m==='core')armBlock('core');
else if(m==='vram')armBlock('vram');
updateUI();
});
$('vFaces').addEventListener('change',e=>{state.view.faces=e.target.checked;cubeDirty=true;});
$('vTrails').addEventListener('change',e=>{state.view.trails=e.target.checked;cubeDirty=true;});
$('vSpeed').addEventListener('input',e=>{state.view.speed=+e.target.value;});
$('shotBtn').addEventListener('click',()=>{
try{
if(!cubeCtx||cubeDirty){sizeCube();drawCube(!(state.load==='test'&&state.power));}
const a=document.createElement('a');
a.download='chip-tycoon-test.png';a.href=cubeCv.toDataURL('image/png');a.click();
toast(t('toast.shot'),'success',2200);AudioFX.play('click');
}catch(err){toast(t('toast.shotFail'),'warn');}
});
$('muteBtn').addEventListener('click',()=>{
state.muted=!state.muted;
modes.shop.muted=modes.lab.muted=state.muted;
AudioFX.setMuted(state.muted);
toast(state.muted?t('toast.soundOff'):t('toast.soundOn'),'info',1600);
save();updateUI();
});
$('fsBtn').addEventListener('click',toggleFs);
$('langBtn').addEventListener('click',toggleLang);
$('sysBtn').addEventListener('click',openSys);
$('sysOk').addEventListener('click',closeSys);
$('sysX').addEventListener('click',closeSys);
$('sysModal').addEventListener('click',e=>{if(e.target===$('sysModal'))closeSys();});
document.addEventListener('fullscreenchange',syncFs);
document.addEventListener('webkitfullscreenchange',syncFs);
document.querySelectorAll('#sideTabs .st-btn').forEach(b=>
b.addEventListener('click',()=>{setTab(b.dataset.tab);AudioFX.play('click');}));
const rb=$('sysReset');
rb.addEventListener('click',()=>{
if(!rb.dataset.armed){
rb.dataset.armed='1';
setText($('sysResetLbl'),t('sys.resetArm'));
rb.classList.add('armed');
clearTimeout(rb._t);
rb._t=setTimeout(()=>{
delete rb.dataset.armed;
setText($('sysResetLbl'),t('sys.reset'));
rb.classList.remove('armed');
},3500);
return;
}
clearTimeout(rb._t);delete rb.dataset.armed;
setText($('sysResetLbl'),t('sys.reset'));rb.classList.remove('armed');
try{localStorage.removeItem(SAVE_KEY);}catch(e){}
const lang=state.lang,muted=state.muted;
modes={shop:defaultShop(),lab:defaultLab()};
modes.shop.lang=modes.lab.lang=lang;
modes.shop.muted=modes.lab.muted=muted;
state=modes.shop;
fresh=true;prevZoneIdx=0;demolish=false;migratedRefund=0;
fx.clear();cancelDrag();hideTip();closeSys();
lastTick=performance.now();
applyGridDims();buildGrid();seedRates();computeSpec();
document.body.dataset.mode='shop';
applyLang();applyDieMax(false);setTab('chip');fitAll();
toast(t('toast.reset'),'info');save();
});
$('qPower').addEventListener('click',()=>{tryPower(!state.power);updateUI();});
$('qCool').addEventListener('click',()=>{toggleCool();updateUI();});
$('qMine').addEventListener('click',()=>{toggleMine();updateUI();});
$('qTest').addEventListener('click',()=>{toggleTest();updateUI();});
const closeOff=()=>{$('offlineModal').classList.add('hidden');AudioFX.play('buy');};
$('offClose').addEventListener('click',closeOff);
$('offX').addEventListener('click',closeOff);
$('offlineModal').addEventListener('click',e=>{if(e.target===$('offlineModal'))closeOff();});
const chartMove=e=>{
if(!chartGeom)return;
const p=pt(e),r=srect(chartBox);
const i=Math.floor((p.x-r.left)/chartGeom.step);
const next=(i>=0&&i<chartGeom.n)?i:-1;
if(next!==chartHover){chartHover=next;drawChart();updateChartInfo();}
};
chartBox.addEventListener('pointermove',chartMove);
chartBox.addEventListener('pointerdown',chartMove);
chartBox.addEventListener('pointerleave',()=>{
if(chartHover!==-1){chartHover=-1;drawChart();updateChartInfo();}
});
document.addEventListener('pointerover',e=>{
if(e.pointerType==='touch'){hideTip();return;}
const m=e.target.closest('.pal-item,.block'),p=pt(e);
if(m){if(m!==tipFor)showTip(m,p);else placeTip(p.x,p.y);}
else if(tipFor&&!(e.relatedTarget&&tipFor.contains(e.relatedTarget)))hideTip();
});
document.addEventListener('pointerout',e=>{
if(tipFor&&(!e.relatedTarget||!tipFor.contains(e.relatedTarget)))hideTip();
});
document.addEventListener('pointerdown',e=>{
AudioFX.ensure();hideTip();
if(e.button===2){if(drag)cancelDrag();return;}
if(e.button!==0)return;
const p=pt(e);
if(drag&&drag.armed){
const pal=e.target.closest('.pal-item');
if(pal){
if(pal.dataset.block===drag.t){cancelDrag();e.preventDefault();return;}
startDrag(pal.dataset.block,null,e);e.preventDefault();return;
}
moveGhost(p.x,p.y);
if(drag.over){
if(canPlace(drag.t,drag.ax,drag.ay)&&state.balance>=blockPrice(drag.t)){
placeBlock(drag.t,drag.ax,drag.ay);
moveGhost(drag.lastX,drag.lastY);updateUI();
}else{
toast(canPlace(drag.t,drag.ax,drag.ay)?t('toast.noMoney'):t('toast.occupied'),'warn',1800);
AudioFX.play('error');
}
e.preventDefault();return;
}
cancelDrag();return;
}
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
document.addEventListener('pointerup',e=>{
if(!drag||drag.armed)return;
const p=pt(e);moveGhost(p.x,p.y);tryDrop();updateUI();
});
document.addEventListener('pointercancel',()=>cancelDrag());
document.addEventListener('contextmenu',e=>{
const bl=e.target.closest('.block');
if(bl){e.preventDefault();hideTip();cancelDrag();removeBlock(+bl.dataset.id);updateUI();return;}
if(e.target.closest('#die')||e.target.closest('.pal-item')){e.preventDefault();cancelDrag();}
});
document.addEventListener('keydown',e=>{
AudioFX.ensure();
if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
switch(e.code){
case 'KeyP':if(tryPower(!state.power))updateUI();break;
case 'KeyM':toggleMine();updateUI();break;
case 'KeyT':toggleTest();updateUI();break;
case 'KeyO':toggleCool();updateUI();break;
case 'KeyD':demolish=!demolish;cancelDrag();updateUI();break;
case 'KeyB':toggleDieMax();break;
case 'KeyF':toggleFs();break;
case 'KeyL':toggleLang();break;
case 'Digit1':setTab('chip');break;
case 'Digit2':setTab('test');break;
case 'Digit3':setTab('chart');break;
case 'Escape':
cancelDrag();hideTip();closeSys();
if(demolish){demolish=false;updateUI();}
if(document.body.classList.contains('die-max'))applyDieMax(false);
if(isPseudoFs()){document.body.classList.remove('pseudo-fs');unlockOrientation();syncFs();}
break;
}
});
const onResize=()=>{updateOrientation();hideTip();};
window.addEventListener('resize',onResize);
window.addEventListener('orientationchange',()=>setTimeout(onResize,120));
if(window.visualViewport)visualViewport.addEventListener('resize',onResize);
if(window.ResizeObserver){
const ro=new ResizeObserver(en=>{
for(const x of en){
if(x.target===dieBox)fitDie();
else if(x.target===cubeBox)fitCube();
else if(x.target===chartBox)fitChart();
}
});
ro.observe(dieBox);ro.observe(cubeBox);ro.observe(chartBox);
}
window.addEventListener('beforeunload',save);
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
}
/* ==================== LOOP ==================== */
let lastFrame=performance.now();
function tick(){
const now=performance.now();
let dt=(now-lastTick)/1000;lastTick=now;
dt=clamp(dt,0,3600);
computeSpec();autoStop();economyTick(dt);
thermalTick(Math.min(dt,5));computeSpec();
zoneWarnings();goalsCheck();watchdog();
state.stats.time+=Math.min(dt,5);
if(state.load==='mine'&&Math.random()<dt*.4)AudioFX.play('relay');
sampleAcc+=dt;
if(sampleAcc>=1){
sampleAcc=0;
pushRate(spec.rate);
drawChart();
}
updateUI();
}
function frame(now){
requestAnimationFrame(frame);
let dt=(now-lastFrame)/1000;lastFrame=now;
if(dt>.25)dt=.25;
fx.step(dt);
const running=state.power&&!state.burned&&state.load==='test'&&spec.cores>0&&spec.fps>.05;
if(sizeCube()){
if(running){
const interval=1/spec.fps;
cubeAcc=Math.min(cubeAcc+dt,interval*2);
if(cubeAcc>=interval){
cubeAcc-=interval;
rotX+=interval*.9*state.view.speed;
rotY+=interval*1.35*state.view.speed;
drawCube(false);fpsCount++;cubeDirty=false;
}
prevRunning=true;
}else{
if(prevRunning||cubeDirty){drawCube(true);cubeDirty=false;}
prevRunning=false;cubeAcc=0;
}
}
fpsTimer+=dt;
if(fpsTimer>=1){
setText($('fpsReal'),t('test.actual',{n:fpsCount}));
fpsCount=0;fpsTimer=0;
}
}
function boot(){
loadSave();applyGridDims();buildGrid();computeSpec();seedRates();
buildPalette();bindUI();
document.body.dataset.mode=state.mode;
applyLang();renderBlocks();applyDieMax(!!state.view.dieMax);setTab(state.tab);applyOffline();
prevZoneIdx=ZONE_IDX[state.burned?'dead':zoneOf(state.temp)];
updateOrientation();syncFs();fitAll();
fitChart();updateUI();
lastTick=performance.now();lastFrame=lastTick;
setInterval(tick,100);
setInterval(save,5000);
requestAnimationFrame(frame);
if(migratedRefund>0)toast(t('toast.migrate',{n:fmtPrice(migratedRefund)}),'info',8000);
if(fresh)toast(t('toast.welcome'),'info',7000);
}
boot();