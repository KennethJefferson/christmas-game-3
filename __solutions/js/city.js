window.Snow = (() => {
  const size = 3600,
    block = 600,
    garage = { x: 1500, y: 1250 };
  const models = [
    {
      name: "Turbo sleigh",
      speed: 590,
      power: 390,
      mass: 1,
      turn: 3.4,
      color: "#ff3549",
    },
    {
      name: "Snowplow",
      speed: 350,
      power: 240,
      mass: 4,
      turn: 2,
      color: "#ffab23",
    },
    {
      name: "Cocoa van",
      speed: 410,
      power: 285,
      mass: 2,
      turn: 2.5,
      color: "#bd6351",
    },
    {
      name: "Elf cruiser",
      speed: 510,
      power: 355,
      mass: 1.3,
      turn: 3,
      color: "#216297",
    },
  ];
  function car(x, y, a, type, role = "parked") {
    return {
      x,
      y,
      a,
      type,
      role,
      ...models[type],
      v: 0,
      vx: 0,
      vy: 0,
      hp: 100,
      stun: 0,
      cool: 0,
    };
  }
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function city() {
    const cars = [car(1835, 1730, 0, 0), car(2050, 1730, 0, 2)],
      buildings = [],
      props = [],
      elves = [],
      parks = [];
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++) {
        let x = i * block,
          y = j * block;
        if ((i === 3 && j === 3) || (i + j) % 5 === 0) {
          parks.push({ x: x + 300, y: y + 300 });
          for (let k = 0; k < 8; k++)
            props.push({
              x: x + 155 + (k % 4) * 96,
              y: y + 160 + Math.floor(k / 4) * 285,
              kind: "tree",
            });
        } else {
          for (let k = 0; k < 2; k++)
            buildings.push({
              x: x + 145 + k * 170,
              y: y + 155,
              w: 140,
              h: 290,
              t: (i + j + k) % 4,
            });
        }
        props.push(
          { x: x + 108, y: y + 105, kind: "lamp" },
          { x: x + 492, y: y + 490, kind: "snowman" },
          { x: x + 300, y: y + 104, kind: "gift" },
          { x: x + 100, y: y + 300, kind: "gift" },
        );
        if (i !== 3 || j !== 3)
          cars.push(car(x + 230, y + 70, 0, (i + j * 2) % 4));
        let vertical = (i + j) % 2,
          dir = i % 2 ? 1 : -1;
        let traffic = vertical
          ? car(x - dir * 31, y + 350, (dir * Math.PI) / 2, 1)
          : car(x + 350, y + dir * 31, dir > 0 ? 0 : Math.PI, 0);
        traffic.type = (i * 3 + j) % 4;
        cars.push({
          ...traffic,
          ...models[traffic.type],
          role: "traffic",
          v: 95 + i * 9,
        });
        for (let k = 0; k < 3; k++)
          elves.push({ x: x + 110 + k * 110, y: y + 119, a: k * 2 });
      }
    return {
      cars,
      buildings,
      props,
      elves,
      parks,
      player: { x: 1800, y: 1730, a: 0 },
      ride: null,
      heat: 0,
      cash: 0,
      combo: 0,
      chain: 0,
      job: 0,
      count: 0,
      time: 0,
      arrest: 0,
      shots: [],
      effects: [],
      tracks: [],
      shake: 0,
      fire: 0,
      spawn: 0,
      notice: "",
      banner: 0,
    };
  }
  return {
    size,
    block,
    garage,
    models,
    car,
    dist,
    city,
    keys: {},
    mode: "title",
  };
})();
