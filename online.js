(function() {
  const SUPABASE_URL = "https://" + "qzdmqnqhtlyzybvyoksl.supabase.co";
  const SUPABASE_KEY = "sb_publishable_xVn1scFiVFKDhwmiLYIoxg_pEBgDgcW";
  const BOT_USERNAME = "phonezzz_bot";
  const HIDE_IDS = [5546223170]; // впиши свой цифровой Telegram ID через запятую, чтобы скрыть себя из Топ-50

  function getUser() {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.ready) tg.ready();
    const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (u && u.id) {
      return {
        id: Number(u.id),
        name: u.username ? "@" + u.username : (u.first_name || "Игрок")
      };
    }
    let gid = Number(localStorage.getItem("pzz_guest_id"));
    if (!gid) {
      gid = Math.floor(100000000 + Math.random() * 899999999);
      localStorage.setItem("pzz_guest_id", gid);
    }
    return { id: gid, name: "Игрок #" + String(gid).slice(-4) };
  }

  async function sb(path, opts = {}) {
    const res = await fetch(SUPABASE_URL + "/rest/v1/" + path, {
      method: opts.method || "GET",
      headers: {
        "apikey": SUPABASE_KEY,
        "Content-Type": "application/json",
        "Prefer": opts.prefer || "return=representation"
      },
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const txt = await res.text();
    if (!res.ok) throw new Error(txt || ("HTTP " + res.status));
    return txt ? JSON.parse(txt) : null;
  }

  function findLocalSave() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.includes("phone") && k.includes("save")) {
        try {
          const val = JSON.parse(localStorage.getItem(k));
          if (val && typeof val.bal === "number") return { key: k, data: val };
        } catch (e) {}
      }
    }
    return null;
  }

  async function syncFromCloud() {
    const user = getUser();
    try {
      const rows = await sb("players?tg_id=eq." + user.id + "&select=*");
      const local = findLocalSave();
      if (rows && rows.length > 0 && rows[0].save_data) {
        const cloudSave = rows[0].save_data;
        const localLast = (local && local.data && local.data.last) || 0;
        if ((cloudSave.last || 0) > localLast + 2000) {
          localStorage.setItem(local ? local.key : "phonezzz_save_v2", JSON.stringify(cloudSave));
          location.reload();
        }
      }
    } catch (e) {}
  }

    async function syncToCloud() {
    const user = getUser();
    const local = findLocalSave();
    const liveS = (typeof S !== "undefined" && S) ? S : null;
    const d = liveS ? Object.assign({}, (local && local.data) || {}, {
      bal: liveS.bal,
      phone: liveS.phone,
      owned: liveS.owned,
      lv: liveS.lv
    }) : (local && local.data);
    if (!d) return;
    try {
      await sb("players", {
        method: "POST",
        prefer: "resolution=merge-duplicates",
        body: {
          tg_id: user.id,
          username: user.name,
          balance: Math.floor(Number(d.bal) || 0),
          phone_id: d.phone || "redmi9a",
          save_data: d,
          last_seen: new Date().toISOString()
        }
      });
    } catch (e) {}
  }

  const style = document.createElement("style");
  style.textContent = "#btn-online-fab{position:fixed;right:14px;top:68px;z-index:90;display:flex;align-items:center;gap:6px;padding:6px 11px;border-radius:99px;background:rgba(var(--ink-rgb),.1);color:var(--ink);font:800 10px var(--fb);backdrop-filter:blur(10px);border:1px solid rgba(var(--ink-rgb),.25)}.on-dot{width:7px;height:7px;border-radius:50%;background:#22c55e;box-shadow:0 0 8px #22c55e}#online-modal{position:fixed;inset:0;z-index:150;background:var(--bg);display:flex;flex-direction:column;padding:16px;overflow-y:auto}.om-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}.om-title{font:800 18px var(--fd)}.om-close{padding:8px 14px;border-radius:12px;border:1px solid rgba(var(--ink-rgb),.3);font:800 12px var(--fb)}.om-tabs{display:flex;gap:8px;margin-bottom:14px}.om-tab{flex:1;padding:10px;border-radius:12px;border:1px solid rgba(var(--ink-rgb),.25);font:800 12px var(--fb);text-align:center}.om-tab.act{background:var(--ink);color:var(--bg)}.om-card{padding:12px 14px;border-radius:16px;border:1px solid rgba(var(--ink-rgb),.2);background:rgba(var(--ink-rgb),.05);margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:10px}.om-btn{padding:8px 12px;border-radius:10px;background:var(--ink);color:var(--bg);font:800 11px var(--fb);white-space:nowrap}.om-input{width:100%;padding:10px 12px;border-radius:12px;border:1px solid rgba(var(--ink-rgb),.3);background:rgba(var(--ink-rgb),.06);color:var(--ink);font:700 13px var(--fb);margin-bottom:8px}";
  document.head.appendChild(style);

  const fab = document.createElement("button");
  fab.id = "btn-online-fab";
  fab.innerHTML = '<i class="on-dot"></i><span id="on-cnt">Онлайн: 1</span> · Топ и Рынок';
  document.body.appendChild(fab);

  const modal = document.createElement("div");
  modal.id = "online-modal";
  modal.hidden = true;
  modal.innerHTML = '<div class="om-head"><div><div class="om-title">Phonezzz Онлайн</div><div style="font-size:11px;opacity:.6" id="om-uname">Загрузка...</div></div><button class="om-close" id="om-close">Закрыть ✕</button></div><div class="om-tabs"><button class="om-tab act" data-t="top">🏆 Топ-50</button><button class="om-tab" data-t="mkt">🛒 Рынок</button><button class="om-tab" data-t="ref">👥 Друзья</button></div><div id="om-body">Загрузка...</div>';
  document.body.appendChild(modal);

  let curTab = "top";
  fab.onclick = () => {
    const u = getUser();
    document.getElementById("om-uname").textContent = u.name + " (ID: " + u.id + ")";
    modal.hidden = false;
    renderOnlineTab();
  };
  document.getElementById("om-close").onclick = () => { modal.hidden = true; };
  modal.querySelectorAll(".om-tab").forEach(b => {
    b.onclick = () => {
      modal.querySelectorAll(".om-tab").forEach(x => x.classList.remove("act"));
      b.classList.add("act");
      curTab = b.dataset.t;
      renderOnlineTab();
    };
  });

  function fmt(n) { return Math.floor(Number(n) || 0).toLocaleString("ru-RU") + " ₽"; }
  const getPName = (id) => (typeof PHONES !== "undefined" && PHONES.find(x => x.id === id)?.name) || id;

  async function updateOnlineCounter() {
    try {
      const twoMinAgo = new Date(Date.now() - 120000).toISOString();
      const rows = await sb("players?last_seen=gte." + twoMinAgo + "&select=tg_id");
      document.getElementById("on-cnt").textContent = "Онлайн: " + Math.max(1, rows ? rows.length : 1);
    } catch (e) {}
  }

  async function renderOnlineTab() {
    const user = getUser();
    const body = document.getElementById("om-body");
    body.innerHTML = '<div style="text-align:center;padding:20px;opacity:.6">Синхронизация с облаком...</div>';
    await syncToCloud();

    if (curTab === "top") {
      try {
        const top = await sb("players?select=tg_id,username,balance,phone_id,save_data&order=balance.desc&limit=50");
        const visible = (top || []).filter(p => !HIDE_IDS.includes(Number(p.tg_id))).map(p => {
          const realBal = Math.max(Number(p.balance) || 0, Number(p.save_data && p.save_data.bal) || 0);
          return Object.assign({}, p, { realBal });
        }).sort((a, b) => b.realBal - a.realBal);
        body.innerHTML = visible.map((p, i) => '<div class="om-card" style="' + (Number(p.tg_id) === user.id ? 'border-color:var(--ink)' : '') + '"><div><div style="font:800 13px var(--fd)">#' + (i + 1) + ' ' + (p.username || 'Игрок') + '</div><div style="font-size:11px;opacity:.6">Смартфон: ' + getPName((p.save_data && p.save_data.phone) || p.phone_id) + '</div></div><div style="font:800 13px var(--fb)">' + fmt(p.realBal) + '</div></div>').join("") || "Пока никого нет в рейтинге";
      } catch (e) { body.innerHTML = '<div style="font-size:12px;opacity:.8">Ошибка топа: ' + e.message + '</div>'; }
    }
        if (curTab === "mkt") {
      const local = findLocalSave();
      const bOwned = JSON.parse(localStorage.getItem("pzz_ext_owned") || "[]");
      const rawOwned = (local && local.data && local.data.owned) || ["redmi9a"];
      const sOwned = (typeof S !== "undefined" && S && Array.isArray(S.owned)) ? S.owned : [];
      const owned = [...new Set([...rawOwned, ...sOwned, ...(Array.isArray(bOwned) ? bOwned : [])])];
      const sellable = owned.filter(id => id !== "redmi9a");
      try {
        const lots = await sb("market?select=*&order=created_at.desc&limit=30");
        let html = '<div class="om-card" style="flex-direction:column;align-items:stretch"><div style="font:800 12px var(--fd)">Продать свой смартфон</div>';
        html += sellable.length
          ? '<select class="om-input" id="mkt-sel">' + sellable.map(id => '<option value="' + id + '">' + getPName(id) + '</option>').join("") + '</select><input class="om-input" id="mkt-price" type="number" placeholder="Цена в ₽"><button class="om-btn" id="mkt-sell-btn">Выставить лот</button></div>'
          : '<div style="font-size:11px;opacity:.6">Купи хотя бы один телефон кроме Redmi 9A, чтобы выставить его на рынок.</div></div>';
        html += '<div style="font:800 11px var(--fd);margin:12px 0 8px;opacity:.6">ЛОТЫ ИГРОКОВ</div>';
        html += (lots && lots.length) ? lots.map(l => '<div class="om-card"><div><div style="font:800 13px var(--fd)">' + getPName(l.phone_id) + '</div><div style="font-size:11px;opacity:.6">Продавец: ' + l.seller_name + '</div></div>' + (Number(l.seller_id) === user.id ? '<button class="om-btn" onclick="window._pzzCancelLot(' + l.id + ',\'' + l.phone_id + '\')">Снять</button>' : '<button class="om-btn" onclick="window._pzzBuyLot(' + l.id + ',\'' + l.phone_id + '\',' + l.price + ',' + l.seller_id + ')">Купить ' + fmt(l.price) + '</button>') + '</div>').join("") : '<div style="opacity:.6;text-align:center;padding:16px">Лотов пока нет</div>';
        body.innerHTML = html;

        const sellBtn = document.getElementById("mkt-sell-btn");
        if (sellBtn) {
          sellBtn.onclick = async () => {
            const pid = document.getElementById("mkt-sel").value;
            const price = Math.max(100, Math.floor(Number(document.getElementById("mkt-price").value)));
            if (!price) return alert("Укажи цену!");
            if (typeof S !== "undefined" && S) {
              S.owned = S.owned.filter(x => x !== pid);
              if (S.phone === pid && typeof selectPhone === "function") selectPhone("redmi9a", true);
            }
            const ext = JSON.parse(localStorage.getItem("pzz_ext_owned") || "[]").filter(x => x !== pid);
            localStorage.setItem("pzz_ext_owned", JSON.stringify(ext));
            if (localStorage.getItem("pzz_ext_phone") === pid) localStorage.setItem("pzz_ext_phone", "redmi9a");
            if (typeof save === "function") try { save(); } catch (e) {}
            if (typeof renderShop === "function") try { renderShop(); } catch (e) {}
            await sb("market", { method: "POST", body: { seller_id: user.id, seller_name: user.name, phone_id: pid, price } });
            await syncToCloud();
            renderOnlineTab();
          };
        }
      } catch (e) { body.innerHTML = '<div style="font-size:12px;opacity:.8">Ошибка рынка: ' + e.message + '</div>'; }
    }

    if (curTab === "ref") {
      const refLink = "https://" + "t.me/" + BOT_USERNAME + "?start=ref_" + user.id;
      body.innerHTML = '<div class="om-card" style="flex-direction:column;align-items:stretch;gap:10px"><div style="font:800 14px var(--fd)">Зови друзей в Phonezzz!</div><div style="font-size:12px;opacity:.75">Скидывай ссылку друзьям в Telegram, соревнуйтесь в Топ-50 и торгуйте смартфонами на рынке.</div><input class="om-input" readonly value="' + refLink + '" onclick="this.select()"><button class="om-btn" onclick="navigator.clipboard?.writeText(\'' + refLink + '\');alert(\'Ссылка скопирована!\')">Скопировать ссылку</button></div>';
    }
  }

  function grantPhoneLocally(phoneId, deltaBal) {
    if (typeof S !== "undefined" && S) {
      S.bal = Math.max(0, (Number(S.bal) || 0) + (deltaBal || 0));
      if (!S.owned.includes(phoneId)) S.owned.push(phoneId);
    }
    const ext = JSON.parse(localStorage.getItem("pzz_ext_owned") || "[]");
    if (!ext.includes(phoneId)) { ext.push(phoneId); localStorage.setItem("pzz_ext_owned", JSON.stringify(ext)); }
    const cur = findLocalSave();
    if (cur) {
      cur.data.bal = (typeof S !== "undefined" && S) ? S.bal : Math.max(0, (Number(cur.data.bal) || 0) + (deltaBal || 0));
      if (!cur.data.owned.includes(phoneId)) cur.data.owned.push(phoneId);
      cur.data.last = Date.now() + 15000;
      localStorage.setItem(cur.key, JSON.stringify(cur.data));
    }
    if (typeof save === "function") try { save(); } catch (e) {}
    if (typeof render === "function") try { render(); } catch (e) {}
    if (typeof renderShop === "function") try { renderShop(); } catch (e) {}
  }

  window._pzzBuyLot = async (lotId, phoneId, price, sellerId) => {
    const curBal = (typeof S !== "undefined" && S) ? Number(S.bal) : Number(findLocalSave()?.data?.bal || 0);
    if (curBal < price) return alert("Не хватает рублей!");
    await sb("market?id=eq." + lotId, { method: "DELETE" });
    grantPhoneLocally(phoneId, -price);
    try {
      const sRows = await sb("players?tg_id=eq." + sellerId + "&select=balance,save_data");
      if (sRows && sRows[0]) {
        const sData = sRows[0].save_data || {};
        sData.bal = (Number(sData.bal) || 0) + price;
        sData.last = Date.now() + 15000;
        await sb("players?tg_id=eq." + sellerId, { method: "PATCH", body: { balance: Number(sRows[0].balance || 0) + price, save_data: sData } });
      }
    } catch (e) {}
    await syncToCloud();
    alert("Куплено: " + getPName(phoneId) + "!");
    renderOnlineTab();
  };

  window._pzzCancelLot = async (lotId, phoneId) => {
    await sb("market?id=eq." + lotId, { method: "DELETE" });
    grantPhoneLocally(phoneId, 0);
    await syncToCloud();
    alert("Снято с продажи и возвращено в коллекцию: " + getPName(phoneId));
    renderOnlineTab();
  };

  window._pzzSb = sb;
  setTimeout(() => { syncFromCloud().then(() => { syncToCloud(); updateOnlineCounter(); }); }, 800);
  setInterval(() => { syncToCloud(); updateOnlineCounter(); }, 10000);
})();
