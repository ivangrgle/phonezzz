(function() {
  const PROMOCODES = {
    "#12DECEMBER": { money: 2500000, desc: "+2 500 000 ₽ на старт!" },
    "#HAPPY2027": { money: 20270000, phone: "iphoned27", desc: "+20 270 000 ₽ и эксклюзивный iPhone Duo 2027!" }
  };

  const NEW_DESIGNS = {
    iqooz9x: ["#10b981", "#047857", "#a7f3d0", "sq"],
    xiaomi13: ["#34d399", "#059669", "#ffffff", "leica"],
    motoedge70: ["#f97316", "#c2410c", "#fed7aa", "pill"],
    iphoned27: ["#e2e8f0", "#64748b", "#38bdf8", "duo"],
    realmenarzo70: ["#3b82f6", "#1d4ed8", "#93c5fd", "ring"],
    galaxya76: ["#a855f7", "#6b21a8", "#e9d5ff", "vert"],
    pocom7pro: ["#eab308", "#a16207", "#fef08a", "visor"],
    redminote14pro: ["#06b6d4", "#0e7490", "#cffafe", "sq"],
    honor200pro: ["#ec4899", "#9d174d", "#fbcfe8", "oval"],
    opporeno13: ["#8b5cf6", "#4c1d95", "#ddd6fe", "vert"],
    vivov40pro: ["#14b8a6", "#115e59", "#99f6e4", "pill"],
    oneplusace5: ["#ef4444", "#991b1b", "#fecaca", "ring"],
    nothing2aplus: ["#f8fafc", "#94a3b8", "#ef4444", "glyph"],
    cmfphone2: ["#fb923c", "#ea580c", "#1e293b", "dial"],
    pixel9a: ["#6366f1", "#3730a3", "#c7d2fe", "visor"],
    zenfone12: ["#22c55e", "#15803d", "#bbf7d0", "sq"],
    xperia5vi: ["#0284c7", "#075985", "#bae6fd", "vert"],
    meizu22: ["#f43f5e", "#9f1239", "#fecdd3", "ring"],
    tecnocamon40: ["#d946ef", "#86198f", "#f5d0fe", "tri"],
    infinixgt30: ["#84cc16", "#3f6212", "#ecfccb", "cyber"],
    iqooneo10: ["#f59e0b", "#b45309", "#fde68a", "sq"],
    realmegt8: ["#0ea5e9", "#0369a1", "#e0f2fe", "pill"],
    redmik80pro: ["#e11d48", "#881337", "#ffe4e6", "ring"],
    xiaomi15pro: ["#10b981", "#065f46", "#d1fae5", "leica"],
    oneplus13r: ["#64748b", "#1e293b", "#38bdf8", "ring"],
    galaxys25edge: ["#38bdf8", "#0284c7", "#f0f9ff", "vert"],
    motox60ultra: ["#b45309", "#78350f", "#fde68a", "sq"],
    honormagic7rsr: ["#dc2626", "#7f1d1d", "#fca5a5", "hex"],
    vivox200s: ["#2563eb", "#1e3a8a", "#bfdbfe", "ring"],
    oppofindx8pro: ["#d97706", "#92400e", "#fef3c7", "ring"],
    nubiaz70s: ["#7c3aed", "#4c1d95", "#ede9fe", "vert"],
    redmagic10s: ["#09090b", "#dc2626", "#22d3ee", "cyber"],
    rogphone9fe: ["#1e1b4b", "#4338ca", "#f43f5e", "cyber"],
    pixel10pro: ["#059669", "#064e3b", "#a7f3d0", "visor"],
    iphone17air: ["#f1f5f9", "#94a3b8", "#38bdf8", "pill"],
    iphone17promax: ["#d97706", "#78350f", "#fef3c7", "tri"],
    galaxys26ultra: ["#4f46e5", "#1e1b4b", "#c7d2fe", "vert"],
    xiaomi16ultra: ["#0f766e", "#134e4a", "#5eead4", "leica"],
    huaweimate70rs: ["#991b1b", "#450a0a", "#fcd34d", "hex"],
    huaweimatext: ["#b91c1c", "#7f1d1d", "#fde047", "duo"],
    galaxyztrifold: ["#1d4ed8", "#172554", "#93c5fd", "duo"],
    nothingphone3: ["#e2e8f0", "#475569", "#f43f5e", "glyph"],
    sonyalpha1: ["#18181b", "#3f3f46", "#f97316", "leica"],
    vertuquantum: ["#ca8a04", "#713f12", "#fef08a", "hex"],
    phonezzzomega: ["#9333ea", "#ec4899", "#38bdf8", "cyber"]
  };

      if (typeof buildPhoneSVG === "function") {
    const origSVG = buildPhoneSVG;
    buildPhoneSVG = function(id) {
      const d = NEW_DESIGNS[id];
      if (!d) return origSVG(id);
      const [c1, c2, acc, cam] = d;
      const gid = "g_" + id;
      let cams = "";
      if (cam === "ring" || cam === "leica") {
        cams = `<circle cx="180" cy="185" r="72" fill="#09090b" stroke="${acc}" stroke-width="6"/><circle cx="155" cy="165" r="20" fill="#1e293b"/><circle cx="205" cy="165" r="20" fill="#1e293b"/><circle cx="180" cy="212" r="22" fill="${acc}"/>`;
      } else if (cam === "visor") {
        cams = `<rect x="42" y="125" width="276" height="76" rx="38" fill="#09090b" stroke="${acc}" stroke-width="5"/><circle cx="115" cy="163" r="22" fill="#1e293b"/><circle cx="180" cy="163" r="22" fill="${acc}"/><circle cx="245" cy="163" r="14" fill="#fff"/>`;
      } else if (cam === "duo") {
        cams = `<line x1="180" y1="12" x2="180" y2="728" stroke="rgba(255,255,255,.4)" stroke-width="6"/><rect x="65" y="75" width="70" height="165" rx="35" fill="#09090b"/><circle cx="100" cy="122" r="18" fill="${acc}"/><circle cx="100" cy="192" r="18" fill="#38bdf8"/>`;
      } else if (cam === "tri" || cam === "sq") {
        cams = `<rect x="62" y="75" width="125" height="125" rx="34" fill="#09090b" stroke="${acc}" stroke-width="4"/><circle cx="100" cy="112" r="18" fill="${acc}"/><circle cx="150" cy="138" r="18" fill="#38bdf8"/><circle cx="100" cy="164" r="18" fill="#fff"/>`;
      } else if (cam === "glyph" || cam === "cyber") {
        cams = `<circle cx="180" cy="200" r="78" fill="none" stroke="${acc}" stroke-width="8" stroke-dasharray="65 25"/><circle cx="110" cy="125" r="22" fill="#09090b"/><circle cx="110" cy="185" r="22" fill="${acc}"/>`;
      } else if (cam === "hex") {
        cams = `<polygon points="180,95 250,135 250,215 180,255 110,215 110,135" fill="#09090b" stroke="${acc}" stroke-width="6"/><circle cx="180" cy="175" r="26" fill="${acc}"/>`;
      } else {
        cams = `<rect x="68" y="75" width="66" height="175" rx="33" fill="#09090b" stroke="${acc}" stroke-width="4"/><circle cx="101" cy="120" r="18" fill="${acc}"/><circle cx="101" cy="198" r="18" fill="#fff"/>`;
      }
      const ns = "http://" + "www.w3.org/2000/svg";
      return `<svg xmlns="${ns}" viewBox="0 0 360 740"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="12" y="12" width="336" height="716" rx="64" fill="url(#${gid})" stroke="rgba(255,255,255,.4)" stroke-width="6"/>${cams}<rect x="135" y="675" width="90" height="12" rx="6" fill="rgba(255,255,255,.45)"/></svg>`;
    };
  }

  const NEW_MODELS = [
    ["iqooz9x", "iQOO Z9x", "СРЕДНИЙ КЛАСС", "Батарея 6000 мАч и Snapdragon 6 Gen 1.", 14, 4, 150000],
    ["cmfphone2", "CMF Phone 2", "СРЕДНИЙ КЛАСС", "Сменные крышки на винтах и колесо-аксессуар.", 22, 7, 450000],
    ["realmenarzo70", "Realme Narzo 70 Turbo", "СРЕДНИЙ КЛАСС", "Гоночный дизайн и 120 Гц AMOLED.", 35, 11, 1200000],
    ["pocom7pro", "POCO M7 Pro", "СРЕДНИЙ КЛАСС", "Яркий жёлтый корпус и разгон процессора.", 55, 18, 3500000],
    ["galaxya76", "Samsung Galaxy A76", "СРЕДНИЙ КЛАСС", "Старший брат A-серии с защитой IP68.", 85, 28, 9500000],
    ["redminote14pro", "Redmi Note 14 Pro+", "СРЕДНИЙ КЛАСС", "Изогнутое стекло Gorilla Glass Victus 2.", 130, 42, 26000000],
    ["pixel9a", "Google Pixel 9a", "СУБФЛАГМАНЫ", "Фирменный козырёк камер и нейросети Google.", 210, 68, 75000000],
    ["nothing2aplus", "Nothing Phone (2a) Plus", "СУБФЛАГМАНЫ", "Прозрачный корпус со светящимися глифами.", 320, 105, 190000000],
    ["xiaomi13", "Xiaomi 13", "СУБФЛАГМАНЫ", "Компактный хит с плоскими гранями и оптикой Leica.", 480, 160, 480000000],
    ["motoedge70", "Motorola Edge 70", "СУБФЛАГМАНЫ", "Изогнутый pOLED-экран и спинка из веганской кожи.", 720, 240, 1200000000],
    ["honor200pro", "Honor 200 Pro", "СУБФЛАГМАНЫ", "Студийный портрет Harcourt и плавный овал камер.", 1050, 350, 3100000000],
    ["opporeno13", "OPPO Reno 13 Pro", "СУБФЛАГМАНЫ", "Стеклянный градиент и AI-обработка фото.", 1500, 510, 7800000000],
    ["vivov40pro", "vivo V40 Pro", "СУБФЛАГМАНЫ", "Кольцевая вспышка Aura Light и оптика ZEISS.", 2200, 740, 19500000000],
    ["oneplusace5", "OnePlus Ace 5", "СУБФЛАГМАНЫ", "Керамическая спинка и переключатель режимов.", 3100, 1050, 48000000000],
    ["zenfone12", "ASUS Zenfone 12", "ФЛАГМАНЫ", "Мощь топового чипа в компактном корпусе.", 4400, 1500, 115000000000],
    ["xperia5vi", "Sony Xperia 5 VI", "ФЛАГМАНЫ", "Экран 21:9 без вырезов и кнопка затвора.", 6200, 2100, 280000000000],
    ["meizu22", "Meizu 22", "ФЛАГМАНЫ", "Ультратонкие белые рамки и кольцевая вспышка.", 8800, 3000, 680000000000],
    ["tecnocamon40", "Tecno Camon 40 Premier", "ФЛАГМАНЫ", "Отдельный фоточип и текстура пленочной камеры.", 12400, 4200, 1650000000000],
    ["infinixgt30", "Infinix GT 30 Pro", "ФЛАГМАНЫ", "Светодиодные полосы и триггеры для геймеров.", 17500, 5950, 3900000000000],
    ["iqooneo10", "iQOO Neo 10 Pro", "ФЛАГМАНЫ", "Два чипа для стабильных 144 FPS.", 24500, 8350, 9200000000000],
    ["realmegt8", "Realme GT 8 Pro", "ФЛАГМАНЫ", "Экран 6000 нит и зарядка 240 Вт.", 34500, 11700, 22000000000000],
    ["redmik80pro", "Redmi K80 Pro", "ФЛАГМАНЫ", "Максимальный Snapdragon за разумные деньги.", 48500, 16500, 52000000000000],
    ["oneplus13r", "OnePlus 13R", "ФЛАГМАНЫ", "Плоский экран 1.5K и батарея 6000 мАч.", 68000, 23200, 120000000000000],
    ["galaxys25edge", "Samsung Galaxy S25 Edge", "УЛЬТРА-ФЛАГМАНЫ", "Толщина всего 5.8 мм в титановой рамке.", 95000, 32400, 280000000000000],
    ["iphone17air", "iPhone 17 Air", "УЛЬТРА-ФЛАГМАНЫ", "Самый тонкий и лёгкий титановый iPhone.", 135000, 46000, 650000000000000],
    ["xiaomi15pro", "Xiaomi 15 Pro", "УЛЬТРА-ФЛАГМАНЫ", "Керамический блок Leica Summilux.", 190000, 64800, 1500000000000000],
    ["motox60ultra", "Motorola Moto X60 Ultra", "УЛЬТРА-ФЛАГМАНЫ", "Отделка из натурального шпона дерева.", 270000, 92000, 3500000000000000],
    ["vivox200s", "vivo X200s", "УЛЬТРА-ФЛАГМАНЫ", "Перископ ZEISS APO с зумом 100x.", 380000, 129500, 8200000000000000],
    ["oppofindx8pro", "OPPO Find X8 Pro", "УЛЬТРА-ФЛАГМАНЫ", "Два перископа и сенсорная клавиша зума.", 540000, 184000, 19000000000000000],
    ["nubiaz70s", "Nubia Z70s Ultra", "УЛЬТРА-ФЛАГМАНЫ", "Невидимая фронталка и объектив 35 мм.", 760000, 259000, 44000000000000000],
    ["redmagic10s", "RedMagic 10S Pro+", "УЛЬТРА-ФЛАГМАНЫ", "Активный турбокулер с RGB на 23 000 об/мин.", 1080000, 368000, 100000000000000000],
    ["rogphone9fe", "ASUS ROG Phone 9", "УЛЬТРА-ФЛАГМАНЫ", "Аниме-матрица на спинке и два порта USB-C.", 1520000, 518000, 230000000000000000],
    ["pixel10pro", "Google Pixel 10 Pro XL", "УЛЬТРА-ФЛАГМАНЫ", "Кастомный чип Tensor G5 от TSMC.", 2150000, 732000, 530000000000000000],
    ["iphone17promax", "iPhone 17 Pro Max", "УЛЬТРА-ФЛАГМАНЫ", "Тройная камера 48 Мп и Camera Control.", 3050000, 1040000, 1200000000000000000],
    ["galaxys26ultra", "Samsung Galaxy S26 Ultra", "УЛЬТРА-ФЛАГМАНЫ", "Встроенный S-Pen и антибликовое стекло.", 4300000, 1465000, 2800000000000000000],
    ["xiaomi16ultra", "Xiaomi 16 Ultra", "УЛЬТРА-ФЛАГМАНЫ", "Дюймовый сенсор Sony LYT-900 и кольцо зума.", 6100000, 2080000, 6500000000000000000],
    ["honormagic7rsr", "Honor Magic7 RSR", "ЛЮКС И КОНЦЕПТЫ", "Шестиугольный блок в стиле Porsche Design.", 8600000, 2930000, 15000000000000000000],
    ["huaweimate70rs", "Huawei Mate 70 RS", "ЛЮКС И КОНЦЕПТЫ", "Восьмигранник из красной керамики и золота.", 12200000, 4150000, 35000000000000000000],
    ["sonyalpha1", "Sony Xperia Pro-I II", "ЛЮКС И КОНЦЕПТЫ", "Настоящий объектив от беззеркалки Alpha.", 17300000, 5900000, 80000000000000000000],
    ["nothingphone3", "Nothing Phone (3)", "ЛЮКС И КОНЦЕПТЫ", "Матричный дисплей на прозрачной крышке.", 24500000, 8350000, 185000000000000000000],
    ["huaweimatext", "Huawei Mate XT", "ЛЮКС И КОНЦЕПТЫ", "Тройная раскладушка в 10-дюймовый планшет.", 34800000, 11850000, 420000000000000000000],
    ["galaxyztrifold", "Samsung Z TriFold", "ЛЮКС И КОНЦЕПТЫ", "Три створки AMOLED и режим десктопа DeX.", 49500000, 16850000, 960000000000000000000],
    ["iphoned27", "iPhone Duo", "ЛЮКС И КОНЦЕПТЫ", "Два титановых экрана Apple без складки.", 70500000, 24000000, 2200000000000000000000],
    ["vertuquantum", "Vertu Quantum Gold", "ЛЮКС И КОНЦЕПТЫ", "Корпус из 18-каратного золота и сапфира.", 100000000, 34000000, 5000000000000000000000],
    ["phonezzzomega", "Phonezzz Omega Singularity", "АБСОЛЮТ ИГРЫ", "Квантовый процессор будущего. Финальный босс.", 150000000, 51000000, 12000000000000000000000]
  ];

    if (typeof PHONES !== "undefined" && Array.isArray(PHONES)) {
    NEW_MODELS.forEach((m) => {
      if (!PHONES.some(p => p.id === m[0])) {
        PHONES.push({ id: m[0], name: m[1], tier: m[2], desc: m[3], base: m[4], pas: m[5], price: m[6] });
      }
    });
    PHONES.sort((a, b) => (a.price || 0) - (b.price || 0));
        PHONES.forEach((p, idx) => {
      if (idx === 0) return;
      p.base = Math.max(p.base || 2, Math.round(Math.pow(p.price, 0.34)));
      p.pas = Math.max(p.pas || 0, Math.round(p.base * 0.34));
    });
    
  }

  function getSaveObj() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.includes("phone") && k.includes("save")) {
        try {
          const v = JSON.parse(localStorage.getItem(k));
          if (v && typeof v.bal === "number") return { key: k, data: v };
        } catch (e) {}
      }
    }
    return null;
  }

  const origSave = typeof save === "function" ? save : null;
  if (origSave) {
    save = function() {
      origSave();
      if (typeof S !== "undefined" && S) {
        try {
          localStorage.setItem("pzz_ext_owned", JSON.stringify(S.owned || []));
          if (S.phone) localStorage.setItem("pzz_ext_phone", S.phone);
        } catch (e) {}
      }
    };
  }

  (function restoreExtPhones() {
    if (typeof S === "undefined" || !S || typeof PHONES === "undefined") return;
    const validIds = PHONES.map(p => p.id);
    const sv = getSaveObj();
    const bOwned = JSON.parse(localStorage.getItem("pzz_ext_owned") || "[]");
    const allOwned = [...new Set([...(S.owned || []), ...((sv && sv.data && sv.data.owned) || []), ...(Array.isArray(bOwned) ? bOwned : [])])];
    allOwned.forEach(id => {
      if (validIds.includes(id) && !S.owned.includes(id)) S.owned.push(id);
    });
    const bPhone = localStorage.getItem("pzz_ext_phone");
        if (bPhone && S.owned.includes(bPhone) && typeof selectPhone === "function") selectPhone(bPhone, true);
    if (typeof save === "function") try { save(); } catch (e) {}
  })();

  if (typeof svgCache !== "undefined") for (const k in svgCache) delete svgCache[k];
  if (typeof renderShop === "function") try { renderShop(); } catch (e) {}
  if (typeof render === "function") try { render(); } catch (e) {}

  function applySave(obj) {
    obj.data.last = Date.now() + 10000;
    localStorage.setItem(obj.key, JSON.stringify(obj.data));
    if (typeof S !== "undefined" && S) {
      S.bal = obj.data.bal;
      S.phone = obj.data.phone;
      S.owned = obj.data.owned;
    }
    if (typeof save === "function") try { save(); } catch (e) {}
    if (typeof render === "function") try { render(); } catch (e) {}
    if (typeof renderShop === "function") try { renderShop(); } catch (e) {}
  }

  const st = document.createElement("style");
  st.textContent = "#pzz-dock{position:fixed;left:14px;top:68px;z-index:90;display:flex;gap:6px}.pzz-pill{padding:6px 10px;border-radius:99px;background:rgba(var(--ink-rgb),.1);color:var(--ink);font:800 10px var(--fb);backdrop-filter:blur(10px);border:1px solid rgba(var(--ink-rgb),.25)}.pzz-ov{position:fixed;inset:0;z-index:160;background:var(--bg);display:flex;flex-direction:column;padding:16px;overflow-y:auto}.pzz-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}.pzz-tt{font:800 18px var(--fd)}.pzz-cl{padding:8px 14px;border-radius:12px;border:1px solid rgba(var(--ink-rgb),.3);font:800 12px var(--fb)}.pzz-box{padding:14px;border-radius:16px;border:1px solid rgba(var(--ink-rgb),.2);background:rgba(var(--ink-rgb),.05);margin-bottom:12px}.pzz-in{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(var(--ink-rgb),.3);background:rgba(var(--ink-rgb),.07);color:var(--ink);font:800 14px var(--fb);margin-bottom:10px;text-transform:uppercase}.pzz-go{width:100%;padding:12px;border-radius:12px;background:var(--ink);color:var(--bg);font:800 13px var(--fb)}.pzz-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.pzz-item{padding:10px 6px;border-radius:14px;border:1px solid rgba(var(--ink-rgb),.2);background:rgba(var(--ink-rgb),.04);text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px}.pzz-item.act{border-color:var(--ink);background:rgba(var(--ink-rgb),.12)}.pzz-thumb{width:36px;height:68px;object-fit:contain;display:block}";
  document.head.appendChild(st);

  const dock = document.createElement("div");
  dock.id = "pzz-dock";
  dock.innerHTML = '<button class="pzz-pill" id="btn-pzz-promo">🎁 Промо</button><button class="pzz-pill" id="btn-pzz-prof">👤 Профиль</button>';
  document.body.appendChild(dock);

  const ov = document.createElement("div");
  ov.className = "pzz-ov";
  ov.hidden = true;
  document.body.appendChild(ov);

  function fmtRub(n) { return Math.floor(Number(n) || 0).toLocaleString("ru-RU") + " ₽"; }

    document.getElementById("btn-pzz-promo").onclick = () => {
    ov.hidden = false;
    ov.innerHTML = `<div class="pzz-hd"><div class="pzz-tt">🎁 Промокоды</div><button class="pzz-cl" id="pzz-x">Закрыть ✕</button></div><div class="pzz-box"><div style="font-size:12px;opacity:.75;margin-bottom:10px">Вводи секретные коды из канала <b>@grgle</b> и забирай бонусы!</div><input class="pzz-in" id="pzz-code-in" placeholder="Например: #12DECEMBER"><button class="pzz-go" id="pzz-code-go">Активировать</button><div id="pzz-code-msg" style="margin-top:10px;font:700 12px var(--fb);text-align:center"></div></div>`;
    document.getElementById("pzz-x").onclick = () => { ov.hidden = true; };
    document.getElementById("pzz-code-go").onclick = () => {
      const raw = (document.getElementById("pzz-code-in").value || "").trim().toUpperCase();
      const msg = document.getElementById("pzz-code-msg");
      const reward = PROMOCODES[raw];
      if (!reward) { msg.style.color = "#ef4444"; msg.textContent = "❌ Неверный промокод"; return; }
      const used = JSON.parse(localStorage.getItem("pzz_used_promos") || "[]");
      const sv = getSaveObj();
      const svUsed = (sv && sv.data && sv.data.usedPromos) || [];
      if (used.includes(raw) || svUsed.includes(raw)) {
        msg.style.color = "#f59e0b";
        msg.textContent = "⚠️ Ты уже активировал этот промокод!";
        return;
      }
      const nextUsed = [...new Set([...used, ...svUsed, raw])];
      localStorage.setItem("pzz_used_promos", JSON.stringify(nextUsed));
      if (typeof S !== "undefined" && S) S.usedPromos = nextUsed;
      if (sv) {
        sv.data.usedPromos = nextUsed;
        if (reward.money) sv.data.bal = (Number(sv.data.bal) || 0) + reward.money;
        if (reward.phone) {
          if (!sv.data.owned.includes(reward.phone)) sv.data.owned.push(reward.phone);
          sv.data.phone = reward.phone;
          localStorage.setItem("pzz_ext_owned", JSON.stringify(sv.data.owned));
          localStorage.setItem("pzz_ext_phone", reward.phone);
        }
        applySave(sv);
        if (reward.phone && typeof selectPhone === "function") selectPhone(reward.phone, true);
      }
      msg.style.color = "#22c55e";
      msg.textContent = "✅ Активировано: " + reward.desc;
    };
  };
  

  document.getElementById("btn-pzz-prof").onclick = () => {
    const sv = getSaveObj();
    const d = (typeof S !== "undefined" && S) ? S : ((sv && sv.data) || { bal: 0, phone: "redmi9a", owned: ["redmi9a"] });
    const tg = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe && window.Telegram.WebApp.initDataUnsafe.user;
    const uname = tg ? (tg.username ? "@" + tg.username : tg.first_name) : "Игрок Phonezzz";
    const list = typeof PHONES !== "undefined" ? PHONES : [];
    const cnt = (d.owned || []).length;
    const rank = cnt >= 60 ? "Император кремния" : cnt >= 35 ? "Магнат смартфонов" : cnt >= 15 ? "Техноблогер" : cnt >= 5 ? "Перекуп с Авито" : "Новичок с Redmi";

    const cards = (d.owned || []).map(id => {
      const p = list.find(x => x.id === id) || { id, name: id };
      const isAct = d.phone === id;
      return `<div class="pzz-item ${isAct ? 'act' : ''}" onclick="window._pzzEquip('${id}')"><img class="pzz-thumb" data-pthumb="${id}" alt=""><div style="font:800 10px var(--fd);line-height:1.2">${p.name}</div><div style="font-size:9px;opacity:.6">${isAct ? '✓ В руках' : 'Взять'}</div></div>`;
    }).join("");

    ov.hidden = false;
    ov.innerHTML = `<div class="pzz-hd"><div class="pzz-tt">👤 Профиль</div><button class="pzz-cl" id="pzz-x">Закрыть ✕</button></div><div class="pzz-box"><div style="font:800 16px var(--fd)">${uname}</div><div style="font-size:12px;opacity:.7;margin:4px 0 10px">Ранг: <b>${rank}</b></div><div style="font-size:12px;margin-bottom:4px">Баланс: <b>${fmtRub(d.bal)}</b></div><div style="font-size:12px">Собрано смартфонов: <b>${cnt} из ${list.length}</b></div></div><div style="font:800 11px var(--fd);opacity:.6;margin:4px 0">ТВОЯ КОЛЛЕКЦИЯ (НАЖМИ, ЧТОБЫ ВЗЯТЬ В РУКИ)</div><div class="pzz-grid">${cards}</div>`;
    ov.querySelectorAll("[data-pthumb]").forEach(el => { if (typeof applyImg === "function") applyImg(el, el.dataset.pthumb); });
    document.getElementById("pzz-x").onclick = () => { ov.hidden = true; };
  };

      window._pzzEquip = function(id) {
    const sv = getSaveObj();
    if (sv) {
      if (!sv.data.owned.includes(id)) sv.data.owned.push(id);
      sv.data.phone = id;
      localStorage.setItem("pzz_ext_owned", JSON.stringify(sv.data.owned));
      localStorage.setItem("pzz_ext_phone", id);
      applySave(sv);
    }
    if (typeof S !== "undefined" && S && !S.owned.includes(id)) S.owned.push(id);
    if (typeof selectPhone === "function") selectPhone(id, false);
    ov.hidden = true;
  };
      const ADMIN_ID = 5546223170;
  function checkAdmin() {
    if (document.getElementById("btn-pzz-adm")) return;
    const tgU = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe && window.Telegram.WebApp.initDataUnsafe.user;
    const isMe = (tgU && Number(tgU.id) === ADMIN_ID) || (document.getElementById("om-uname")?.textContent || "").includes(String(ADMIN_ID));
    if (!isMe) return;
        const admBtn = document.createElement("button");
    admBtn.id = "btn-pzz-adm";
    admBtn.className = "pzz-pill";
    admBtn.style.cssText = "position:fixed;left:14px;bottom:84px;z-index:140;border-color:#ef4444;color:#ef4444;touch-action:none;box-shadow:0 4px 14px rgba(0,0,0,.35)";
    admBtn.textContent = "🛠 Админ";
    document.body.appendChild(admBtn);

    let isDrag = false, sx = 0, sy = 0, bl = 14, bt = window.innerHeight - 115;
    admBtn.ontouchstart = (e) => {
      const t = e.touches[0];
      isDrag = false; sx = t.clientX; sy = t.clientY;
      const r = admBtn.getBoundingClientRect();
      bl = r.left; bt = r.top;
    };
    admBtn.ontouchmove = (e) => {
      const t = e.touches[0];
      if (Math.abs(t.clientX - sx) > 6 || Math.abs(t.clientY - sy) > 6) isDrag = true;
      if (!isDrag) return;
      e.preventDefault();
      admBtn.style.bottom = "auto";
      admBtn.style.left = Math.max(6, Math.min(window.innerWidth - 85, bl + (t.clientX - sx))) + "px";
      admBtn.style.top = Math.max(40, Math.min(window.innerHeight - 40, bt + (t.clientY - sy))) + "px";
    };
    

    admBtn.onclick = async () => {
    	if (isDrag) { isDrag = false; return; }
      ov.hidden = false;
      ov.innerHTML = `<div class="pzz-hd"><div class="pzz-tt">🛠 Панель разработчика</div><button class="pzz-cl" id="pzz-x">Закрыть ✕</button></div><div style="text-align:center;padding:20px;opacity:.6">Загрузка игроков...</div>`;
      document.getElementById("pzz-x").onclick = () => { ov.hidden = true; };
      let players = [];
      try { players = await window._pzzSb("players?select=tg_id,username,balance,phone_id,save_data&order=balance.desc&limit=100"); } catch (e) {}
      const pOpts = (players || []).map(p => `<option value="${p.tg_id}">${p.username || "Игрок"} (${p.tg_id}) — ${fmtRub(p.balance)}</option>`).join("");
      const phOpts = (typeof PHONES !== "undefined" ? PHONES : []).map(p => `<option value="${p.id}">${p.name}</option>`).join("");

      ov.innerHTML = `
        <div class="pzz-hd"><div class="pzz-tt">🛠 Панель разработчика</div><button class="pzz-cl" id="pzz-x">Закрыть ✕</button></div>
        <div class="pzz-box">
          <div style="font:800 13px var(--fd);margin-bottom:8px">💰 Мой баланс</div>
          <input class="pzz-in" id="adm-my-sum" type="number" placeholder="Сумма (например 1000000000)">
          <div style="display:flex;gap:8px">
            <button class="pzz-go" id="adm-my-add">+ Начислить себе</button>
            <button class="pzz-go" style="background:#ef4444;color:#fff" id="adm-my-sub">- Забрать у себя</button>
          </div>
        </div>
        <div class="pzz-box">
          <div style="font:800 13px var(--fd);margin-bottom:8px">👥 Управление любым игроком</div>
          <select class="pzz-in" id="adm-plr" style="text-transform:none">${pOpts}</select>
          <input class="pzz-in" id="adm-plr-sum" type="number" placeholder="Сумма в ₽">
          <div style="display:flex;gap:8px;margin-bottom:10px">
            <button class="pzz-go" id="adm-plr-add">+ Выдать ₽</button>
            <button class="pzz-go" style="background:#ef4444;color:#fff" id="adm-plr-sub">- Забрать ₽</button>
          </div>
          <select class="pzz-in" id="adm-ph" style="text-transform:none">${phOpts}</select>
          <button class="pzz-go" id="adm-plr-ph">📱 Выдать этот смартфон игроку</button>
        </div>
        <div id="adm-msg" style="text-align:center;font:800 12px var(--fb);color:#22c55e"></div>
      `;
      document.getElementById("pzz-x").onclick = () => { ov.hidden = true; };
      const msg = document.getElementById("adm-msg");

      const modMy = (mult) => {
        const val = Math.floor(Number(document.getElementById("adm-my-sum").value)) * mult;
        if (!val) return;
        const sv = getSaveObj();
        if (typeof S !== "undefined" && S) S.bal = Math.max(0, (Number(S.bal) || 0) + val);
        if (sv) { sv.data.bal = (typeof S !== "undefined" && S) ? S.bal : Math.max(0, (Number(sv.data.bal) || 0) + val); applySave(sv); }
        msg.textContent = "Готово! Новый баланс: " + fmtRub(sv ? sv.data.bal : S.bal);
      };
      document.getElementById("adm-my-add").onclick = () => modMy(1);
      document.getElementById("adm-my-sub").onclick = () => modMy(-1);

      const modPlr = async (mult, givePhone) => {
        const tid = Number(document.getElementById("adm-plr").value);
        const val = Math.floor(Number(document.getElementById("adm-plr-sum").value)) * mult;
        const pid = document.getElementById("adm-ph").value;
        const rows = await window._pzzSb("players?tg_id=eq." + tid + "&select=*");
        if (!rows || !rows[0]) return;
        const p = rows[0];
        const sd = p.save_data || { bal: p.balance || 0, phone: "redmi9a", owned: ["redmi9a"] };
        if (!givePhone) {
          sd.bal = Math.max(0, (Number(sd.bal) || 0) + val);
        } else {
          sd.owned = sd.owned || ["redmi9a"];
          if (!sd.owned.includes(pid)) sd.owned.push(pid);
          sd.phone = pid;
        }
        sd.last = Date.now() + 20000;
        await window._pzzSb("players?tg_id=eq." + tid, { method: "PATCH", body: { balance: sd.bal, phone_id: sd.phone, save_data: sd } });
        if (tid === ADMIN_ID) {
          if (typeof S !== "undefined" && S) { S.bal = sd.bal; S.owned = sd.owned; S.phone = sd.phone; }
          localStorage.setItem("pzz_ext_owned", JSON.stringify(sd.owned));
          localStorage.setItem("pzz_ext_phone", sd.phone);
          const sv = getSaveObj();
          if (sv) { sv.data.bal = sd.bal; sv.data.owned = sd.owned; sv.data.phone = sd.phone; applySave(sv); }
          if (givePhone && typeof selectPhone === "function") selectPhone(pid, true);
        }
        msg.textContent = "✅ Обновлено для игрока " + (p.username || tid);
      };
      document.getElementById("adm-plr-add").onclick = () => modPlr(1, false);
      document.getElementById("adm-plr-sub").onclick = () => modPlr(-1, false);
      document.getElementById("adm-plr-ph").onclick = () => modPlr(0, true);
    };
  }
  checkAdmin();
setTimeout(checkAdmin, 1500);
})();
