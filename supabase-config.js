const SUPABASE_URL = "https://izsrhfjbwjxvmwjwjiea.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_dy1wyw0z23129k3MKIupOQ_BrXwRGxt";

const toDbRow = (c) => ({
  id: c.id,
  name: c.name || "Sem Nome",
  player: c.player || "",
  oficio: c.oficio,
  grau: Number(c.grau) || 0,
  age: Number(c.age) || 24,
  origin: c.origin || "",
  oath: c.oath || "",
  anchor: c.anchor || "",
  token: c.token || "",
  attrs: c.attrs || {},
  skills: c.skills || {},
  hp_cur: Number(c.hpCur) || 0,
  stam_cur: Number(c.stamCur) || 0,
  san_cur: Number(c.sanCur) || 0,
  san_lost_max: Number(c.sanLostMax) || 0,
  armor: Number(c.armor) || 0,
  resonance: c.resonance || {},
  ritos: c.ritos || [],
  abilities: c.abilities || [],
  weapons: c.weapons || [],
  gear: c.gear || "",
  torments: c.torments || "",
  scars: c.scars || "",
  notes: c.notes || "",
  secret: c.secret || ""
});

const fromDbRow = (r) => ({
  id: r.id,
  name: r.name,
  player: r.player,
  oficio: r.oficio,
  grau: r.grau,
  age: r.age,
  origin: r.origin,
  oath: r.oath,
  anchor: r.anchor,
  token: r.token,
  attrs: r.attrs || {},
  skills: r.skills || {},
  hpCur: r.hp_cur,
  stamCur: r.stam_cur,
  sanCur: r.san_cur,
  sanLostMax: r.san_lost_max,
  armor: r.armor,
  resonance: r.resonance || {},
  ritos: r.ritos || [],
  abilities: r.abilities || [],
  weapons: r.weapons || [],
  gear: r.gear || "",
  torments: r.torments || "",
  scars: r.scars || "",
  notes: r.notes || "",
  secret: r.secret || ""
});

window.CLOUD_DB = {
  enabled: false,
  client: null,

  async init(onRemoteUpdate) {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.includes("COLE_AQUI")) {
      return false;
    }

    try {
      const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
      this.client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      this.enabled = true;

      const fetchAll = async () => {
        const { data, error } = await this.client.from("exorcistas").select("*").order("name");
        if (!error && data && onRemoteUpdate) onRemoteUpdate(data.map(fromDbRow));
      };

      await fetchAll();

      this.client
        .channel("exorcistas-live")
        .on("postgres_changes", { event: "*", schema: "public", table: "exorcistas" }, () => {
          fetchAll();
        })
        .subscribe();

      return true;
    } catch (err) {
      console.warn("Supabase indisponível, usando modo local:", err);
      return false;
    }
  },

  async saveChar(char) {
    if (!this.enabled) return;
    await this.client.from("exorcistas").upsert(toDbRow(char));
  },

  async removeChar(id) {
    if (!this.enabled) return;
    await this.client.from("exorcistas").delete().eq("id", id);
  }
};