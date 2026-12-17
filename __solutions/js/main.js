((g) => {
  const canvas = document.querySelector("canvas"),
    ctx = (g.ctx = canvas.getContext("2d"));
  function resize() {
    let d = devicePixelRatio;
    canvas.width = innerWidth * d;
    canvas.height = innerHeight * d;
    g.w = innerWidth;
    g.h = innerHeight;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  resize();
  window.onresize = resize;
  g.best = 0;
  try {
    g.best = Number(localStorage.getItem("snowFelony")) || 0;
  } catch (_) {}
  function save() {
    g.best = Math.max(g.best, g.state.cash);
    try {
      localStorage.setItem("snowFelony", g.best);
    } catch (_) {}
  }
  g.mouse = { down: false };
  function clear() {
    g.mouse.down = g.mouse.tap = g.throwTap = false;
    for (let key in g.keys) delete g.keys[key];
  }
  function mode(m) {
    clear();
    g.mode = m;
    g.audio(g.state);
  }
  function start() {
    if (g.state) save();
    g.state = g.city();
    mode("play");
  }
  g.end = (m) => {
    save();
    mode(m);
  };
  window.onkeydown = (e) => {
    let k = e.code;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.repeat) return;
    g.unlock();
    if (k === "KeyM") g.sound = !g.sound;
    if (k === "KeyN") g.music = !g.music;
    if (k === "KeyR" || (k === "Enter" && !["play", "pause"].includes(g.mode)))
      return start();
    if (["KeyP", "Escape"].includes(k)) {
      if (g.mode === "play") mode("pause");
      else if (g.mode === "pause") mode("play");
      return;
    }
    if (g.mode === "play") {
      g.keys[k] = true;
      if (k === "KeyJ" || k === "Enter") g.throwTap = true;
      if (k === "KeyE" || k === "KeyF") g.swap(g.state);
    }
  };
  window.onkeyup = (e) => delete g.keys[e.code];
  window.onblur = () => {
    if (g.mode === "play") mode("pause");
  };
  window.onpagehide = () => {
    if (g.state) save();
  };
  window.onmousemove = (e) =>
    Object.assign(g.mouse, { x: e.clientX, y: e.clientY });
  window.onmousedown = (e) => {
    if (e.button) return;
    g.unlock();
    if (g.mode === "pause") mode("play");
    else if (g.mode !== "play") start();
    else {
      window.onmousemove(e);
      g.mouse.down = g.mouse.tap = true;
    }
  };
  window.onmouseup = () => (g.mouse.down = false);
  let last = performance.now();
  function frame(t) {
    let dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    if (g.mode === "play") g.tick(g.state, dt);
    if (g.mode === "title") g.title(t / 1000);
    else g.draw(g.state);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})(Snow);
