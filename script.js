/* CHIP TYCOON — optimized build
   - Full-screen assembly mode on every viewport (button / B key)
   - Three layout tiers: desktop / compact / phone, all live-resized
   - Cached DOM + rects, dirty-flag rendering, one rAF loop, paused when hidden
   - Hold-to-place brush runs, adjacency synergies, overclock stability,
     market events, benchmark, renovation prestige, night-shift offline income */
'use strict';

/* ============================== I18N ============================== */
const I18N = {
ru:{
logoSmall:'цех №7 · линия CT-100',langTitle:'Switch to English',
fsIn:'Полный экран браузера (F)',fsOut:'Выйти из полного экрана (F)',
buildIn:'Сборка на весь экран (B)',buildOut:'Выйти из сборки (B / Esc)',
muteOn:'Звук: включён',muteOff:'Звук: выключен',
mode:{shop:'Цех',lab:'Лаб',shopTitle:'Цех: цели, экономика и прогресс',labTitle:'Лаборатория: свободная сборка без лимитов'},
lab:{size:'Размер кристалла',node:'Техпроцесс',free:'даром',trash:'Снести',
sizes:{s:'Малый',m:'Средний',l:'Большой',g:'Гигант'},
hint:'Свободный режим: блоки бесплатны, напряжение до 1.60 В, разгон ×4. Прогресс цеха не затрагивается.',
repairFree:'Восстановить чип',clearArm:'Точно очистить?',cleared:'Кристалл очищен.'},
build:{exit:'Выйти',on:'Сборка на весь экран. Кнопка ⛶ в шапке — полный экран браузера.',off:'Обычная раскладка восстановлена.'},
win:{die:'Пост сборки',chip:'Пульт чипа',test:'Тест куба',chart:'Курс SiCoin'},
tab:{die:'Сборка',chip:'Пульт',test:'Тест',chart:'Курс'},
goal:{title:'Цель',done:'Все цели выполнены'},
cap:{close:'Закрыть'},
stat:{bal:'баланс ◈',inc:'доход/с'},
statTitle:{bal:'Баланс SiCoin (◈)',hash:'Хешрейт = ядра × эфф.частота × (1+ПС×0.01) × 0.08 × бусты × синергия',
inc:'Доход = хешрейт × курс SiCoin',temp:'Температура кристалла. 100°C — сгорание'},
status:{off:'ВЫКЛ',idle:'ПРОСТОЙ',mine:'МАЙНИНГ',test:'ТЕСТ',dead:'СГОРЕЛ'},
zone:{ok:'норма',warm:'тепло',hot:'троттлинг',crit:'перегрев',dead:'сгорел'},
u:{mhz:'МГц',gb:'ГБ',mb:'МБ',gbs:'ГБ/с',cs:'°C/с',w:'Вт',nm:'нм',v:'В'},
time:{h:'ч',m:'м',s:'с'},
die:{demolish:'Снос',clear:'Очистить',clearArm:'Точно? +{n}',
trash:'Снести · +{n} ◈',demolishTitle:'Снос: клик удаляет блок; зажмите и ведите — снесёт серию (+50% возврат)',
clearTitle:'Убрать все блоки с возвратом 50%',
gridTitle:'Тяните блок из палитры. ЗАЖМИТЕ и ведите по кристаллу — блоки ставятся серией. Соседние блоки дают синергии. ПКМ / корзина — снос.'},
pal:{title:'Блоки · 10 типов',hold:'зажмите — серия',
holdTitle:'Зажмите кнопку мыши или палец на кристалле и ведите — блоки ставятся серией, пока не отпустите'},
brush:{ready:'зажмите и ведите',run:'СЕРИЯ ×{n}',spent:'−{n} ◈',
placed:'Серия: {n} бл. · −{cost} ◈',placedFree:'Серия: {n} бл.',
erased:'Снесено серией: {n} бл. · +{cost} ◈',
start:'Кисть включена: ведите по кристаллу, не отпуская.',stopNoMoney:'Серия остановлена: не хватает ◈.'},
burn:{title:'Чип сгорел',text:'Блоки уничтожены. Соберите новый или восстановите прежний.',
repair:'Ремонт за {n} ◈',repairTitle:'Восстановить блоки (разгон сбросится)',repairPoor:'Не хватает ◈ — соберите чип с нуля'},
warn:{vram:'VRAM не работает: нужен контроллер памяти.',cores:'Разместите ядра, чтобы майнить и тестировать.',
crit:'Критический нагрев. Выключите нагрузку или добавьте охладители (FAN).',
hot:'Троттлинг −15%: чипу жарко. Охладители (FAN) или андервольт помогут.',
unstable:'Разгон выше стабильного предела: идут ошибки вычислений.'},
chip:{power:'Питание',cool:'Охлаждение',coolNone:'нет охладителей',coolOn:'включено',coolOff:'выключено',
mine:'Майнинг',test:'Тест',testRun:'Тест идёт',freq:'Частота',volt:'Напряжение',
base:'база',max:'макс',limit:'лимит',at:'при',undervolt:'0.85 В — андервольт',pll:'PLL+{n}',
heatShort:'нагрев',dissShort:'отвод',stab:'стабильность',stable:'СТАБИЛЬНО',marginal:'НА ГРАНИ',unstable:'СБОИ',
powerTitle:'Питание чипа. Без питания майнинг и тест недоступны',
coolTitle:'Охлаждение. Работает, когда на кристалле есть охладители (FAN)',
mineTitle:'Майнинг: пассивный доход, но чип греется',testTitle:'Тест: рендер куба с честным FPS от параметров чипа',
heatTitle:'Нагрев = ядра × МГц × В / нм × K_heat × растекание × синергия / качество',
dissTitle:'Отвод = охладители × 4 °C/с, растёт с температурой',
stabTitle:'Стабильный предел зависит от напряжения, качества кремния и VRM рядом с ядрами.'},
spec:{cores:'Ядра',freq:'Частота',volt:'Напр., В',proc:'Узел, нм',vram:'VRAM, ГБ',cache:'Кэш, МБ',
bw:'ПС, ГБ/с',boost:'Бусты %',syn:'Синергия',spread:'Растек. %',cool:'Охл.',tdp:'TDP, Вт',
hash:'Хеш MH/s',fps:'FPS',rate:'Курс',qual:'Кремний',
boostTitle:'Тензорные блоки ускоряют хешрейт, ROP — FPS',
spreadTitle:'Теплораспределители снижают нагрев всего чипа',
hashTitle:'Хешрейт = ядра × эфф.МГц × (1+ПС×0.01) × 0.08 × бусты × синергия × реновация',
synTitle:'Синергии соседства: ядро+кэш +5% вычислений, ядро+тензор +3% хеша, VRAM+MC +6 ГБ/с, ядро+FAN −3% тепла, ядро+VRM +20 МГц стабильности.',
qualTitle:'Кремниевая лотерея: качество влияет на нагрев и стабильный разгон.'},
chart:{max:'МАКС',min:'МИН',avg:'СРЕД',o:'О',h:'В',l:'Н',c:'З',
title:'Свечи по 5 секунд курса SiCoin. Треугольники — рыночные события.'},
stats:{mined:'Добыто всего',burns:'Аварий',time:'В работе'},
test:{frame:'кадр {ms} мс',frameNone:'кадр —',actual:'факт {n} к/с',stop:'Стоп',stopTitle:'Остановить тест',
faces:'Грани',trails:'Шлейф',rot:'Вращ.',shot:'Кадр',shotTitle:'Сохранить кадр в PNG',
facesTitle:'Полупрозрачные грани куба',trailsTitle:'Шлейф подчёркивает низкий FPS',rotTitle:'Скорость вращения (только визуал)',
formulaTitle:'FPS считается из параметров чипа, а не из железа вашего компьютера',
formula:'FPS = min(60, {c}×{f}МГц×({v}ГБ+{k}×0.1)×{K}×{m}) = {r}',throttled:' · троттлинг ×{k}',
ovBurn:'Чип сгорел. Отремонтируйте его или соберите новый.',ovPower:'Чип выключен — тест недоступен.',
ovCores:'Нет ядер — рендерить нечем.',ovStop:'Тест остановлен. Куб вращается с честным FPS от параметров чипа.',
ovMem:'0 FPS: нет видеопамяти. Поставьте VRAM (+контроллер) или кэш.',
actRepair:'Ремонт за {n} ◈',actCore:'Поставить ядро',actVram:'Поставить VRAM',actPower:'Включить и тест',actStart:'Запустить тест',
hudBit:'CT-100',hudStop:'рендер остановлен',
bench:'Бенчмарк',benchRun:'Идёт…',benchTitle:'10 секунд под нагрузкой. Рекорд приносит ◈.',best:'★ {n}'},
task:{power:'Пит.',cool:'Охл.',mine:'Майн',test:'Тест'},
sys:{title:'Система',ok:'Принято',reset:'Новая смена…',resetArm:'Точно сбросить всё?',
lang:'English',fs:'Полный экран',fsExit:'Выйти из экрана',
prestige:'Реновация → ×{mult}',prestigeArm:'Точно? Прогресс цеха сбросится',prestigeNeed:'Реновация · добыто {have}/{n} ◈',
prestigeTitle:'Сбросить цех ради постоянного множителя хешрейта +25%.',
body:'<b>CHIP TYCOON</b> · цех №7<br>10 типов блоков, синергии соседства, разгон, рыночные события и честный FPS.<br>Кисть: зажмите и ведите по кристаллу — блоки ставятся серией.<br><br>Чип: {cores} ядер · {mhz} МГц · {nm} нм · {blocks} блоков · кремний {qual}%<br>Охладители: {coolers} · VRM: {vrms} · связей: {links}<br>Добыто: {mined} ◈ · аварий: {burns} · ремонтов: {repairs} · ошибок: {errors}<br>Блоков поставлено: {placed} · в работе: {time}<br>Рекорд бенчмарка: {bench} · реноваций: {reno} (×{mult})<br>Чистые HTML/CSS/JS · без библиотек'},
off:{title:'Ночная смена',text:'Пока вас не было (<b>{time}</b>), цех продолжал майнить.',
note:'Хешрейт {hash} MH/s · курс {rate} ◈/MH·с',cap:'Учтён лимит 8 часов. ',ok:'Принято'},
foot:{keys:'P питание · M майнинг · T тест · O охл. · D снос · B сборка · F экран · L язык · 1–4 вкладки · Esc отмена',saved:'сохранено'},
toast:{welcome:'Смена началась. Включите питание и майнинг. Зажмите блок на кристалле и ведите — поставите сразу несколько.',
grant:'Касса цеха выдала грант: 80 ◈. Соберите новый чип!',noMoneyRepair:'Не хватает ◈ на ремонт. Соберите чип с нуля.',
repaired:'Чип восстановлен. Разгон сброшен к базовым значениям.',newDie:'Новый кристалл заложен.',
removed:'{name} снят: +{n} ◈',noCores:'Нет ядер — нагрузка остановлена.',
warm:'Тепло: 70°C+. Впереди троттлинг.',hot:'Троттлинг: доход и FPS −15%. Снизьте частоту/напряжение или добавьте FAN.',
crit:'КРИТИЧЕСКИЙ НАГРЕВ. 100°C — чип сгорит.',burned:'Чип сгорел при 100°C. Блоки уничтожены.',
goal:'Цель «{name}» выполнена: +{n} ◈',node:'Линия модернизирована: {nm} нм. Меньше тепла, выше базовая частота.',
migrate:'Апгрейды упразднены: цех вернул {n} ◈.',
offUnsafe:'Ночная смена остановлена: без присмотра чип перегрелся бы. Добавьте охладители (FAN).',
soundOn:'Звук включён',soundOff:'Звук выключен',fsFail:'Полный экран недоступен в этом браузере — используйте сборку на весь экран (B).',
noSave:'Сохранение недоступно — данные только до закрытия вкладки.',corrupt:'Сохранение повреждено — начата новая смена.',
reset:'Цех сброшен. Новая смена.',shot:'Кадр сохранён.',shotFail:'Не удалось сохранить кадр.',
noMoneyBlock:'Не хватает ◈ для покупки блока.',occupied:'Здесь нельзя разместить блок.',returned:'Здесь занято — блок вернулся на место.',
noMoney:'Не хватает ◈.',coolFirst:'Сначала поставьте охладитель (FAN) на кристалл.',
powerFirst:'Сначала включите питание чипа.',needCore:'Нужно хотя бы одно ядро на кристалле.',
burnedPower:'Чип сгорел — отремонтируйте или соберите новый.',placeFirst:'Сначала разместите блоки на кристалле.',
cleared:'Кристалл очищен: +{n} ◈',
armed:'{name}: {desc}. Кликайте по кристаллу или ЗАЖМИТЕ и ведите — серия · Esc — отмена',lang:'Язык: русский',
labOn:'Лаборатория: блоки бесплатны, лимиты сняты.',shopOn:'Цех: прогресс и цели на месте.',
labSize:'Кристалл: {name} · {w}×{h}',labNode:'Техпроцесс лаборатории: {nm} нм.',
err:'Ошибка вычисления: разгон нестабилен. Доход потерян, кристалл нагрелся.',
crash:'СБОЙ: нестабильный разгон остановил нагрузку.',
benchStart:'Бенчмарк: 10 секунд под нагрузкой. Держите чип холодным и стабильным!',
benchAbort:'Бенчмарк прерван: нагрузка остановлена.',benchDone:'Бенчмарк завершён: {n} очков.',
lottery:'Кремниевая лотерея: кристалл {q}% — {bin}!',
prestige:'Реновация завершена! Множитель хешрейта ×{mult}.'},
tip:{price:'цена {n} ◈',onDie:'на кристалле {n} шт',del:'ПКМ / корзина — снять (+{n} ◈)',drag:'тяните — перенос',
palHint:'тяните на кристалл · зажмите и ведите — серия блоков',links:'связей: {n}'},
blocks:{
core:{name:'Ядро',short:'Ядро',eff:'+1 ядро',desc:'+1 ядро',info:'Вычислительное ядро — главная рабочая сила. Умножает хешрейт и FPS. Синергии: кэш +5% вычислений, тензор +3% хеша, FAN −3% тепла, VRM +20 МГц стабильности.'},
vram:{name:'VRAM',short:'VRAM',eff:'+2 ГБ',desc:'+2 ГБ видеопамяти',info:'Видеопамять для рендера: +2 ГБ к формуле FPS. Не работает без контроллера памяти. Рядом с MC: +6 ГБ/с.'},
cache:{name:'Кэш L2',short:'Кэш',eff:'+1 МБ',desc:'+1 МБ кэша (FPS)',info:'Сверхбыстрая память: +0.1 к множителю памяти в FPS. Рядом с ядром — +5% вычислений всему чипу.'},
mc:{name:'Контроллер памяти',short:'MC',eff:'+28 ГБ/с',desc:'+28 ГБ/с, включает VRAM',info:'Мост ядра↔VRAM: +28 ГБ/с и оживляет всю VRAM. Каждая VRAM вплотную к MC даёт ещё +6 ГБ/с.'},
tensor:{name:'Тензорный блок',short:'TNS',eff:'+12% хеш',desc:'+12% к хешрейту',info:'Матричный ускоритель: +12% к хешрейту. Рядом с ядром — ещё +3% хеша за связь.'},
rop:{name:'Видеовыход (ROP)',short:'ROP',eff:'+15% FPS',desc:'+15% к FPS',info:'Блок растеризации: +15% к FPS в тесте куба. На майнинг не влияет.'},
spreader:{name:'Теплораспределитель',short:'HS',eff:'−8% тепла',desc:'−8% нагрева чипа',info:'Медная крышка: −8% тепловыделения всего чипа (множится). Занимает 2×2 клетки.'},
pll:{name:'Тактовый генератор',short:'PLL',eff:'+25 МГц',desc:'+25 МГц к базе',info:'PLL: +25 МГц к базовой частоте. Разгон тянется от новой базы.'},
cooler:{name:'Охладитель',short:'FAN',eff:'+4 °C/с',desc:'+4 °C/с отвода тепла',info:'Активный отвод: +4 °C/с (растёт с температурой). Нужны питание и тумблер «Охлаждение». Вплотную к ядру: −3% нагрева.'},
vrm:{name:'Стабилизатор питания',short:'VRM',eff:'+0.05 В',desc:'+0.05 В к лимиту',info:'VRM поднимает потолок напряжения на 0.05 В (до 1.40 В). Рядом с ядром: +20 МГц к стабильному пределу.'}},
goals:{power:{name:'Первый пуск',desc:'Включить питание'},trick:{name:'Ручеёк монет',desc:'Доход 1 ◈/с'},
cool1:{name:'Первый холод',desc:'Поставить охладитель'},core8:{name:'Многоядерность',desc:'8 ядер'},
syn5:{name:'Плотная компоновка',desc:'5 связей соседства'},fps60:{name:'Полный кадр',desc:'60 FPS в тесте'},
all10:{name:'Полный набор',desc:'Все 10 типов блоков'},tens6:{name:'Тензорная ферма',desc:'6 тензорных блоков'},
core24:{name:'Кремниевый цех',desc:'24 ядра'},h1k:{name:'Криптоферма',desc:'1000 MH/s'},
volt13:{name:'Силовая линия',desc:'6 VRM'},eco:{name:'Эко-майнер',desc:'Майнить на ≤0.90 В'},
bench1:{name:'Эталонный прогон',desc:'Бенчмарк 5000 очков'},rich:{name:'Казначей',desc:'Баланс 2500 ◈'},
phnx:{name:'Феникс',desc:'Отремонтировать чип'},lesson:{name:'Урок термодинамики',desc:'Первая авария'}},
news:{idle:'Рынок SiCoin спокоен. События двигают курс — следите за свечами.',
ai:'ИИ-хайп: дата-центры скупают кремний. Курс идёт вверх ▲',
reg:'Регуляторика: биржи ограничивают торги. SiCoin под давлением ▼',
whale:'Кит зашёл в SiCoin: крупная покупка толкает курс вверх ▲',
dump:'Кит фиксирует прибыль: распродажа давит на курс ▼',
halving:'Халвинг SiCoin: эмиссия уполовинена, курс разгоняется ▲',
hack:'Взлом моста SiCoin: паника на рынке, курс падает ▼',
etf:'Одобрен ETF на SiCoin: приток капитала, курс растёт ▲',
energy:'Тарифы на энергию выросли: майнеры продают SiCoin ▼'},
bench:{title:'Результат бенчмарка',ok:'Принято',best:'Рекорд: {n}',
avg:'Средний FPS: <b>{fps}</b> · хешрейт: <b>{hash} MH/s</b> · ядра: <b>{cores}</b>',
errors:'Ошибок за прогон: <b>{n}</b> (−150 очков каждая)',
reward:'Новый рекорд! Награда: +{n} ◈',rewardLab:'Новый рекорд лаборатории! (в лабе наград нет)',
noReward:'Рекорд не побит — награды нет. Улучшите чип и повторите.'},
quality:{low:'слабый',mid:'типовой',high:'отборный',top:'джекпот'}
},
en:{
logoSmall:'shop 7 · line CT-100',langTitle:'Переключить на русский',
fsIn:'Browser fullscreen (F)',fsOut:'Exit fullscreen (F)',
buildIn:'Full-screen assembly (B)',buildOut:'Exit assembly (B / Esc)',
muteOn:'Sound: on',muteOff:'Sound: off',
mode:{shop:'Shop',lab:'Lab',shopTitle:'Shop: goals, economy and progression',labTitle:'Laboratory: free building without limits'},
lab:{size:'Die size',node:'Process node',free:'free',trash:'Remove',
sizes:{s:'Small',m:'Medium',l:'Large',g:'Giant'},
hint:'Sandbox: blocks are free, voltage up to 1.60 V, overclock ×4. Shop progress is untouched.',
repairFree:'Restore chip',clearArm:'Really clear?',cleared:'Die cleared.'},
build:{exit:'Exit',on:'Full-screen assembly. The ⛶ button in the header enters browser fullscreen.',off:'Normal layout restored.'},
win:{die:'Assembly',chip:'Chip console',test:'Cube test',chart:'SiCoin rate'},
tab:{die:'Build',chip:'Console',test:'Test',chart:'Rate'},
goal:{title:'Goal',done:'All goals complete'},
cap:{close:'Close'},
stat:{bal:'balance ◈',inc:'income/s'},
statTitle:{bal:'SiCoin balance (◈)',hash:'Hashrate = cores × eff.clock × (1+BW×0.01) × 0.08 × boosts × synergy',
inc:'Income = hashrate × SiCoin rate',temp:'Die temperature. 100°C = burnout'},
status:{off:'OFF',idle:'IDLE',mine:'MINING',test:'TEST',dead:'BURNED'},
zone:{ok:'normal',warm:'warm',hot:'throttling',crit:'overheat',dead:'burned'},
u:{mhz:'MHz',gb:'GB',mb:'MB',gbs:'GB/s',cs:'°C/s',w:'W',nm:'nm',v:'V'},
time:{h:'h',m:'m',s:'s'},
die:{demolish:'Remove',clear:'Clear',clearArm:'Sure? +{n}',
trash:'Remove · +{n} ◈',demolishTitle:'Demolish: click removes a block; hold and sweep removes a run (+50% refund)',
clearTitle:'Remove all blocks with 50% refund',
gridTitle:'Drag a block from the palette. HOLD and sweep across the die to place a run. Adjacent blocks create synergies. RMB / trash — remove.'},
pal:{title:'Blocks · 10 types',hold:'hold = run',
holdTitle:'Hold the mouse button or your finger on the die and sweep — blocks keep placing until you release'},
brush:{ready:'hold and sweep',run:'RUN ×{n}',spent:'−{n} ◈',
placed:'Run: {n} blocks · −{cost} ◈',placedFree:'Run: {n} blocks',
erased:'Removed run: {n} blocks · +{cost} ◈',
start:'Brush on: sweep across the die without releasing.',stopNoMoney:'Run stopped: not enough ◈.'},
burn:{title:'Chip burned out',text:'All blocks destroyed. Build a new one or restore.',
repair:'Repair for {n} ◈',repairTitle:'Restore blocks (overclock resets)',repairPoor:'Not enough ◈ — rebuild from scratch'},
warn:{vram:'VRAM inactive: you need a memory controller.',cores:'Place cores to mine and test.',
crit:'Critical heat. Stop the load or add coolers (FAN).',hot:'Throttling −15%: chip is hot. Coolers or undervolt help.',
unstable:'Overclock beyond the stable limit: compute errors occurring.'},
chip:{power:'Power',cool:'Cooling',coolNone:'no coolers',coolOn:'on',coolOff:'off',
mine:'Mining',test:'Test',testRun:'Running',freq:'Clock',volt:'Voltage',
base:'base',max:'max',limit:'limit',at:'at',undervolt:'0.85 V — undervolt',pll:'PLL+{n}',
heatShort:'heat',dissShort:'cool',stab:'stability',stable:'STABLE',marginal:'MARGINAL',unstable:'ERRORS',
powerTitle:'Chip power. Mining and test require power',
coolTitle:'Cooling. Works when coolers (FAN) are placed on the die',
mineTitle:'Mining: passive income, chip heats up',testTitle:'Test: cube render with honest FPS from chip parameters',
heatTitle:'Heat = cores × MHz × V / nm × K_heat × spreading × synergy / quality',
dissTitle:'Dissipation = coolers × 4 °C/s, grows with temperature',
stabTitle:'Stable clock depends on voltage, silicon quality and VRMs next to cores.'},
spec:{cores:'Cores',freq:'Clock',volt:'Volt, V',proc:'Node, nm',vram:'VRAM, GB',cache:'Cache, MB',
bw:'BW, GB/s',boost:'Boosts %',syn:'Synergy',spread:'Spread %',cool:'Cool',tdp:'TDP, W',
hash:'Hash MH/s',fps:'FPS',rate:'Rate',qual:'Silicon',
boostTitle:'Tensor blocks boost hashrate, ROP boosts FPS',
spreadTitle:'Heat spreaders reduce total chip heat',
hashTitle:'Hashrate = cores × eff.MHz × (1+BW×0.01) × 0.08 × boosts × synergy × renovation',
synTitle:'Adjacency synergies: core+cache +5% compute, core+tensor +3% hash, VRAM+MC +6 GB/s, core+FAN −3% heat, core+VRM +20 MHz stability.',
qualTitle:'Silicon lottery: die quality affects heat and stable overclock.'},
chart:{max:'HIGH',min:'LOW',avg:'AVG',o:'O',h:'H',l:'L',c:'C',
title:'5-second SiCoin candles. Triangles mark market events.'},
stats:{mined:'Total mined',burns:'Failures',time:'Uptime'},
test:{frame:'frame {ms} ms',frameNone:'frame —',actual:'actual {n} fps',stop:'Stop',stopTitle:'Stop the test',
faces:'Faces',trails:'Trails',rot:'Spin',shot:'Frame',shotTitle:'Save frame as PNG',
facesTitle:'Translucent cube faces',trailsTitle:'Trails emphasize low FPS',rotTitle:'Rotation speed (visual only)',
formulaTitle:'FPS is computed from chip parameters, not your real hardware',
formula:'FPS = min(60, {c}×{f}MHz×({v}GB+{k}×0.1)×{K}×{m}) = {r}',throttled:' · throttling ×{k}',
ovBurn:'Chip burned out. Repair it or build a new one.',ovPower:'Chip is off — test unavailable.',
ovCores:'No cores — nothing to render with.',ovStop:'Test stopped. The cube spins at honest FPS from chip parameters.',
ovMem:'0 FPS: no video memory. Add VRAM (+controller) or cache.',
actRepair:'Repair for {n} ◈',actCore:'Place a core',actVram:'Place VRAM',actPower:'Power on & test',actStart:'Start test',
hudBit:'CT-100',hudStop:'render stopped',
bench:'Benchmark',benchRun:'Running…',benchTitle:'10 seconds under load. A new record pays ◈.',best:'★ {n}'},
task:{power:'Pwr',cool:'Cool',mine:'Mine',test:'Test'},
sys:{title:'System',ok:'Acknowledge',reset:'New shift…',resetArm:'Really reset everything?',
lang:'Русский',fs:'Fullscreen',fsExit:'Exit fullscreen',
prestige:'Renovate → ×{mult}',prestigeArm:'Sure? Shop progress resets',prestigeNeed:'Renovation · mined {have}/{n} ◈',
prestigeTitle:'Reset the shop for a permanent +25% hashrate multiplier.',
body:'<b>CHIP TYCOON</b> · shop floor 7<br>10 block types, adjacency synergies, overclocking, market events and honest FPS.<br>Brush: hold and sweep across the die to place a run.<br><br>Chip: {cores} cores · {mhz} MHz · {nm} nm · {blocks} blocks · silicon {qual}%<br>Coolers: {coolers} · VRM: {vrms} · links: {links}<br>Mined: {mined} ◈ · failures: {burns} · repairs: {repairs} · errors: {errors}<br>Blocks placed: {placed} · uptime: {time}<br>Benchmark record: {bench} · renovations: {reno} (×{mult})<br>Pure HTML/CSS/JS · no libraries'},
off:{title:'Night shift',text:'While you were away (<b>{time}</b>), the shop kept mining.',
note:'Hashrate {hash} MH/s · rate {rate} ◈/MH·s',cap:'8-hour cap applied. ',ok:'Acknowledge'},
foot:{keys:'P power · M mining · T test · O cool · D demolish · B build · F screen · L lang · 1–4 tabs · Esc cancel',saved:'saved'},
toast:{welcome:'Shift started. Power on and mine. Hold a block on the die and sweep to place several at once.',
grant:'The shop fund issued a grant: 80 ◈. Build a new chip!',noMoneyRepair:'Not enough ◈ to repair. Build from scratch.',
repaired:'Chip restored. Overclock reset to base.',newDie:'New die laid down.',
removed:'{name} removed: +{n} ◈',noCores:'No cores — load stopped.',
warm:'Warm: 70°C+. Throttling ahead.',hot:'Throttling: income and FPS −15%. Lower clock/voltage or add FAN.',
crit:'CRITICAL HEAT. 100°C burns the chip.',burned:'Chip burned at 100°C. All blocks destroyed.',
goal:'Goal “{name}” complete: +{n} ◈',node:'Line modernized: {nm} nm. Less heat, higher base clock.',
migrate:'Upgrades retired: the shop refunded {n} ◈.',
offUnsafe:'Night shift stopped: the chip would overheat unattended. Add coolers (FAN).',
soundOn:'Sound on',soundOff:'Sound off',fsFail:'Fullscreen unavailable in this browser — use full-screen assembly (B).',
noSave:'Saving unavailable — data lasts until the tab closes.',corrupt:'Save corrupted — new shift started.',
reset:'Shop reset. New shift.',shot:'Frame saved.',shotFail:'Could not save frame.',
noMoneyBlock:'Not enough ◈ to buy the block.',occupied:'Cannot place a block here.',returned:'Occupied — block returned to its place.',
noMoney:'Not enough ◈.',coolFirst:'Place a cooler (FAN) on the die first.',
powerFirst:'Turn on chip power first.',needCore:'You need at least one core.',
burnedPower:'Chip burned — repair or build a new one.',placeFirst:'Place blocks on the die first.',
cleared:'Die cleared: +{n} ◈',
armed:'{name}: {desc}. Click the die, or HOLD and sweep for a run · Esc — cancel',lang:'Language: English',
labOn:'Laboratory: blocks are free, limits removed.',shopOn:'Shop: progress and goals intact.',
labSize:'Die: {name} · {w}×{h}',labNode:'Lab process node: {nm} nm.',
err:'Compute error: unstable overclock. Income lost, die heated up.',
crash:'CRASH: unstable overclock stopped the load.',
benchStart:'Benchmark: 10 seconds under load. Keep the chip cool and stable!',
benchAbort:'Benchmark aborted: load stopped.',benchDone:'Benchmark complete: {n} points.',
lottery:'Silicon lottery: die {q}% — {bin}!',
prestige:'Renovation complete! Hashrate multiplier ×{mult}.'},
tip:{price:'price {n} ◈',onDie:'on die: {n} pcs',del:'RMB / trash — remove (+{n} ◈)',drag:'drag to move',
palHint:'drag onto the die · hold and sweep to place a run',links:'links: {n}'},
blocks:{
core:{name:'Core',short:'Core',eff:'+1 core',desc:'+1 core',info:'A compute core — the main workforce. Multiplies hashrate and FPS. Synergies: cache +5% compute, tensor +3% hash, FAN −3% heat, VRM +20 MHz stability.'},
vram:{name:'VRAM',short:'VRAM',eff:'+2 GB',desc:'+2 GB video memory',info:'Render memory: +2 GB in the FPS formula. Inactive without a memory controller. Touching an MC: +6 GB/s.'},
cache:{name:'L2 cache',short:'Cache',eff:'+1 MB',desc:'+1 MB cache (FPS)',info:'Ultra-fast memory: +0.1 to the memory multiplier in FPS. Touching a core: +5% compute for the whole chip.'},
mc:{name:'Memory controller',short:'MC',eff:'+28 GB/s',desc:'+28 GB/s, enables VRAM',info:'Core↔VRAM bridge: +28 GB/s and activates all VRAM. Each VRAM touching an MC adds +6 GB/s.'},
tensor:{name:'Tensor unit',short:'TNS',eff:'+12% hash',desc:'+12% hashrate',info:'Matrix accelerator: +12% hashrate. Next to a core: +3% more hash per link.'},
rop:{name:'Render output (ROP)',short:'ROP',eff:'+15% FPS',desc:'+15% FPS',info:'Raster operations unit: +15% FPS in the cube test. No effect on mining.'},
spreader:{name:'Heat spreader',short:'HS',eff:'−8% heat',desc:'−8% chip heat',info:'A copper lid: −8% total heat output (multiplicative). Occupies 2×2 cells.'},
pll:{name:'Clock generator',short:'PLL',eff:'+25 MHz',desc:'+25 MHz base',info:'PLL: +25 MHz base clock. The overclock slider stretches from the new base.'},
cooler:{name:'Cooler',short:'FAN',eff:'+4 °C/s',desc:'+4 °C/s dissipation',info:'Active heat removal: +4 °C/s (grows with temperature). Needs power and Cooling on. Touching a core: −3% heat.'},
vrm:{name:'Voltage regulator',short:'VRM',eff:'+0.05 V',desc:'+0.05 V limit',info:'A VRM raises the voltage ceiling by 0.05 V (up to 1.40 V). Next to a core: +20 MHz stable limit.'}},
goals:{power:{name:'First start',desc:'Turn on power'},trick:{name:'Coin trickle',desc:'Income 1 ◈/s'},
cool1:{name:'First chill',desc:'Place a cooler'},core8:{name:'Multi-core',desc:'8 cores'},
syn5:{name:'Tight layout',desc:'5 adjacency links'},fps60:{name:'Full frame',desc:'60 FPS in test'},
all10:{name:'Full set',desc:'All 10 block types'},tens6:{name:'Tensor farm',desc:'6 tensor units'},
core24:{name:'Silicon shop',desc:'24 cores'},h1k:{name:'Crypto farm',desc:'1000 MH/s'},
volt13:{name:'Power line',desc:'6 VRM'},eco:{name:'Eco miner',desc:'Mine at ≤0.90 V'},
bench1:{name:'Reference run',desc:'Benchmark 5000 pts'},rich:{name:'Treasurer',desc:'Balance 2500 ◈'},
phnx:{name:'Phoenix',desc:'Repair a burned chip'},lesson:{name:'Thermodynamics lesson',desc:'First failure'}},
news:{idle:'SiCoin market is calm. Events move the rate — watch the candles.',
ai:'AI hype: datacenters buy up silicon. Rate climbs ▲',
reg:'Regulation: exchanges restrict trading. SiCoin under pressure ▼',
whale:'A whale entered SiCoin: a big buy pushes the rate up ▲',
dump:'Whale takes profit: sell-off pressures the rate ▼',
halving:'SiCoin halving: emission cut in half, rate accelerates ▲',
hack:'SiCoin bridge hacked: market panic, rate drops ▼',
etf:'SiCoin ETF approved: capital inflow, rate grows ▲',
energy:'Energy tariffs rose: miners sell SiCoin ▼'},
bench:{title:'Benchmark result',ok:'Acknowledge',best:'Record: {n}',
avg:'Average FPS: <b>{fps}</b> · hashrate: <b>{hash} MH/s</b> · cores: <b>{cores}</b>',
errors:'Errors during run: <b>{n}</b> (−150 points each)',
reward:'New record! Reward: +{n} ◈',rewardLab:'New lab record! (no rewards in the lab)',
noReward:'Record not beaten — no reward. Improve the chip and retry.'},
quality:{low:'weak',mid:'typical',high:'selected',top:'jackpot'}
}};

/* ============================== CORE ============================== */
const $ = id => document.getElementById(id);
const clamp = (v,a,b) => v<a?a:v>b?b:v;
const SAVE_KEY='chipTycoonSave', SAVE_V=10;
const FREQ_MIN=200, K_HEAT=.28, K_COOL=4, K_HASH=.08, K_FPS=.0038, BASE_RATE=.01;
const HOLD_MS=190, BRUSH_SND_GAP=60;
const COL={accent:'#d9a441',info:'#5f9ea8',ok:'#6ea850',danger:'#cf5349'};
const PROCS=[{nm:28,freq:0},{nm:14,freq:100},{nm:7,freq:250},{nm:5,freq:450}];
const SIZES={s:{w:12,h:8},m:{w:16,h:10},l:{w:24,h:14},g:{w:32,h:20}};
const ZONE_IDX={ok:0,warm:1,hot:2,crit:3,dead:4};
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
const svgWrap=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const ICONS={
  core:svgWrap('<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>'),
  vram:svgWrap('<rect x="3" y="5" width="18" height="4"/><rect x="3" y="11" width="18" height="4"/><rect x="3" y="17" width="18" height="3"/>'),
  cache:svgWrap('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17l9 5 9-5"/>'),
  mc:svgWrap('<path d="M4 8h13M14 4l4 4-4 4"/><path d="M20 16H7M10 12l-4 4 4 4"/>'),
  tensor:svgWrap('<circle cx="5" cy="5" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="5" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="19" cy="19" r="1.6"/>'),
  rop:svgWrap('<rect x="3" y="4" width="18" height="12"/><path d="M9 20h6M12 16v4"/>'),
  spreader:svgWrap('<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 10v4M12 10v4M17 10v4"/>'),
  pll:svgWrap('<path d="M2 12h3l2-6 4 12 3-9 2 3h6"/>'),
  cooler:svgWrap('<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4-2-6-5-6 1 3 2 5 5 6zM14 12c4 0 6-2 6-5-3 1-5 2-6 5zM12 14c0 4 2 6 5 6-1-3-2-5-5-6zM10 12c-4 0-6 2-6 5 3-1 5-2 6-5z"/>'),
  vrm:svgWrap('<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/>')
};
const SYN_RULES=[
  {a:'core',b:'cache',kind:'compute',color:'#4c9fa8'},
  {a:'core',b:'tensor',kind:'hash',color:'#b25c50'},
  {a:'vram',b:'mc',kind:'bw',color:'#c9762f'},
  {a:'core',b:'cooler',kind:'cool',color:'#5fa8c9'},
  {a:'core',b:'vrm',kind:'stab',color:'#b06a8f'}
];
const SYN={compute:{per:.05,cap:.6},hash:{per:.03,cap:.45},bw:{per:6,cap:60},cool:{per:.03,cap:.36},stab:{per:20,cap:200}};
const EVENTS=[{id:'ai',amp:.5},{id:'reg',amp:-.45},{id:'whale',amp:.35},{id:'dump',amp:-.35},
  {id:'halving',amp:.6},{id:'hack',amp:-.55},{id:'etf',amp:.4},{id:'energy',amp:-.3}];

const coarseMQ=matchMedia('(pointer:coarse)');
const reduceMQ=matchMedia('(prefers-reduced-motion:reduce)');
let GRID_W=16, GRID_H=10;
let lowPower=false, particleCap=320;

function t(key,vars){
  const get=o=>key.split('.').reduce((a,k)=>a&&a[k],o);
  let s=get(I18N[state.lang]); if(s==null)s=get(I18N.ru); if(s==null)return key;
  if(vars)for(const k in vars)s=s.split('{'+k+'}').join(vars[k]);
  return s;
}
const U=k=>t('u.'+k), BL=k=>I18N[state.lang].blocks[k], GL=k=>I18N[state.lang].goals[k];

/* ============================== STATE ============================== */
function defaultShop(){
  return{mode:'shop',lang:'ru',balance:25,nextId:6,node:0,quality:1,
    blocks:[{id:1,t:'mc',x:3,y:3},{id:2,t:'vram',x:4,y:2},{id:3,t:'core',x:4,y:3},
      {id:4,t:'cache',x:5,y:3},{id:5,t:'cooler',x:2,y:3}],
    freq:500,volt:1,power:false,coolOn:true,load:'none',tab:'chip',
    temp:25,burned:false,repair:null,goals:{},grantAt:0,
    stats:{mined:0,burns:0,repairs:0,placed:0,time:0,errors:0,bench:0},
    benchBest:0,reno:0,view:{faces:true,trails:false,speed:1,build:false},
    muted:false,rateT:0,event:null,nextEvent:35+Math.random()*40,news:[],marks:[],savedAt:Date.now()};
}
function defaultLab(){
  const s=defaultShop();
  s.mode='lab'; s.size='m'; s.balance=0; s.nextId=1; s.blocks=[];
  return s;
}
let modes={shop:defaultShop(),lab:defaultLab()};
let state=modes.shop, spec=null, fresh=true, storageOK=true;
let lastTick=performance.now(), prevZoneIdx=0, bootSavedAt=Date.now(), migratedRefund=0;
let newsIdx=0, newsTimer=0, lastErrToast=0, saveTimer=null, lastBrushSnd=0, brushHintShown=false;
let adj={compute:0,hash:0,bw:0,cool:0,stab:0,links:[]};
let cnt={core:0,vram:0,cache:0,mc:0,tensor:0,rop:0,spreader:0,pll:0,cooler:0,vrm:0};
let bench={active:false,t:0,dur:10,fpsSum:0,n:0,errs:0};
let demolish=false, drag=null, erase=null;
let simTimer=null, rafId=0, running=false, hiddenAt=0;

const isLab=()=>state.mode==='lab';
const buzz=p=>{try{if(navigator.vibrate)navigator.vibrate(p);}catch(e){}};
const blockPrice=tt=>isLab()?0:BLOCK_TYPES[tt].price;
const throttleK=x=>x<80?1:(x<90?.85:.55);
const zoneOf=x=>x<70?'ok':x<80?'warm':x<90?'hot':x<100?'crit':'dead';
const coolActive=()=>state.power&&state.coolOn&&spec&&spec.cooler>0;
const rateAt=rt=>BASE_RATE*(1+.18*Math.sin(rt/40)+.07*Math.sin(rt/9.7));
const curRate=()=>rateAt(state.rateT)*(1+(state.event?state.event.amp*(state.event.left/state.event.dur):0));
const qualBin=q=>q<.92?t('quality.low'):q<1?t('quality.mid'):q<1.08?t('quality.high'):t('quality.top');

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
function saveSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(save,600);}
function rollQuality(){
  state.quality=+(0.85+Math.random()*0.3).toFixed(2);
  if(state.quality>=1.08)toast(t('toast.lottery',{q:Math.round(state.quality*100),bin:qualBin(state.quality)}),'success',4500);
}

/* ============================== LAYOUT ============================== */
const appEl=$('app'), dieEl=$('die'), dieBox=$('dieBox'), dieFrame=$('dieFrame');
const blocksLayer=$('blocksLayer'), previewLayer=$('previewLayer'), ghost=$('dragGhost');
const linkCanvas=$('linkCanvas'), palZone=$('palZone'), trashZone=$('trashZone'), trashLbl=$('trashLbl');
let layout='desktop', rects={die:null,trash:null};
let pvCells=[], blockEls=new Map();

function invalidateRects(){rects.die=null;rects.trash=null;}
function dieRect(){return rects.die||(rects.die=dieEl.getBoundingClientRect());}
function trashRect(){return rects.trash||(rects.trash=palZone.getBoundingClientRect());}

function syncLayout(){
  const w=innerWidth,h=innerHeight;
  const next = w<720 ? 'phone' : (w<1100||h<560 ? 'compact' : 'desktop');
  const short = h<430 ? '1':'0';
  lowPower = coarseMQ.matches || w<820;
  particleCap = reduceMQ.matches?0:(lowPower?150:340);
  if(next!==layout){
    layout=next; document.body.dataset.layout=next;
    if(next!=='phone'&&state.tab==='die')setTab('chip',true);
  }
  if(document.body.dataset.short!==short)document.body.dataset.short=short;
  invalidateRects(); fx.resize(); fitAll();
}
function fitAll(){fitDie();fitCube();fitChart();}
function applyGridDims(){
  const d=isLab()?(SIZES[state.size]||SIZES.m):{w:16,h:10};
  GRID_W=d.w; GRID_H=d.h;
  dieEl.dataset.size=isLab()?state.size:'m';
}
function setTab(tb,quiet){
  if(layout!=='phone'&&tb==='die')tb='chip';
  state.tab=tb; document.body.dataset.tab=tb;
  document.querySelectorAll('#tabs .tab-btn').forEach(b=>b.classList.toggle('on',b.dataset.tab===tb));
  invalidateRects(); fitAll();
  if(!quiet)AudioFX.play('click');
}
function applyBuild(on,quiet){
  document.body.classList.toggle('build',on);
  state.view.build=on;
  const b=$('buildBtn');
  b.setAttribute('aria-pressed',on?'true':'false');
  b.title=on?t('buildOut'):t('buildIn');
  setCls($('buildBar'),'hidden',!on);
  setCls($('bLab'),'hidden',!(on&&isLab()));
  cancelDrag(); finishErase(); hideTip();
  invalidateRects(); fitAll(); updateUI();
  if(!quiet){AudioFX.play('click');toast(t(on?'build.on':'build.off'),'info',on?4200:2000);}
}
function toggleBuild(){
  const on=!document.body.classList.contains('build');
  applyBuild(on);
  if(on&&coarseMQ.matches&&!isRealFs())requestFs(true);
  save();
}

/* ============================== MODES ============================== */
function switchMode(m){
  if(state.mode===m)return;
  cancelDrag(); finishErase(); hideTip(); demolish=false; bench.active=false;
  const lang=state.lang,muted=state.muted,build=document.body.classList.contains('build');
  state=modes[m]; state.lang=lang; state.muted=muted;
  applyGridDims(); buildGrid(); renderBlocks(); computeSpec();
  prevZoneIdx=ZONE_IDX[state.burned?'dead':zoneOf(state.temp)];
  seedRates(); newsIdx=0; cubeDirty=true;
  document.body.dataset.mode=state.mode;
  applyBuild(build,true); setTab(state.tab,true); updateUI(); save();
  AudioFX.play('click');
  toast(t(m==='lab'?'toast.labOn':'toast.shopOn'),'info',3600);
}
function setLabSize(sz){
  if(!isLab()||state.size===sz||!SIZES[sz])return;
  cancelDrag(); finishErase();
  state.size=sz; applyGridDims();
  state.blocks=state.blocks.filter(b=>{const bt=BLOCK_TYPES[b.t];return b.x+bt.w<=GRID_W&&b.y+bt.h<=GRID_H;});
  state.repair=null;
  if(state.burned){state.burned=false;state.temp=25;prevZoneIdx=0;}
  rollQuality();
  buildGrid(); renderBlocks(); computeSpec(); autoStop(); invalidateRects(); fitAll(); updateUI(); save();
  AudioFX.play('place'); buzz(10);
  toast(t('toast.labSize',{name:t('lab.sizes.'+sz),w:GRID_W,h:GRID_H}),'info',2400);
}
function setLabNode(i){
  if(!isLab())return;
  i=clamp(Math.round(i),0,3);
  if(state.node===i)return;
  state.node=i; computeSpec(); updateUI(); save(); AudioFX.play('click');
  toast(t('toast.labNode',{nm:PROCS[i].nm}),'info',2200);
}

/* ============================== SPEC ============================== */
function recount(){
  for(const k in cnt)cnt[k]=0;
  for(const b of state.blocks)cnt[b.t]++;
}
function touches(a,b){
  const A=BLOCK_TYPES[a.t],B=BLOCK_TYPES[b.t];
  const vOver=a.y<b.y+B.h&&b.y<a.y+A.h, hOver=a.x<b.x+B.w&&b.x<a.x+A.w;
  return((a.x+A.w===b.x||b.x+B.w===a.x)&&vOver)||((a.y+A.h===b.y||b.y+B.h===a.y)&&hOver);
}
function computeAdjacency(){
  adj={compute:0,hash:0,bw:0,cool:0,stab:0,links:[]};
  const bs=state.blocks;
  for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){
    const a=bs[i],b=bs[j];
    let rule=null;
    for(const r of SYN_RULES)if((a.t===r.a&&b.t===r.b)||(a.t===r.b&&b.t===r.a)){rule=r;break;}
    if(!rule||!touches(a,b))continue;
    adj[rule.kind]++;
    adj.links.push({a:a.id,b:b.id,color:rule.color});
  }
}
function computeSpec(){
  const c=cnt, lab=isLab(), proc=PROCS[state.node], nm=proc.nm, q=state.quality||1;
  const baseFreq=500+proc.freq+c.pll*25;
  const vMax=lab?1.6:+(1+Math.min(c.vrm,8)*.05).toFixed(2);
  state.volt=clamp(state.volt,.85,vMax);
  const maxFreq=Math.max(FREQ_MIN,Math.round(baseFreq+(state.volt-1)*(lab?4000:1500)));
  state.freq=clamp(Math.round(state.freq/10)*10,FREQ_MIN,maxFreq);
  const stableFreq=Math.round(baseFreq+Math.max(0,state.volt-1)*900*q+
    Math.min(adj.stab*SYN.stab.per,SYN.stab.cap)+(state.volt<1?(1-state.volt)*300:0));
  const over=Math.max(0,(state.freq-stableFreq)/Math.max(1,stableFreq));
  const k=throttleK(state.temp), effFreq=state.freq*k;
  const synCompute=1+Math.min(adj.compute*SYN.compute.per,SYN.compute.cap);
  const synHash=1+Math.min(adj.hash*SYN.hash.per,SYN.hash.cap);
  const vramRaw=c.vram*2, vramEff=c.mc>0?vramRaw:0;
  const bw=c.mc*28+vramEff*2+Math.min(adj.bw*SYN.bw.per,SYN.bw.cap);
  const renoMul=1+.25*(state.reno||0);
  const hashMul=(1+.12*c.tensor)*synHash*synCompute*renoMul;
  const fpsMul=(1+.15*c.rop)*synCompute;
  const spreadMul=Math.pow(.92,c.spreader);
  const heatMul=spreadMul*(1-Math.min(adj.cool*SYN.cool.per,SYN.cool.cap))/q;
  const rate=curRate();
  const hash=c.core*effFreq*(1+bw*.01)*K_HASH*hashMul;
  const fps=Math.min(60,c.core*effFreq*(vramEff+c.cache*.1)*K_FPS*fpsMul);
  const heat=c.core*state.freq*state.volt/nm*(K_HEAT*Math.pow(nm/28,2))*heatMul;
  const dissRef=c.cooler*K_COOL;
  const dissNow=(state.power&&state.coolOn)?dissRef*Math.max(0,(state.temp-25)/50):0;
  spec={cores:c.core,vram:c.vram,cache:c.cache,mc:c.mc,tensor:c.tensor,rop:c.rop,spreader:c.spreader,
    pll:c.pll,cooler:c.cooler,vrm:c.vrm,vramRaw,vramEff,nm,q,baseFreq,maxFreq,stableFreq,over,vMax,k,effFreq,
    bw,hashMul,fpsMul,heatMul,renoMul,spreadPct:Math.round((1-spreadMul)*100),
    synPct:Math.round((synCompute-1)*100),hash,rate,income:hash*rate,fps,heat,dissRef,dissNow,
    tdp:Math.round(heat*10)};
}
function economyTick(dt){
  if(state.power&&!state.burned&&state.load==='mine'&&spec.cores>0){
    const g=spec.income*dt;
    if(!isLab())state.balance+=g;
    state.stats.mined+=g;
  }
  state.rateT+=dt;
  if(state.event){state.event.left-=dt;if(state.event.left<=0)state.event=null;}
  state.nextEvent-=dt;
  if(state.nextEvent<=0){triggerEvent();state.nextEvent=45+Math.random()*60;}
}
function triggerEvent(){
  const e=EVENTS[Math.floor(Math.random()*EVENTS.length)];
  const dur=30+Math.random()*30;
  state.event={id:e.id,amp:e.amp,dur,left:dur};
  state.news.unshift({id:e.id,up:e.amp>0});
  if(state.news.length>6)state.news.pop();
  newsIdx=0; newsTimer=0;
  state.marks.push({i:candles.length,up:e.amp>0});
  toast(t('news.'+e.id),e.amp>0?'success':'warn',4000);
  AudioFX.play('news');
}
function watchdog(){
  if(isLab())return;
  if(!state.blocks.length&&state.balance<blockPrice('core')&&Date.now()-state.grantAt>60000){
    state.grantAt=Date.now(); state.balance=Math.max(state.balance,80); toast(t('toast.grant'),'info');
  }
}

/* ============================== THERMAL ============================== */
function thermalTick(dt){
  let x=state.temp;
  const steps=Math.max(1,Math.ceil(dt/.1)), h=dt/steps;
  for(let i=0;i<steps;i++){
    if(state.burned||!state.power){
      const rate=(coolActive()||(state.coolOn&&spec.cooler>0))?.8:.45;
      x+=(25-x)*Math.min(1,h*rate);
    }else if(state.load==='none'){
      const eq=coolActive()?35:50; x+=(eq-x)*Math.min(1,h*.3);
    }else{
      const diss=coolActive()?spec.dissRef*Math.max(0,(x-25)/50):0, net=spec.heat-diss;
      if(net>0)x+=Math.min(net,30)*h;
      else{const fl=coolActive()?35:50;x=Math.max(fl,x+Math.max(net,-25)*h);}
    }
    if(x>=100){state.temp=100;burnChip();return;}
  }
  state.temp=x;
}
function zoneWarnings(){
  const z=state.burned?'dead':zoneOf(state.temp), idx=ZONE_IDX[z];
  if(idx>prevZoneIdx&&!state.burned){
    if(z==='warm'){toast(t('toast.warm'),'warn');AudioFX.play('warn');}
    if(z==='hot'){toast(t('toast.hot'),'warn');AudioFX.play('warn');}
    if(z==='crit'){toast(t('toast.crit'),'danger',6000);AudioFX.play('crit');buzz(40);}
  }
  prevZoneIdx=idx;
}
function burnChip(){
  if(state.burned)return;
  cancelDrag(); finishErase();
  const cost=isLab()?0:Math.ceil(state.blocks.reduce((s,b)=>s+blockPrice(b.t),0)*.3);
  state.repair={blocks:state.blocks.map(b=>({...b})),cost,quality:state.quality};
  state.blocks=[]; state.burned=true; state.power=false; state.load='none';
  state.freq=spec.baseFreq; state.volt=1; state.stats.burns++; bench.active=false;
  recount(); renderBlocks(); computeSpec();
  const r=dieRect();
  fx.burn(r.width>0?r.left+r.width/2:innerWidth/2, r.height>0?r.top+r.height/2:140);
  appEl.classList.remove('shake'); void appEl.offsetWidth; appEl.classList.add('shake');
  const bf=$('burnFlash'); bf.classList.remove('on'); void bf.offsetWidth; bf.classList.add('on');
  AudioFX.play('burn'); buzz([60,40,80]); toast(t('toast.burned'),'danger',7000); save();
}
function repairChip(){
  if(!state.repair)return;
  const r=state.repair;
  if(state.balance<r.cost){toast(t('toast.noMoneyRepair'),'warn');AudioFX.play('error');return;}
  state.balance-=r.cost; state.blocks=r.blocks; state.repair=null;
  state.burned=false; state.temp=25; state.volt=1; prevZoneIdx=0;
  if(r.quality)state.quality=r.quality;
  recount(); computeSpec(); state.freq=spec.baseFreq; state.stats.repairs++;
  renderBlocks(); computeSpec();
  toast(t('toast.repaired'),'success'); AudioFX.play('buy'); buzz(20); save(); updateUI();
}

/* ============================== STABILITY ============================== */
function stabilityTick(dt){
  if(state.burned||!state.power||state.load==='none'||spec.cores===0||spec.over<=0)return;
  if(Math.random()<spec.over*1.2*dt)onError();
  if(spec.over>.3&&Math.random()<spec.over*.25*dt)crashLoad();
}
function onError(){
  state.stats.errors++;
  if(!isLab())state.balance=Math.max(0,state.balance-spec.income*1.5);
  state.temp=Math.min(99,state.temp+1.5);
  if(bench.active)bench.errs++;
  glitch(); AudioFX.play('error'); buzz(15);
  const now=Date.now();
  if(now-lastErrToast>6000){lastErrToast=now;toast(t('toast.err'),'warn',3000);}
}
function crashLoad(){
  state.load='none'; cubeDirty=true;
  if(bench.active)abortBench();
  toast(t('toast.crash'),'danger',4500); AudioFX.play('crash'); buzz([40,30,60]); glitch();
}
let glitchT=null, cubeGlitch=0;
function glitch(){
  if(reduceMQ.matches){cubeGlitch=.3;return;}
  appEl.classList.remove('glitch'); void appEl.offsetWidth; appEl.classList.add('glitch');
  clearTimeout(glitchT); glitchT=setTimeout(()=>appEl.classList.remove('glitch'),320);
  cubeGlitch=.4;
}

/* ============================== BENCHMARK ============================== */
function startBench(){
  if(bench.active)return;
  if(state.burned){toast(t('toast.burnedPower'),'warn');return;}
  if(!state.power&&!tryPower(true)){updateUI();return;}
  if(spec.cores===0){toast(t('toast.needCore'),'warn');AudioFX.play('error');return;}
  if(state.load!=='test'){state.load='test';AudioFX.play('test');cubeDirty=true;}
  if(layout!=='desktop'&&!document.body.classList.contains('build'))setTab('test',true);
  bench={active:true,t:0,dur:10,fpsSum:0,n:0,errs:0};
  toast(t('toast.benchStart'),'info',3000); updateUI();
}
function abortBench(){if(!bench.active)return;bench.active=false;toast(t('toast.benchAbort'),'warn',3000);}
function benchTick(dt){
  if(!bench.active)return;
  if(state.burned||!state.power||state.load!=='test'){abortBench();return;}
  bench.t+=dt; bench.fpsSum+=spec.fps*dt; bench.n+=dt;
  if(bench.t>=bench.dur)finishBench();
}
function finishBench(){
  const avg=bench.fpsSum/Math.max(.001,bench.n);
  const score=Math.max(0,Math.round(avg*100+spec.hash*1.5+spec.cores*20-bench.errs*150));
  const prev=state.benchBest||0;
  let reward=0;
  if(score>prev){
    reward=Math.round((score-prev)*.4)+(prev===0?50:0);
    if(!isLab())state.balance+=reward;
    state.benchBest=score;
  }
  state.stats.bench++; bench.active=false;
  setText($('benchScoreBig'),fmtPrice(score));
  $('benchDetail').innerHTML=t('bench.avg',{fps:avg.toFixed(1),hash:fmt(spec.hash),cores:spec.cores})+'<br>'+
    t('bench.errors',{n:bench.errs})+'<br>'+t('bench.best',{n:fmtPrice(state.benchBest)});
  setText($('benchRewardLine'),reward>0?(isLab()?t('bench.rewardLab'):t('bench.reward',{n:fmtPrice(reward)})):t('bench.noReward'));
  $('benchRewardLine').style.color=reward>0?'':'var(--faint)';
  $('benchModal').classList.remove('hidden');
  AudioFX.play('bench'); buzz([20,30,20]);
  fx.sparkAt(innerWidth/2,innerHeight*.4,COL.info,22);
  toast(t('toast.benchDone',{n:fmtPrice(score)}),'success',3600);
  save(); updateUI();
}

/* ============================== PRESTIGE ============================== */
const renoCost=()=>5000*((modes.shop.reno||0)+1);
const canPrestige=()=>!isLab()&&modes.shop.stats.mined>=renoCost();
function doPrestige(){
  if(!canPrestige())return;
  const lang=state.lang,muted=state.muted,stats={...modes.shop.stats},
    reno=(modes.shop.reno||0)+1,best=modes.shop.benchBest;
  modes.shop=defaultShop();
  Object.assign(modes.shop,{lang,muted,reno,stats,benchBest:best});
  state=modes.shop; fresh=true; prevZoneIdx=0; demolish=false; bench.active=false;
  fx.clear(); cancelDrag(); finishErase(); hideTip(); closeSys();
  lastTick=performance.now();
  applyGridDims(); buildGrid(); renderBlocks(); seedRates(); computeSpec();
  document.body.dataset.mode='shop';
  applyLang(); applyBuild(false,true); setTab('chip',true); fitAll();
  toast(t('toast.prestige',{mult:(1+.25*reno).toFixed(2)}),'success',6000);
  AudioFX.play('prestige'); buzz([30,40,30]);
  fx.sparkAt(innerWidth/2,innerHeight/2,COL.accent,36);
  save();
}

/* ============================== DIE RENDER ============================== */
function buildGrid(){
  previewLayer.innerHTML=''; pvCells=[];
  previewLayer.style.gridTemplateColumns='repeat('+GRID_W+',1fr)';
  previewLayer.style.gridTemplateRows='repeat('+GRID_H+',1fr)';
  const f=document.createDocumentFragment();
  for(let i=0;i<GRID_W*GRID_H;i++){const d=document.createElement('div');f.appendChild(d);pvCells.push(d);}
  previewLayer.appendChild(f);
  const bs=(100/GRID_W)+'% '+(100/GRID_H)+'%';
  dieEl.style.backgroundSize=bs+','+bs+',80px 80px';
  hoverCells=[]; doneSet.clear();
}
let dieW=0,dieH=0;
function fitDie(){
  const pad=parseFloat(getComputedStyle(dieFrame).paddingLeft)||6;
  const cw=dieBox.clientWidth-pad*2, ch=dieBox.clientHeight-pad*2;
  if(cw<36||ch<24)return;
  const ratio=GRID_W/GRID_H;
  const w=Math.max(48,Math.min(cw,ch*ratio)), h=w/ratio;
  if(Math.abs(w-dieW)<.5&&Math.abs(h-dieH)<.5){invalidateRects();return;}
  dieW=w; dieH=h;
  dieEl.style.width=Math.round(w)+'px';
  dieEl.style.height=Math.round(h)+'px';
  dieFrame.style.width=Math.round(w+pad*2)+'px';
  invalidateRects(); drawLinks();
}
function drawLinks(){
  const w=dieEl.clientWidth,h=dieEl.clientHeight;
  if(w<10||h<10)return;
  const d=Math.min(devicePixelRatio||1,lowPower?1.25:1.5);
  const pw=Math.round(w*d),ph=Math.round(h*d);
  if(linkCanvas.width!==pw||linkCanvas.height!==ph){linkCanvas.width=pw;linkCanvas.height=ph;}
  const c=linkCanvas.getContext('2d');
  c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,w,h);
  if(!adj.links.length)return;
  const cw=w/GRID_W, ch=h/GRID_H;
  const byId=new Map(); for(const b of state.blocks)byId.set(b.id,b);
  c.lineCap='round';
  for(const l of adj.links){
    const a=byId.get(l.a), b=byId.get(l.b); if(!a||!b)continue;
    const A=BLOCK_TYPES[a.t],B=BLOCK_TYPES[b.t];
    const x1=(a.x+A.w/2)*cw,y1=(a.y+A.h/2)*ch,x2=(b.x+B.w/2)*cw,y2=(b.y+B.h/2)*ch;
    c.strokeStyle=l.color;
    c.globalAlpha=.15; c.lineWidth=5;
    c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
    c.globalAlpha=.6; c.lineWidth=1.5;
    c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  }
  c.globalAlpha=1;
}
const overlaps=(a,b)=>{
  const A=BLOCK_TYPES[a.t],B=BLOCK_TYPES[b.t];
  return a.x<b.x+B.w&&a.x+A.w>b.x&&a.y<b.y+B.h&&a.y+A.h>b.y;
};
function canPlace(tt,x,y,ex){
  const b=BLOCK_TYPES[tt];
  if(x<0||y<0||x+b.w>GRID_W||y+b.h>GRID_H)return false;
  const p={t:tt,x,y};
  for(const o of state.blocks)if(o.id!==ex&&overlaps(p,o))return false;
  return true;
}
function addBlockEl(b){
  const bt=BLOCK_TYPES[b.t], el=document.createElement('div');
  el.className='block b-'+b.t; el.dataset.id=b.id;
  el.style.left='calc('+(b.x/GRID_W*100)+'% + 1px)';
  el.style.top='calc('+(b.y/GRID_H*100)+'% + 1px)';
  el.style.width='calc('+(bt.w/GRID_W*100)+'% - 2px)';
  el.style.height='calc('+(bt.h/GRID_H*100)+'% - 2px)';
  el.innerHTML=ICONS[b.t];
  const sp=document.createElement('span'); sp.textContent=bt.label; el.appendChild(sp);
  blocksLayer.appendChild(el); blockEls.set(b.id,el);
}
function renderBlocks(){
  hideTip(); blocksLayer.textContent=''; blockEls.clear();
  recount(); computeAdjacency();
  const f=document.createDocumentFragment();
  for(const b of state.blocks){
    const bt=BLOCK_TYPES[b.t], el=document.createElement('div');
    el.className='block b-'+b.t; el.dataset.id=b.id;
    el.style.left='calc('+(b.x/GRID_W*100)+'% + 1px)';
    el.style.top='calc('+(b.y/GRID_H*100)+'% + 1px)';
    el.style.width='calc('+(bt.w/GRID_W*100)+'% - 2px)';
    el.style.height='calc('+(bt.h/GRID_H*100)+'% - 2px)';
    el.innerHTML=ICONS[b.t];
    const sp=document.createElement('span'); sp.textContent=bt.label; el.appendChild(sp);
    f.appendChild(el); blockEls.set(b.id,el);
  }
  blocksLayer.appendChild(f);
  drawLinks();
}
function cellAt(px,py){
  const r=dieRect();
  if(!(r.width>0&&px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom))return null;
  return{x:clamp(Math.floor((px-r.left)/(r.width/GRID_W)),0,GRID_W-1),
         y:clamp(Math.floor((py-r.top)/(r.height/GRID_H)),0,GRID_H-1)};
}
function blockAtCell(cx,cy){
  for(const b of state.blocks){
    const bt=BLOCK_TYPES[b.t];
    if(cx>=b.x&&cx<b.x+bt.w&&cy>=b.y&&cy<b.y+bt.h)return b;
  }
  return null;
}
function placeBlock(tt,x,y,silent){
  const price=blockPrice(tt);
  if(state.balance<price){if(!silent){toast(t('toast.noMoneyBlock'),'warn');AudioFX.play('error');buzz(30);}return false;}
  if(!canPlace(tt,x,y)){if(!silent)toast(t('toast.occupied'),'warn');return false;}
  state.balance-=price;
  const b={id:state.nextId++,t:tt,x,y};
  state.blocks.push(b); state.stats.placed++; cnt[tt]++;
  if(state.burned){
    state.burned=false; state.repair=null; state.temp=25; prevZoneIdx=0;
    rollQuality(); toast(t('toast.newDie'),'success');
  }
  addBlockEl(b); computeAdjacency(); drawLinks(); computeSpec();
  const r=dieRect(), bt=BLOCK_TYPES[tt];
  fx.sparkAt(r.left+(x+bt.w/2)*r.width/GRID_W, r.top+(y+bt.h/2)*r.height/GRID_H, bt.color, silent?3:6);
  const now=performance.now();
  if(!silent){AudioFX.play('place');buzz(12);}
  else if(now-lastBrushSnd>BRUSH_SND_GAP){lastBrushSnd=now;AudioFX.play('place');}
  saveSoon(); return true;
}
function removeBlock(id,quiet){
  const i=state.blocks.findIndex(b=>b.id===id); if(i<0)return 0;
  const b=state.blocks[i], refund=Math.floor(blockPrice(b.t)*.5);
  const r=dieRect(), bt=BLOCK_TYPES[b.t];
  fx.sparkAt(r.left+(b.x+bt.w/2)*r.width/GRID_W, r.top+(b.y+bt.h/2)*r.height/GRID_H, COL.danger, quiet?3:8);
  state.blocks.splice(i,1); state.balance+=refund; cnt[b.t]--;
  const el=blockEls.get(id);
  if(el){el.remove();blockEls.delete(id);} else renderBlocks();
  computeAdjacency(); drawLinks(); computeSpec(); autoStop();
  const now=performance.now();
  if(!quiet){AudioFX.play('remove');buzz(15);}
  else if(now-lastBrushSnd>BRUSH_SND_GAP){lastBrushSnd=now;AudioFX.play('remove');}
  if(!quiet&&!isLab())toast(t('toast.removed',{name:BL(b.t).name,n:refund}),'info',1700);
  saveSoon(); return refund;
}
function autoStop(){
  if(state.load!=='none'&&spec.cores===0){state.load='none';toast(t('toast.noCores'),'warn');}
}

/* ============================== DRAG + BRUSH ============================== */
let hoverCells=[], doneSet=new Set(), pendingPoint=null;
function clearHover(){
  for(const c of hoverCells)c.className=doneSet.has(c.__i)?'pv-done':'';
  hoverCells=[];
}
function clearPreview(){clearHover();for(const i of doneSet)pvCells[i].className='';doneSet.clear();}
function setHover(x,y,w,h,ok){
  clearHover();
  for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++){
    const i=(y+dy)*GRID_W+(x+dx), c=pvCells[i];
    if(!c)continue; c.__i=i; c.className=ok?'pv-ok':'pv-bad'; hoverCells.push(c);
  }
}
function markDone(x,y,w,h){
  for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++){
    const i=(y+dy)*GRID_W+(x+dx), c=pvCells[i];
    if(!c||doneSet.has(i))continue;
    c.__i=i; doneSet.add(i); c.className='pv-done';
  }
}
function newStroke(d){d.paint=false;d.holdAt=0;d.key='';d.cells=new Set();d.count=0;d.spent=0;}
function resetStroke(){
  if(!drag)return;
  drag.paint=false; drag.holdAt=0; drag.key=''; drag.cells=new Set(); drag.count=0; drag.spent=0;
  ghost.classList.remove('painting'); clearPreview();
}
function strokeSummary(){
  if(!drag||drag.count<2)return;
  toast(isLab()?t('brush.placedFree',{n:drag.count}):t('brush.placed',{n:drag.count,cost:fmtPrice(drag.spent)}),'success',2600);
  AudioFX.play('buy'); buzz(18);
}
function startDrag(tt,fromId,e){
  cancelDrag(); finishErase(); hideTip();
  const bt=BLOCK_TYPES[tt], p=e;
  drag={t:tt,w:bt.w,h:bt.h,fromId:fromId==null?null:fromId,armed:false,down:true,
    downX:p.x,downY:p.y,moved:false,over:false,trash:false,ax:0,ay:0,lastX:p.x,lastY:p.y};
  newStroke(drag);
  ghost.className='b-'+tt;
  ghost.querySelector('span').textContent=bt.label;
  ghost.style.display='flex';
  document.body.classList.add('dragging');
  if(fromId!=null){
    const el=blockEls.get(fromId); if(el)el.classList.add('lifting');
    trashLbl.textContent=isLab()?t('lab.trash'):t('die.trash',{n:Math.floor(blockPrice(tt)*.5)});
    trashZone.classList.remove('hidden'); palZone.classList.add('trashing');
    dieEl.classList.remove('brushing');
  }else{
    demolish=false; dieEl.classList.add('brushing');
  }
  invalidateRects(); moveGhost(p.x,p.y); updateBrushHud();
}
function armBlock(tt){
  cancelDrag(); finishErase(); hideTip(); demolish=false;
  const bt=BLOCK_TYPES[tt];
  drag={t:tt,w:bt.w,h:bt.h,fromId:null,armed:true,down:false,downX:0,downY:0,moved:true,
    over:false,trash:false,ax:0,ay:0,lastX:-9999,lastY:-9999};
  newStroke(drag);
  ghost.className='b-'+tt;
  ghost.querySelector('span').textContent=bt.label;
  ghost.style.display='flex'; ghost.style.left='-9999px'; ghost.style.top='-9999px';
  document.body.classList.add('dragging'); dieEl.classList.add('brushing');
  const src=document.querySelector('.pal-item[data-block="'+tt+'"]');
  if(src)src.classList.add('armed-src');
  const bl=BL(tt);
  toast(t('toast.armed',{name:bl.name,desc:bl.desc}),'info',4000);
  updateBrushHud(); updateUI();
}
function endDrag(){
  if(!drag)return;
  strokeSummary();
  if(drag.fromId!=null){const el=blockEls.get(drag.fromId);if(el)el.classList.remove('lifting');}
  drag=null; ghost.style.display='none'; ghost.classList.remove('painting','bad');
  clearPreview();
  trashZone.classList.add('hidden'); trashZone.classList.remove('hot');
  palZone.classList.remove('trashing');
  document.body.classList.remove('dragging');
  dieEl.classList.remove('brushing');
  document.querySelectorAll('.pal-item.armed-src').forEach(el=>el.classList.remove('armed-src'));
  updateBrushHud();
}
function cancelDrag(){endDrag();}
function moveGhost(px,py){
  if(!drag)return;
  drag.lastX=px; drag.lastY=py;
  const r=dieRect();
  const over=r.width>0&&px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom;
  const cw=r.width/GRID_W, ch=r.height/GRID_H;
  let overTrash=false;
  if(drag.fromId!=null&&!over){
    const tr=trashRect();
    overTrash=tr.width>0&&px>=tr.left&&px<=tr.right&&py>=tr.top&&py<=tr.bottom;
  }
  drag.trash=overTrash;
  trashZone.classList.toggle('hot',overTrash);
  if(over){
    const cx=Math.floor((px-r.left)/cw), cy=Math.floor((py-r.top)/ch);
    const ax=clamp(cx-Math.floor((drag.w-1)/2),0,GRID_W-drag.w);
    const ay=clamp(cy-Math.floor((drag.h-1)/2),0,GRID_H-drag.h);
    drag.ax=ax; drag.ay=ay; drag.over=true;
    const ok=canPlace(drag.t,ax,ay,drag.fromId);
    const price=blockPrice(drag.t);
    const afford=drag.fromId!=null||state.balance>=price;
    const key=ax+','+ay;
    if(key!==drag.key){drag.key=key;drag.holdAt=performance.now();}
    if(drag.fromId==null&&drag.paint&&drag.down&&!drag.cells.has(key)){
      if(ok&&afford){
        if(placeBlock(drag.t,ax,ay,true)){
          drag.cells.add(key); drag.count++; drag.spent+=price; markDone(ax,ay,drag.w,drag.h); updateUI();
        }
      }else if(ok&&!afford){
        strokeSummary(); resetStroke();
        toast(t('brush.stopNoMoney'),'warn',2600); AudioFX.play('error');
      }
    }
    setHover(ax,ay,drag.w,drag.h,ok&&afford);
    ghost.style.left=(r.left+ax*cw+1)+'px'; ghost.style.top=(r.top+ay*ch+1)+'px';
    ghost.style.width=(drag.w*cw-2)+'px'; ghost.style.height=(drag.h*ch-2)+'px';
    ghost.classList.toggle('bad',!(ok&&afford));
    ghost.querySelector('i').textContent=drag.paint?t('brush.run',{n:drag.count}):
      !ok?'✕':!afford?t('toast.noMoney'):
      drag.fromId!=null?'↔':isLab()?t('lab.free'):fmtPrice(price)+' ◈';
  }else{
    drag.over=false; drag.key=''; drag.holdAt=0; clearHover();
    const s=Math.max(26,cw||32);
    ghost.style.left=(px-drag.w*s/2)+'px'; ghost.style.top=(py-drag.h*s/2)+'px';
    ghost.style.width=drag.w*s+'px'; ghost.style.height=drag.h*s+'px';
    ghost.classList.toggle('bad',overTrash);
    ghost.querySelector('i').textContent=overTrash
      ?(isLab()?t('lab.trash'):t('die.trash',{n:Math.floor(blockPrice(drag.t)*.5)}))
      :drag.paint?t('brush.run',{n:drag.count}):BL(drag.t).short;
  }
  updateBrushHud();
}
function brushFrame(now){
  if(!drag||!drag.down||drag.fromId!=null||drag.paint||!drag.over||!drag.holdAt)return;
  if(now-drag.holdAt<HOLD_MS)return;
  if(!canPlace(drag.t,drag.ax,drag.ay))return;
  const price=blockPrice(drag.t);
  if(state.balance<price)return;
  drag.paint=true;
  const key=drag.ax+','+drag.ay;
  if(!drag.cells.has(key)&&placeBlock(drag.t,drag.ax,drag.ay,true)){
    drag.cells.add(key); drag.count++; drag.spent+=price; markDone(drag.ax,drag.ay,drag.w,drag.h);
  }
  ghost.classList.add('painting'); buzz(14);
  if(!brushHintShown){brushHintShown=true;toast(t('brush.start'),'info',3000);}
  moveGhost(drag.lastX,drag.lastY); updateUI();
}
function tryDrop(){
  const d=drag;
  if(d.trash&&d.fromId!=null){const id=d.fromId;endDrag();removeBlock(id);return;}
  if(d.paint){endDrag();return;}
  if(!d.over){
    if(d.fromId==null&&!d.moved){
      d.armed=true; d.down=false;
      const src=document.querySelector('.pal-item[data-block="'+d.t+'"]');
      if(src)src.classList.add('armed-src');
      const bl=BL(d.t);
      toast(t('toast.armed',{name:bl.name,desc:bl.desc}),'info',4000);
      updateBrushHud(); return;
    }
    endDrag(); return;
  }
  const ok=canPlace(d.t,d.ax,d.ay,d.fromId);
  if(d.fromId!=null){
    if(ok){
      const b=state.blocks.find(x=>x.id===d.fromId);
      if(b){
        b.x=d.ax; b.y=d.ay;
        const el=blockEls.get(b.id), bt=BLOCK_TYPES[b.t];
        if(el){
          el.style.left='calc('+(b.x/GRID_W*100)+'% + 1px)';
          el.style.top='calc('+(b.y/GRID_H*100)+'% + 1px)';
        }
        computeAdjacency(); drawLinks(); computeSpec(); AudioFX.play('place'); save();
      }
    }else toast(t('toast.returned'),'warn',2000);
    endDrag(); return;
  }
  if(!ok){toast(t('toast.occupied'),'warn',1800);endDrag();return;}
  if(state.balance<blockPrice(d.t)){toast(t('toast.noMoneyBlock'),'warn',2000);AudioFX.play('error');endDrag();return;}
  placeBlock(d.t,d.ax,d.ay); endDrag();
}
function startErase(){finishErase();erase={down:true,count:0,refund:0};dieEl.classList.add('brushing');updateBrushHud();}
function eraseAt(p){
  if(!erase||!erase.down)return;
  const c=cellAt(p.x,p.y); if(!c)return;
  const b=blockAtCell(c.x,c.y); if(!b)return;
  erase.refund+=removeBlock(b.id,true); erase.count++;
  updateBrushHud(); updateUI();
}
function finishErase(){
  if(!erase)return;
  const n=erase.count, refund=erase.refund;
  erase=null;
  if(!drag)dieEl.classList.remove('brushing');
  if(n>1){
    toast(isLab()?t('brush.placedFree',{n}):t('brush.erased',{n,cost:fmtPrice(refund)}),'info',2600);
    AudioFX.play('remove'); buzz(18);
  }
  updateBrushHud();
}
function updateBrushHud(){
  const hud=$('brushHud');
  const er=!!(erase&&erase.down);
  const br=!!(drag&&drag.fromId==null&&(drag.armed||drag.paint));
  setCls(hud,'hidden',!(er||br));
  if(!(er||br))return;
  setCls(hud,'erase',er);
  if(er){
    hud.querySelector('i').style.background=COL.danger;
    setText($('brushName'),t('die.demolish'));
    setText($('brushInfo'),'×'+erase.count+(isLab()?'':' · +'+fmtPrice(erase.refund)+' ◈'));
  }else{
    hud.querySelector('i').style.background=BLOCK_TYPES[drag.t].color;
    setText($('brushName'),BL(drag.t).short);
    setText($('brushInfo'),drag.paint
      ?t('brush.run',{n:drag.count})+(isLab()?'':' · '+t('brush.spent',{n:fmtPrice(drag.spent)}))
      :t('brush.ready')+(isLab()?'':' · '+fmtPrice(blockPrice(drag.t))+' ◈'));
  }
}

/* ============================== GOALS ============================== */
const GOALS=[
  {id:'power',reward:10,test:()=>state.power,prog:()=>state.power?1:0},
  {id:'trick',reward:25,test:()=>state.load==='mine'&&spec.income>=1,prog:()=>clamp(spec.income,0,1)},
  {id:'cool1',reward:30,test:()=>spec.cooler>=1,prog:()=>clamp(spec.cooler,0,1)},
  {id:'core8',reward:80,node:1,test:()=>spec.cores>=8,prog:()=>spec.cores/8},
  {id:'syn5',reward:60,test:()=>adj.links.length>=5,prog:()=>adj.links.length/5},
  {id:'fps60',reward:150,test:()=>state.load==='test'&&spec.fps>=59.5,prog:()=>spec.fps/60},
  {id:'all10',reward:250,test:()=>new Set(state.blocks.map(b=>b.t)).size>=10,prog:()=>new Set(state.blocks.map(b=>b.t)).size/10},
  {id:'tens6',reward:150,test:()=>spec.tensor>=6,prog:()=>spec.tensor/6},
  {id:'core24',reward:300,node:2,test:()=>spec.cores>=24,prog:()=>spec.cores/24},
  {id:'h1k',reward:400,node:3,test:()=>state.load==='mine'&&spec.hash>=1000,prog:()=>spec.hash/1000},
  {id:'volt13',reward:200,test:()=>spec.vrm>=6,prog:()=>spec.vrm/6},
  {id:'eco',reward:120,test:()=>state.load==='mine'&&state.volt<=.9,
    prog:()=>state.load==='mine'?(state.volt<=.9?1:clamp((1.1-state.volt)/.2,0,.9)):0},
  {id:'bench1',reward:150,test:()=>state.benchBest>=5000,prog:()=>state.benchBest/5000},
  {id:'rich',reward:250,test:()=>state.balance>=2500,prog:()=>state.balance/2500},
  {id:'phnx',reward:50,test:()=>state.stats.repairs>=1,prog:()=>state.stats.repairs>=1?1:0},
  {id:'lesson',reward:15,test:()=>state.stats.burns>=1,prog:()=>state.stats.burns>=1?1:0}
];
function goalsCheck(){
  if(isLab())return;
  for(const g of GOALS){
    if(state.goals[g.id]||!g.test())continue;
    state.goals[g.id]=true; state.balance+=g.reward;
    toast(t('toast.goal',{name:GL(g.id).name,n:g.reward}),'success',4500);
    AudioFX.play('ach'); buzz(20);
    if(g.node&&state.node<g.node){
      state.node=g.node; computeSpec();
      toast(t('toast.node',{nm:PROCS[g.node].nm}),'success',6000);
    }
    const r=$('hBal').getBoundingClientRect();
    fx.sparkAt(r.left+r.width/2,r.top+r.height/2,COL.accent,10);
    saveSoon();
  }
}
function updateGoal(){
  if(isLab())return;
  const g=GOALS.find(x=>!state.goals[x.id]);
  if(!g){setText($('goalText'),t('goal.done'));$('goalBar').style.width='100%';return;}
  const hint=g.node?' → '+PROCS[g.node].nm+' '+U('nm'):'';
  setText($('goalText'),GL(g.id).desc+hint+' · +'+g.reward+'◈');
  $('goalBar').style.width=Math.round(clamp(g.prog(),0,1)*100)+'%';
}

/* ============================== AUDIO ============================== */
const AudioFX={
  ctx:null,master:null,n:{},last:{},
  ensure(){
    if(!this.ctx){
      try{
        const AC=window.AudioContext||window.webkitAudioContext;
        if(!AC)return;
        const c=this.ctx=new AC();
        this.master=c.createGain(); this.master.gain.value=state.muted?0:.5;
        this.master.connect(c.destination);
        const humGain=c.createGain(); humGain.gain.value=0; humGain.connect(this.master);
        const h50=c.createOscillator(); h50.type='sine'; h50.frequency.value=50;
        const h100=c.createOscillator(); h100.type='sine'; h100.frequency.value=100;
        const g100=c.createGain(); g100.gain.value=.4;
        h50.connect(humGain); h100.connect(g100); g100.connect(humGain);
        const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate), nd=nb.getChannelData(0);
        for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
        const fanSrc=c.createBufferSource(); fanSrc.buffer=nb; fanSrc.loop=true;
        const fanHp=c.createBiquadFilter(); fanHp.type='highpass'; fanHp.frequency.value=120;
        const fanLp=c.createBiquadFilter(); fanLp.type='lowpass'; fanLp.frequency.value=400;
        const fanGain=c.createGain(); fanGain.gain.value=0;
        fanSrc.connect(fanHp); fanHp.connect(fanLp); fanLp.connect(fanGain); fanGain.connect(this.master);
        const whOsc=c.createOscillator(); whOsc.type='sine'; whOsc.frequency.value=2300;
        const whGain=c.createGain(); whGain.gain.value=0;
        whOsc.connect(whGain); whGain.connect(this.master);
        h50.start(); h100.start(); fanSrc.start(); whOsc.start();
        this.n={humGain,fanLp,fanGain,whOsc,whGain};
      }catch(e){this.ctx=null;}
    }
    if(this.ctx&&this.ctx.state==='suspended'&&!state.muted)this.ctx.resume();
  },
  set(p,v,tau){
    const k=p.__k||(p.__k=Math.random());
    if(this.last[k]!==v){this.last[k]=v;p.setTargetAtTime(v,this.ctx.currentTime,tau);}
  },
  ambience(){
    if(!this.ctx||this.ctx.state!=='running')return;
    const n=this.n, on=state.power&&!state.burned&&!state.muted;
    const load=on&&state.load!=='none', cool=on&&state.coolOn&&spec.cooler>0;
    const heat=clamp((state.temp-30)/70,0,1);
    this.set(n.humGain.gain,on?.05:0,.5);
    this.set(n.fanGain.gain,on?(.015+(cool?.05:0)+(load?.03:0)+heat*.05):0,.6);
    this.set(n.fanLp.frequency,350+heat*950+(cool?Math.min(spec.cooler,8)*60:0),.7);
    this.set(n.whGain.gain,load?.008:0,.4);
    this.set(n.whOsc.frequency,2200+Math.min(1400,spec.hash*.05),.5);
  },
  tone(f0,f1,dur,type,vol,when){
    if(!this.ctx||state.muted)return;
    const t0=this.ctx.currentTime+(when||0);
    const o=this.ctx.createOscillator(), g=this.ctx.createGain();
    o.type=type; o.frequency.setValueAtTime(f0,t0);
    o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t0+dur);
    g.gain.setValueAtTime(vol,t0); g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    o.connect(g); g.connect(this.master); o.start(t0); o.stop(t0+dur+.02);
  },
  noise(dur,f0,f1,vol){
    if(!this.ctx||state.muted)return;
    const t0=this.ctx.currentTime, n=Math.floor(this.ctx.sampleRate*dur);
    const buf=this.ctx.createBuffer(1,n,this.ctx.sampleRate), d=buf.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const src=this.ctx.createBufferSource(); src.buffer=buf;
    const f=this.ctx.createBiquadFilter(); f.type='bandpass'; f.Q.value=.8;
    f.frequency.setValueAtTime(f0,t0); f.frequency.exponentialRampToValueAtTime(f1,t0+dur);
    const g=this.ctx.createGain(); g.gain.setValueAtTime(vol,t0);
    g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t0); src.stop(t0+dur);
  },
  play(name){
    if(!this.ctx||state.muted)return;
    switch(name){
      case 'click':this.tone(880,700,.035,'square',.05);break;
      case 'place':this.tone(300,420,.05,'triangle',.13);break;
      case 'remove':this.tone(220,130,.08,'triangle',.11);break;
      case 'buy':this.tone(523,523,.06,'triangle',.13);this.tone(784,784,.09,'triangle',.13,.06);break;
      case 'power':this.tone(50,170,.5,'sawtooth',.1);this.noise(.9,180,900,.09);break;
      case 'poweroff':this.tone(170,45,.4,'sawtooth',.08);break;
      case 'test':this.tone(440,880,.16,'triangle',.12);break;
      case 'warn':this.tone(880,880,.08,'square',.09);this.tone(880,880,.08,'square',.09,.14);break;
      case 'crit':this.tone(1100,1100,.07,'square',.12);this.tone(1100,1100,.07,'square',.12,.11);this.tone(1100,1100,.07,'square',.12,.22);break;
      case 'burn':this.noise(.7,2600,280,.55);this.tone(120,30,.5,'sine',.4);break;
      case 'ach':this.tone(660,660,.08,'triangle',.12);this.tone(880,880,.08,'triangle',.12,.08);this.tone(1320,1320,.12,'triangle',.12,.16);break;
      case 'error':this.tone(150,110,.12,'square',.09);break;
      case 'relay':this.noise(.03,2200,700,.04);break;
      case 'news':this.tone(1200,1600,.06,'sine',.05);break;
      case 'crash':this.noise(.4,900,120,.28);this.tone(220,40,.4,'sawtooth',.18);break;
      case 'bench':this.tone(523,523,.09,'triangle',.12);this.tone(659,659,.09,'triangle',.12,.09);this.tone(784,784,.09,'triangle',.12,.18);this.tone(1046,1046,.16,'triangle',.13,.27);break;
      case 'prestige':this.tone(523,523,.3,'triangle',.11);this.tone(659,659,.3,'triangle',.11,.05);this.tone(784,784,.3,'triangle',.11,.1);this.tone(1046,1046,.4,'triangle',.12,.15);break;
    }
  },
  setMuted(m){
    if(this.master)this.master.gain.value=m?0:.5;
    this.last={};
    if(this.ctx){if(m)this.ctx.suspend();else this.ctx.resume();}
  }
};

/* ============================== FX ============================== */
const fx={
  cv:$('fx'),ctx:null,parts:[],had:false,w:0,h:0,
  resize(){
    const d=Math.min(devicePixelRatio||1,lowPower?1.25:1.5);
    this.w=innerWidth; this.h=innerHeight;
    this.cv.width=Math.round(this.w*d); this.cv.height=Math.round(this.h*d);
    this.cv.style.width=this.w+'px'; this.cv.style.height=this.h+'px';
    this.ctx=this.cv.getContext('2d'); this.ctx.setTransform(d,0,0,d,0,0);
    this.had=true;
  },
  push(p){if(this.parts.length<particleCap)this.parts.push(p);},
  burn(x,y){
    if(!particleCap)return;
    for(let i=0;i<Math.min(44,particleCap);i++){
      const a=Math.random()*Math.PI*2, s=110+Math.random()*380;
      this.push({k:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-150,g:700,
        life:.4+Math.random()*.8,max:1.2,c:['#d9a441','#cf7a3a','#cf5349','#e9ecef'][i%4],r:1+Math.random()*1.8});
    }
    for(let i=0;i<Math.min(12,particleCap/4);i++)
      this.push({k:'m',x:x+(Math.random()-.5)*70,y:y+(Math.random()-.5)*36,
        vx:(Math.random()-.5)*44,vy:-36-Math.random()*54,g:0,life:1.4+Math.random()*1.2,max:2.6,r:7+Math.random()*12});
  },
  sparkAt(x,y,color,n){
    if(!particleCap)return;
    for(let i=0;i<n;i++){
      const a=Math.random()*Math.PI*2, s=45+Math.random()*140;
      this.push({k:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-55,g:400,
        life:.25+Math.random()*.45,max:.7,c:color,r:1+Math.random()*1.4});
    }
  },
  step(dt){
    if(!this.ctx)return;
    if(!this.parts.length){
      if(this.had){this.ctx.clearRect(0,0,this.w,this.h);this.had=false;}
      return;
    }
    this.had=true;
    const c=this.ctx; c.clearRect(0,0,this.w,this.h);
    for(let i=this.parts.length-1;i>=0;i--){
      const p=this.parts[i]; p.life-=dt;
      if(p.life<=0){this.parts.splice(i,1);continue;}
      p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt;
      const a=clamp(p.life/p.max,0,1);
      if(p.k==='s'){c.globalAlpha=a;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.fill();}
      else{p.r+=14*dt;c.globalAlpha=a*.2;c.fillStyle='#8a8f94';c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.fill();}
    }
    c.globalAlpha=1;
  },
  clear(){this.parts.length=0;}
};

/* ============================== CUBE ============================== */
const cubeCv=$('cubeCanvas'), cubeWrap=$('cubeWrap'), cubeBox=$('cubeBox');
let cubeCtx=null, rotX=.5, rotY=.7, cubeAcc=0, fpsCount=0, fpsTimer=0, cubeDirty=true, prevRunning=false;
const CV=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
const CE=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
const CF=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
const PTS=CV.map(()=>({x:0,y:0,z:0,n:0,vx:0,vy:0,vz:0}));
const FORDER=CF.map((f,i)=>({f,i,z:0}));
const EORDER=CE.map(e=>({e,z:0}));
const LIGHT=(()=>{const l=[-.45,-.75,-.55],n=Math.hypot(l[0],l[1],l[2]);return[l[0]/n,l[1]/n,l[2]/n];})();
let cubeW=0,cubeH=0;
function fitCube(){
  const cw=cubeBox.clientWidth, ch=cubeBox.clientHeight;
  if(cw<30||ch<20)return;
  const w=Math.max(48,Math.min(cw,ch*1.5)), h=w/1.5;
  if(Math.abs(w-cubeW)<.5&&Math.abs(h-cubeH)<.5)return;
  cubeW=w; cubeH=h;
  cubeWrap.style.width=Math.round(w)+'px';
  cubeWrap.style.height=Math.round(h)+'px';
  cubeDirty=true;
}
function sizeCube(){
  const w=cubeWrap.clientWidth, h=cubeWrap.clientHeight;
  if(w<10||h<10)return false;
  const d=Math.min(devicePixelRatio||1,lowPower?1.5:2);
  const pw=Math.round(w*d), ph=Math.round(h*d);
  if(cubeCv.width!==pw||cubeCv.height!==ph){
    cubeCv.width=pw; cubeCv.height=ph;
    cubeCtx=cubeCv.getContext('2d',{alpha:false});
    cubeCtx.setTransform(d,0,0,d,0,0);
    cubeCtx.fillStyle='#0b0e0c'; cubeCtx.fillRect(0,0,w,h);
    cubeDirty=true;
  }
  return true;
}
function projectAll(w,h){
  const cy=Math.cos(rotY),sy=Math.sin(rotY),cx=Math.cos(rotX),sx=Math.sin(rotX);
  const S=Math.min(w,h)*.26, hw=w/2, hh=h/2;
  for(let i=0;i<8;i++){
    const v=CV[i], x=v[0],y=v[1],z=v[2];
    const x1=x*cy+z*sy, z1=-x*sy+z*cy;
    const y1=y*cx-z1*sx, z2=y*sx+z1*cx;
    const p=3.1/(z2+4.6), P=PTS[i];
    P.x=hw+x1*p*S; P.y=hh+y1*p*S; P.z=z2;
    P.n=clamp((1.8-z2)/3.6,0,1); P.vx=x1; P.vy=y1; P.vz=z2;
  }
}
const mixc=(a,b,x)=>'rgb('+Math.round(a[0]+(b[0]-a[0])*x)+','+Math.round(a[1]+(b[1]-a[1])*x)+','+Math.round(a[2]+(b[2]-a[2])*x)+')';
function faceLambert(f){
  const a=PTS[f[0]],b=PTS[f[1]],c=PTS[f[2]];
  const ux=b.vx-a.vx,uy=b.vy-a.vy,uz=b.vz-a.vz, vx=c.vx-a.vx,vy=c.vy-a.vy,vz=c.vz-a.vz;
  const nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
  const len=Math.hypot(nx,ny,nz)||1;
  return Math.abs((nx*LIGHT[0]+ny*LIGHT[1]+nz*LIGHT[2])/len);
}
function drawCube(dim){
  if(!cubeCtx)return;
  const w=cubeWrap.clientWidth, h=cubeWrap.clientHeight, c=cubeCtx;
  c.fillStyle=(state.view.trails&&!dim)?'rgba(11,14,12,0.4)':'#0b0e0c';
  c.fillRect(0,0,w,h);
  const base=dim?.3:1, hor=h*.8;
  c.strokeStyle='rgba(95,158,168,'+(.07*base)+')'; c.lineWidth=1;
  for(let i=0;i<5;i++){const y=hor+i*i*2.2+2;if(y>h)break;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
  for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(w/2+i*w*.09,hor);c.lineTo(w/2+i*w*.3,h);c.stroke();}
  c.fillStyle='rgba(0,0,0,'+(.3*base)+')';
  c.beginPath(); c.ellipse(w/2,hor,Math.min(w,h)*.3,Math.min(w,h)*.05,0,0,6.283); c.fill();
  projectAll(w,h);
  if(state.view.faces){
    for(const o of FORDER){o.z=(PTS[o.f[0]].z+PTS[o.f[1]].z+PTS[o.f[2]].z+PTS[o.f[3]].z)/4;}
    FORDER.sort((a,b)=>b.z-a.z);
    for(const o of FORDER){
      const f=o.f, lam=faceLambert(f), n=clamp((1.8-o.z)/3.6,0,1);
      c.globalAlpha=(.05+.24*lam+.06*n)*base;
      c.fillStyle=o.i%2?'#8d76a5':'#5a83a3';
      c.beginPath(); c.moveTo(PTS[f[0]].x,PTS[f[0]].y);
      for(let k=1;k<4;k++)c.lineTo(PTS[f[k]].x,PTS[f[k]].y);
      c.closePath(); c.fill();
    }
    c.globalAlpha=1;
  }
  for(const o of EORDER)o.z=(PTS[o.e[0]].z+PTS[o.e[1]].z)/2;
  EORDER.sort((a,b)=>b.z-a.z);
  for(const o of EORDER){
    const a=PTS[o.e[0]], b=PTS[o.e[1]], n=clamp((1.8-o.z)/3.6,0,1);
    c.globalAlpha=(.1+.16*n)*base; c.strokeStyle='#5f9ea8'; c.lineWidth=4;
    c.beginPath(); c.moveTo(a.x,a.y); c.lineTo(b.x,b.y); c.stroke();
    c.globalAlpha=(.25+.75*n)*base; c.strokeStyle=mixc([70,88,80],[230,232,234],n); c.lineWidth=1+1.6*n;
    c.beginPath(); c.moveTo(a.x,a.y); c.lineTo(b.x,b.y); c.stroke();
  }
  for(const p of PTS){
    c.globalAlpha=(.4+.6*p.n)*base; c.fillStyle='#e9ecef';
    c.beginPath(); c.arc(p.x,p.y,1.4+1.8*p.n,0,6.283); c.fill();
  }
  c.globalAlpha=1;
  if(cubeGlitch>0&&!dim){
    const d=cubeCv.width/w;
    for(let i=0;i<3;i++){
      const gy=Math.random()*h, gh=4+Math.random()*10, dx=(Math.random()-.5)*24;
      c.drawImage(cubeCv,0,gy*d,cubeCv.width,gh*d,dx,gy,w,gh);
      c.fillStyle='rgba(207,83,73,.08)'; c.fillRect(0,gy,w,gh);
    }
  }
  const small=w<170;
  c.font=(small?'8px':'10px')+' ui-monospace,Consolas,monospace';
  c.fillStyle='rgba(154,163,171,.9)';
  if(!small)c.fillText(t('test.hudBit'),8,14);
  if(dim){c.textAlign='center';c.fillText(t('test.hudStop'),w/2,h-8);c.textAlign='left';}
  else{
    c.fillText(Math.round(spec.fps)+' FPS · '+state.temp.toFixed(0)+'°',8,h-8);
    if(spec.k<1){c.fillStyle='#cf7a3a';c.textAlign='right';c.fillText('×'+spec.k,w-8,small?12:14);c.textAlign='left';}
    if(bench.active){c.fillStyle='#5f9ea8';c.textAlign='right';c.fillText('BENCH '+(bench.dur-bench.t).toFixed(1)+'s',w-8,h-8);c.textAlign='left';}
  }
}

/* ============================== CHART ============================== */
const chartCv=$('chartCanvas'), chartBox=$('chartBox');
let chartCtx=null, chartHover=-1, chartGeom=null, chartW=0, chartH=0;
const rateHist=[], candles=[];
let curCandle=null, candleTicks=0;
function pushRate(r){
  rateHist.push(r); if(rateHist.length>240)rateHist.shift();
  if(!curCandle)curCandle={o:r,h:r,l:r,c:r};
  else{if(r>curCandle.h)curCandle.h=r;if(r<curCandle.l)curCandle.l=r;curCandle.c=r;}
  candleTicks++;
  if(candleTicks>=5){
    candles.push(curCandle); curCandle=null; candleTicks=0;
    if(candles.length>44){
      candles.shift();
      for(const m of state.marks)m.i--;
      state.marks=state.marks.filter(m=>m.i>=0);
    }
  }
}
function seedRates(){
  rateHist.length=0; candles.length=0; curCandle=null; candleTicks=0; state.marks=[];
  for(let i=240;i>0;i--)pushRate(rateAt(state.rateT-i));
  state.marks=[];
}
const chartList=()=>curCandle?candles.concat([curCandle]):candles.slice();
function fitChart(){
  const w=chartBox.clientWidth, h=chartBox.clientHeight;
  if(w<24||h<20)return;
  chartW=w; chartH=h;
  const d=Math.min(devicePixelRatio||1,2);
  const pw=Math.round(w*d), ph=Math.round(h*d);
  if(chartCv.width!==pw||chartCv.height!==ph){
    chartCv.width=pw; chartCv.height=ph;
    chartCv.style.width=w+'px'; chartCv.style.height=h+'px';
    chartCtx=chartCv.getContext('2d');
    chartCtx.setTransform(d,0,0,d,0,0);
  }
  drawChart();
}
function drawChart(){
  if(!chartCtx)return;
  const w=chartW,h=chartH;
  if(w<24||h<20)return;
  const c=chartCtx; c.clearRect(0,0,w,h);
  const list=chartList();
  if(list.length<2){chartGeom=null;return;}
  const small=w<170, padR=small?0:44, padT=4, padB=small?6:12;
  const cw=Math.max(10,w-padR-2), ch=Math.max(10,h-padT-padB);
  let hi=-Infinity, lo=Infinity;
  for(const k of list){if(k.h>hi)hi=k.h;if(k.l<lo)lo=k.l;}
  const span=Math.max(1e-9,hi-lo); hi+=span*.14; lo-=span*.14;
  const Y=v=>padT+ch-(v-lo)/(hi-lo)*ch;
  const n=list.length, step=cw/n;
  chartGeom={step,n};
  c.strokeStyle='rgba(255,255,255,.045)'; c.lineWidth=1;
  for(let i=0;i<=3;i++){const y=Math.round(padT+ch*i/3)+.5;c.beginPath();c.moveTo(0,y);c.lineTo(cw,y);c.stroke();}
  const bw=Math.max(1.4,Math.min(9,step*.62));
  for(let i=0;i<n;i++){
    const k=list[i], x=Math.round(i*step+step/2)+.5, up=k.c>=k.o, col=up?COL.ok:COL.danger;
    c.globalAlpha=(i===n-1&&curCandle)?.7:1;
    c.strokeStyle=col; c.fillStyle=col; c.lineWidth=1;
    c.beginPath(); c.moveTo(x,Y(k.h)); c.lineTo(x,Y(k.l)); c.stroke();
    const y0=Y(Math.max(k.o,k.c)), y1=Y(Math.min(k.o,k.c));
    c.fillRect(x-bw/2,y0,bw,Math.max(1,y1-y0));
    c.globalAlpha=1;
  }
  if(n>=6){
    c.beginPath();
    for(let i=5;i<n;i++){
      let s=0; for(let j=i-5;j<=i;j++)s+=list[j].c;
      const x=i*step+step/2, y=Y(s/6);
      i===5?c.moveTo(x,y):c.lineTo(x,y);
    }
    c.strokeStyle='rgba(217,164,65,.75)'; c.lineWidth=1.2; c.stroke();
  }
  for(const m of state.marks){
    if(m.i<0||m.i>=n)continue;
    const x=m.i*step+step/2, y=padT+ch+3;
    c.fillStyle=m.up?COL.ok:COL.danger;
    c.beginPath();
    if(m.up){c.moveTo(x,y-4);c.lineTo(x-3.5,y+2);c.lineTo(x+3.5,y+2);}
    else{c.moveTo(x,y+2);c.lineTo(x-3.5,y-4);c.lineTo(x+3.5,y-4);}
    c.closePath(); c.fill();
  }
  const last=list[n-1].c, ly=Y(last);
  c.setLineDash([3,3]); c.strokeStyle='rgba(217,164,65,.45)'; c.lineWidth=1;
  c.beginPath(); c.moveTo(0,ly); c.lineTo(cw,ly); c.stroke(); c.setLineDash([]);
  c.fillStyle=COL.accent; c.beginPath(); c.arc(cw-1,ly,2,0,6.283); c.fill();
  if(!small){
    c.font='8px ui-monospace,Consolas,monospace';
    c.fillStyle='rgba(109,118,126,.95)'; c.textAlign='left';
    c.fillText(hi.toFixed(4),cw+5,padT+7);
    c.fillText(lo.toFixed(4),cw+5,padT+ch);
    c.fillStyle=COL.accent;
    c.fillText(last.toFixed(4),cw+5,clamp(ly+3,padT+16,padT+ch-8));
  }
  if(chartHover>=0&&chartHover<n){
    const x=Math.round(chartHover*step+step/2)+.5;
    c.strokeStyle='rgba(233,236,239,.28)'; c.lineWidth=1;
    c.beginPath(); c.moveTo(x,0); c.lineTo(x,padT+ch); c.stroke();
  }
}
function updateChartInfo(){
  const list=chartList(), el=$('chartInfo');
  if(!list.length){setText(el,'');return;}
  if(chartHover>=0&&chartHover<list.length){
    const k=list[chartHover];
    setText(el,t('chart.o')+' '+k.o.toFixed(4)+' '+t('chart.h')+' '+k.h.toFixed(4)+' '+t('chart.l')+' '+k.l.toFixed(4)+' '+t('chart.c')+' '+k.c.toFixed(4));
    return;
  }
  let hi=-Infinity,lo=Infinity,sum=0;
  for(const k of list){if(k.h>hi)hi=k.h;if(k.l<lo)lo=k.l;sum+=k.c;}
  setText(el,t('chart.max')+' '+hi.toFixed(4)+' · '+t('chart.min')+' '+lo.toFixed(4)+' · '+t('chart.avg')+' '+(sum/list.length).toFixed(4));
}
function updateChartHead(){
  const list=chartList();
  setText($('rateVal'),spec.rate.toFixed(4));
  const chg=$('chartChg');
  if(list.length>1){
    const first=list[0].o, d=(spec.rate-first)/first*100;
    setText(chg,(d>=0?'+':'')+d.toFixed(2)+'%');
    const cls='chg '+(d>.02?'up':d<-.02?'down':'');
    if(chg.__cl!==cls){chg.__cl=cls;chg.className=cls;}
  }else{setText(chg,'0.00%');}
  const dir=$('rateDir');
  const prev=rateHist.length>10?rateHist[rateHist.length-11]:spec.rate, dd=spec.rate-prev;
  setText(dir,dd>.00005?'▲':dd<-.00005?'▼':'·');
  const dc='dir '+(dd>.00005?'up':dd<-.00005?'down':'');
  if(dir.__cl!==dc){dir.__cl=dc;dir.className=dc;}
}
function updateNews(){
  const el=$('newsText'), wrap=$('newsTicker');
  if(state.news.length){
    const item=state.news[newsIdx%state.news.length];
    setText(el,t('news.'+item.id));
    wrap.classList.toggle('up',item.up); wrap.classList.toggle('down',!item.up);
  }else{setText(el,t('news.idle'));wrap.classList.remove('up','down');}
}

/* ============================== FULLSCREEN ============================== */
const isRealFs=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function syncFs(){
  const on=isRealFs();
  document.body.classList.toggle('fs-on',on);
  const b=$('fsBtn');
  b.title=on?t('fsOut'):t('fsIn');
  b.setAttribute('aria-pressed',on?'true':'false');
  setText($('sysFs'),on?t('sys.fsExit'):t('sys.fs'));
  syncLayout();
}
async function requestFs(quiet){
  const el=document.documentElement, req=el.requestFullscreen||el.webkitRequestFullscreen;
  if(!req){if(!quiet)toast(t('toast.fsFail'),'info',3600);return;}
  try{
    await req.call(el,{navigationUI:'hide'});
    if(screen.orientation&&screen.orientation.lock&&coarseMQ.matches){
      try{await screen.orientation.lock('landscape');}catch(e){}
    }
  }catch(e){if(!quiet)toast(t('toast.fsFail'),'info',3600);}
  syncFs();
}
async function toggleFs(){
  AudioFX.ensure();
  if(isRealFs()){
    try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}
    const ex=document.exitFullscreen||document.webkitExitFullscreen;
    try{if(ex)await ex.call(document);}catch(e){}
    syncFs(); return;
  }
  await requestFs(false);
}

/* ============================== SAVE ============================== */
function save(){
  clearTimeout(saveTimer);
  const now=Date.now(); state.savedAt=now;
  if(!storageOK)return;
  try{
    localStorage.setItem(SAVE_KEY,JSON.stringify({v:SAVE_V,active:state.mode,lang:state.lang,
      muted:state.muted,savedAt:now,shop:modes.shop,lab:modes.lab}));
  }catch(e){storageOK=false;toast(t('toast.noSave'),'warn',6000);return;}
  const si=$('saveInd');
  si.classList.add('flash');
  clearTimeout(save._t); save._t=setTimeout(()=>si.classList.remove('flash'),900);
}
function migrate6(s){
  const up=s.up||{}; let refund=0;
  const sum=(base,k,l)=>{let x=0;for(let i=0;i<(l||0);i++)x+=Math.round(base*Math.pow(k,i));return x;};
  refund+=sum(50,1.55,up.freq)+sum(60,1.7,up.volt)+sum(80,1.9,up.dCore)+sum(70,1.9,up.dVram);
  const cp=[35,140,550,2200]; for(let i=0;i<(up.cool||0);i++)refund+=cp[i];
  s.node=clamp(up.proc||0,0,3);
  s.balance=(+s.balance||0)+refund;
  migratedRefund=refund; delete s.up;
  return s;
}
function sanitizeState(s,d){
  if(!s||typeof s!=='object')s={};
  const st={...d,...s,stats:{...d.stats,...(s.stats||{})},view:{...d.view,...(s.view||{})},goals:{...(s.goals||{})}};
  st.mode=d.mode;
  if(st.mode==='lab')st.size=SIZES[s.size]?s.size:'m';
  const dim=st.mode==='lab'?SIZES[st.size]:{w:16,h:10};
  const valid=b=>b&&BLOCK_TYPES[b.t]&&Number.isInteger(b.x)&&Number.isInteger(b.y)&&
    b.x>=0&&b.y>=0&&b.x+BLOCK_TYPES[b.t].w<=dim.w&&b.y+BLOCK_TYPES[b.t].h<=dim.h;
  const kept=[];
  for(const b of (Array.isArray(s.blocks)?s.blocks:[]))
    if(valid(b)&&!kept.some(k=>overlaps(k,b)))kept.push({id:+b.id||0,t:b.t,x:b.x,y:b.y});
  st.blocks=kept;
  st.nextId=kept.reduce((m,b)=>Math.max(m,b.id+1),1);
  st.balance=Math.max(0,+st.balance||0);
  st.temp=clamp(+st.temp||25,25,99);
  st.freq=+st.freq||500; st.volt=+st.volt||1;
  st.node=clamp(Math.round(+st.node||0),0,3);
  st.quality=clamp(+st.quality||1,.85,1.15);
  st.reno=Math.max(0,Math.round(+st.reno||0));
  st.benchBest=Math.max(0,Math.round(+st.benchBest||0));
  for(const k of ['mined','burns','repairs','placed','time','errors','bench'])
    st.stats[k]=Math.max(0,+st.stats[k]||0);
  st.view.speed=clamp(+st.view.speed||1,.2,3);
  st.event=null; st.news=[]; st.marks=[]; st.nextEvent=35+Math.random()*40;
  if(!['die','chip','test','chart'].includes(st.tab))st.tab='chip';
  if(st.burned||!st.power||st.load==='test')st.load='none';
  if(!['none','mine','test'].includes(st.load))st.load='none';
  if(st.repair&&Array.isArray(st.repair.blocks)&&st.repair.cost>=0){
    st.repair.blocks=st.repair.blocks.filter(valid);
    st.repair.quality=clamp(+st.repair.quality||1,.85,1.15);
  }else st.repair=null;
  delete st.up; delete st.v; delete st.wins; delete st.focus; delete st.dock; delete st.tut; delete st.ach;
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
    if(p.v>=8&&p.v<=SAVE_V){
      shopRaw=p.shop; labRaw=p.lab; active=p.active==='lab'?'lab':'shop';
      lang=p.lang; muted=!!p.muted; bootSavedAt=+p.savedAt||Date.now();
    }else if(p.v===6||p.v===7){
      if(p.v===6)p=migrate6(p);
      shopRaw=p; lang=p.lang; muted=!!p.muted; bootSavedAt=+p.savedAt||Date.now();
    }else throw new Error('bad');
    modes.shop=sanitizeState(shopRaw,defaultShop());
    modes.lab=sanitizeState(labRaw,defaultLab());
    lang=lang==='en'?'en':'ru';
    modes.shop.lang=modes.lab.lang=lang;
    modes.shop.muted=modes.lab.muted=muted;
    state=modes[active];
  }catch(e){
    modes={shop:defaultShop(),lab:defaultLab()}; state=modes.shop;
    fresh=true; bootSavedAt=Date.now(); toast(t('toast.corrupt'),'warn');
  }
}
function offlineGain(seconds){
  if(isLab()||seconds<5)return 0;
  if(!(state.power&&state.load==='mine'&&!state.burned&&spec.cores>0))return 0;
  const dr=state.coolOn?spec.dissRef:0;
  const eq=dr>0?25+50*spec.heat/dr:Infinity;
  if(eq>=95){state.load='none';toast(t('toast.offUnsafe'),'warn',6000);return 0;}
  const tm=Math.min(seconds,8*3600), gained=spec.hash*BASE_RATE*tm;
  if(gained<1)return 0;
  state.balance+=gained; state.stats.mined+=gained;
  return gained;
}
function applyOffline(){
  if(fresh)return;
  const away=(Date.now()-bootSavedAt)/1000;
  if(away<60)return;
  const gained=offlineGain(away);
  if(!gained)return;
  const tm=Math.min(away,8*3600);
  setText($('offAmount'),'+'+fmt(gained)+' ◈');
  $('offText').innerHTML=t('off.text',{time:fmtDur(tm)});
  setText($('offNote'),(away>8*3600?t('off.cap'):'')+t('off.note',{hash:fmt(spec.hash),rate:BASE_RATE}));
  $('offlineModal').classList.remove('hidden');
}

/* ============================== UI ============================== */
const palRefs={};
function buildPalette(){
  const wrap=$('palette'); wrap.textContent='';
  const f=document.createDocumentFragment();
  for(const tt of BLOCK_ORDER){
    const bt=BLOCK_TYPES[tt], bl=BL(tt), el=document.createElement('div');
    el.className='pal-item'; el.dataset.block=tt;
    const sw=document.createElement('div'); sw.className='swatch sw-'+tt;
    sw.style.gridTemplateColumns='repeat('+bt.w+',7px)';
    for(let i=0;i<bt.w*bt.h;i++)sw.appendChild(document.createElement('i'));
    el.appendChild(sw);
    const info=document.createElement('div'); info.className='p-info';
    const nm=document.createElement('span'); nm.className='p-name'; nm.textContent=bl.short;
    const price=document.createElement('span'); price.className='p-price';
    const ps=document.createElement('s'), pb=document.createElement('b');
    price.appendChild(ps); price.appendChild(pb);
    info.appendChild(nm); info.appendChild(price); el.appendChild(info);
    f.appendChild(el); palRefs[tt]={el,pb,ps};
  }
  wrap.appendChild(f);
}
function toast(msg,type,ttl){
  const wrap=$('toasts');
  while(wrap.children.length>=4)wrap.removeChild(wrap.firstChild);
  const el=document.createElement('div');
  el.className='toast '+(type||'info'); el.textContent=msg; wrap.appendChild(el);
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),240);},ttl||4000);
}
const tip=$('tip'); let tipFor=null;
function showTip(el,p){
  if(drag||(erase&&erase.down))return;
  let html='';
  if(el.classList.contains('pal-item')){
    const tt=el.dataset.block, bt=BLOCK_TYPES[tt], bl=BL(tt);
    const priceLine=isLab()?t('lab.free'):t('tip.price',{n:fmtPrice(blockPrice(tt))});
    html='<div class="tip-head"><i style="background:'+bt.color+'"></i><b>'+bl.name+'</b><span>'+bt.w+'×'+bt.h+'</span></div><p>'+bl.info+'</p><div class="tip-foot">'+bl.eff+' · '+priceLine+'<br>'+t('tip.palHint')+'</div>';
  }else if(el.classList.contains('block')){
    const b=state.blocks.find(x=>x.id===+el.dataset.id); if(!b)return;
    const bt=BLOCK_TYPES[b.t], bl=BL(b.t), n=cnt[b.t];
    let links=0; for(const l of adj.links)if(l.a===b.id||l.b===b.id)links++;
    const delLine=isLab()?t('lab.trash'):t('tip.del',{n:Math.floor(blockPrice(b.t)*.5)});
    html='<div class="tip-head"><i style="background:'+bt.color+'"></i><b>'+bl.name+'</b><span>'+bt.w+'×'+bt.h+'</span></div><p>'+bl.info+'</p><div class="tip-foot">'+bl.eff+' · '+t('tip.onDie',{n})+' · '+t('tip.links',{n:links})+'<br>'+delLine+' · '+t('tip.drag')+'</div>';
  }else return;
  tip.innerHTML=html; tip.classList.add('show'); tipFor=el; placeTip(p.x,p.y);
}
function hideTip(){if(tipFor){tip.classList.remove('show');tipFor=null;}}
function placeTip(x,y){
  const w=tip.offsetWidth,h=tip.offsetHeight;
  let L=x+16,T=y+18;
  if(L+w>innerWidth-8)L=x-w-14;
  if(T+h>innerHeight-8)T=y-h-12;
  tip.style.left=Math.max(8,L)+'px'; tip.style.top=Math.max(8,T)+'px';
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
  state.coolOn=!state.coolOn; AudioFX.play('click');
}
function toggleMine(){
  if(state.load==='mine'){state.load='none';AudioFX.play('click');return;}
  if(!state.power){toast(t('toast.powerFirst'),'warn');AudioFX.play('error');pulsePower();return;}
  if(spec.cores===0){toast(t('toast.needCore'),'warn');AudioFX.play('error');return;}
  state.load='mine'; AudioFX.play('click');
}
function toggleTest(){
  if(state.load==='test'){state.load='none';AudioFX.play('click');cubeDirty=true;return;}
  if(!state.power){toast(t('toast.powerFirst'),'warn');AudioFX.play('error');pulsePower();return;}
  if(spec.cores===0){toast(t('toast.needCore'),'warn');AudioFX.play('error');return;}
  state.load='test'; AudioFX.play('test'); cubeDirty=true;
  if(layout!=='desktop'&&!document.body.classList.contains('build'))setTab('test',true);
}
function pulsePower(){
  const sw=$('powerTgl').closest('.chk');
  sw.classList.add('pulse'); setTimeout(()=>sw.classList.remove('pulse'),3000);
}
function openSys(){
  const shop=modes.shop;
  $('sysBody').innerHTML=t('sys.body',{cores:spec.cores,mhz:state.freq,nm:spec.nm,
    blocks:state.blocks.length,coolers:spec.cooler,vrms:spec.vrm,links:adj.links.length,
    qual:Math.round(spec.q*100),mined:fmt(state.stats.mined),burns:state.stats.burns,
    repairs:state.stats.repairs,errors:state.stats.errors,placed:state.stats.placed,
    time:fmtDur(state.stats.time),bench:fmtPrice(state.benchBest),reno:state.reno,
    mult:(1+.25*state.reno).toFixed(2)});
  setText($('sysLang'),t('sys.lang'));
  setText($('sysFs'),isRealFs()?t('sys.fsExit'):t('sys.fs'));
  refreshPrestigeBtn();
  $('sysModal').classList.remove('hidden'); AudioFX.play('click');
}
function refreshPrestigeBtn(){
  const pb=$('prestigeBtn'), shop=modes.shop, can=canPrestige();
  setCls(pb,'locked',!can);
  if(!pb.dataset.armed){
    setText($('prestigeLbl'),can
      ?t('sys.prestige',{mult:(1+.25*(shop.reno+1)).toFixed(2)})
      :t('sys.prestigeNeed',{have:fmt(shop.stats.mined),n:fmt(5000*(shop.reno+1))}));
  }
  pb.title=t('sys.prestigeTitle');
}
const closeSys=()=>$('sysModal').classList.add('hidden');
function applyLang(){
  document.documentElement.lang=state.lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);el.__t=el.textContent;});
  document.querySelectorAll('[data-i18n-title]').forEach(el=>el.title=t(el.dataset.i18nTitle));
  setText($('langBtn'),state.lang.toUpperCase());
  $('chartBox').title=t('chart.title');
  const cb=$('clearBtn'); delete cb.dataset.armed; cb.classList.remove('armed'); setText(cb,t('die.clear'));
  const rb=$('sysReset'); delete rb.dataset.armed; rb.classList.remove('armed'); setText($('sysResetLbl'),t('sys.reset'));
  const pb=$('prestigeBtn'); delete pb.dataset.armed; pb.classList.remove('armed');
  const bb=$('buildBtn'); bb.title=document.body.classList.contains('build')?t('buildOut'):t('buildIn');
  buildPalette(); renderBlocks(); syncFs(); updateBrushHud(); updateUI(); save();
}
function toggleLang(){
  state.lang=state.lang==='ru'?'en':'ru';
  modes.shop.lang=modes.lab.lang=state.lang;
  applyLang(); toast(t('toast.lang'),'info',1800); AudioFX.play('click');
}
function updateUI(){
  const lab=isLab(), build=document.body.classList.contains('build');
  const running=state.power&&!state.burned&&state.load==='test'&&spec.cores>0;
  const mining=state.power&&!state.burned&&state.load==='mine'&&spec.cores>0;
  const zone=state.burned?'dead':zoneOf(state.temp);
  const per=state.lang==='ru'?'с':'s';
  document.body.dataset.zone=zone;
  document.body.dataset.mode=state.mode;
  setCls($('modeShopBtn'),'on',!lab);
  setCls($('modeLabBtn'),'on',lab);
  setText($('hBal'),lab?'∞':fmt(state.balance));
  setText($('hReno'),state.reno>0?'×'+(1+.25*state.reno).toFixed(2):'');
  setCls($('hReno'),'hidden',!(state.reno>0));
  setText($('hHash'),fmt(mining?spec.hash:0));
  setText($('hInc'),(mining?'+'+fmt(spec.income):'0')+'/'+per);
  setText($('hTemp'),state.temp.toFixed(1)+'°');
  setText($('hZone'),t('zone.'+zone));
  const stKey=state.burned?'dead':!state.power?'off':state.load==='mine'?'mine':state.load==='test'?'test':'idle';
  const st=$('hStatus');
  setText(st.querySelector('span'),t('status.'+stKey));
  const sc='status st-'+stKey;
  if(st.__cl!==sc){st.__cl=sc;st.className=sc;}
  setText($('tempBig'),state.temp.toFixed(1));
  setText($('tempZoneLabel'),t('zone.'+zone));
  const needle=clamp((state.temp-25)/75*100,0,100)+'%';
  $('tempNeedle').style.left=needle;
  const loadOn=state.power&&!state.burned&&state.load!=='none';
  setText($('heatVal'),loadOn?('+'+spec.heat.toFixed(1)+' '+U('cs')):'—');
  setText($('dissVal'),coolActive()?('−'+spec.dissNow.toFixed(1)+' '+U('cs')):'0');
  const sv=$('stabVal'), stabKey=spec.over<=0?'stable':spec.over<.1?'marginal':'unstable';
  setText(sv,t('chip.'+stabKey));
  const svc=spec.over<=0?'ok':spec.over<.1?'warn':'bad';
  if(sv.__cl!==svc){sv.__cl=svc;sv.className=svc;}
  sv.title=spec.stableFreq+' '+U('mhz');
  $('powerTgl').checked=state.power;
  $('coolTgl').checked=state.coolOn&&spec.cooler>0;
  $('coolTgl').disabled=spec.cooler===0;
  setText($('coolState'),spec.cooler===0?t('chip.coolNone'):state.coolOn?t('chip.coolOn'):t('chip.coolOff'));
  const mb=$('mineBtn'), tb=$('testBtn');
  setCls(mb,'on',state.load==='mine'); setCls(tb,'on',state.load==='test');
  setCls(mb,'locked',!state.power||spec.cores===0);
  setCls(tb,'locked',!state.power||spec.cores===0);
  setText(mb,state.load==='mine'?'+'+fmt(spec.income)+'/'+per:t('chip.mine'));
  setText(tb,state.load==='test'?t('chip.testRun'):t('chip.test'));
  setCls($('qPower'),'on',state.power);
  setCls($('qCool'),'on',state.coolOn&&spec.cooler>0);
  setCls($('qCool'),'off',spec.cooler===0);
  setCls($('qMine'),'on',state.load==='mine');
  setCls($('qTest'),'on',state.load==='test');
  if(build){
    setCls($('bPower'),'on',state.power);
    setCls($('bCool'),'on',state.coolOn&&spec.cooler>0);
    setCls($('bCool'),'off',spec.cooler===0);
    setCls($('bMine'),'on',state.load==='mine');
    setCls($('bTest'),'on',state.load==='test');
    setText($('bTemp'),state.temp.toFixed(1)+'°');
    setText($('bZone'),t('zone.'+zone));
    $('bNeedle').style.left=needle;
    setText($('bHash'),fmt(mining?spec.hash:0));
    const bf=$('bFreq'), bv=$('bVolt');
    bf.max=spec.maxFreq; bv.max=spec.vMax;
    if(document.activeElement!==bf)bf.value=state.freq;
    if(document.activeElement!==bv)bv.value=state.volt;
    setText($('bFreqVal'),state.freq+' '+U('mhz'));
    setText($('bVoltVal'),state.volt.toFixed(2)+' '+U('v'));
    bf.style.setProperty('--trk',freqTrack());
    bv.style.setProperty('--trk',voltTrack());
  }
  const loc=state.lang==='ru'?'ru-RU':'en-US', now=new Date();
  setText($('trayClock'),now.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit'}));
  const fs=$('freqSlider'), vs=$('voltSlider');
  fs.max=spec.maxFreq; vs.max=spec.vMax;
  if(document.activeElement!==fs)fs.value=state.freq;
  if(document.activeElement!==vs)vs.value=state.volt;
  setText($('freqVal'),state.freq+' '+U('mhz'));
  setText($('freqBase'),t('chip.base')+' '+spec.baseFreq+(spec.pll?' ('+t('chip.pll',{n:spec.pll*25})+')':''));
  setText($('freqMaxL'),t('chip.max')+' '+spec.maxFreq+' '+t('chip.at')+' '+state.volt.toFixed(2)+U('v'));
  setText($('voltVal'),state.volt.toFixed(2)+' '+U('v'));
  setText($('voltMaxL'),t('chip.limit')+' '+spec.vMax.toFixed(2)+' '+U('v'));
  const trk=freqTrack(); if(fs.__bg!==trk){fs.__bg=trk;fs.style.setProperty('--trk',trk);}
  const vbg=voltTrack(); if(vs.__bg!==vbg){vs.__bg=vbg;vs.style.setProperty('--trk',vbg);}
  setText($('sCores'),String(spec.cores));
  setText($('sFreq'),state.freq+'→'+Math.round(spec.effFreq)+(spec.k<1?'×'+spec.k:''));
  setText($('sVolt'),state.volt.toFixed(2));
  setText($('sProc'),String(spec.nm));
  setText($('sVram'),spec.vramEff+'/'+spec.vramRaw);
  setText($('sCache'),String(spec.cache));
  setText($('sBw'),String(spec.bw));
  setText($('sBoost'),'+'+Math.round((spec.hashMul/spec.renoMul-1)*100)+'/'+Math.round((spec.fpsMul-1)*100));
  setText($('sSyn'),'+'+spec.synPct+'%');
  setText($('sSpread'),spec.spreadPct>0?'−'+spec.spreadPct:'0');
  setText($('sCool'),spec.cooler?spec.cooler+'×'+K_COOL:'—');
  setText($('sTdp'),fmtPrice(spec.tdp));
  setText($('sHash'),fmt(spec.hash));
  setText($('sFps'),spec.fps.toFixed(1));
  setText($('sRate'),spec.rate.toFixed(4));
  setText($('sQual'),Math.round(spec.q*100)+'%');
  setText($('dieNm'),spec.nm+' '+U('nm')+(lab?' · '+GRID_W+'×'+GRID_H:''));
  setText($('dieQuality'),'QS '+Math.round(spec.q*100)+'%');
  $('dieQuality').title=qualBin(spec.q);
  document.querySelectorAll('.lab-chip[data-size]').forEach(b=>b.classList.toggle('on',lab&&b.dataset.size===state.size));
  document.querySelectorAll('.lab-chip[data-node]').forEach(b=>{
    const i=+b.dataset.node;
    b.classList.toggle('on',lab&&i===state.node);
    if(!b.closest('#bLab'))setText(b,PROCS[i].nm+' '+U('nm'));
  });
  dieEl.dataset.load=state.power&&!state.burned?state.load:'none';
  dieEl.dataset.cool=coolActive()?'1':'0';
  const fanDur=(coolActive()?clamp(2.2-(state.temp-25)/60,.5,2.2):1.4).toFixed(2)+'s';
  if(dieEl.__fan!==fanDur){dieEl.__fan=fanDur;dieEl.style.setProperty('--fan',fanDur);}
  $('heatGlow').style.opacity=state.burned?0:clamp((state.temp-60)/40,0,1)*.6;
  updateChartHead(); updateChartInfo(); updateNews(); updateGoal(); updateBrushHud();
  for(const tt in palRefs){
    const r=palRefs[tt], p=blockPrice(tt), base=BLOCK_TYPES[tt].price;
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
  const warn=$('crystalWarn'); let wt='';
  if(!state.burned){
    if(spec.vramRaw>0&&spec.mc===0)wt=t('warn.vram');
    else if(spec.cores===0)wt=t('warn.cores');
    else if(zone==='crit')wt=t('warn.crit');
    else if(zone==='hot')wt=t('warn.hot');
    else if(spec.over>.15&&loadOn)wt=t('warn.unstable');
  }
  setText(warn,wt); setCls(warn,'hidden',!wt);
  const fb=$('fpsBox'), fv=running?Math.round(spec.fps):0;
  setText($('fpsBig'),running?String(fv):'—');
  const fc='fps '+(fv<15?'fps-red':fv<=30?'fps-yellow':'fps-green');
  if(fb.__cl!==fc){fb.__cl=fc;fb.className=fc;}
  setText($('fpsFrame'),running&&spec.fps>.05?t('test.frame',{ms:(1000/spec.fps).toFixed(1)}):t('test.frameNone'));
  setText($('fpsFormula'),t('test.formula',{c:spec.cores,f:Math.round(spec.effFreq),v:spec.vramEff,
    k:spec.cache,K:K_FPS,m:spec.fpsMul.toFixed(2),r:spec.fps.toFixed(1)})+(spec.k<1?t('test.throttled',{k:spec.k}):''));
  setText($('benchBestLbl'),state.benchBest>0?t('test.best',{n:fmtPrice(state.benchBest)}):'');
  const bb2=$('benchBtn');
  setText(bb2,bench.active?t('test.benchRun'):t('test.bench'));
  setCls(bb2,'locked',bench.active||state.burned);
  setCls($('benchProg'),'hidden',!bench.active);
  if(bench.active){
    $('benchFill').style.width=clamp(bench.t/bench.dur*100,0,100)+'%';
    setText($('benchTime'),(bench.dur-bench.t).toFixed(1)+'s');
  }
  const ov=$('cubeOverlay'), ca=$('cubeAction');
  let msg='',btn='',mode='';
  if(state.burned){
    msg=t('test.ovBurn');
    if(state.repair&&state.balance>=state.repair.cost){
      btn=lab?t('lab.repairFree'):t('test.actRepair',{n:fmtPrice(state.repair.cost)}); mode='repair';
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
  mu.setAttribute('aria-pressed',state.muted?'true':'false');
  if(!$('sysModal').classList.contains('hidden'))refreshPrestigeBtn();
  AudioFX.ambience();
}
function freqTrack(){
  const span=Math.max(1,spec.maxFreq-FREQ_MIN);
  const pS=clamp((spec.stableFreq-FREQ_MIN)/span*100,0,100);
  const pV=clamp((state.freq-FREQ_MIN)/span*100,0,100);
  const a=Math.min(pV,pS);
  return 'linear-gradient(90deg,#41533a 0 '+a+'%,#7d3a30 '+a+'% '+pV+'%,#2c3238 '+pV+'% 100%)';
}
function voltTrack(){
  const p=clamp((state.volt-.85)/Math.max(.01,spec.vMax-.85)*100,0,100);
  return 'linear-gradient(90deg,#41533a 0 '+p+'%,#2c3238 '+p+'% 100%)';
}

/* ============================== INPUT ============================== */
function bindUI(){
  $('modeShopBtn').addEventListener('click',()=>switchMode('shop'));
  $('modeLabBtn').addEventListener('click',()=>switchMode('lab'));
  document.querySelectorAll('.lab-chip[data-size]').forEach(b=>b.addEventListener('click',()=>setLabSize(b.dataset.size)));
  document.querySelectorAll('.lab-chip[data-node]').forEach(b=>b.addEventListener('click',()=>setLabNode(+b.dataset.node)));
  $('buildBtn').addEventListener('click',toggleBuild);
  $('bExit').addEventListener('click',toggleBuild);
  $('bPower').addEventListener('click',()=>{tryPower(!state.power);updateUI();});
  $('bCool').addEventListener('click',()=>{toggleCool();updateUI();});
  $('bMine').addEventListener('click',()=>{toggleMine();updateUI();});
  $('bTest').addEventListener('click',()=>{toggleTest();updateUI();});
  $('bFreq').addEventListener('input',e=>{state.freq=+e.target.value;computeSpec();updateUI();saveSoon();});
  $('bVolt').addEventListener('input',e=>{state.volt=+e.target.value;computeSpec();updateUI();saveSoon();});
  $('powerTgl').addEventListener('change',e=>{if(!tryPower(e.target.checked))e.target.checked=state.power;updateUI();});
  $('coolTgl').addEventListener('change',e=>{
    if(spec.cooler===0){e.target.checked=false;toast(t('toast.coolFirst'),'warn');return;}
    state.coolOn=e.target.checked; AudioFX.play('click'); updateUI();
  });
  $('mineBtn').addEventListener('click',()=>{toggleMine();updateUI();});
  $('testBtn').addEventListener('click',()=>{toggleTest();updateUI();});
  $('repairBtn').addEventListener('click',repairChip);
  $('freqSlider').addEventListener('input',e=>{state.freq=+e.target.value;computeSpec();updateUI();saveSoon();});
  $('voltSlider').addEventListener('input',e=>{state.volt=+e.target.value;computeSpec();updateUI();saveSoon();});
  $('demolishBtn').addEventListener('click',()=>{demolish=!demolish;cancelDrag();finishErase();AudioFX.play('click');updateUI();});
  const cb=$('clearBtn');
  cb.addEventListener('click',()=>{
    if(!state.blocks.length)return;
    const refund=Math.floor(state.blocks.reduce((s,b)=>s+blockPrice(b.t)*.5,0));
    if(!cb.dataset.armed){
      cb.dataset.armed='1';
      cb.textContent=isLab()?t('lab.clearArm'):t('die.clearArm',{n:fmtPrice(refund)});
      cb.classList.add('armed');
      clearTimeout(cb._t);
      cb._t=setTimeout(()=>{delete cb.dataset.armed;cb.textContent=t('die.clear');cb.classList.remove('armed');},3000);
      return;
    }
    clearTimeout(cb._t); delete cb.dataset.armed;
    cb.textContent=t('die.clear'); cb.classList.remove('armed');
    cancelDrag(); finishErase();
    state.blocks=[]; state.balance+=refund; rollQuality();
    renderBlocks(); computeSpec(); autoStop(); AudioFX.play('remove');
    toast(isLab()?t('lab.cleared'):t('toast.cleared',{n:fmtPrice(refund)}),'info');
    save(); updateUI();
  });
  $('stopTestBtn').addEventListener('click',()=>{
    if(state.load==='test'){state.load='none';cubeDirty=true;AudioFX.play('click');updateUI();}
  });
  $('cubeAction').addEventListener('click',e=>{
    const m=e.currentTarget.dataset.mode;
    if(m==='start')toggleTest();
    else if(m==='power'){
      if(tryPower(true)){state.load='test';AudioFX.play('test');cubeDirty=true;
        if(layout!=='desktop'&&!document.body.classList.contains('build'))setTab('test',true);}
    }
    else if(m==='repair')repairChip();
    else if(m==='core'){if(layout==='phone')setTab('die',true);armBlock('core');}
    else if(m==='vram'){if(layout==='phone')setTab('die',true);armBlock('vram');}
    updateUI();
  });
  $('vFaces').addEventListener('change',e=>{state.view.faces=e.target.checked;cubeDirty=true;saveSoon();});
  $('vTrails').addEventListener('change',e=>{state.view.trails=e.target.checked;cubeDirty=true;saveSoon();});
  $('vSpeed').addEventListener('input',e=>{state.view.speed=+e.target.value;setText($('vSpeedVal'),'×'+state.view.speed.toFixed(1));saveSoon();});
  $('benchBtn').addEventListener('click',startBench);
  $('shotBtn').addEventListener('click',()=>{
    try{
      if(!cubeCtx||cubeDirty){sizeCube();drawCube(!(state.load==='test'&&state.power));}
      const a=document.createElement('a');
      a.download='chip-tycoon-test.png'; a.href=cubeCv.toDataURL('image/png'); a.click();
      toast(t('toast.shot'),'success',2000); AudioFX.play('click');
    }catch(err){toast(t('toast.shotFail'),'warn');}
  });
  $('muteBtn').addEventListener('click',()=>{
    state.muted=!state.muted;
    modes.shop.muted=modes.lab.muted=state.muted;
    AudioFX.ensure(); AudioFX.setMuted(state.muted);
    toast(state.muted?t('toast.soundOff'):t('toast.soundOn'),'info',1500);
    save(); updateUI();
  });
  $('fsBtn').addEventListener('click',toggleFs);
  $('sysFs').addEventListener('click',()=>{toggleFs();closeSys();});
  $('sysLang').addEventListener('click',()=>{toggleLang();closeSys();});
  $('langBtn').addEventListener('click',toggleLang);
  $('sysBtn').addEventListener('click',openSys);
  $('sysOk').addEventListener('click',closeSys);
  $('sysX').addEventListener('click',closeSys);
  $('sysModal').addEventListener('click',e=>{if(e.target===$('sysModal'))closeSys();});
  document.addEventListener('fullscreenchange',syncFs);
  document.addEventListener('webkitfullscreenchange',syncFs);
  document.querySelectorAll('#tabs .tab-btn').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
  const pb=$('prestigeBtn');
  pb.addEventListener('click',()=>{
    if(!canPrestige()){
      toast(t('sys.prestigeNeed',{have:fmt(modes.shop.stats.mined),n:fmt(renoCost())}),'info',2600);return;
    }
    if(!pb.dataset.armed){
      pb.dataset.armed='1'; setText($('prestigeLbl'),t('sys.prestigeArm')); pb.classList.add('armed');
      clearTimeout(pb._t);
      pb._t=setTimeout(()=>{delete pb.dataset.armed;pb.classList.remove('armed');refreshPrestigeBtn();},3500);
      return;
    }
    clearTimeout(pb._t); delete pb.dataset.armed; pb.classList.remove('armed');
    doPrestige();
  });
  const rb=$('sysReset');
  rb.addEventListener('click',()=>{
    if(!rb.dataset.armed){
      rb.dataset.armed='1'; setText($('sysResetLbl'),t('sys.resetArm')); rb.classList.add('armed');
      clearTimeout(rb._t);
      rb._t=setTimeout(()=>{delete rb.dataset.armed;setText($('sysResetLbl'),t('sys.reset'));rb.classList.remove('armed');},3500);
      return;
    }
    clearTimeout(rb._t); delete rb.dataset.armed;
    setText($('sysResetLbl'),t('sys.reset')); rb.classList.remove('armed');
    try{localStorage.removeItem(SAVE_KEY);}catch(e){}
    const lang=state.lang,muted=state.muted;
    modes={shop:defaultShop(),lab:defaultLab()};
    modes.shop.lang=modes.lab.lang=lang;
    modes.shop.muted=modes.lab.muted=muted;
    state=modes.shop; fresh=true; prevZoneIdx=0; demolish=false; migratedRefund=0; bench.active=false;
    rollQuality(); fx.clear(); cancelDrag(); finishErase(); hideTip(); closeSys();
    lastTick=performance.now();
    applyGridDims(); buildGrid(); renderBlocks(); seedRates(); computeSpec();
    document.body.dataset.mode='shop';
    applyLang(); applyBuild(false,true); setTab('chip',true); fitAll();
    toast(t('toast.reset'),'info'); save();
  });
  $('qPower').addEventListener('click',()=>{tryPower(!state.power);updateUI();});
  $('qCool').addEventListener('click',()=>{toggleCool();updateUI();});
  $('qMine').addEventListener('click',()=>{toggleMine();updateUI();});
  $('qTest').addEventListener('click',()=>{toggleTest();updateUI();});
  const closeOff=()=>{$('offlineModal').classList.add('hidden');AudioFX.play('buy');};
  $('offClose').addEventListener('click',closeOff);
  $('offX').addEventListener('click',closeOff);
  $('offlineModal').addEventListener('click',e=>{if(e.target===$('offlineModal'))closeOff();});
  const closeBench=()=>{$('benchModal').classList.add('hidden');AudioFX.play('click');};
  $('benchOk').addEventListener('click',closeBench);
  $('benchX').addEventListener('click',closeBench);
  $('benchModal').addEventListener('click',e=>{if(e.target===$('benchModal'))closeBench();});

  const chartMove=e=>{
    if(!chartGeom)return;
    const r=chartBox.getBoundingClientRect();
    const i=Math.floor((e.clientX-r.left)/chartGeom.step);
    const next=(i>=0&&i<chartGeom.n)?i:-1;
    if(next!==chartHover){chartHover=next;drawChart();updateChartInfo();}
  };
  chartBox.addEventListener('pointermove',chartMove,{passive:true});
  chartBox.addEventListener('pointerdown',chartMove,{passive:true});
  chartBox.addEventListener('pointerleave',()=>{if(chartHover!==-1){chartHover=-1;drawChart();updateChartInfo();}},{passive:true});

  document.addEventListener('pointerover',e=>{
    if(e.pointerType==='touch'){hideTip();return;}
    const m=e.target.closest('.pal-item,.block');
    if(m){const p={x:e.clientX,y:e.clientY};if(m!==tipFor)showTip(m,p);else placeTip(p.x,p.y);}
    else if(tipFor&&!(e.relatedTarget&&tipFor.contains(e.relatedTarget)))hideTip();
  },{passive:true});
  document.addEventListener('pointerout',e=>{
    if(tipFor&&(!e.relatedTarget||!tipFor.contains(e.relatedTarget)))hideTip();
  },{passive:true});

  document.addEventListener('pointerdown',e=>{
    AudioFX.ensure(); hideTip();
    if(e.button===2){cancelDrag();finishErase();return;}
    if(e.button!==0)return;
    if(e.target.closest('button,input,label'))return;
    const p={x:e.clientX,y:e.clientY};
    if(drag&&drag.armed){
      const pal=e.target.closest('.pal-item');
      if(pal){
        if(pal.dataset.block===drag.t){cancelDrag();e.preventDefault();return;}
        startDrag(pal.dataset.block,null,p); e.preventDefault(); return;
      }
      moveGhost(p.x,p.y);
      if(drag.over){
        drag.down=true; drag.holdAt=performance.now(); drag.key=drag.ax+','+drag.ay;
        if(canPlace(drag.t,drag.ax,drag.ay)&&state.balance>=blockPrice(drag.t)){
          const price=blockPrice(drag.t);
          if(placeBlock(drag.t,drag.ax,drag.ay)){drag.cells=new Set([drag.key]);drag.count=1;drag.spent=price;}
          moveGhost(p.x,p.y); updateUI();
        }else{
          toast(canPlace(drag.t,drag.ax,drag.ay)?t('toast.noMoney'):t('toast.occupied'),'warn',1700);
          AudioFX.play('error');
        }
        e.preventDefault(); return;
      }
      cancelDrag(); return;
    }
    const pal=e.target.closest('.pal-item');
    if(pal){startDrag(pal.dataset.block,null,p);e.preventDefault();return;}
    const bl=e.target.closest('.block');
    if(bl){
      const id=+bl.dataset.id;
      if(demolish){
        startErase();
        const refund=removeBlock(id,true);
        erase.count++; erase.refund+=refund;
        updateBrushHud(); updateUI(); e.preventDefault(); return;
      }
      const b=state.blocks.find(x=>x.id===id);
      if(b){startDrag(b.t,id,p);e.preventDefault();}
      return;
    }
    if(demolish&&cellAt(p.x,p.y)){startErase();e.preventDefault();}
  },{passive:false});

  document.addEventListener('pointermove',e=>{
    const p={x:e.clientX,y:e.clientY};
    if(tipFor&&!drag)placeTip(p.x,p.y);
    if(erase&&erase.down&&!drag){eraseAt(p);return;}
    if(!drag)return;
    if(Math.abs(p.x-drag.downX)+Math.abs(p.y-drag.downY)>6)drag.moved=true;
    pendingPoint=p;
  },{passive:true});

  document.addEventListener('pointerup',e=>{
    if(erase&&erase.down)finishErase();
    if(!drag)return;
    const p={x:e.clientX,y:e.clientY};
    if(pendingPoint){moveGhost(pendingPoint.x,pendingPoint.y);pendingPoint=null;}
    if(drag.armed){
      drag.down=false; drag.holdAt=0;
      if(drag.paint){strokeSummary();resetStroke();}
      updateBrushHud(); updateUI(); return;
    }
    moveGhost(p.x,p.y); tryDrop(); updateUI();
  },{passive:true});
  document.addEventListener('pointercancel',()=>{pendingPoint=null;finishErase();cancelDrag();},{passive:true});
  document.addEventListener('contextmenu',e=>{
    const bl=e.target.closest('.block');
    if(bl){e.preventDefault();hideTip();cancelDrag();finishErase();removeBlock(+bl.dataset.id);updateUI();return;}
    if(e.target.closest('#die')||e.target.closest('.pal-item')){e.preventDefault();cancelDrag();}
  });

  document.addEventListener('keydown',e=>{
    if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
    AudioFX.ensure();
    switch(e.code){
      case 'KeyP':if(tryPower(!state.power))updateUI();break;
      case 'KeyM':toggleMine();updateUI();break;
      case 'KeyT':toggleTest();updateUI();break;
      case 'KeyO':toggleCool();updateUI();break;
      case 'KeyD':demolish=!demolish;cancelDrag();finishErase();updateUI();break;
      case 'KeyB':toggleBuild();break;
      case 'KeyF':toggleFs();break;
      case 'KeyL':toggleLang();break;
      case 'Digit1':setTab(layout==='phone'?'die':'chip');break;
      case 'Digit2':setTab('chip');break;
      case 'Digit3':setTab('test');break;
      case 'Digit4':setTab('chart');break;
      case 'Escape':
        cancelDrag(); finishErase(); hideTip(); closeSys();
        $('benchModal').classList.add('hidden');
        $('offlineModal').classList.add('hidden');
        if(demolish){demolish=false;updateUI();}
        if(document.body.classList.contains('build'))applyBuild(false);
        break;
    }
  });

  let resizeRaf=0;
  const onResize=()=>{
    if(resizeRaf)return;
    resizeRaf=requestAnimationFrame(()=>{resizeRaf=0;syncLayout();hideTip();});
  };
  window.addEventListener('resize',onResize,{passive:true});
  window.addEventListener('orientationchange',()=>setTimeout(onResize,150),{passive:true});
  if(window.visualViewport)visualViewport.addEventListener('resize',onResize,{passive:true});
  if(window.ResizeObserver){
    const ro=new ResizeObserver(entries=>{
      for(const x of entries){
        if(x.target===dieBox)fitDie();
        else if(x.target===cubeBox)fitCube();
        else if(x.target===chartBox)fitChart();
      }
    });
    ro.observe(dieBox); ro.observe(cubeBox); ro.observe(chartBox);
  }
  window.addEventListener('blur',()=>{
    finishErase();
    if(drag&&!drag.armed)cancelDrag();
    else if(drag){drag.down=false;resetStroke();}
  });
  window.addEventListener('beforeunload',save);
  window.addEventListener('pagehide',save);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      finishErase();
      if(drag){drag.down=false;if(drag.paint){strokeSummary();resetStroke();}}
      save(); hiddenAt=Date.now(); stopLoops();
      if(AudioFX.ctx&&AudioFX.ctx.state==='running')AudioFX.ctx.suspend();
    }else{
      const away=hiddenAt?(Date.now()-hiddenAt)/1000:0;
      hiddenAt=0;
      if(away>5){const g=offlineGain(away);if(g>1)toast('+'+fmt(g)+' ◈','success',2600);}
      lastTick=performance.now(); lastFrame=lastTick;
      startLoops();
      if(AudioFX.ctx&&!state.muted)AudioFX.ctx.resume();
      invalidateRects(); fitAll(); updateUI();
    }
  });
}

/* ============================== LOOPS ============================== */
let lastFrame=performance.now(), sampleAcc=0, uiAcc=0;
function tick(){
  const now=performance.now();
  let dt=(now-lastTick)/1000; lastTick=now;
  dt=clamp(dt,0,5);
  computeSpec(); autoStop(); economyTick(dt);
  thermalTick(dt); stabilityTick(dt); benchTick(dt);
  computeSpec(); zoneWarnings(); goalsCheck(); watchdog();
  state.stats.time+=dt;
  if(state.load==='mine'&&Math.random()<dt*.4)AudioFX.play('relay');
  if(!lowPower&&state.power&&!state.burned&&state.load==='mine'&&spec.cores>0&&Math.random()<dt*.8){
    const cores=state.blocks.filter(b=>b.t==='core');
    if(cores.length){
      const b=cores[Math.floor(Math.random()*cores.length)], r=dieRect(), bt=BLOCK_TYPES[b.t];
      if(r.width>0)fx.sparkAt(r.left+(b.x+bt.w/2)*r.width/GRID_W,r.top+(b.y+bt.h/2)*r.height/GRID_H,'#d9a441',2);
    }
  }
  sampleAcc+=dt;
  if(sampleAcc>=1){sampleAcc=0;pushRate(spec.rate);drawChart();}
  newsTimer+=dt;
  if(newsTimer>=7){newsTimer=0;newsIdx++;}
  uiAcc+=dt;
  if(uiAcc>=.25){uiAcc=0;updateUI();}
}
function frame(now){
  rafId=requestAnimationFrame(frame);
  let dt=(now-lastFrame)/1000; lastFrame=now;
  if(dt>.25)dt=.25;
  if(pendingPoint&&drag){const p=pendingPoint;pendingPoint=null;moveGhost(p.x,p.y);}
  brushFrame(now);
  fx.step(dt);
  cubeGlitch=Math.max(0,cubeGlitch-dt);
  const cubeVisible=layout==='desktop'||document.body.dataset.tab==='test';
  const running2=state.power&&!state.burned&&state.load==='test'&&spec.cores>0&&spec.fps>.05;
  if(cubeVisible&&sizeCube()){
    if(running2){
      const interval=1/spec.fps;
      cubeAcc=Math.min(cubeAcc+dt,interval*2);
      if(cubeAcc>=interval){
        cubeAcc-=interval;
        rotX+=interval*.9*state.view.speed;
        rotY+=interval*1.35*state.view.speed;
        drawCube(false); fpsCount++; cubeDirty=false;
      }
      prevRunning=true;
    }else{
      if(prevRunning||cubeDirty){drawCube(true);cubeDirty=false;}
      prevRunning=false; cubeAcc=0;
    }
    if(cubeGlitch>0&&running2)cubeDirty=true;
  }
  fpsTimer+=dt;
  if(fpsTimer>=1){setText($('fpsReal'),t('test.actual',{n:fpsCount}));fpsCount=0;fpsTimer=0;}
}
function startLoops(){
  if(running)return;
  running=true;
  lastTick=performance.now(); lastFrame=lastTick;
  simTimer=setInterval(tick,100);
  rafId=requestAnimationFrame(frame);
}
function stopLoops(){
  running=false;
  clearInterval(simTimer); simTimer=null;
  cancelAnimationFrame(rafId); rafId=0;
}

/* ============================== BOOT ============================== */
function boot(){
  loadSave();
  if(fresh)rollQuality();
  applyGridDims(); buildGrid(); renderBlocks(); computeSpec(); seedRates();
  buildPalette(); bindUI();
  document.body.dataset.mode=state.mode;
  syncLayout();
  applyLang();
  applyBuild(!!state.view.build,true);
  setTab(state.tab,true);
  applyOffline();
  prevZoneIdx=ZONE_IDX[state.burned?'dead':zoneOf(state.temp)];
  syncFs(); fitAll(); updateUI();
  startLoops();
  setInterval(()=>{if(!document.hidden)save();},8000);
  if(migratedRefund>0)toast(t('toast.migrate',{n:fmtPrice(migratedRefund)}),'info',7000);
  if(fresh)toast(t('toast.welcome'),'info',8000);
}
boot();