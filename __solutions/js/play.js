((g) => {
  const { dist, car, size, garage, keys } = g;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const angle = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
  const near = (list, p) =>
    list.reduce((a, b) => (!a || dist(b, p) < dist(a, p) ? b : a), null);
  g.stars = (s) => Math.ceil(s.heat);
  g.jobs = [
    "Steal a cocoa van",
    "Deliver cocoa to the square",
    "Smash six gift crates",
    "Survive the Elf Police",
  ];
  const square = { x: 2100, y: 2010 };
  g.target = (s) => {
    let p = s.ride || s.player;
    if (!s.job || (s.job === 1 && p.type !== 2))
      return near(
        s.cars.filter((c) => c.type === 2 && c !== p),
        p,
      );
    if (s.job === 1) return square;
    if (s.job === 2)
      return near(
        s.props.filter((o) => o.kind === "gift"),
        p,
      );
    return null;
  };
  function message(s, t) {
    s.notice = t;
    s.banner = 2;
  }
  function crime(s, n) {
    s.heat = Math.min(5, s.heat + n);
  }
  function cash(s, p, n) {
    s.combo = s.chain > 0 ? Math.min(5, s.combo + 1) : 1;
    s.chain = 4;
    let amount = n * s.combo;
    s.cash += amount;
    s.effects.push({
      x: p.x,
      y: p.y - 25,
      vy: -50,
      vx: 0,
      life: 1,
      text: "+$" + amount,
    });
    g.tone(880, 0.14);
  }
  function impact(s, p) {
    s.shake = 6;
    g.tone(105, 0.18, "sawtooth");
    for (let i = 0; i < 14; i++)
      s.effects.push({
        x: p.x,
        y: p.y,
        vx: Math.random() * 360 - 180,
        vy: Math.random() * 360 - 180,
        life: 0.35,
      });
  }
  function solid(s, p, r) {
    return (
      p.x < r ||
      p.y < r ||
      p.x > size - r ||
      p.y > size - r ||
      s.buildings.some(
        (b) =>
          p.x > b.x - r &&
          p.x < b.x + b.w + r &&
          p.y > b.y - r &&
          p.y < b.y + b.h + r,
      )
    );
  }
  g.swap = (s) => {
    if (s.ride) {
      let c = s.ride;
      for (let i = 0; i < 8; i++) {
        let a = c.a + Math.PI / 2 + (i * Math.PI) / 4,
          p = { x: c.x + Math.cos(a) * 42, y: c.y + Math.sin(a) * 42, a: c.a };
        if (!solid(s, p, 10)) {
          s.player = p;
          c.v = c.vx = c.vy = 0;
          c.role = "parked";
          s.ride = null;
          return;
        }
      }
    } else {
      let c = near(s.cars, s.player);
      if (c && dist(c, s.player) < 66) {
        s.ride = c;
        c.role = "driver";
        crime(s, c.type === 3 ? 1.5 : 0.3);
        message(s, c.name);
        if (s.job === 0 && c.type === 2) finishJob(s);
        g.tone(330, 0.2);
      }
    }
  };
  function finishJob(s) {
    cash(s, s.ride || s.player, 500);
    s.job = (s.job + 1) % 4;
    s.count = 0;
    message(s, "Job paid!");
    if (s.job === 2 && s.props.filter((o) => o.kind === "gift").length < 6)
      s.props.push(
        ...g
          .city()
          .props.filter(
            (o) => o.kind === "gift" && !s.props.some((t) => dist(t, o) < 1),
          ),
      );
    if (s.job === 3) s.heat = Math.max(3, s.heat);
  }
  function drive(s, c, dt, gas, turn) {
    const drift = keys.Space && Math.abs(c.v) > 70;
    c.v = clamp(c.v + gas * c.power * dt, -160, c.speed);
    c.v *= Math.exp(-dt * (drift ? 1.25 : gas ? 0.13 : 1.7));
    c.a += turn * c.turn * dt * clamp(c.v / 105, -1, 1) * (drift ? 1.38 : 1);
    let dx = Math.cos(c.a),
      dy = Math.sin(c.a),
      grip = 1 - Math.exp(-dt * (drift ? 2.4 : 12));
    c.vx += (dx * c.v - c.vx) * grip;
    c.vy += (dy * c.v - c.vy) * grip;
    if (drift) {
      for (let side of [-11, 11])
        s.tracks.push({
          x: c.x - dx * 17 - dy * side,
          y: c.y - dy * 17 + dx * side,
          vx: c.vx * dt,
          vy: c.vy * dt,
          life: 4,
        });
      if (Math.floor(s.time * 12) !== Math.floor((s.time - dt) * 12))
        g.tone(255, 0.06, "triangle");
    }
    let next = { x: c.x + c.vx * dt, y: c.y + c.vy * dt };
    if (solid(s, next, 20)) {
      if (Math.abs(c.v) > 85) {
        impact(s, c);
        c.hp -= Math.abs(c.v) / 32 / c.mass;
      }
      c.v *= -0.35;
      c.vx = c.vy = 0;
    } else Object.assign(c, next);
    if (dist(c, garage) < 66 && !c.inside) {
      c.color = "hsl(" + Math.floor(Math.random() * 360) + " 83% 55%)";
      c.hp = 100;
      s.heat = 0;
      s.cars = s.cars.filter((o) => !["cop", "block"].includes(o.role));
      message(s, "Fresh paint! Heat cleared");
      g.tone(660, 0.4);
    }
    c.inside = dist(c, garage) < 66;
  }
  function pursuit(s, p, dt) {
    let stars = g.stars(s);
    if (!stars) return;
    s.spawn -= dt;
    if (s.spawn > 0) return;
    s.cars = s.cars.filter(
      (c) => !["cop", "block"].includes(c.role) || dist(c, p) < 950,
    );
    s.spawn = 2;
    let x = Math.round(p.x / 600) * 600,
      y = Math.round(p.y / 600) * 600;
    let horizontal = Math.abs(p.x - x) > Math.abs(p.y - y);
    let sign = Math.random() < 0.5 ? -1 : 1;
    if (s.cars.filter((c) => c.role === "cop").length < stars + 1) {
      let c = car(
        horizontal ? clamp(p.x + sign * 540, 35, 3565) : clamp(x, 35, 3565),
        horizontal ? clamp(y, 35, 3565) : clamp(p.y + sign * 540, 35, 3565),
        0,
        3,
        "cop",
      );
      if (dist(p, c) > 300) s.cars.push(c);
    }
    if (stars >= 3 && s.cars.filter((c) => c.role === "block").length < 6) {
      let alongX = Math.abs(Math.cos(p.a)) > 0.7;
      let bx = alongX ? p.x + Math.sign(Math.cos(p.a)) * 500 : x,
        by = alongX ? y : p.y + Math.sign(Math.sin(p.a)) * 500;
      for (let n of [-28, 28]) {
        let b = car(
          bx + (alongX ? 0 : n),
          by + (alongX ? n : 0),
          alongX ? Math.PI / 2 : 0,
          3,
          "block",
        );
        if (!solid(s, b, 22)) s.cars.push(b);
      }
    }
  }
  function traffic(s, p, dt) {
    let caught = false;
    for (let c of s.cars) {
      c.cool -= dt;
      c.stun -= dt;
      if (c === p || c.stun > 0) continue;
      let cop = c.role === "cop";
      if (cop || c.role === "traffic") {
        if (cop) {
          c.a = angle(c, p);
          c.v = 120 + g.stars(s) * 41;
          let next = {
            x: c.x + Math.cos(c.a) * c.v * dt,
            y: c.y + Math.sin(c.a) * c.v * dt,
          };
          if (!solid(s, { x: next.x, y: c.y }, 18)) c.x = next.x;
          if (!solid(s, { x: c.x, y: next.y }, 18)) c.y = next.y;
        } else {
          c.x = (c.x + Math.cos(c.a) * c.v * dt + size) % size;
          c.y = (c.y + Math.sin(c.a) * c.v * dt + size) % size;
        }
      }
      let d = dist(c, p);
      if (cop && d < 58 && Math.abs(p.v || 0) < 65) caught = true;
      if (
        s.ride &&
        d < 44 &&
        c.cool <= 0 &&
        (Math.abs(p.v) > 45 || cop || c.role === "traffic")
      ) {
        impact(s, c);
        c.cool = 0.7;
        let force = Math.abs(p.v) * p.mass;
        p.hp -= ((cop ? 10 : 5) * c.mass) / p.mass;
        p.v *= Math.max(0.28, 1 - (0.47 * c.mass) / p.mass);
        if (force > 80) {
          crime(s, c.type === 3 ? 0.85 : 0.36);
          cash(s, c, 50);
          let a = angle(p, c);
          let pushed = { x: c.x + Math.cos(a) * 60, y: c.y + Math.sin(a) * 60 };
          if (!solid(s, pushed, 20)) Object.assign(c, pushed);
          c.stun = 1.3;
          if (c.role === "block" || force > 650) c.role = "parked";
        }
      }
    }
    s.arrest = clamp(s.arrest + (caught ? 1 : -1.6) * dt, 0, 3);
    if (s.arrest >= 3 || p.hp <= 0) g.end(s.arrest >= 3 ? "Busted" : "Wrecked");
  }
  g.tick = (s, dt) => {
    s.time += dt;
    s.fire -= dt;
    s.banner -= dt;
    s.chain -= dt;
    s.shake = Math.max(0, s.shake - dt * 22);
    let p = s.ride || s.player;
    let x =
      Number(keys.KeyD || keys.ArrowRight || 0) -
      Number(keys.KeyA || keys.ArrowLeft || 0);
    let y =
      Number(keys.KeyS || keys.ArrowDown || 0) -
      Number(keys.KeyW || keys.ArrowUp || 0);
    if (s.ride) drive(s, p, dt, -y, x);
    else {
      if (x || y) {
        p.a = Math.atan2(y, x);
        let step = (keys.ShiftLeft || keys.ShiftRight ? 265 : 155) * dt;
        for (let k of ["x", "y"]) {
          let v = p[k] + step * (k === "x" ? Math.cos(p.a) : Math.sin(p.a));
          if (!solid(s, { ...p, [k]: v }, 10)) p[k] = v;
        }
      }
      if (g.mouse.down || g.mouse.tap)
        p.a = Math.atan2(g.mouse.y - g.screenY, g.mouse.x - g.screenX);
      if (
        (g.mouse.down ||
          g.mouse.tap ||
          g.throwTap ||
          keys.KeyJ ||
          keys.Enter) &&
        s.fire <= 0
      ) {
        s.shots.push({
          ...p,
          vx: Math.cos(p.a) * 640,
          vy: Math.sin(p.a) * 640,
          life: 0.72,
        });
        s.fire = 0.23;
        g.tone(480, 0.07);
      }
    }
    g.throwTap = g.mouse.tap = false;
    pursuit(s, p, dt);
    traffic(s, p, dt);
    for (let e of s.elves) {
      let a = dist(e, p) < 110 ? angle(p, e) : e.a + s.time;
      let n = {
        x: e.x + Math.cos(a) * 90 * dt,
        y: e.y + Math.sin(a) * 90 * dt,
      };
      if (!solid(s, n, 9)) Object.assign(e, n);
    }
    for (let b of s.shots) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
      if (solid(s, b, 4)) {
        b.life = 0;
        continue;
      }
      let c = s.cars.find((c) => dist(b, c) < 26);
      if (c) {
        b.life = 0;
        c.stun = 3;
        impact(s, b);
        if (c.type === 3) {
          crime(s, 0.5);
          cash(s, b, 80);
        }
      }
    }
    s.props = s.props.filter((o) => {
      if (o.kind === "tree") return true;
      let b = s.shots.find((b) => b.life > 0 && dist(b, o) < 21);
      if (!b && !(s.ride && Math.abs(p.v) > 30 && dist(o, p) < 39)) return true;
      if (b) b.life = 0;
      impact(s, o);
      crime(s, 0.43);
      cash(s, o, 100);
      if (s.job === 2 && o.kind === "gift" && ++s.count === 6) finishJob(s);
      return false;
    });
    s.shots = s.shots.filter((b) => b.life > 0);
    for (let o of s.effects) {
      o.x += o.vx * dt;
      o.y += o.vy * dt;
    }
    for (let k of ["effects", "tracks"])
      s[k] = s[k].filter((o) => (o.life -= dt) > 0);

    if (s.job === 1 && p.type === 2 && dist(p, square) < 68) finishJob(s);
    else if (s.job === 3 && (s.count += dt) >= 20) {
      finishJob(s);
    }
    g.audio(s);
  };
})(Snow);
