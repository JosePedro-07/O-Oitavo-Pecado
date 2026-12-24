(() => {
  let ctx = null;
  let muted = localStorage.getItem("oop_muted") === "1";

  const ensureCtx = () => {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  };

  window.SFX = {
    isMuted: () => muted,
    toggle() {
      muted = !muted;
      localStorage.setItem("oop_muted", muted ? "1" : "0");
      return muted;
    },

    reveal() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;

      // Sub-grave dramático
      const sub = c.createOscillator();
      const subGain = c.createGain();
      sub.type = "sawtooth";
      sub.frequency.setValueAtTime(62, now);
      sub.frequency.exponentialRampToValueAtTime(34, now + 1.8);
      const filter = c.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(220, now);
      filter.frequency.exponentialRampToValueAtTime(75, now + 1.8);
      subGain.gain.setValueAtTime(0.001, now);
      subGain.gain.linearRampToValueAtTime(0.28, now + 0.08);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
      sub.connect(filter).connect(subGain).connect(c.destination);
      sub.start(now);
      sub.stop(now + 2.3);

      // Acorde sombrio Art Déco (Ré menor)
      [146.83, 220, 261.63, 349.23].forEach((freq, i) => {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = i % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + 0.12 + i * 0.06);
        g.gain.setValueAtTime(0.001, now + 0.12 + i * 0.06);
        g.gain.linearRampToValueAtTime(0.055, now + 0.45 + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, now + 2.6);
        osc.connect(g).connect(c.destination);
        osc.start(now + 0.12 + i * 0.06);
        osc.stop(now + 2.7);
      });
    },

    diceRoll(kind = "normal") {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;

      // Cliques simulando dado batendo na mesa
      for (let i = 0; i < 6; i++) {
        const t = now + i * 0.055 + Math.random() * 0.02;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(320 + Math.random() * 480, t);
        osc.frequency.exponentialRampToValueAtTime(110, t + 0.04);
        g.gain.setValueAtTime(0.09, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
        osc.connect(g).connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.05);
      }

      if (kind === "crit") {
        [587.33, 880, 1174.66].forEach((f, i) => {
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, now + 0.34 + i * 0.07);
          g.gain.setValueAtTime(0.001, now + 0.34 + i * 0.07);
          g.gain.linearRampToValueAtTime(0.11, now + 0.38 + i * 0.07);
          g.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
          osc.connect(g).connect(c.destination);
          osc.start(now + 0.34 + i * 0.07);
          osc.stop(now + 1.3);
        });
      } else if (kind === "fail") {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(135, now + 0.34);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.95);
        const f = c.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.setValueAtTime(280, now + 0.34);
        g.gain.setValueAtTime(0.14, now + 0.34);
        g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
        osc.connect(f).connect(g).connect(c.destination);
        osc.start(now + 0.34);
        osc.stop(now + 1.05);
      }
    }
  };
})();