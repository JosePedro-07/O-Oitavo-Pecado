(() => {
  const STORAGE_CHARS = "o_oitavo_pecado_fichas_v1";
  const STORAGE_CAMPS = "o_oitavo_pecado_campanhas_v1";
  const SESSION_KEY = "o_oitavo_pecado_sessao_v1";
  const MASTER_PASS_KEY = "o_oitavo_pecado_master_pass";

  const DEFAULT_MASTER = { user: "mestre", pass: "vigilia1929" };

  window.CORE = {
    getMasterCreds() {
      return {
        user: DEFAULT_MASTER.user,
        pass: localStorage.getItem(MASTER_PASS_KEY) || DEFAULT_MASTER.pass
      };
    },

    setMasterPass(newPass) {
      if (newPass && newPass.trim()) {
        localStorage.setItem(MASTER_PASS_KEY, newPass.trim());
      }
    },

    getSession() {
      try {
        return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      } catch (_) {
        return null;
      }
    },

    setSession(session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    },

    logout() {
      localStorage.removeItem(SESSION_KEY);
      window.location.href = "index.html";
    },

    requireAuth(masterOnly = false) {
      const s = this.getSession();
      if (!s) {
        window.location.href = "index.html";
        return null;
      }
      if (masterOnly && s.role !== "master") {
        window.location.href = "home.html";
        return null;
      }
      return s;
    },

    loadLocal() {
      let chars = [];
      let campaigns = [];
      try {
        chars = JSON.parse(localStorage.getItem(STORAGE_CHARS) || "[]");
        campaigns = JSON.parse(localStorage.getItem(STORAGE_CAMPS) || "[]");
      } catch (_) {}
      if (!campaigns.length) {
        campaigns = [{ id: "camp-default", name: "O Oitavo Pecado — Mesa Principal", description: "" }];
      }
      return { chars, campaigns };
    },

    saveLocal(chars, campaigns) {
      if (chars) localStorage.setItem(STORAGE_CHARS, JSON.stringify(chars));
      if (campaigns) localStorage.setItem(STORAGE_CAMPS, JSON.stringify(campaigns));
    },

    uid() {
      return crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
    },

    param(name) {
      return new URLSearchParams(window.location.search).get(name);
    },

    async initCloud(onUpdate) {
      if (!window.CLOUD_DB) return false;
      const ok = await window.CLOUD_DB.init((remote) => {
        if (remote.chars) localStorage.setItem(STORAGE_CHARS, JSON.stringify(remote.chars));
        if (remote.campaigns?.length) localStorage.setItem(STORAGE_CAMPS, JSON.stringify(remote.campaigns));
        if (onUpdate) onUpdate(remote);
      });
      return ok;
    }
  };
})();