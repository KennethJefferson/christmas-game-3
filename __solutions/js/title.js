((g) => {
  const { box, dot, poly, label, ink, white, gold, mint, red } = g;
  function coupe(t) {
    let c = g.ctx;
    c.save();
    c.translate(663, 384 + Math.sin(t * 7) * 2);
    c.rotate(-0.08);
    for (let i = 0; i < 50; i++)
      dot(500 + i * 6, 111 - (i % 7) * 13, (i % 19) + 6, "#e4fcff");
    poly("#fff9b799", 12, 49, -360, 62, -360, 136, 12, 76);
    dot(276, 122, 0, ink);
    box(-15, 104, 566, 39, "#142e51", 18);
    poly(
      ink,
      -7,
      100,
      4,
      39,
      146,
      7,
      238,
      -67,
      408,
      -64,
      486,
      4,
      547,
      12,
      562,
      92,
      536,
      120,
      5,
      120,
    );
    poly(
      "#bb1638",
      0,
      93,
      11,
      46,
      166,
      13,
      244,
      -59,
      404,
      -56,
      478,
      9,
      540,
      18,
      551,
      84,
      524,
      108,
      4,
      108,
    );
    poly(
      "#ff4350",
      8,
      82,
      11,
      46,
      166,
      13,
      244,
      -59,
      404,
      -56,
      478,
      9,
      540,
      18,
      542,
      45,
    );
    poly("#ff977d", 12, 45, 157, 11, 478, 9, 539, 18, 195, 22);
    poly(ink, 181, 9, 249, -49, 395, -47, 455, 5);
    poly("#368ba9", 201, 1, 253, -42, 313, -42, 303, 0);
    poly("#368ba9", 324, 0, 332, -41, 391, -40, 432, 0);
    poly("#83e3ef", 214, 0, 256, -39, 276, -39, 242, 0);
    box(315, 26, 29, 7, ink, 3);
    poly(white, 0, 85, 548, 40, 548, 53, 0, 98);
    box(6, 49, 53, 19, gold, 5);
    box(8, 50, 40, 13, white, 5);
    box(509, 21, 36, 15, "#890c39", 4);
    for (let x of [110, 448]) {
      dot(x, 100, 59, ink);
      dot(x, 103, 46, "#253450");
      dot(x, 103, 33, "#c8ebf5");
      dot(x, 103, 25, ink);
      c.save();
      c.translate(x, 103);
      c.rotate(-t * 5);
      for (let i = 0; i < 5; i++) {
        c.rotate(1.257);
        box(-4, 0, 8, 29, "#c8ebf5");
      }
      dot(0, 0, 11, gold);
      c.restore();
    }
    box(235, -72, 190, 13, ink);
    box(248, -136, 85, 64, "#12b493", 3);
    box(279, -136, 14, 64, gold);
    box(240, -144, 101, 15, "#66e4b3");
    box(339, -114, 67, 43, red);
    box(363, -114, 14, 43, white);
    for (let i of [-1, 1]) {
      dot(287 + i * 15, -155, 17, gold);
      dot(287 + i * 15, -155, 8, "#235482");
    }
    c.restore();
  }
  g.title = (t) => {
    let { ctx: c, w, h } = g;
    let sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#091532");
    sky.addColorStop(0.62, "#2776a1");
    sky.addColorStop(1, "#61d5cc");
    box(0, 0, w, h, sky);
    c.save();
    let scale = Math.min(w / 1280, h / 720);
    c.translate(w / 2, h / 2);
    c.scale(scale, scale);
    c.translate(-640, -360);
    c.shadowColor = "#ffef97";
    c.shadowBlur = 48;
    dot(997, 210, 136, "#fff2be");
    c.shadowBlur = 0;
    for (let i = -12; i < 26; i++) {
      let x = i * 76,
        y = 350 - 105 * Math.sin(i * 33) ** 2;
      poly("#336994", x - 230, 410, x, y - 83, x + 191, 410);
      poly(
        "#9cd6e9",
        x - 68,
        y + 4,
        x,
        y - 83,
        x + 63,
        y - 1,
        x + 14,
        y - 26,
        x - 4,
        y - 4,
        x - 28,
        y - 30,
      );
    }
    for (let i = -20; i < 46; i++) {
      let x = i * 48,
        y = 456 - 170 * Math.sin(i * 7) ** 2;
      box(x, y, 49, 340, "#142e53");
      box(x, y, 49, 6, "#c9f8ff");
      for (let j = 0; j < 12; j++)
        for (let k = 0; k < 3; k++)
          if (Math.sin(i * j + k) > 0)
            box(
              x + 7 + k * 13,
              y + 14 + j * 15,
              6,
              8,
              j % 3 ? "#568da9" : gold,
            );
    }
    poly("#c2edfc", -1000, 620, 2400, 411, 2400, 1200, -1000, 1200);
    poly("#6088b2", -1000, 775, 2400, 454, 2400, 750, -1000, 920);
    for (let i = 0; i < 17; i++)
      box(i * 162 - ((t * 180) % 162) - 400, 586, 94, 6, "#ffffff66");
    coupe(t);
    for (let i = -12; i < 43; i++) {
      let x = i * 45,
        y = 11 + 42 * Math.abs(Math.sin(i * 0.224));
      box(x - 3, y, 7, 13, ink);
      c.shadowBlur = 18;
      c.shadowColor = [red, gold, mint][Math.abs(i) % 3];
      dot(x, y + 15, 7, c.shadowColor);
      c.shadowBlur = 0;
    }
    c.save();
    c.translate(73, 166);
    c.rotate(-0.069);
    c.transform(1, 0, -0.13, 1, 0, 0);
    c.font = "900 156px Arial";
    c.lineJoin = "round";
    c.textAlign = "left";
    for (let [word, y, color, width] of [
      ["SNOW", 100, white, 530],
      ["FELONY", 230, "#ff374c", 580],
    ]) {
      c.lineWidth = 27;
      c.strokeStyle = ink;
      c.strokeText(word, 0, y + 10, width);
      c.strokeText(word, 0, y, width);
      c.fillStyle = "#921b3d";
      c.fillText(word, 0, y + 6, width);
      c.fillStyle = color;
      c.fillText(word, 0, y, width);
    }
    c.restore();
    box(76, 428, 406, 74, ink, 12);
    box(76, 421, 406, 71, gold, 12);
    label("▶   ENTER TO PLAY", 279, 467, 31, ink);
    box(93, 505, 370, 45, ink, 12);
    label("CLICK ANYWHERE     /     BEST  $" + g.best, 278, 535, 16, white);
    box(-1200, 608, 3700, 1000, ink);
    for (let [i, key, what] of [
      [0, "WASD  /  ARROWS", "Walk or drive"],
      [1, "SHIFT  /  SPACE", "Sprint or drift"],
      [2, "E  /  F", "Take or leave a car"],
      [3, "CLICK  /  J  /  ENTER", "Throw snowballs"],
      [4, "P  /  R  /  M  /  N", "Pause, reset, FX, music"],
    ]) {
      label(key, 151 + i * 245, 652, 18, mint);
      label(what, 151 + i * 245, 683, 18);
    }
    c.restore();
    g.snow(t);
  };
})(Snow);
