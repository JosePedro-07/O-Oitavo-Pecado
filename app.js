(() => {
  const STORAGE_CHARS = "o_oitavo_pecado_fichas_v1";
  const STORAGE_CAMPS = "o_oitavo_pecado_campanhas_v1";
  const SESSION_KEY = "o_oitavo_pecado_sessao_v1";
  const MASTER_CREDS = { user: "mestre", pass: "vigilia1929" };
  const D = window.GAME_DATA;

  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));

  const createDefaultChar = (overrides = {}) => ({
    id: uid(),
    name: "Arthur Bellini",
    player: "Jogador",
    oficio: "Verbo",
    grau: 1,
    age: 24,
    origin: "Engraxate em Wall Street",
    oath: "Que a oitava ponta nunca nos falte, mesmo na hora mais escura.",
    anchor: "A medalha de prata da mãe",
    token: "",
    attrs: { COR: 1, REF: 2, MEN: 2, PRE: 2, ALM: 3 },
    skills: { Teologia: 10, Visão: 5, Fé: 5, Ocultismo: 5, Vontade: 5 },
    hpCur: 13, stamCur: 8, sanCur: 23, sanLostMax: 0, armor: 0,
    resonance: { gula: 0, luxuria: 0, ira: 0, inveja: 0, preguica: 0, avareza: 0, soberba: 0 },
    ritos: ["Exorcismo Maior", "Sinal da Cruz", "Luz de Círio", "Expulsão Menor"],
    abilities: [D.oficios.Verbo.abilities[0].name],
    weapons: [{ name: "Lâmina de São Cipriano", dmg: "1d6 + ALM", crit: "19", range: "Corpo a corpo" }],
    gear: "Cruz de oito pontas\n2 frascos de água benta\nSaco de sal grosso",
    torments: "", scars: "", notes: "", secret: "",
    campaignId: "camp-default",
    playerUser: "arthur",
    playerPass: "1929",
    introSeen: false,
    ...overrides
  });

  let chars = [];
  let campaigns = [{ id: "camp-default", name: "O Oitavo Pecado — Mesa Principal", description: "" }];
  let session = null; // { role: 'master' | 'player', charId?: string }
  let activeId = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);
  const activeChar = () => chars.find((c) => c.id === activeId) || chars[0];
  const isMaster = () => session?.role === "master";

  function loadLocal() {
    try {
      const cRaw = localStorage.getItem(STORAGE_CHARS);
      if (cRaw) chars = JSON.parse(cRaw);
      const cpRaw = localStorage.getItem(STORAGE_CAMPS);
      if (cpRaw) campaigns = JSON.parse(cpRaw);
      const sRaw = localStorage.getItem(SESSION_KEY);
      if (sRaw) session = JSON.parse(sRaw);
    } catch (_) {}
    if (!chars.length) chars = [createDefaultChar()];
    if (!campaigns.length) campaigns = [{ id: "camp-default", name: "O Oitavo Pecado — Mesa Principal", description: "" }];
    activeId = session?.role === "player" ? session.charId : chars[0].id;
  }

  function saveAll(pushCloud = true) {
    localStorage.setItem(STORAGE_CHARS, JSON.stringify(chars));
    localStorage.setItem(STORAGE_CAMPS, JSON.stringify(campaigns));
    const c = activeChar();
    if (pushCloud && window.CLOUD_DB.enabled && c) {
      window.CLOUD_DB.saveChar(c).catch(console.warn);
    }
  }

  function calcDerived(c) {
    const o = D.oficios[c.oficio] || D.oficios.Verbo;
    const g = Math.max(0, Number(c.grau) || 0);
    const hpMax = o.hpBase + (c.attrs.COR ?? 1) + Math.max(0, g - 1) * o.hpPerGrau;
    const stamMax = o.stamBase + (c.attrs.ALM ?? 1) + Math.max(0, g - 1) * o.stamPerGrau;
    const sanMax = Math.max(1, o.sanBase + (c.attrs.ALM ?? 1) * 3 - (c.sanLostMax || 0));
    const def = 10 + (c.attrs.REF ?? 1) + (Number(c.armor) || 0);
    return { hpMax: g === 0 ? Math.ceil(hpMax / 2) : hpMax, stamMax, sanMax, def };
  }

  const rand = (sides) => Math.floor(Math.random() * sides) + 1;

  function showToast({ title, total, breakdown, kind = "normal" }) {
    const toast = $("diceToast");
    toast.classList.remove("crit", "fail", "rolling");
    void toast.offsetWidth;
    toast.className = `dice-toast show rolling ${kind === "crit" ? "crit" : kind === "fail" ? "fail" : ""}`;
    $("diceTitle").textContent = kind === "crit" ? `${title} · CRÍTICO!` : kind === "fail" ? `${title} · DESASTRE!` : title;
    $("diceTotal").textContent = total;
    $("diceBreakdown").textContent = breakdown;
    window.SFX?.diceRoll(kind);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 7000);
  }

  function rollAttributeTest(diceCount, bonus, title = "Teste") {
    const count = Number(diceCount) || 0;
    let rolls = [];
    let kept = 0;
    if (count <= 0) {
      rolls = [rand(20), rand(20)];
      kept = Math.min(...rolls);
    } else {
      for (let i = 0; i < count; i++) rolls.push(rand(20));
      kept = Math.max(...rolls);
    }
    const total = kept + (Number(bonus) || 0);
    const kind = kept === 20 ? "crit" : rolls.every((r) => r === 1) ? "fail" : "normal";
    showToast({
      title,
      total,
      kind,
      breakdown: `d20: [${rolls.join(", ")}] · Usado: ${kept} ${bonus >= 0 ? "+" : ""}${bonus}`
    });
  }

  function rollComposite() {
    const c = activeChar();
    const d = calcDerived(c);
    const diceTypes = [20, 12, 10, 8, 6, 4, 3];
    let total = 0;
    const parts = [];
    let hasCrit = false;

    diceTypes.forEach((sides) => {
      const qty = Math.max(0, Number($(`mixD${sides}`).value) || 0);
      if (!qty) return;
      const rolls = Array.from({ length: qty }, () => rand(sides));
      const sum = rolls.reduce((a, b) => a + b, 0);
      total += sum;
      if (sides === 20 && rolls.includes(20)) hasCrit = true;
      parts.push(`${qty}d${sides}[${rolls.join("+")}]`);
    });

    const statKey = $("mixStat").value;
    if (statKey !== "none") {
      const statMap = {
        COR: c.attrs.COR ?? 1, REF: c.attrs.REF ?? 1, MEN: c.attrs.MEN ?? 1,
        PRE: c.attrs.PRE ?? 1, ALM: c.attrs.ALM ?? 1,
        hpCur: c.hpCur, hpMax: d.hpMax, stamCur: c.stamCur, sanCur: c.sanCur, grau: c.grau
      };
      const val = Number(statMap[statKey]) || 0;
      total += val;
      parts.push(`${statKey}(${val})`);
    }

    const bonus = Number($("mixBonus").value) || 0;
    if (bonus !== 0) {
      total += bonus;
      parts.push(`${bonus >= 0 ? "+" : ""}${bonus}`);
    }

    if (!parts.length) return;
    showToast({
      title: "Rolagem Composta",
      total,
      kind: hasCrit ? "crit" : "normal",
      breakdown: parts.join(" + ")
    });
  }

  function openReveal(isFirstIntro = false) {
    const c = activeChar();
    if (!c) return;
    const camp = campaigns.find((x) => x.id === c.campaignId);
    $("revealKicker").textContent = isFirstIntro
      ? "Bem-vindo à Vigília · Apresentação do Exorcista"
      : `${camp?.name || "Vigília de São Cipriano"} · Arquivo Confidencial`;
    $("revealToken").src = c.token || "";
    $("revealName").textContent = c.name || "Exorcista";
    $("revealMeta").textContent = `${c.oficio} · Grau ${c.grau} · ${c.origin || "Origem desconhecida"}`;
    $("revealOath").textContent = c.oath ? `"${c.oath}"` : "";
    $("revealModal").classList.add("open");
    window.SFX?.reveal();

    if (isFirstIntro && !c.introSeen) {
      c.introSeen = true;
      saveAll();
    }
  }

  function applySessionUI() {
    const logged = Boolean(session);
    $("loginScreen").classList.toggle("hidden", logged);
    document.body.classList.toggle("is-player", session?.role === "player");
    $("roleBadge").textContent = isMaster() ? "Mestre" : "Jogador";
    if (session?.role === "player") {
      const own = chars.find((c) => c.id === session.charId);
      if (!own) {
        session = null;
        localStorage.removeItem(SESSION_KEY);
        $("loginScreen").classList.remove("hidden");
        return;
      }
      activeId = own.id;
    }
  }

  function renderSelects() {
    const sel = $("characterSelect");
    sel.innerHTML = chars.map((c) => `<option value="${c.id}" ${c.id === activeId ? "selected" : ""}>${c.name || "Sem Nome"}</option>`).join("");

    const of = $("charOficio");
    if (!of.options.length) {
      of.innerHTML = Object.keys(D.oficios).map((k) => `<option value="${k}">${k}</option>`).join("");
    }

    const campOpts = campaigns.map((cp) => `<option value="${cp.id}">${cp.name}</option>`).join("");
    $("charCampaign").innerHTML = campOpts;
    const prevFilter = $("filterCampaign").value || "all";
    $("filterCampaign").innerHTML = `<option value="all">Todas as campanhas</option>${campOpts}`;
    $("filterCampaign").value = prevFilter;
  }

  function render() {
    if (!session) return;
    const c = activeChar();
    if (!c) return;
    renderSelects();
    const d = calcDerived(c);

    const camp = campaigns.find((x) => x.id === c.campaignId);
    $("brandCampaign").textContent = `${camp?.name || "Vigília de São Cipriano"} · Nova York, 1929`;

    $("charName").value = c.name || "";
    $("charPlayer").value = c.player || "";
    $("charOficio").value = c.oficio;
    $("charGrau").value = c.grau;
    $("charAge").value = c.age || 24;
    $("charOrigin").value = c.origin || "";
    $("charOath").value = c.oath || "";
    $("charAnchor").value = c.anchor || "";
    $("charCampaign").value = c.campaignId || campaigns[0].id;
    $("charLoginUser").value = c.playerUser || "";
    $("charLoginPass").value = c.playerPass || "";
    $("charIntroSeen").checked = Boolean(c.introSeen);
    $("tokenUrl").value = c.token && !c.token.startsWith("data:") ? c.token : "";

    const frame = $("tokenFrame");
    if (c.token) { $("tokenPreview").src = c.token; frame.classList.add("has-img"); }
    else { frame.classList.remove("has-img"); }
    frame.classList.toggle("critical", c.hpCur <= 0);
    frame.classList.toggle("shaken", c.sanCur <= d.sanMax / 2);

    $("hpCur").value = c.hpCur; $("hpMax").textContent = d.hpMax;
    $("stamCur").value = c.stamCur; $("stamMax").textContent = d.stamMax;
    $("sanCur").value = c.sanCur; $("sanMax").textContent = d.sanMax;
    $("hpBar").style.width = `${Math.max(0, Math.min(100, (c.hpCur / d.hpMax) * 100))}%`;
    $("stamBar").style.width = `${Math.max(0, Math.min(100, (c.stamCur / d.stamMax) * 100))}%`;
    $("sanBar").style.width = `${Math.max(0, Math.min(100, (c.sanCur / d.sanMax) * 100))}%`;
    $("defValue").textContent = d.def;
    $("armorBonus").value = c.armor || 0;

    // Atributos com botão próprio de rolagem
    $("attributesGrid").innerHTML = D.attributes.map((a) => `
      <div class="attr-box">
        <label>${a.label}</label>
        <input type="number" min="0" max="5" value="${c.attrs[a.key] ?? 1}" data-attr="${a.key}" />
        <small>${a.desc}</small>
        <button class="attr-roll-btn" data-roll-attr-only="${a.key}" title="Rolar ${a.label}">🎲 ${c.attrs[a.key] ?? 1}d20</button>
      </div>
    `).join("");

    // Perícias
    $("skillsList").innerHTML = D.skills.map(([name, attr]) => {
      const val = c.skills[name] || 0;
      return `
        <div class="skill-row">
          <div><span class="skill-name">${name}</span><span class="skill-attr">${attr}</span></div>
          <div class="skill-controls">
            <select data-skill="${name}">
              <option value="0" ${val === 0 ? "selected" : ""}>+0</option>
              <option value="5" ${val === 5 ? "selected" : ""}>+5</option>
              <option value="10" ${val === 10 ? "selected" : ""}>+10</option>
              <option value="15" ${val === 15 ? "selected" : ""}>+15</option>
            </select>
            <button class="roll-btn" data-roll-skill="${name}" data-roll-attr="${attr}" title="Rolar ${name}">🎲</button>
          </div>
        </div>
      `;
    }).join("");

    // Ressonância
    $("resonanceGrid").innerHTML = D.sins.map((s) => {
      const lvl = c.resonance[s.key] || 0;
      const dots = [1, 2, 3, 4, 5].map((i) => `<button class="sin-dot ${i <= lvl ? "filled" : ""}" data-sin="${s.key}" data-lvl="${i}" title="Nível ${i}"></button>`).join("");
      return `
        <article class="sin-card ${lvl >= 3 ? "active-major" : lvl >= 1 ? "active-minor" : ""}" style="--sin-color:${s.color}">
          <div class="sin-head"><h3>${s.name}</h3><div class="sin-dots">${dots}</div></div>
          <div class="sin-power ${lvl >= 1 ? "unlocked" : ""}"><strong>Poder Menor (1):</strong> ${s.p1}</div>
          <div class="sin-power ${lvl >= 3 ? "unlocked" : ""}"><strong>Poder Maior (3):</strong> ${s.p3}</div>
          <div class="sin-power ${lvl >= 3 ? "unlocked" : ""}"><strong>Compulsão (3+):</strong> ${s.comp}</div>
        </article>
      `;
    }).join("");

    // Ofício e Ritos
    $("oficioLabel").textContent = c.oficio;
    $("oficioAbilities").innerHTML = D.oficios[c.oficio].abilities.map((ab) => `
      <label class="check-item">
        <input type="checkbox" data-ability="${ab.name}" ${c.abilities.includes(ab.name) ? "checked" : ""} />
        <div><strong>${ab.name}</strong><small>${ab.desc}</small></div>
      </label>
    `).join("");

    $("ritosList").innerHTML = D.ritos.map((r) => `
      <label class="check-item">
        <input type="checkbox" data-rito="${r.name}" ${c.ritos.includes(r.name) ? "checked" : ""} />
        <div>
          <strong>${r.name}</strong>
          <span class="circle-tag">${r.circle === 0 ? "Especial" : "Círculo " + r.circle}</span>
          <small>${r.cost} · ${r.desc}</small>
        </div>
      </label>
    `).join("");

    // Arsenal e Crédito
    const g = Number(c.grau) || 1;
    const creditKey = g >= 7 ? 7 : g >= 5 ? 5 : g >= 3 ? 3 : 1;
    $("creditGrau").textContent = g;
    $("creditLimits").textContent = D.credits[creditKey];
    $("weaponsList").innerHTML = (c.weapons || []).map((w, i) => `
      <div class="weapon-row">
        <input class="deco-input input-sm" value="${w.name}" data-w="${i}" data-wf="name" placeholder="Arma" />
        <input class="deco-input input-sm" value="${w.dmg}" data-w="${i}" data-wf="dmg" placeholder="Dano" />
        <input class="deco-input input-sm" value="${w.crit}" data-w="${i}" data-wf="crit" placeholder="Crít." />
        <input class="deco-input input-sm" value="${w.range}" data-w="${i}" data-wf="range" placeholder="Alcance" />
        <button class="btn btn-danger btn-sm" data-del-w="${i}">×</button>
      </div>
    `).join("");

    $("charGear").value = c.gear || "";
    $("charTorments").value = c.torments || "";
    $("charScars").value = c.scars || "";
    $("charNotes").value = c.notes || "";
    $("charSecret").value = isMaster() ? (c.secret || "") : "";

    bindDynamic();
  }

  function bindDynamic() {
    const c = activeChar();
    document.querySelectorAll("[data-attr]").forEach((el) => {
      el.onchange = () => { c.attrs[el.dataset.attr] = Math.max(0, Math.min(5, Number(el.value) || 0)); saveAll(); render(); };
    });
    document.querySelectorAll("[data-roll-attr-only]").forEach((el) => {
      el.onclick = () => {
        const k = el.dataset.rollAttrOnly;
        rollAttributeTest(c.attrs[k] ?? 1, 0, `Atributo: ${k}`);
      };
    });
    document.querySelectorAll("[data-skill]").forEach((el) => {
      el.onchange = () => { c.skills[el.dataset.skill] = Number(el.value); saveAll(); };
    });
    document.querySelectorAll("[data-roll-skill]").forEach((el) => {
      el.onclick = () => {
        const s = el.dataset.rollSkill;
        const a = el.dataset.rollAttr;
        rollAttributeTest(c.attrs[a] ?? 1, c.skills[s] || 0, `${s} (${a})`);
      };
    });
    document.querySelectorAll("[data-sin]").forEach((el) => {
      el.onclick = () => {
        const k = el.dataset.sin;
        const lvl = Number(el.dataset.lvl);
        c.resonance[k] = c.resonance[k] === lvl ? lvl - 1 : lvl;
        saveAll(); render();
      };
    });
    document.querySelectorAll("[data-ability]").forEach((el) => {
      el.onchange = () => {
        const n = el.dataset.ability;
        c.abilities = el.checked ? [...new Set([...c.abilities, n])] : c.abilities.filter((x) => x !== n);
        saveAll();
      };
    });
    document.querySelectorAll("[data-rito]").forEach((el) => {
      el.onchange = () => {
        const n = el.dataset.rito;
        c.ritos = el.checked ? [...new Set([...c.ritos, n])] : c.ritos.filter((x) => x !== n);
        saveAll();
      };
    });
    document.querySelectorAll("[data-w]").forEach((el) => {
      el.oninput = () => { c.weapons[Number(el.dataset.w)][el.dataset.wf] = el.value; saveAll(); };
    });
    document.querySelectorAll("[data-del-w]").forEach((el) => {
      el.onclick = () => { c.weapons.splice(Number(el.dataset.delW), 1); saveAll(); render(); };
    });
  }

  function renderMasterPanel() {
    const filter = $("filterCampaign").value || "all";
    const list = filter === "all" ? chars : chars.filter((c) => c.campaignId === filter);
    $("masterGrid").innerHTML = list.map((c) => {
      const d = calcDerived(c);
      const camp = campaigns.find((x) => x.id === c.campaignId);
      const topSin = D.sins.map((s) => ({ n: s.name, v: c.resonance[s.key] || 0 })).sort((a, b) => b.v - a.v)[0];
      return `
        <div class="master-card" data-pick="${c.id}">
          <h3>${c.name || "Sem Nome"}</h3>
          <span class="muted">${c.oficio} · Grau ${c.grau} · ${camp?.name || "Sem campanha"}</span>
          <div class="master-stats">
            VIDA: ${c.hpCur}/${d.hpMax} · FÔLEGO: ${c.stamCur}/${d.stamMax}<br/>
            SAN: ${c.sanCur}/${d.sanMax} · DEF: ${d.def}<br/>
            Login: <code>${c.playerUser || "—"}</code> / <code>${c.playerPass || "—"}</code><br/>
            Maior Ress.: ${topSin.v > 0 ? `${topSin.n} (${topSin.v})` : "Nenhuma"}
          </div>
        </div>
      `;
    }).join("") || `<p class="muted">Nenhuma ficha nesta campanha.</p>`;

    document.querySelectorAll("[data-pick]").forEach((el) => {
      el.onclick = () => { activeId = el.dataset.pick; $("masterModal").classList.remove("open"); render(); };
    });
  }

  function updateMuteBtn() {
    $("btnToggleMute").textContent = window.SFX?.isMuted() ? "🔇" : "🔊";
  }

  function bindStatic() {
    $("loginForm").onsubmit = (e) => {
      e.preventDefault();
      const u = $("loginUser").value.trim().toLowerCase();
      const p = $("loginPass").value.trim();
      $("loginError").textContent = "";

      if (u === MASTER_CREDS.user && p === MASTER_CREDS.pass) {
        session = { role: "master" };
        activeId = chars[0]?.id;
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        applySessionUI();
        render();
        return;
      }

      const found = chars.find(
        (c) => (c.playerUser || "").trim().toLowerCase() === u && (c.playerPass || "").trim() === p && u !== ""
      );
      if (found) {
        session = { role: "player", charId: found.id };
        activeId = found.id;
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        applySessionUI();
        render();
        if (!found.introSeen) openReveal(true);
        return;
      }

      $("loginError").textContent = "Usuário ou senha inválidos.";
    };

    $("btnLogout").onclick = () => {
      session = null;
      localStorage.removeItem(SESSION_KEY);
      $("loginPass").value = "";
      applySessionUI();
    };

    $("btnToggleMute").onclick = () => { window.SFX?.toggle(); updateMuteBtn(); };

    const simpleMap = {
      charName: "name", charPlayer: "player", charOficio: "oficio",
      charGrau: "grau", charAge: "age", charOrigin: "origin",
      charOath: "oath", charAnchor: "anchor", charGear: "gear",
      charTorments: "torments", charScars: "scars", charNotes: "notes",
      charSecret: "secret", charCampaign: "campaignId",
      charLoginUser: "playerUser", charLoginPass: "playerPass"
    };
    Object.entries(simpleMap).forEach(([id, key]) => {
      $(id).addEventListener("input", () => {
        const c = activeChar();
        if (key === "secret" && !isMaster()) return;
        c[key] = ["grau", "age"].includes(key) ? Number($(id).value) : $(id).value;
        saveAll();
        if (["name", "oficio", "grau", "campaignId"].includes(key)) render();
      });
    });

    $("charIntroSeen").onchange = () => { activeChar().introSeen = $("charIntroSeen").checked; saveAll(); };
    $("hpCur").oninput = () => { activeChar().hpCur = Math.max(0, Number($("hpCur").value)); saveAll(); render(); };
    $("stamCur").oninput = () => { activeChar().stamCur = Math.max(0, Number($("stamCur").value)); saveAll(); render(); };
    $("sanCur").oninput = () => { activeChar().sanCur = Math.max(0, Number($("sanCur").value)); saveAll(); render(); };
    $("armorBonus").oninput = () => { activeChar().armor = Math.max(0, Number($("armorBonus").value)); saveAll(); render(); };

    document.querySelectorAll("[data-vital]").forEach((btn) => {
      btn.onclick = () => {
        const c = activeChar();
        const v = btn.dataset.vital;
        const delta = btn.dataset.delta;
        if (delta === "-max") c.sanLostMax = (c.sanLostMax || 0) + 1;
        else {
          const n = Number(delta);
          if (v === "hp") c.hpCur = Math.max(0, c.hpCur + n);
          if (v === "stam") c.stamCur = Math.max(0, c.stamCur + n);
          if (v === "san") c.sanCur = Math.max(0, c.sanCur + n);
        }
        saveAll(); render();
      };
    });

    $("tokenUpload").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => { activeChar().token = reader.result; saveAll(); render(); };
      reader.readAsDataURL(f);
    };
    $("tokenUrl").onchange = () => { activeChar().token = $("tokenUrl").value.trim(); saveAll(); render(); };

    $("characterSelect").onchange = () => { activeId = $("characterSelect").value; render(); };
    $("btnNewChar").onclick = () => {
      const campId = $("filterCampaign").value !== "all" ? $("filterCampaign").value : campaigns[0].id;
      const novo = createDefaultChar({ name: "Novo Exorcista", player: "", campaignId: campId, playerUser: "", playerPass: "", introSeen: false });
      chars.push(novo); activeId = novo.id; saveAll(); render();
    };
    $("btnAddWeapon").onclick = () => {
      activeChar().weapons.push({ name: "Revólver .38", dmg: "2d6", crit: "20", range: "Médio" });
      saveAll(); render();
    };

    document.querySelectorAll(".tab").forEach((t) => {
      t.onclick = () => {
        document.querySelectorAll(".tab, .tab-panel").forEach((el) => el.classList.remove("active"));
        t.classList.add("active");
        $(`tab-${t.dataset.tab}`).classList.add("active");
      };
    });

    $("btnMixRoll").onclick = rollComposite;
    $("btnRollInit").onclick = () => rollAttributeTest(activeChar().attrs.REF, 0, "Iniciativa (Reflexo)");
    $("btnCloseToast").onclick = () => $("diceToast").classList.remove("show");

    $("btnReveal").onclick = () => openReveal(false);
    $("btnCloseReveal").onclick = () => $("revealModal").classList.remove("open");
    $("btnStartSheet").onclick = () => $("revealModal").classList.remove("open");

    $("btnMasterPanel").onclick = () => { renderSelects(); renderMasterPanel(); $("masterModal").classList.add("open"); };
    $("btnCloseMaster").onclick = () => $("masterModal").classList.remove("open");
    $("filterCampaign").onchange = renderMasterPanel;

    $("btnAddCampaign").onclick = async () => {
      const name = $("newCampaignName").value.trim();
      if (!name) return;
      const camp = { id: `camp-${uid().slice(0, 8)}`, name, description: "" };
      campaigns.push(camp);
      $("newCampaignName").value = "";
      saveAll(false);
      if (window.CLOUD_DB.enabled) await window.CLOUD_DB.saveCampaign(camp);
      renderSelects();
      renderMasterPanel();
    };

    $("btnExportJson").onclick = () => {
      const blob = new Blob([JSON.stringify({ campaigns, chars }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "o-oitavo-pecado-backup.json";
      a.click();
    };
    $("importJsonInput").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(r.result);
          if (Array.isArray(parsed)) chars = parsed;
          else if (parsed.chars) { chars = parsed.chars; if (parsed.campaigns?.length) campaigns = parsed.campaigns; }
          activeId = chars[0].id;
          saveAll(); render(); renderMasterPanel();
        } catch (_) { alert("Arquivo JSON inválido."); }
      };
      r.readAsText(f);
    };
    $("btnDeleteChar").onclick = async () => {
      if (chars.length <= 1) return alert("Mantenha pelo menos uma ficha.");
      const c = activeChar();
      if (!confirm(`Excluir a ficha de ${c.name}?`)) return;
      if (window.CLOUD_DB.enabled) await window.CLOUD_DB.removeChar(c.id).catch(console.warn);
      chars = chars.filter((x) => x.id !== c.id);
      activeId = chars[0].id;
      saveAll(false); render(); renderMasterPanel();
    };
  }

  // BOOT
  loadLocal();
  updateMuteBtn();
  bindStatic();
  applySessionUI();
  render();

  window.addEventListener("load", async () => {
    const ok = await window.CLOUD_DB.init((remote) => {
      if (remote.campaigns?.length) campaigns = remote.campaigns;
      if (remote.chars?.length) {
        chars = remote.chars;
        if (session?.role === "player") {
          const own = chars.find((c) => c.id === session.charId);
          if (own) activeId = own.id;
        } else if (!chars.find((c) => c.id === activeId)) {
          activeId = chars[0].id;
        }
      }
      saveAll(false);
      applySessionUI();
      render();
      if ($("masterModal").classList.contains("open")) renderMasterPanel();
    });
    if (ok) {
      const badge = $("syncStatus");
      badge.classList.remove("offline");
      badge.classList.add("online");
      badge.innerHTML = `<span class="dot"></span> Supabase Ao Vivo`;
    }
  });
})();