(() => {
  const STORAGE_KEY = "o_oitavo_pecado_fichas_v1";
  const D = window.GAME_DATA;

  const createDefaultChar = (overrides = {}) => ({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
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
    ...overrides
  });

  let chars = [];
  let activeId = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);
  const activeChar = () => chars.find((c) => c.id === activeId) || chars[0];

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        chars = JSON.parse(raw);
      }
    } catch (_) {}
    if (!chars.length) chars = [createDefaultChar()];
    activeId = chars[0].id;
  }

  function saveAll(pushCloud = true) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chars));
    const c = activeChar();
    if (pushCloud && window.CLOUD_DB.enabled && c) {
      window.CLOUD_DB.saveChar(c).catch(console.warn);
    }
  }

  function calcDerived(c) {
    const o = D.oficios[c.oficio] || D.oficios.Verbo;
    const g = Math.max(0, Number(c.grau) || 0);
    const hpMax = o.hpBase + c.attrs.COR + Math.max(0, g - 1) * o.hpPerGrau;
    const stamMax = o.stamBase + c.attrs.ALM + Math.max(0, g - 1) * o.stamPerGrau;
    const sanMax = Math.max(1, o.sanBase + c.attrs.ALM * 3 - (c.sanLostMax || 0));
    const def = 10 + c.attrs.REF + (Number(c.armor) || 0);
    return {
      hpMax: g === 0 ? Math.ceil(hpMax / 2) : hpMax,
      stamMax, sanMax, def
    };
  }

  function rollD20(diceCount, bonus, mode = "normal", title = "Teste") {
    let count = Number(diceCount) || 0;
    if (mode === "adv") count += 1;
    if (mode === "dis") count -= 1;

    let rolls = [];
    let kept = 0;
    if (count <= 0) {
      rolls = [rand20(), rand20()];
      kept = Math.min(...rolls);
    } else {
      for (let i = 0; i < count; i++) rolls.push(rand20());
      kept = Math.max(...rolls);
    }

    const total = kept + (Number(bonus) || 0);
    const isCrit = kept === 20;
    const isFail = rolls.every((r) => r === 1);

    const toast = $("diceToast");
    toast.className = "dice-toast show" + (isCrit ? " crit" : isFail ? " fail" : "");
    $("diceTitle").textContent = isCrit ? `${title} · CRÍTICO!` : isFail ? `${title} · DESASTRE!` : title;
    $("diceTotal").textContent = total;
    $("diceBreakdown").textContent = `Dados: [${rolls.join(", ")}] · Maior/Menor: ${kept} ${bonus >= 0 ? "+" : ""}${bonus}`;

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 6500);
  }
  const rand20 = () => Math.floor(Math.random() * 20) + 1;

  function renderSelects() {
    const sel = $("characterSelect");
    sel.innerHTML = chars.map((c) => `<option value="${c.id}" ${c.id === activeId ? "selected" : ""}>${c.name || "Sem Nome"}</option>`).join("");
    const of = $("charOficio");
    if (!of.options.length) {
      of.innerHTML = Object.keys(D.oficios).map((k) => `<option value="${k}">${k}</option>`).join("");
    }
  }

  function render() {
    const c = activeChar();
    if (!c) return;
    renderSelects();
    const d = calcDerived(c);

    $("charName").value = c.name || "";
    $("charPlayer").value = c.player || "";
    $("charOficio").value = c.oficio;
    $("charGrau").value = c.grau;
    $("charAge").value = c.age || 24;
    $("charOrigin").value = c.origin || "";
    $("charOath").value = c.oath || "";
    $("charAnchor").value = c.anchor || "";
    $("tokenUrl").value = c.token && !c.token.startsWith("data:") ? c.token : "";

    const frame = $("tokenFrame");
    if (c.token) {
      $("tokenPreview").src = c.token;
      frame.classList.add("has-img");
    } else {
      frame.classList.remove("has-img");
    }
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

    // Atributos
    $("attributesGrid").innerHTML = D.attributes.map((a) => `
      <div class="attr-box">
        <label>${a.label}</label>
        <input type="number" min="0" max="5" value="${c.attrs[a.key] ?? 1}" data-attr="${a.key}" />
        <small>${a.desc}</small>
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
    $("charSecret").value = c.secret || "";

    bindDynamic();
  }

  function bindDynamic() {
    const c = activeChar();
    document.querySelectorAll("[data-attr]").forEach((el) => {
      el.onchange = () => { c.attrs[el.dataset.attr] = Math.max(0, Math.min(5, Number(el.value) || 0)); saveAll(); render(); };
    });
    document.querySelectorAll("[data-skill]").forEach((el) => {
      el.onchange = () => { c.skills[el.dataset.skill] = Number(el.value); saveAll(); };
    });
    document.querySelectorAll("[data-roll-skill]").forEach((el) => {
      el.onclick = () => {
        const s = el.dataset.rollSkill;
        const a = el.dataset.rollAttr;
        rollD20(c.attrs[a] ?? 1, c.skills[s] || 0, "normal", `${s} (${a})`);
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
    $("masterGrid").innerHTML = chars.map((c) => {
      const d = calcDerived(c);
      const topSin = D.sins.map((s) => ({ n: s.name, v: c.resonance[s.key] || 0 })).sort((a, b) => b.v - a.v)[0];
      return `
        <div class="master-card" data-pick="${c.id}">
          <h3>${c.name || "Sem Nome"}</h3>
          <span class="muted">${c.oficio} · Grau ${c.grau} · ${c.player || ""}</span>
          <div class="master-stats">
            VIDA: ${c.hpCur}/${d.hpMax}<br/>
            FÔLEGO: ${c.stamCur}/${d.stamMax}<br/>
            SAN: ${c.sanCur}/${d.sanMax} · DEF: ${d.def}<br/>
            Maior Ress.: ${topSin.v > 0 ? `${topSin.n} (${topSin.v})` : "Nenhuma"}
          </div>
        </div>
      `;
    }).join("");
    document.querySelectorAll("[data-pick]").forEach((el) => {
      el.onclick = () => { activeId = el.dataset.pick; $("masterModal").classList.remove("open"); render(); };
    });
  }

  // STATIC EVENTS
  function bindStatic() {
    const simpleMap = {
      charName: "name", charPlayer: "player", charOficio: "oficio",
      charGrau: "grau", charAge: "age", charOrigin: "origin",
      charOath: "oath", charAnchor: "anchor", charGear: "gear",
      charTorments: "torments", charScars: "scars", charNotes: "notes", charSecret: "secret"
    };
    Object.entries(simpleMap).forEach(([id, key]) => {
      $(id).addEventListener("input", () => {
        const c = activeChar();
        c[key] = ["grau", "age"].includes(key) ? Number($(id).value) : $(id).value;
        saveAll();
        if (["name", "oficio", "grau"].includes(key)) render();
      });
    });

    $("hpCur").oninput = () => { activeChar().hpCur = Math.max(0, Number($("hpCur").value)); saveAll(); render(); };
    $("stamCur").oninput = () => { activeChar().stamCur = Math.max(0, Number($("stamCur").value)); saveAll(); render(); };
    $("sanCur").oninput = () => { activeChar().sanCur = Math.max(0, Number($("sanCur").value)); saveAll(); render(); };
    $("armorBonus").oninput = () => { activeChar().armor = Math.max(0, Number($("armorBonus").value)); saveAll(); render(); };

    document.querySelectorAll("[data-vital]").forEach((btn) => {
      btn.onclick = () => {
        const c = activeChar();
        const v = btn.dataset.vital;
        const delta = btn.dataset.delta;
        if (delta === "-max") { c.sanLostMax = (c.sanLostMax || 0) + 1; }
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
      const novo = createDefaultChar({ name: "Novo Exorcista", player: "" });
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

    $("btnQuickRoll").onclick = () => rollD20($("quickDiceCount").value, $("quickDiceBonus").value, $("quickDiceMode").value, "Rolagem Rápida");
    $("btnRollInit").onclick = () => rollD20(activeChar().attrs.REF, 0, "normal", "Iniciativa (Reflexo)");
    $("btnCloseToast").onclick = () => $("diceToast").classList.remove("show");

    $("btnReveal").onclick = () => {
      const c = activeChar();
      $("revealToken").src = c.token || "";
      $("revealName").textContent = c.name || "Exorcista";
      $("revealMeta").textContent = `${c.oficio} · Grau ${c.grau} · ${c.origin || "Origem desconhecida"}`;
      $("revealOath").textContent = c.oath ? `"${c.oath}"` : "";
      $("revealModal").classList.add("open");
    };
    $("btnCloseReveal").onclick = () => $("revealModal").classList.remove("open");

    $("btnMasterPanel").onclick = () => { renderMasterPanel(); $("masterModal").classList.add("open"); };
    $("btnCloseMaster").onclick = () => $("masterModal").classList.remove("open");

    $("btnExportJson").onclick = () => {
      const blob = new Blob([JSON.stringify(chars, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "o-oitavo-pecado-fichas.json";
      a.click();
    };
    $("importJsonInput").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(r.result);
          if (Array.isArray(parsed) && parsed.length) {
            chars = parsed; activeId = chars[0].id; saveAll(); render(); renderMasterPanel();
          }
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
  bindStatic();
  render();

  window.addEventListener("load", async () => {
    const ok = await window.CLOUD_DB.init((remoteList) => {
      if (remoteList.length) {
        chars = remoteList;
        if (!chars.find((c) => c.id === activeId)) activeId = chars[0].id;
        saveAll(false);
        render();
        if ($("masterModal").classList.contains("open")) renderMasterPanel();
      }
    });
    if (ok) {
      const badge = $("syncStatus");
      badge.classList.remove("offline");
      badge.classList.add("online");
      badge.innerHTML = `<span class="dot"></span> Supabase Ao Vivo`;
    }
  });
})();