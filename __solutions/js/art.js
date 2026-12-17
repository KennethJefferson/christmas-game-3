((g) => {
  const c = document.querySelector("canvas").getContext("2d"),
    ink = "#101d39",
    white = "#fffbe8",
    gold = "#ffda51",
    mint = "#47ffd0",
    red = "#ff3959";
  function box(x, y, w, h, color, r = 0) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function dot(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  }
  function poly(color, ...pts) {
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fill();
  }
  function label(t, x, y, size, color = white, align = "center") {
    c.font = "900 " + size + "px Arial";
    c.textAlign = align;
    c.fillStyle = color;
    c.fillText(t, x, y);
  }
  function pine(x, y, r) {
    dot(x + 4, y + 7, r, "#19356044");
    for (let i = 0; i < 3; i++) {
      let a = r * (1 - i * 0.22);
      for (let j = 0; j < 8; j++) {
        let t = (j * Math.PI) / 4 + i;
        dot(
          x + Math.cos(t) * a * 0.59,
          y + Math.sin(t) * a * 0.59 - i * 4,
          a * 0.42,
          ["#105065", "#12736e", "#179483"][i],
        );
        dot(
          x + Math.cos(t) * a * 0.59,
          y + Math.sin(t) * a * 0.59 - i * 4 - 3,
          a * 0.27,
          "#d7faff",
        );
      }
      dot(x, y - i * 4, a * 0.57, "#14716d");
    }
    dot(x, y - 10, 6, white);
  }
  function road(x, y) {
    c.save();
    c.translate(x, y);
    box(-20, -94, 640, 188, "#90aec9");
    box(-20, -87, 640, 174, "#fff");
    box(-20, -82, 640, 164, "#455b79");
    for (let i of [-64, -25, 25, 64]) box(0, i, 600, 6, "#546b86");
    for (let i = 112; i < 490; i += 46) box(i, -2, 24, 4, "#ffdf87");
    for (let i of [91, 488])
      for (let j = -72; j < 74; j += 18) box(i, j, 21, 10, "#c8dfec");
    c.restore();
  }
  function roof(b) {
    let { x, y, w, h, t } = b;
    box(x + 10, y + 18, w, h, "#4b689880", 7);
    box(x, y, w, h, ink, 6);
    box(
      x + 3,
      y + 3,
      w - 6,
      h - 16,
      ["#bb3b57", "#168978", "#4764a5", "#b65848"][t],
      5,
    );
    for (let i = 12; i < w; i += 24) box(x + i, y + h - 12, 13, 8, gold);
    box(x + 9, y + 9, w - 18, h - 32, "#bbd6eb", 4);
    box(x + 9, y + 9, w - 18, h - 45, "#effaff", 5);
    box(x + 32, y + 50, 62, 43, "#8eaec9", 5);
    for (let i = 0; i < 5; i++) box(x + 39, y + 56 + i * 7, 48, 4, "#50698b");
    box(x + 82, y + 190, 32, 35, "#9d4a52");
    box(x + 78, y + 187, 40, 29, white);
    box(x + 86, y + 192, 24, 18, ink);
    for (let i = 0; i < 280; i += 18)
      for (let j of [4, w - 4])
        dot(x + j, y + i + 5, 4, [gold, mint, red][(i / 18) % 3]);
  }
  function vehicle(v, t) {
    c.save();
    c.translate(v.x, v.y);
    c.rotate(v.a);
    let truck = v.type === 1 || v.type === 2,
      l = truck ? 34 : 28;
    if (v.role !== "parked") {
      let grad = c.createLinearGradient(l, 0, 155, 0);
      grad.addColorStop(0, "#fffcc088");
      grad.addColorStop(1, "#fffec000");
      poly(grad, l, -14, 155, -58, 155, 58, l, 14);
    }
    box(-l + 2, -15, l * 2, 37, "#09152a66", 9);
    for (let i of [-1, 1])
      for (let j of [-1, 1]) box(i * 17 - 6, j * 16 - 3, 13, 6, ink, 2);
    box(-l, -17, l * 2, 34, ink, 7);
    box(-l + 2, -15, 2 * l - 4, 30, v.color, 6);
    for (let i of [-12, 7]) {
      box(l - 4, i, 5, 6, white, 2);
      box(-l, i, 4, 6, red);
    }
    box(-19, -13, 36, 26, ink, 6);
    box(8, -11, 6, 22, "#63bdd9", 2);
    box(-12, -12, 18, 24, v.type === 3 ? white : v.color, 3);
    if (truck) {
      box(-31, -15, 35, 30, v.type === 2 ? "#ffe0ba" : "#854928", 2);
      label(v.type === 2 ? "☕" : "///", -14, 5, 16, ink);
    }
    if (v.type === 1) {
      box(32, -23, 8, 46, ink);
      box(35, -22, 5, 44, gold);
    }
    if (v.type === 0) for (let y of [-6, 3]) box(-27, y, 53, 3, white);
    if (v.type === 3)
      for (let i of [-1, 1]) {
        let color = i < 0 ? red : "#26acff";
        if (Math.sin(t * 16) * i > 0) {
          c.shadowBlur = 18;
          c.shadowColor = color;
        }
        box(-6, i * 7 - 6, 8, 12, color);
        c.shadowBlur = 0;
      }
    if (v.stun > 0) label("✦", 0, -23, 22, gold);
    c.restore();
  }
  function person(p, hero) {
    c.save();
    c.translate(p.x, p.y);
    c.rotate(p.a);
    if (hero) dot(0, 0, 18, ink);
    dot(1, 3, 13, "#20395b55");
    for (let i of [-1, 1]) dot(5, i * 9, 5, hero ? white : "#165461");
    dot(0, 0, 11, hero ? red : "#149b64");
    dot(5, 0, 7, "#ffc49a");
    box(0, -9, 4, 18, white, 2);
    dot(-5, 0, 8, hero ? red : "#0a795b");
    dot(-13, 0, 4, white);
    c.restore();
  }
  function scene(s, p, target) {
    let visible = (o) =>
      Math.abs(o.x - p.x) < g.w / g.zoom / 2 + 470 &&
      Math.abs(o.y - p.y) < g.h / g.zoom / 2 + 470;
    box(0, 0, g.size, g.size, "#c4deef");
    for (let x = 0; x <= 3600; x += 600)
      for (let y = 0; y <= 3600; y += 600) {
        if (!visible({ x: x + 300, y: y + 300 })) continue;
        road(x, y);
        c.save();
        c.translate(x, y);
        c.rotate(Math.PI / 2);
        road(0, 0);
        c.restore();
      }
    for (let x = 0; x <= 3600; x += 600)
      for (let y = 0; y <= 3600; y += 600)
        box(x - 81, y - 81, 162, 162, "#455b79");
    for (let b of s.buildings) if (visible(b)) roof(b);
    for (let o of s.parks)
      if (visible(o)) {
        dot(o.x, o.y, 162, "#92cbd9");
        dot(o.x, o.y, 152, "#daf6fc");
        pine(o.x, o.y, 72);
        label("★", o.x, o.y, 36, gold);
      }
    let { x, y } = g.garage;
    c.shadowBlur = 24;
    c.shadowColor = mint;
    box(x - 86, y - 45, 172, 90, ink, 10);
    c.shadowBlur = 0;
    box(x - 80, y - 39, 160, 78, mint, 8);
    label("CHIMNEY", x, y - 6, 19, ink);
    label("PAINT-N-SPRAY", x, y + 16, 15, ink);
    for (let o of s.props)
      if (visible(o)) {
        let { x, y } = o;
        dot(x + 4, y + 5, 14, "#436e9644");
        if (o.kind === "tree") pine(x, y, 32);
        if (o.kind === "gift") {
          box(x - 14, y - 14, 28, 28, "#c82449", 3);
          box(x - 3, y - 14, 6, 28, gold);
          box(x - 14, y - 3, 28, 6, gold);
        }
        if (o.kind === "lamp") {
          dot(x, y, 10, ink);
          c.shadowColor = gold;
          c.shadowBlur = 18;
          dot(x, y, 7, gold);
          c.shadowBlur = 0;
        }
        if (o.kind === "snowman") {
          dot(x, y, 15, "white");
          dot(x, y - 4, 10, ink);
          dot(x, y + 6, 3, "orange");
        }
      }
    for (let o of s.tracks) {
      c.strokeStyle = "rgba(18,28,45," + o.life * 0.17 + ")";
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(o.x, o.y);
      c.lineTo(o.x + o.vx, o.y + o.vy);
      c.stroke();
    }
    for (let e of s.elves) if (visible(e)) person(e, false);
    for (let v of s.cars) if (visible(v)) vehicle(v, s.time);
    if (!s.ride) person(p, true);
    if (target) {
      c.strokeStyle = gold;
      c.lineWidth = 4;
      c.beginPath();
      c.arc(target.x, target.y, 43 + 6 * Math.sin(s.time * 5), 0, 7);
      c.stroke();
    }
    for (let b of s.shots) dot(b.x, b.y, 7, "white");
    for (let o of s.effects)
      if (o.text) {
        box(o.x - 46, o.y - 20, 92, 27, ink, 6);
        label(o.text, o.x, o.y, 19, mint);
      } else dot(o.x, o.y, 4, gold);
  }
  function hud(s, p, target) {
    let w = g.w,
      h = g.h;
    box(20, 20, 316, 85, ink, 12);
    label("STREET JOB   /   0" + (s.job + 1), 36, 46, 13, gold, "left");
    label(
      (s.job === 1 && p.type !== 2 ? "Get another cocoa van" : g.jobs[s.job]) +
        (s.job === 2
          ? "   " + s.count + "/6"
          : s.job === 3
            ? "   " + Math.ceil(20 - s.count) + "s"
            : ""),
      36,
      81,
      19,
      white,
      "left",
    );
    box(w - 216, 20, 196, 85, ink, 12);
    label(
      "$" + s.cash + (s.chain > 0 ? "   ×" + s.combo : ""),
      w - 38,
      54,
      27,
      mint,
      "right",
    );
    for (let i = 0; i < 5; i++)
      label("★", w - 188 + i * 35, 91, 28, i < g.stars(s) ? gold : "#485777");
    let m = 166,
      x = w - m - 20,
      y = h - m - 20,
      k = m / 3600;
    box(x - 6, y - 6, m + 12, m + 12, ink, 9);
    for (let i = 0; i <= 6; i++) {
      box(x + (i * m) / 6 - 3, y, 6, m, "#455e7c");
      box(x, y + (i * m) / 6 - 3, m, 6, "#455e7c");
    }
    function blip(o, r, color) {
      dot(x + o.x * k, y + o.y * k, r, color);
    }
    for (let v of s.cars)
      if (v.role === "cop" || v.role === "block") blip(v, 4, red);
    label("G", x + g.garage.x * k, y + g.garage.y * k + 5, 16, mint);
    if (target) {
      blip(target, 6 + 2 * Math.sin(s.time * 5), gold);
      let dx = target.x - p.x,
        dy = target.y - p.y;
      c.save();
      c.translate(g.screenX, g.screenY);
      c.rotate(Math.atan2(dy, dx));
      let r = Math.min(148, Math.max(57, Math.hypot(dx, dy) * g.zoom - 50));
      c.translate(r, 0);
      poly(ink, 17, 0, -13, -15, -8, 0, -13, 15);
      poly(gold, 12, 0, -9, -10, -5, 0, -9, 10);
      c.restore();
    }
    blip(p, 5, ink);
    blip(p, 3, "white");
    box(20, h - 87, 304, 67, ink, 10);
    let nearby = s.cars.some((v) => g.dist(v, p) < 66);
    label(
      s.ride
        ? p.name + "   /   " + Math.ceil(p.hp) + "%"
        : nearby
          ? "E   Take vehicle"
          : "On foot   /   J   Throw",
      36,
      h - 59,
      18,
      white,
      "left",
    );
    label(
      "M  SFX " +
        (g.sound ? "ON" : "OFF") +
        "     N  MUSIC " +
        (g.music ? "ON" : "OFF") +
        "     P  PAUSE",
      36,
      h - 35,
      12,
      mint,
      "left",
    );
    if (s.arrest > 0 || s.banner > 0) {
      box(w / 2 - 135, 120, 270, 40, ink, 10);
      label(
        s.arrest > 0 ? "BUSTED IN " + Math.ceil(3 - s.arrest) : s.notice,
        w / 2,
        147,
        19,
        gold,
      );
    }
    if (g.mode !== "play") {
      box(0, 0, w, h, "#091631dc");
      label(g.mode.toUpperCase(), w / 2, h / 2 - 32, 64, gold);
      label(
        "CASH  $" + s.cash + "      BEST  $" + g.best,
        w / 2,
        h / 2 + 20,
        23,
      );
      label(
        g.mode === "pause" ? "P  Resume     R  Restart" : "ENTER   Play again",
        w / 2,
        h / 2 + 72,
        20,
        mint,
      );
    }
  }
  function snow(t) {
    for (let i = 0; i < 170; i++)
      dot(
        (i * 139.17 + t * 22) % g.w,
        (i * i * 14.15 + t * (25 + (i % 43))) % g.h,
        1 + (i % 3) * 0.55,
        "#ffffffaa",
      );
  }
  g.draw = (s) => {
    let p = s.ride || s.player,
      target = g.target(s);
    g.zoom = Math.min(1.4, Math.max(0.65, g.h / 800));
    g.screenX = g.w / 2 - (p.vx || 0) * 0.21 + Math.sin(s.time * 111) * s.shake;
    g.screenY = g.h / 2 - (p.vy || 0) * 0.21 + Math.cos(s.time * 98) * s.shake;
    box(0, 0, g.w, g.h, "#7dabc4");
    c.save();
    c.translate(g.screenX, g.screenY);
    c.scale(g.zoom, g.zoom);
    c.translate(-p.x, -p.y);
    scene(s, p, target);
    c.restore();
    snow(s.time);
    hud(s, p, target);
  };
  Object.assign(g, {
    box,
    dot,
    poly,
    label,
    snow,
    ink,
    white,
    gold,
    mint,
    red,
  });
})(Snow);
