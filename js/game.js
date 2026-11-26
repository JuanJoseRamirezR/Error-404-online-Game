const $ = (id) => document.getElementById(id);
const cv = $("cv");
const g = cv.getContext("2d");

const WORLD_W = 760;
const H = 250;
const YO = 50;
let VW = 320;
let DPR = 2;

function fit() {
  const w = $("wrap");
  const a = Math.max(1.2, Math.min(2.9, w.clientWidth / Math.max(1, w.clientHeight)));
  VW = Math.round(H * a);
  DPR = Math.min(3, Math.max(2, Math.ceil(window.devicePixelRatio || 2)));
  cv.width = VW * DPR;
  cv.height = H * DPR;
}

addEventListener("resize", fit);
new ResizeObserver(fit).observe($("wrap"));
fit();

function toggleFS() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen().catch(() => {});
}

function drawText(txt, x, y, size, col, align = "left", shadow = true) {
  g.font = `${size}px 'Press Start 2P', monospace`;
  g.textAlign = align;
  if (shadow) {
    g.fillStyle = "rgba(0, 0, 0, 0.88)";
    g.fillText(txt, Math.round(x + 1), Math.round(y + 1));
  }
  g.fillStyle = col;
  g.fillText(txt, Math.round(x), Math.round(y));
  g.textAlign = "left";
}

const HOST_DATA = {
  pal: mkPal("#334155", "#475569", "#f2cfae", "#d9ab86", "#0284c7", "#1e293b"),
  acc: [[4, 4, "#38bdf8"], [7, 4, "#38bdf8"], [5, 9, "#ffd34d"]],
  pAcc: [[4, 6, "#38bdf8"], [10, 6, "#38bdf8"], [7, 13, "#ffd34d"]]
};

const PORTAL_X = [130, 260, 390, 520, 650];
const CORE_GATE_X = 775;

const ERA_PORTAL_INFO = [
  {
    place: "Londres Victoriano · 1843",
    meet: "Conocerás a Ada Lovelace",
    desc: "Viaja a la era de la Máquina Analítica para rescatar la Llave de la Lógica y restaurar los algoritmos base del reactor."
  },
  {
    place: "Universidad de Harvard · 1947",
    meet: "Conocerás a Grace Hopper",
    desc: "Entra al laboratorio del Mark II para recuperar la Llave del Compilador y reparar la traducción a código máquina."
  },
  {
    place: "Universidad de Mánchester · 1950",
    meet: "Conocerás a Alan Turing",
    desc: "Explora el nacimiento de la inteligencia artificial y el descifrado para purificar la Llave de la Máquina Universal."
  },
  {
    place: "Control de Misión MIT / NASA · 1969",
    meet: "Conocerás a Margaret Hamilton",
    desc: "Revive el alunizaje del Apolo 11 y asegura la Llave de Tolerancia a Fallos para evitar sobrecargas en Chronos."
  },
  {
    place: "Universidad de Helsinki · 1991",
    meet: "Conocerás a Linus Torvalds",
    desc: "Descubre el origen del kernel libre para obtener la Llave del Núcleo Abierto que une todas las épocas."
  }
];

const ERA_WHY = [
  "Restaura la lógica algorítmica base sin la cual el reactor no puede calcular rutas temporales.",
  "Repara la traducción de instrucciones humanas a código máquina y elimina los primeros fallos físicos.",
  "Reconstruye el razonamiento lógico y el descifrado para estabilizar la memoria central.",
  "Activa la tolerancia a fallos y prioridad de procesos para que Chronos no vuelva a colapsar.",
  "Restablece el núcleo abierto y colaborativo que conecta todas las épocas en un solo sistema."
];

const KEY_SPR = [
  "..XXXXX..",
  ".XX...XX.",
  "XX..H..XX",
  "XX.....XX",
  ".XX...XX.",
  "..XXXXX..",
  "...XXX...",
  "...XXX...",
  "...XXXXX.",
  "...XXX...",
  "...XXXXXX",
  "...XXX...",
  "...XXXXX.",
  "...XXX..."
];

const S = {
  st: "title",
  mode: "dialog",
  pi: 0,
  eraIdx: 0,
  l: 0,
  c: 0,
  sc: 0,
  hp: 2,
  t: 0,
  tx: "",
  ti: 0,
  sh: 0,
  fl: 0,
  boss: false,
  hn: 0,
  nx: null,
  keys: [false, false, false, false, false],
  logs: [false, false, false, false, false],
  ending: "good",
  swState: [],
  ordPicked: [],
  px: 95,
  dir: 1,
  walkF: 0,
  camX: 0,
  nearObj: null,
  speaker: "nova",
  shatterT: 0,
  absorbT: 0,
  keyFlyT: 0,
  teleportT: 0,
  teleportIdx: 0,
  lastNexusX: 55
};

const INPUT = { left: false, right: false };
const PAR = [];
let best = 0;
try { best = +localStorage.getItem("vh_best_v2") || 0; } catch (e) {}

const M = {
  on: false,
  timer: null,
  step: 0,
  notes: [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23, 293.66, 246.94, 261.63, 329.63, 392.00, 261.63]
};

function getAC() {
  return beep.a || (beep.a = new (window.AudioContext || window.webkitAudioContext)());
}

function beep(f, dur = 0.12, vol = 0.04, type = "square") {
  try {
    const A = getAC();
    if (A.state === "suspended") A.resume();
    const o = A.createOscillator();
    const v = A.createGain();
    o.type = type;
    o.frequency.value = f;
    v.gain.value = vol;
    o.connect(v);
    v.connect(A.destination);
    o.start();
    o.stop(A.currentTime + dur);
  } catch (e) {}
}

function toggleMusic() {
  M.on = !M.on;
  $("mbtn").textContent = M.on ? "♪ MÚSICA: ON" : "♪ MÚSICA: OFF";
  if (M.on) {
    try {
      const A = getAC();
      if (A.state === "suspended") A.resume();
    } catch (e) {}
    if (!M.timer) {
      M.timer = setInterval(() => {
        if (!M.on) return;
        const f = M.notes[M.step % M.notes.length];
        beep(f, 0.16, 0.015, "triangle");
        if (M.step % 4 === 0) beep(f / 2, 0.2, 0.014, "sine");
        M.step++;
      }, 260);
    }
  }
}

function setKey(k, val) {
  INPUT[k] = val;
}

window.addEventListener("keydown", (e) => {
  if (e.target && e.target.tagName === "INPUT") return;
  const k = e.key.toLowerCase();

  if (S.mode === "dialog" && $("tw") && S.nx) {
    if (k === "e" || k === "enter" || e.code === "Space") {
      e.preventDefault();
      nx();
      return;
    }
  }

  if (k === "arrowleft" || k === "a") INPUT.left = true;
  if (k === "arrowright" || k === "d") INPUT.right = true;
  if (k === "e" || k === "enter") {
    if (isExploreState() && S.mode === "explore" && S.teleportT === 0) {
      e.preventDefault();
      triggerInteract();
    }
  }
});

window.addEventListener("keyup", (e) => {
  const k = e.key.toLowerCase();
  if (k === "arrowleft" || k === "a") INPUT.left = false;
  if (k === "arrowright" || k === "d") INPUT.right = false;
});

function isExploreState() {
  return S.st === "home" || S.st === "expo" || S.st === "map" || S.st === "era" || S.st === "boss";
}

function getWorldLimit() {
  if (S.st === "home") return 340;
  if (S.st === "expo") return 460;
  if (S.st === "map") return 840;
  return WORLD_W;
}

function getInteractables() {
  if (S.st === "home") {
    return [
      { id: "alarm", x: 65, label: "⏰ DESPERTADOR" },
      { id: "laptop", x: 185, label: "💻 MI LAPTOP" },
      { id: "door", x: 300, label: "🚪 SALIR A LA FERIA" }
    ];
  }
  if (S.st === "expo") {
    return [
      { id: "host", x: 185, label: "🧑‍🔬 COORDINADOR" },
      { id: "terminal", x: 355, label: "🖥️ TERMINAL CHRONOS" }
    ];
  }
  if (S.st === "map") {
    const list = PORTAL_X.map((px, idx) => {
      const unlocked = idx === 0 || S.keys[idx - 1];
      const label = S.keys[idx]
        ? `✅ ${ERAS[idx].y} · REVISAR`
        : unlocked
          ? `🌀 ENTRAR A ${ERAS[idx].y}`
          : `🔒 ${ERAS[idx].y} BLOQUEADO`;
      return { id: "portal_" + idx, idx, x: px, label };
    });
    list.push({
      id: "core_gate",
      x: CORE_GATE_X,
      label: S.keys.every(Boolean) ? "⚡ ABRIR NÚCLEO CHRONOS" : `🔒 NÚCLEO (${S.keys.filter(Boolean).length}/5 LLAVES)`
    });
    return list;
  }
  if (S.st === "era") {
    const P = ERAS[S.eraIdx];
    return [
      { id: "portal", x: 45, label: "🌌 NEXO TEMPORAL" },
      { id: "log", x: 215, label: S.logs[S.eraIdx] ? "📄 LOG LEÍDO" : "🔍 ANOMALÍA" },
      { id: "prop", x: 365, label: "📘 " + P.propName.toUpperCase() },
      { id: "guardian", x: 525, label: "⚡ " + P.n.toUpperCase() }
    ];
  }
  if (S.st === "boss") {
    return [
      { id: "boss", x: 495, label: "👾 BUG TEMPORAL" }
    ];
  }
  return [];
}

function updatePlayer() {
  if (S.teleportT > 0) {
    S.teleportT++;
    const tx = PORTAL_X[S.teleportIdx] - 20;
    S.px += (tx - S.px) * 0.2;
    if (S.teleportT % 3 === 0) {
      PAR.push({
        x: S.px + 20 + (Math.random() - 0.5) * 20,
        y: 128,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -2.4 - Math.random() * 1.5,
        l: 22,
        c: S.teleportT % 6 === 0 ? "#3df0ff" : "#ffd34d"
      });
    }
    if (S.teleportT === 34) {
      S.fl = 16;
      beep(980, 0.22, 0.05, "sine");
    }
    if (S.teleportT >= 44) {
      const targetEra = S.teleportIdx;
      S.teleportT = 0;
      S.lastNexusX = PORTAL_X[targetEra] - 20;
      enterEra(targetEra);
    }
    return;
  }

  const canMove = isExploreState() && S.mode === "explore";
  $("pad").style.display = canMove ? "flex" : "none";

  if (!canMove) return;

  let vx = 0;
  if (INPUT.left) { vx = RUN ? -3.4 : -2.2; S.dir = -1; }
  if (INPUT.right) { vx = RUN ? 3.4 : 2.2; S.dir = 1; }

  const maxW = getWorldLimit();
  S.px = Math.max(20, Math.min(maxW - 55, S.px + vx));
  if (S.jv !== 0 || S.jy > 0) {
    const prev = S.jy;
    S.jy += S.jv;
    S.jv -= 0.45;
    if (S.jv <= 0 && S.jy <= 0) {
      if (prev > 1) dust(S.px + 18, 140, 6);
      S.jy = 0;
      S.jv = 0;
    }
  }
  if (vx !== 0) {
    S.walkF += 0.22;
    if (S.jy === 0 && Math.floor(S.walkF * 10) % 6 === 0) dust(S.px + (S.dir > 0 ? 8 : 30), 139, 1);
    if (Math.floor(S.walkF * 10) % 16 === 0) beep(140, 0.03, 0.01, "triangle");
  } else {
    S.walkF = 0;
  }

  const targetCam = Math.max(0, Math.min(Math.max(0, maxW - VW), S.px - VW * 0.4));
  S.camX += (targetCam - S.camX) * 0.14;

  const list = getInteractables();
  let closest = null;
  let minD = 36;
  list.forEach((obj) => {
    const d = Math.abs((S.px + 20) - obj.x);
    if (d < minD) {
      minD = d;
      closest = obj;
    }
  });

  if (closest !== S.nearObj) {
    S.nearObj = closest;
    updateExploreBox();
  }
}

function updateExploreBox() {
  if (S.mode !== "explore") return;
  if (S.st === "map" && S.nearObj) {
    if (S.nearObj.id.startsWith("portal_")) {
      const idx = S.nearObj.idx;
      const era = ERAS[idx];
      const info = ERA_PORTAL_INFO[idx];
      const unlocked = idx === 0 || S.keys[idx - 1];
      const done = S.keys[idx];
      const actionBtn = unlocked
        ? `<button class='${done ? "alt" : "ok-btn"}' onclick='startPortalTeleport(${idx})'>🌀 ${done ? "REINGRESAR" : "TELETRANSPORTARSE"} [E] ▶</button>`
        : `<button class='alt' disabled>🔒 REQUIERE LLAVE DE ${ERAS[idx - 1].y}</button>`;

      box(`<div class='portal-preview'>
             <div class='portal-info'>
               <div class='nm'>PORTAL ${era.y} · ${info.meet.toUpperCase()}</div>
               <div class='sub'>${info.place} · ${era.keyName}</div>
               <p>${info.desc}</p>
               <div class='portal-meta'>
                 <span>Llave: ${done ? "✅ Purificada" : unlocked ? "⚡ Pendiente" : "🔒 Bloqueada"}</span>
                 <span>Log oculto: ${S.logs[idx] ? "✅ Recuperado" : "🔍 Sin explorar"}</span>
               </div>
             </div>
             <div>${actionBtn}</div>
           </div>`);
      return;
    }
    if (S.nearObj.id === "core_gate") {
      const kCount = S.keys.filter(Boolean).length;
      const ready = kCount === 5;
      const btn = ready
        ? `<button class='ok-btn' onclick='startAct3()'>⚡ ABRIR NÚCLEO DE CHRONOS [E] ▶</button>`
        : `<button class='alt' disabled>🔒 FALTAN ${5 - kCount} LLAVES</button>`;
      box(`<div class='portal-preview'>
             <div class='portal-info'>
               <div class='nm'>PORTAL DE RETORNO · NÚCLEO DE CHRONOS (2026)</div>
               <div class='sub'>Conector principal hacia el Laboratorio Temporal</div>
               <p>${ready ? "¡Tienes las 5 Llaves purificadas! El sello del Núcleo está listo para abrirse y enfrentar el origen del ERROR 404." : `Reúne las 5 Llaves de Código en los portales anteriores para estabilizar este acceso (${kCount}/5 completadas).`}</p>
             </div>
             <div>${btn}</div>
           </div>`);
      return;
    }
  }
  $("box").innerHTML = "";
}

function startPortalTeleport(idx) {
  const unlocked = idx === 0 || S.keys[idx - 1];
  if (!unlocked || S.teleportT > 0) return;
  INPUT.left = false;
  INPUT.right = false;
  S.teleportIdx = idx;
  S.teleportT = 1;
  $("box").innerHTML = "";
  beep(360, 0.35, 0.04, "sine");
  setTimeout(() => beep(540, 0.35, 0.04, "triangle"), 180);
}

function triggerInteract() {
  if (S.mode !== "explore" || !S.nearObj || S.teleportT > 0) return;
  INPUT.left = false;
  INPUT.right = false;
  const id = S.nearObj.id;

  if (id.startsWith("portal_")) {
    startPortalTeleport(S.nearObj.idx);
    return;
  }
  if (id === "core_gate") {
    if (S.keys.every(Boolean)) startAct3();
    else beep(140, 0.15);
    return;
  }

  if (id === "alarm") {
    S.mode = "dialog";
    beep(540, 0.1);
    say(
      "nova",
      "DESPERTADOR · 08:30 AM",
      "Sábado · Feria Tecnológica Chronos 2026",
      "¡Por fin llegó el día! Hoy es mi primera presentación como becaria en la Feria de Innovación Chronos.",
      () => { S.mode = "explore"; updateExploreBox(); },
      "CONTINUAR [E] ▶"
    );
  } else if (id === "laptop") {
    S.mode = "dialog";
    beep(580, 0.12);
    hud();
    say(
      "nova",
      "LAPTOP DE NOVA",
      "Archivo: parche_sincronizacion_v1.js",
      "Aquí tengo listo mi módulo de optimización para mostrarlo en el laboratorio. Me quedé dormida antes de correrle las pruebas unitarias, pero seguro compila a la primera.",
      () => { S.mode = "explore"; updateExploreBox(); },
      "GUARDAR EN LA MOCHILA [E] ▶"
    );
  } else if (id === "door") {
    S.mode = "dialog";
    beep(420, 0.12);
    say(
      "nova",
      "RUMBO A LA FERIA CHRONOS",
      "Saliendo del apartamento",
      "Todo listo. La exposición principal del Reactor Chronos ya abrió sus puertas al otro lado de la ciudad.",
      () => enterExpo(),
      "IR A LA FERIA CHRONOS [E] ▶"
    );
  } else if (id === "host") {
    S.mode = "dialog";
    beep(500, 0.12);
    say(
      "host",
      "COORDINADOR DEL LABORATORIO",
      "Pabellón Central · Reactor Chronos",
      "¡Bienvenida, Nova! El público está reunido frente al Reactor Chronos. Acércate a la Terminal Central de la derecha cuando quieras cargar tu módulo.",
      () => { S.mode = "explore"; updateExploreBox(); },
      "ENTENDIDO [E] ▶"
    );
  } else if (id === "terminal") {
    S.mode = "dialog";
    beep(620, 0.15);
    say(
      "nova",
      "TERMINAL CENTRAL DE CHRONOS",
      "Cargando: parche_sincronizacion_v1.js",
      "Conectando mi laptop al servidor principal del reactor... Iniciando despliegue en vivo.",
      () => startIncident(),
      "EJECUTAR MÓDULO [E] ▶"
    );
  } else if (id === "portal") {
    beep(320, 0.15);
    openMap();
  } else if (id === "log") {
    const P = ERAS[S.eraIdx];
    S.mode = "dialog";
    if (!S.logs[S.eraIdx]) {
      S.logs[S.eraIdx] = true;
      S.sc += 10;
      burst(215, 95, "#3df0ff");
      beep(620, 0.18);
    }
    hud();
    say(
      "nova",
      P.logTitle,
      `Registro oculto recuperado (${S.logs.filter(Boolean).length}/5)`,
      P.logText,
      () => { S.mode = "explore"; updateExploreBox(); },
      "SEGUIR EXPLORANDO [E] ▶"
    );
  } else if (id === "prop") {
    const P = ERAS[S.eraIdx];
    S.mode = "dialog";
    beep(500, 0.12);
    say(
      "nova",
      P.propName,
      `Objeto histórico (${P.y})`,
      P.propNote,
      () => { S.mode = "explore"; updateExploreBox(); },
      "CONTINUAR [E] ▶"
    );
  } else if (id === "guardian") {
    S.mode = "dialog";
    S.l = 0;
    S.c = 0;
    talkEra();
  } else if (id === "boss") {
    S.mode = "dialog";
    S.l = 0;
    S.c = 0;
    talkBoss();
  }
}

function spr(rows, pal, x, y, s, a, flipX = false, targetCtx = g) {
  targetCtx.globalAlpha = a;
  for (let j = 0; j < rows.length; j++) {
    const w = rows[j].length;
    for (let i = 0; i < w; i++) {
      const c = pal[rows[j][i]];
      if (c) {
        const px = flipX ? x + (w - 1 - i) * s : x + i * s;
        targetCtx.fillStyle = c;
        targetCtx.fillRect(Math.round(px), Math.round(y + j * s), s, s);
      }
    }
  }
  targetCtx.globalAlpha = 1;
}

function drawKeySprite(cx, cy, col, scale, t, corrupted = false) {
  const w = 9 * scale;
  const h = 14 * scale;
  const gx = corrupted && t % 10 < 3 ? (Math.random() - 0.5) * 4 : 0;
  const x = Math.round(cx - w / 2 + gx);
  const y = Math.round(cy - h / 2);

  drawGlow(cx, cy, 18 * scale, corrupted ? "rgba(255,59,107,0.45)" : "rgba(255,211,77,0.45)");
  spr(KEY_SPR, { X: col, H: "#ffffff" }, x, y, scale, 1);

  if (corrupted) {
    g.strokeStyle = t % 16 < 8 ? "#ff3b6b" : "#3df0ff";
    g.strokeRect(x - 3, y - 3, w + 6, h + 6);
    if (t % 8 < 4) {
      g.fillStyle = "#ff3b6b";
      g.fillRect(x - 4, y + ((t * 3) % h), w + 8, 2);
    }
  }
}

function renderPortrait() {
  const pc = $("pt");
  if (!pc) return;
  const pg = pc.getContext("2d");
  pg.clearRect(0, 0, 64, 64);

  const sp = S.speaker;
  const talking = S.ti < S.tx.length && S.t % 12 < 6;
  const blink = S.t % 140 < 7;

  if (sp === "boss") {
    pg.fillStyle = "#2a0a1e";
    pg.fillRect(0, 0, 64, 64);
    spr(PORTRAIT_BUG, BP, 0, 4 + Math.sin(S.t / 6) * 2, 4, 1, false, pg);
    if (talking) {
      pg.fillStyle = "#ff3b3b";
      pg.fillRect(16, 32, 32, 6);
    }
    return;
  }

  const charObj = sp === "nova" ? NOVA_DATA : sp === "host" ? HOST_DATA : (ERAS[sp] || NOVA_DATA);
  pg.fillStyle = sp === "nova" ? "#19133d" : sp === "host" ? "#0f172a" : charObj.bg[0];
  pg.fillRect(0, 0, 64, 64);
  pg.fillStyle = sp === "nova" ? "#3df0ff" : sp === "host" ? "#38bdf8" : charObj.ac;
  pg.globalAlpha = 0.2;
  pg.beginPath(); pg.arc(32, 36, 26, 0, 6.3); pg.fill();
  pg.globalAlpha = 1;

  spr(PORTRAIT_HUM, charObj.pal, 0, 0, 4, 1, false, pg);
  if (charObj.pAcc) {
    charObj.pAcc.forEach((a) => {
      pg.fillStyle = a[2];
      pg.fillRect(a[0] * 4, a[1] * 4, 4, 4);
    });
  }

  pg.fillStyle = "#1a1226";
  pg.fillRect(4 * 4, 6 * 4 + (blink ? 3 : 0), 8, blink ? 1 : 4);
  pg.fillRect(10 * 4, 6 * 4 + (blink ? 3 : 0), 8, blink ? 1 : 4);

  pg.fillStyle = "#b5524a";
  pg.fillRect(7 * 4, 9 * 4, 8, talking ? 5 : 2);
}

function human(P, x, y, s, al, t, walkCycle = 0, flipX = false) {
  const bob = walkCycle > 0 ? Math.abs(Math.sin(walkCycle * 3)) * 2 : Math.sin(t / 10) * 1.2;
  const yy = y - bob;
  spr(HUM, P.pal, x, yy, s, al, flipX);
  g.globalAlpha = al;

  P.acc.forEach((a) => {
    const ax = flipX ? (11 - a[0]) : a[0];
    g.fillStyle = a[2];
    g.fillRect(Math.round(x + ax * s), Math.round(yy + a[1] * s), s, s);
  });

  if (walkCycle > 0) {
    const step = Math.sin(walkCycle * 3) * s;
    g.fillStyle = P.pal.D;
    g.fillRect(Math.round(x + 3 * s + step), Math.round(yy + 14 * s), 2 * s, 2 * s);
    g.fillRect(Math.round(x + 7 * s - step), Math.round(yy + 14 * s), 2 * s, 2 * s);
  }

  const bl = t % 150 < 7;
  g.fillStyle = "#1a1226";
  g.fillRect(Math.round(x + 3 * s), Math.round(yy + 4 * s + (bl ? s - 1 : 0)), s, bl ? 1 : s);
  g.fillRect(Math.round(x + 8 * s), Math.round(yy + 4 * s + (bl ? s - 1 : 0)), s, bl ? 1 : s);

  if (S.mode === "dialog" && S.ti < S.tx.length && t % 12 < 6) {
    g.fillStyle = P.pal.S;
    g.fillRect(Math.round(x + 5 * s), Math.round(yy + 6 * s), 2 * s, s);
  }
  g.globalAlpha = 1;
}

function drawGlow(cx, cy, r, rgba) {
  g.save();
  g.globalCompositeOperation = "lighter";
  const rg = g.createRadialGradient(cx, cy, 2, cx, cy, r);
  rg.addColorStop(0, rgba);
  rg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = rg;
  g.fillRect(cx - r, cy - r, r * 2, r * 2);
  g.restore();
}

function burst(x, y, col) {
  for (let i = 0; i < 24; i++) {
    PAR.push({
      x, y,
      vx: (Math.random() - 0.5) * 4,
      vy: -Math.random() * 4,
      l: 35 + Math.random() * 20,
      c: col || `hsl(${Math.random() * 360},90%,60%)`
    });
  }
}

function gear(cx, cy, r, rot, col) {
  g.fillStyle = col;
  for (let a = 0; a < 6.28; a += 0.15) {
    const rad = r + (Math.floor(a * 3) % 2) * 3;
    g.fillRect(Math.round(cx + Math.cos(a + rot) * rad), Math.round(cy + Math.sin(a + rot) * rad), 2, 2);
  }
}

function drawPortal(cx, cy, t, colShift = 0, scale = 1, locked = false) {
  const pu = (1 + 0.08 * Math.sin(t / 12)) * scale;
  drawGlow(cx, cy, 34 * pu, locked ? "rgba(120,110,160,0.22)" : "rgba(160,110,255,0.48)");
  g.fillStyle = "#08031a";
  g.beginPath(); g.ellipse(cx, cy, 10 * pu, 16 * pu, 0, 0, 6.3); g.fill();
  for (let k = 0; k < 4; k++) {
    const r = 8 + k * 5, d = k % 2 ? 1 : -1;
    for (let a = 0; a < 6.28; a += 0.3) {
      g.fillStyle = locked ? "#4c4675" : `hsl(${(t * 3 + k * 50 + colShift) % 360},85%,60%)`;
      g.fillRect(Math.round(cx + Math.cos(a + t * 0.04 * d) * r * pu), Math.round(cy + Math.sin(a + t * 0.04 * d) * r * 1.4 * pu), 2, 2);
    }
  }
}

function drawWorldProps(t) {
  if (S.st === "map") {
    PORTAL_X.forEach((px, idx) => {
      const era = ERAS[idx];
      const unlocked = idx === 0 || S.keys[idx - 1];
      const done = S.keys[idx];
      const isActive = S.nearObj && S.nearObj.idx === idx;
      const sc = isActive ? 1.25 : 1.05;

      g.fillStyle = "#1b1442";
      g.fillRect(px - 22, 134, 44, 6);
      g.fillStyle = done ? "#4cf08a" : unlocked ? era.ac : "#4c4675";
      g.fillRect(px - 18, 134, 36, 2);

      drawPortal(px, 106, t + idx * 22, idx * 65, sc, !unlocked);

      if (done) {
        drawKeySprite(px, 68 + Math.sin(t / 10 + idx) * 2.5, "#4cf08a", 1.35, t, false);
      }

      drawText(era.y, px, 50, 7, done ? "#4cf08a" : unlocked ? "#ffd34d" : "#9c97c9", "center");
    });

    const coreReady = S.keys.every(Boolean);
    drawGlow(CORE_GATE_X, 96, 46, coreReady ? "rgba(76,240,138,0.5)" : "rgba(123,92,255,0.28)");
    g.fillStyle = "#141033";
    g.fillRect(CORE_GATE_X - 24, 52, 48, 88);
    g.strokeStyle = coreReady ? "#4cf08a" : "#7b5cff";
    g.strokeRect(CORE_GATE_X - 24, 52, 48, 88);
    g.fillStyle = coreReady ? "#4cf08a" : "#3a3366";
    g.beginPath(); g.arc(CORE_GATE_X, 94, 12 + Math.sin(t / 8) * 2, 0, 6.3); g.fill();
    drawText("2026", CORE_GATE_X, 44, 7, coreReady ? "#4cf08a" : "#b4afd8", "center");
    return;
  }

  if (S.st === "era") {
    const P = ERAS[S.eraIdx];
    drawPortal(45, 114, t, 0, 1);

    const logPulse = Math.sin(t / 8) * 3;
    drawGlow(215, 124 + logPulse, 22, S.logs[S.eraIdx] ? "rgba(76,240,138,0.35)" : "rgba(61,240,255,0.45)");
    g.fillStyle = S.logs[S.eraIdx] ? "#4cf08a" : "#3df0ff";
    g.fillRect(209, Math.round(118 + logPulse), 12, 14);
    g.fillStyle = "#0d0b1a";
    g.fillRect(211, Math.round(121 + logPulse), 8, 2);
    g.fillRect(211, Math.round(125 + logPulse), 6, 2);

    drawGlow(365, 126, 24, "rgba(255,211,77,0.3)");
    g.fillStyle = P.ac;
    g.fillRect(353, 114, 24, 26);
    g.fillStyle = "#120c1f";
    g.fillRect(356, 117, 18, 12);
    g.fillStyle = "#ffd34d";
    g.fillRect(358 + ((t / 10 | 0) % 12), 121, 3, 3);

    drawGlow(529, 108, 30, "rgba(255,211,77,0.22)");
    human(P, 505, 76, 4, 1, t, 0, true);

    if (!S.keys[S.eraIdx]) {
      const ky = 88 + Math.sin(t / 9) * 3;
      drawKeySprite(572, ky, P.ac, 2, t, true);
    } else if (S.keyFlyT > 0) {
      S.keyFlyT++;
      const prog = Math.min(1, S.keyFlyT / 36);
      const kx = 572 + (S.px + 20 - 572) * prog;
      const ky = 88 - Math.sin(prog * Math.PI) * 34 + (100 - 88) * prog;
      drawKeySprite(kx, ky, "#ffd34d", 2, t, false);
      if (S.keyFlyT % 2 === 0) {
        PAR.push({ x: kx, y: ky, vx: (Math.random() - 0.5) * 1.5, vy: (Math.random() - 0.5) * 1.5, l: 20, c: "#ffd34d" });
      }
      if (prog >= 1) S.keyFlyT = 0;
    }
  } else if (S.st === "boss") {
    const bx = 465, by = 66 + Math.sin(t / 7) * 3;
    drawGlow(bx + 42, by + 30, 56, "rgba(255,59,107,0.45)");
    const ba = S.hn > 0 && t % 6 < 3 ? 0.4 : 1;
    spr(BUGS, BP, bx, by, 7, ba);
    if (S.hn > 0) S.hn--;
  }
}

function drawNexusBackdrop(t) {
  const cx = Math.round(VW / 2);
  drawGlow(cx, 72, 110, "rgba(123,92,255,0.28)");
  for (let r = 0; r < 3; r++) {
    g.strokeStyle = r === 1 ? "rgba(61,240,255,0.2)" : "rgba(176,124,255,0.18)";
    g.beginPath();
    g.ellipse(cx, 78, 95 + r * 48, 24 + r * 14, Math.sin(t * 0.008 + r) * 0.12, 0, 6.3);
    g.stroke();
  }
}

function drawParallaxBg(t, inEra) {
  const cx = Math.round(VW / 2);

  if (S.st === "title") {
    drawGlow(cx, 74, 58, "rgba(255,211,77,0.35)");
    g.fillStyle = "#1c1842";
    g.fillRect(cx - 46, 26, 92, 68);
    g.fillStyle = "#7dd3fc";
    g.fillRect(cx - 42, 30, 84, 60);
    g.fillStyle = "#fde047";
    g.beginPath(); g.arc(cx + 22, 46, 10, 0, 6.3); g.fill();
    g.fillStyle = "#1e1b4b";
    g.fillRect(cx - 2, 30, 4, 60);
    g.fillRect(cx - 42, 58, 84, 4);
    human(NOVA_DATA, cx - 24, 76, 4, 1, t, 0, false);
  } else if (S.st === "incident") {
    if (S.pi === 4) {
      drawNexusBackdrop(t);
      const floatY = 72 + Math.sin(t / 12) * 5;
      drawGlow(cx - 88, floatY + 26, 28, "rgba(61,240,255,0.35)");
      human(NOVA_DATA, cx - 108, floatY, 4, 1, t, 0, false);
      const startX = cx - 42;
      ERAS.forEach((era, idx) => {
        const nx = startX + idx * 46;
        const ny = 88 + Math.sin(t / 14 + idx) * 3;
        drawPortal(nx, ny, t + idx * 20, idx * 65, 0.45, false);
        drawText(era.y, nx, ny - 22, 6, "#ffd34d", "center");
      });
      return;
    }

    const uploading = S.pi === 0;
    const overloaded = S.pi === 1;
    const shattered = S.pi >= 2;
    const absorbing = S.pi === 3;

    if (shattered && S.shatterT > 0) S.shatterT++;
    if (absorbing && S.absorbT > 0) S.absorbT++;

    const tx = cx + 62;
    g.fillStyle = "#1e293b";
    g.fillRect(tx, 104, 26, 36);
    g.fillStyle = "#064e3b";
    g.fillRect(tx + 3, 107, 20, 14);
    g.fillStyle = overloaded || shattered ? "#ff3b6b" : "#4cf08a";
    g.fillRect(tx + 5, 110, 14, 2);
    g.fillRect(tx + 5, 115, 10, 2);

    const glowCol = overloaded || shattered ? "rgba(255,59,107,0.6)" : uploading ? "rgba(76,240,138,0.55)" : "rgba(61,240,255,0.45)";
    drawGlow(cx, 82, overloaded || shattered ? 76 : 54, glowCol);
    g.fillStyle = "#141033";
    g.fillRect(cx - 32, 36, 64, 92);
    g.strokeStyle = overloaded || shattered ? "#ff3b6b" : uploading ? "#4cf08a" : "#3df0ff";
    g.strokeRect(cx - 32, 36, 64, 92);

    const rPulse = 14 + Math.sin(t / (overloaded ? 2 : 5)) * (overloaded ? 5 : 3);
    g.fillStyle = overloaded || shattered ? "#ff3b6b" : uploading ? "#4cf08a" : "#3df0ff";
    g.beginPath(); g.arc(cx, 82, shattered ? rPulse * 0.55 : rPulse, 0, 6.3); g.fill();

    if (uploading) {
      for (let i = 0; i < 6; i++) {
        const p = ((t * 0.04 + i / 6) % 1);
        const px = tx + 10 + (cx - (tx + 10)) * p;
        const py = 104 + (82 - 104) * p - Math.sin(p * Math.PI) * 26;
        g.fillStyle = i % 2 ? "#4cf08a" : "#3df0ff";
        g.fillRect(Math.round(px), Math.round(py), 4, 4);
      }
      g.strokeStyle = "rgba(76,240,138,0.6)";
      g.beginPath(); g.arc(cx, 82, 18 + (t % 16), 0, 6.3); g.stroke();
    }

    if (overloaded) {
      g.strokeStyle = t % 4 < 2 ? "#ff3b6b" : "#ffd34d";
      for (let b = 0; b < 4; b++) {
        const ang = t * 0.25 + b * 1.57;
        g.beginPath();
        g.moveTo(cx, 82);
        g.lineTo(cx + Math.cos(ang) * 22 + (Math.random() - 0.5) * 8, 82 + Math.sin(ang) * 22 + (Math.random() - 0.5) * 8);
        g.lineTo(cx + Math.cos(ang + 0.3) * 44, 82 + Math.sin(ang + 0.3) * 44);
        g.stroke();
      }
      drawText("ERROR 404", cx, 28, 8, t % 8 < 4 ? "#ff3b6b" : "#ffd34d", "center");
    }

    if (shattered) {
      g.strokeStyle = "#141033";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(cx - 10, 74); g.lineTo(cx, 82); g.lineTo(cx + 12, 72);
      g.moveTo(cx, 82); g.lineTo(cx - 8, 94);
      g.moveTo(cx, 82); g.lineTo(cx + 9, 92);
      g.stroke();
      g.lineWidth = 1;

      if (S.shatterT > 0 && S.shatterT < 32) {
        const waveR = S.shatterT * 4.5;
        g.strokeStyle = `rgba(255, 211, 77, ${1 - S.shatterT / 32})`;
        g.lineWidth = 2;
        g.beginPath(); g.arc(cx, 82, waveR, 0, 6.3); g.stroke();
        g.lineWidth = 1;
      }

      const targets = [
        { dx: -115, dy: -36 },
        { dx: -64, dy: -46 },
        { dx: 64, dy: -46 },
        { dx: 115, dy: -36 },
        { dx: 118, dy: 24 }
      ];

      const ease = Math.min(1, S.shatterT / 28);
      const smooth = 1 - Math.pow(1 - ease, 3);

      ERAS.forEach((era, k) => {
        const tg = targets[k];
        const kx = Math.round(cx + tg.dx * smooth);
        const ky = Math.round(82 + tg.dy * smooth + Math.sin(t / 10 + k) * 2.5);

        if (ease > 0.45) {
          drawPortal(kx, ky, t + k * 25, k * 65, 0.45);
          drawText(era.y, kx, ky + 21, 6, era.ac, "center");
        }

        drawKeySprite(kx, ky, era.ac, 1.5, t + k * 12, true);
      });
    }

    if (absorbing) {
      const vx = cx - 56;
      const vy = 94;
      const pull = Math.min(1, S.absorbT / 52);
      const pScale = Math.min(1.6, 0.4 + pull * 1.4);
      drawPortal(vx, vy, t * 2, 180, pScale);

      for (let i = 0; i < 8; i++) {
        const ang = t * 0.18 + i * 0.78;
        const dist = (1 - ((t * 0.05 + i / 8) % 1)) * 42;
        g.fillStyle = i % 2 ? "#3df0ff" : "#ffd34d";
        g.fillRect(Math.round(vx + Math.cos(ang) * dist), Math.round(vy + Math.sin(ang) * dist), 3, 3);
      }

      if (pull < 0.96) {
        const startX = cx + 32;
        const nx = startX + (vx - 12 - startX) * (pull * pull);
        const ny = 76 + (vy - 18 - 76) * (pull * pull) - Math.sin(pull * Math.PI) * 16;
        const sc = Math.max(1, Math.round(4 * (1 - pull * 0.75)));
        human(NOVA_DATA, nx, ny, sc, 1 - pull * 0.3, t, 3, true);
      }
      if (S.absorbT === 50) {
        S.fl = 18;
        beep(880, 0.25, 0.05, "sine");
      }
    } else {
      human(NOVA_DATA, cx + 32, 76, 4, 1, t, 0, true);
    }
  } else if (S.st === "map") {
    drawNexusBackdrop(t);
  } else if (S.st === "end") {
    const isGood = S.ending === "good";
    drawGlow(cx, 82, 65, isGood ? "rgba(76,240,138,0.5)" : "rgba(255,211,77,0.4)");
    g.fillStyle = "#141033";
    g.fillRect(cx - 32, 36, 64, 92);
    g.strokeStyle = isGood ? "#4cf08a" : "#ffd34d";
    g.strokeRect(cx - 32, 36, 64, 92);
    g.fillStyle = isGood ? "#4cf08a" : "#ffd34d";
    g.beginPath(); g.arc(cx, 82, 16 + Math.sin(t / 8) * 2, 0, 6.3); g.fill();
    human(NOVA_DATA, cx - 92, 76, 4, 1, t, 0, false);
    if (isGood) {
      ERAS.forEach((era, k) => {
        const ang = t * 0.035 + k * (6.283 / 5);
        const kx = Math.round(cx + Math.cos(ang) * 44);
        const ky = Math.round(82 + Math.sin(ang) * 28);
        drawKeySprite(kx, ky, era.ac, 1.3, t, false);
      });
      spr(BUGS, BP, cx + 68, 84 + Math.sin(t / 8) * 3, 4, 1);
    }
  } else {
    g.font = "8px monospace";
    ["{", "}", ";", "01", "</>", "()"].forEach((q, i) => {
      g.fillStyle = S.boss ? "rgba(255,80,110,.7)" : "rgba(176,124,255,.7)";
      g.fillText(S.boss ? "while(1)" : q, 20 + i * (VW / 6), (t * 0.4 + i * 40) % 150);
    });
  }
}

function frame() {
  S.t++;
  updatePlayer();
  renderPortrait();

  const t = S.t;
  const P = ERAS[S.eraIdx] || ERAS[0];
  const inEra = S.st === "era";
  const isNexus = S.st === "map" || (S.st === "incident" && S.pi === 4);
  const ac = inEra ? P.ac : S.st === "home" ? "#fbbf24" : S.st === "expo" ? "#3df0ff" : isNexus ? "#7b5cff" : S.boss ? "#ff3b6b" : "#b07cff";
  const bg = inEra ? P.bg : S.st === "home" ? ["#1e293b", "#334155"] : S.st === "expo" ? ["#0f172a", "#1e3a5f"] : isNexus ? ["#070514", "#1b1145"] : S.boss ? ["#2a0a1e", "#5a1030"] : ["#1a0b30", "#3a1a5a"];

  g.save();
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.imageSmoothingEnabled = false;

  if (S.sh > 0) {
    g.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    S.sh--;
  }

  g.translate(0, YO);
  const gr = g.createLinearGradient(0, -YO, 0, 140);
  gr.addColorStop(0, bg[0]);
  gr.addColorStop(1, bg[1]);
  g.fillStyle = gr;
  g.fillRect(-8, -YO - 8, VW + 16, H + YO + 16);

  if (S.st !== "home") {
    g.fillStyle = "#fff";
    const starCount = isNexus ? 75 : 40;
    for (let i = 0; i < starCount; i++) {
      g.globalAlpha = 0.3 + 0.65 * Math.abs(Math.sin(t / 25 + i));
      const sx = isNexus ? ((i * 53 + t * (0.1 + (i % 3) * 0.08)) % VW) : ((i * 53) % VW);
      g.fillRect(Math.round(sx), (i * 97) % 190 - 50, i % 3 ? 1 : 2, i % 3 ? 1 : 2);
    }
    g.globalAlpha = 1;
  }

  drawParallaxBg(t, inEra);

  if (S.st !== "incident" || S.pi !== 4) {
    g.fillStyle = S.st === "map" ? "#110c2e" : "#0c0a18";
    g.fillRect(-8, 140, VW + 16, H);
    g.fillStyle = ac;
    g.fillRect(0, 140, VW, 1);
  }

  if (isExploreState()) {
    g.save();
    g.translate(-Math.round(S.camX), 0);

    const maxW = getWorldLimit();
    g.strokeStyle = ac;
    g.globalAlpha = 0.35;
    for (let x = 0; x <= maxW; x += 32) {
      g.beginPath(); g.moveTo(x, 140); g.lineTo(x - 16, H); g.stroke();
    }
    g.globalAlpha = 1;

    drawWorldProps(t);

    if (S.teleportT > 0) {
      const tp = Math.min(1, S.teleportT / 44);
      const liftY = 76 - tp * 34;
      const beamW = Math.max(4, Math.round(32 * (1 - tp * 0.7)));
      drawGlow(S.px + 24, liftY + 26, 38, "rgba(61,240,255,0.65)");
      g.fillStyle = "rgba(61,240,255,0.28)";
      g.fillRect(Math.round(S.px + 24 - beamW / 2), -YO, beamW, 140 + YO);
      for (let r = 0; r < 3; r++) {
        const ry = liftY + 46 - ((S.teleportT * 2 + r * 16) % 52);
        g.strokeStyle = r % 2 ? "#ffd34d" : "#3df0ff";
        g.beginPath(); g.ellipse(S.px + 24, ry, 18 * (1 - tp * 0.5), 4, 0, 0, 6.3); g.stroke();
      }
      if (tp < 0.88) {
        human(NOVA_DATA, S.px, liftY, 4, 1 - tp * 0.85, t, 3, Math.floor(S.teleportT / 4) % 2 === 0);
      }
    } else {
      drawGlow(S.px + 24, 108, 28, "rgba(61,240,255,0.2)");
      g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(S.px + 24, 141, 20 - S.jy * 0.3, 4, 0, 0, 6.3); g.fill();
      human(NOVA_DATA, S.px, 76 - S.jy, 4, 1, t, S.walkF, S.dir === -1);
    }

    if (S.nearObj && S.mode === "explore" && S.teleportT === 0) {
      const bob = Math.sin(t / 7) * 2;
      g.font = "7px 'Press Start 2P',monospace";
      const tw = g.measureText(S.nearObj.label).width;
      const bx = Math.max(4, Math.min(maxW - tw - 12, S.nearObj.x - tw / 2));
      g.fillStyle = "#0d0b1a";
      g.fillRect(bx - 4, 24 + bob, tw + 8, 14);
      g.strokeStyle = "#ffd34d";
      g.strokeRect(bx - 4, 24 + bob, tw + 8, 14);
      drawText(S.nearObj.label, bx, 34 + bob, 7, "#ffd34d", "left", false);
    }

    g.restore();
  }

  if (S.st === "home") {
    drawText("APARTAMENTO DE NOVA · 08:30 AM", 10, -28, 8, "#fbbf24");
  } else if (S.st === "expo") {
    drawText("FERIA TECNOLÓGICA CHRONOS · 2026", 10, -28, 8, "#3df0ff");
  } else if (S.st === "map") {
    drawText("NEXO TEMPORAL · CAMINA HACIA UN PORTAL", 10, -28, 8, "#3df0ff");
  } else if (inEra) {
    drawText(`${P.y} · ${P.keyName.toUpperCase()}`, 10, -28, 8, "#ffd34d");
    if (S.mode === "explore" && S.card <= 0) {
      const goalTxt = S.keys[S.eraIdx]
        ? "✓ LLAVE RECUPERADA · VUELVE AL PORTAL (IZQUIERDA)"
        : `META: HABLA CON ${P.n.toUpperCase()} Y BUSCA EL LOG`;
      drawText(goalTxt, 10, -14, 6.5, "#3df0ff");
    }
  } else if (S.st === "incident") {
    const incTxt = S.pi === 4
      ? "NEXO TEMPORAL · ESPACIO ENTRE ÉPOCAS"
      : S.pi === 0
        ? "DESPLEGANDO MÓDULO EN CHRONOS..."
        : "¡ALERTA CRÍTICA · ERROR 404!";
    const incCol = S.pi === 4 ? "#3df0ff" : S.pi === 0 ? "#4cf08a" : "#ff3b6b";
    drawText(incTxt, VW / 2, 165, 8, incCol, "center");
  } else if (S.st === "boss") {
    const bx = Math.round(VW / 2 - 62);
    g.fillStyle = "#000"; g.fillRect(bx, -32, 124, 10);
    g.fillStyle = "#ff3b3b"; g.fillRect(bx + 2, -30, Math.max(0, 120 * S.hp / 2), 6);
  } else if (S.st === "end") {
    drawText("CHRONOS ESTABILIZADO", VW / 2, 22, 8, "#4cf08a", "center");
  }

  for (let i = PAR.length - 1; i >= 0; i--) {
    const p = PAR[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.l--;
    g.fillStyle = p.c;
    g.fillRect(Math.round(p.x - S.camX), Math.round(p.y), 3, 3);
    if (p.l <= 0) PAR.splice(i, 1);
  }

  if (S.st === "end" && t % 8 === 0) burst(Math.random() * VW + S.camX, 40);
  drawOverlayFX(t);
  if (S.fl > 0) {
    g.fillStyle = `rgba(255,255,255,${S.fl / 16})`;
    g.fillRect(0, -YO, VW, H + YO);
    S.fl--;
  }
  g.restore();

  if (S.ti < S.tx.length && $("tw")) {
    S.ti += 1.1;
    $("tw").textContent = S.tx.slice(0, S.ti | 0);
  }
  requestAnimationFrame(frame);
}

function box(h) { $("box").innerHTML = h; }

function boxWithPortrait(speakerId, titleTxt, subTxt, bodyHtml) {
  S.speaker = speakerId;
  box(`<div class='dlg-row'>
         <canvas id='pt' class='portrait' width='64' height='64'></canvas>
         <div class='dlg-body'>
           <div class='nm'>${titleTxt}</div>
           ${subTxt ? `<div class='sub'>${subTxt}</div>` : ""}
           ${bodyHtml}
         </div>
       </div>`);
  renderPortrait();
}

function getMissionObjective() {
  const kCount = S.keys.filter(Boolean).length;
  const lCount = S.logs.filter(Boolean).length;
  if (S.st === "home") return "Revisa tu cuarto y sal hacia la Feria Chronos.";
  if (S.st === "expo") return "Habla con el coordinador o usa la Terminal Chronos.";
  if (S.st === "incident") return "¡Anomalía en el reactor! Observa lo que ocurre.";
  if (S.st === "map") {
    if (kCount === 5) return "Camina a la derecha hasta el Núcleo de Chronos.";
    return `Sitúate sobre el portal ${ERAS[kCount].y} y pulsa E (${kCount}/5 Llaves · ${lCount}/5 Logs).`;
  }
  if (S.st === "era") {
    const P = ERAS[S.eraIdx];
    if (!S.keys[S.eraIdx]) return `Resuelve los retos de ${P.n} para purificar su Llave.`;
    return `Llave lista. Vuelve al portal izquierdo hacia el Nexo.`;
  }
  if (S.st === "boss") return "Acércate al Bug Temporal y enfrenta el núcleo del error.";
  if (S.st === "choice_end") return "Elige si destruir el error o depurarlo con tus Logs.";
  if (S.st === "end") return "Misión completada. Línea temporal estabilizada.";
  return "Explora el entorno.";
}

function hud() {
  const kCount = S.keys.filter(Boolean).length;
  const lCount = S.logs.filter(Boolean).length;
  $("sc").textContent = "PTS " + S.sc;
  $("keys").textContent = `🔑 LLAVES: ${kCount}/5`;
  $("logs").textContent = `📄 LOGS: ${lCount}/5`;
  $("bs").textContent = "MEJOR " + best;
  if ($("obj")) $("obj").textContent = "🎯 OBJETIVO: " + getMissionObjective();
}

function showTitleScreen() {
  S.st = "title";
  S.mode = "dialog";
  S.boss = false;
  S.camX = 0;
  $("hud").style.display = "none";
  $("mapbtn").style.display = "none";

  box(`<div class='title-screen'>
         <div class='nm'>ERROR 404: LAS 5 LLAVES DE CHRONOS</div>
         <div class='sub'>Aventura interactiva de lógica e historia de la computación</div>
         <button class='ok-btn' onclick='startMorning()'>COMENZAR AVENTURA ▶</button>
       </div>`);
}

function startMorning() {
  S.st = "home";
  S.mode = "dialog";
  S.px = 55;
  S.dir = 1;
  S.camX = 0;
  S.jy = 0;
  S.jv = 0;
  S.lastNexusX = 55;
  $("hud").style.display = "flex";
  $("mapbtn").style.display = "none";
  hud();
  if (!M.on) toggleMusic();

  say(
    "nova",
    "08:30 AM · APARTAMENTO DE NOVA",
    "Un sábado cualquiera en 2026",
    "¡Buenos días! Hoy se celebra la Feria Tecnológica en el Laboratorio Chronos y por fin presentaré mi propio código frente a todo el equipo. Déjame revisar mis cosas antes de salir.",
    () => { S.mode = "explore"; updateExploreBox(); },
    "LEVANTARSE Y EXPLORAR [E] ▶"
  );
}

function enterExpo() {
  S.st = "expo";
  S.mode = "explore";
  S.px = 55;
  S.dir = 1;
  S.camX = 0;
  S.jy = 0;
  S.jv = 0;
  S.fl = 10;
  S.nearObj = null;
  hud();
  updateExploreBox();
}

function say(speakerId, titleTxt, subTxt, txt, nextFn, btnLabel = "SIGUIENTE [E] ▶") {
  S.tx = txt; S.ti = 0; S.nx = nextFn;
  boxWithPortrait(
    speakerId,
    titleTxt,
    subTxt,
    `<p id='tw'></p><button onclick='nx()'>${btnLabel}</button>`
  );
  hud();
}

function nx() {
  if (S.ti < S.tx.length) {
    S.ti = 1e9;
    $("tw").textContent = S.tx;
  } else {
    beep(440);
    S.nx();
  }
}

function startIncident() {
  S.st = "incident";
  S.mode = "dialog";
  S.pi = 0;
  S.shatterT = 0;
  S.absorbT = 0;
  S.boss = false;
  S.camX = 0;
  $("mapbtn").style.display = "none";
  nextIncidentLine();
}

function nextIncidentLine() {
  if (S.pi === 0) {
    beep(520, 0.25, 0.04, "triangle");
  } else if (S.pi === 1) {
    S.fl = 10;
    S.sh = 18;
    beep(150, 0.28, 0.06);
  } else if (S.pi === 2) {
    S.fl = 16;
    S.sh = 22;
    S.shatterT = 1;
    beep(95, 0.35, 0.07);
  } else if (S.pi === 3) {
    S.absorbT = 1;
    beep(220, 0.45, 0.05, "sawtooth");
  } else if (S.pi === 4) {
    S.fl = 14;
    beep(540, 0.25, 0.04, "triangle");
  }

  const steps = [
    {
      title: "SUBIENDO PARCHE AL REACTOR...",
      sub: "Transferencia de datos en curso",
      txt: "Los paquetes de mi código están entrando al núcleo de Chronos... La sincronización inicial parece acelerar el sistema.",
      btn: "CONTINUAR [E] ▶"
    },
    {
      title: "¡FALLA CRÍTICA · ERROR 404!",
      sub: "Excepción no controlada en el núcleo",
      txt: "¡Espera! Una referencia nula acaba de provocar un bucle de sobrecarga. ¡El reactor está fuera de control!",
      btn: "VER IMPACTO [E] ▶"
    },
    {
      title: "¡EL REACTOR SE HA FRAGMENTADO!",
      sub: "5 Llaves expulsadas hacia el pasado",
      txt: "¡NO! La explosión dividió el núcleo de Chronos en 5 Llaves de Código que salieron disparadas hacia distintas épocas de la historia.",
      btn: "¡CUIDADO CON EL PORTAL! [E] ▶"
    },
    {
      title: "¡EL VÓRTICE TE ESTÁ ABSORBIENDO!",
      sub: "Anomalía gravitacional en el laboratorio",
      txt: "¡El portal principal se abrió justo a mi lado y su gravedad me está arrastrando hacia el interior del flujo temporal!",
      btn: "ATRAVESAR EL PORTAL [E] ▶"
    },
    {
      title: "NEXO TEMPORAL · ESPACIO ENTRE ÉPOCAS",
      sub: "Fuera del tiempo lineal",
      txt: "¿Dónde estoy...? Estoy en el espacio entre épocas. Frente a mí se extienden los 5 portales donde cayeron las Llaves: puedo caminar hasta cada portal, entrar y ayudar a los pioneros a reparar Chronos.",
      btn: "EXPLORAR EL NEXO [E] ▶"
    }
  ];

  if (S.pi < steps.length) {
    const stObj = steps[S.pi];
    say(
      "nova",
      stObj.title,
      stObj.sub,
      stObj.txt,
      () => { S.pi++; nextIncidentLine(); },
      stObj.btn
    );
  } else {
    openMap();
  }
}

function openMap() {
  S.st = "map";
  S.mode = "explore";
  S.boss = false;
  S.teleportT = 0;
  S.jy = 0;
  S.jv = 0;
  S.px = S.lastNexusX;
  S.dir = 1;
  S.camX = Math.max(0, Math.min(840 - VW, S.px - VW * 0.4));
  S.nearObj = null;
  $("mapbtn").style.display = "none";
  hud();
  updateExploreBox();
}

function enterEra(idx) {
  S.card = 210;
  S.jy = 0;
  S.jv = 0;
  S.keyFlyT = 0;
  S.st = "era";
  S.mode = "explore";
  S.eraIdx = idx;
  S.l = 0;
  S.c = 0;
  S.fl = 12;
  S.px = 85;
  S.dir = 1;
  S.camX = 0;
  S.nearObj = null;
  $("mapbtn").style.display = "inline-block";
  hud();
  updateExploreBox();
}

function talkEra() {
  const P = ERAS[S.eraIdx];
  if (S.l < P.intro.length) {
    say(
      S.eraIdx,
      `${P.n} (${P.y})`,
      `Propósito: ${ERA_WHY[S.eraIdx]}`,
      P.intro[S.l],
      () => { S.l++; talkEra(); }
    );
  } else {
    renderChallenge(P.challenges, S.eraIdx, P.n, () => {
      S.keys[S.eraIdx] = true;
      S.keyFlyT = 1;
      S.sc += 25;
      burst(572, 88, "#ffd34d");
      beep(660, 0.25);
      hud();
      say(
        S.eraIdx,
        `¡${P.keyName.toUpperCase()} PURIFICADA!`,
        `Progreso del Núcleo: ${S.keys.filter(Boolean).length}/5 Llaves recuperadas`,
        P.bye,
        () => openMap(),
        "VOLVER AL NEXO TEMPORAL [E] ▶"
      );
    });
  }
}

function renderChallenge(list, speakerId, guardianName, onAllDone) {
  const ch = list[S.c];
  let body = `<p>${ch.q}</p>`;

  if (ch.t === "switches") {
    S.swState = new Array(ch.labels.length).fill(0);
    body += `<div class='sw-row'>`;
    ch.labels.forEach((lbl, i) => {
      body += `<div class='sw-cell'>
                 <span class='sw-lbl'>${lbl}</span>
                 <button id='sw_${i}' class='sw-btn' onclick='toggleSwitch(${i})'>0</button>
               </div>`;
    });
    body += `</div><button onclick='checkSwitches()'>VERIFICAR TARJETA ▶</button>`;
  } else if (ch.t === "order") {
    S.ordPicked = [];
    body += `<div class='sub'>Tu secuencia (haz clic en los bloques en orden):</div>
             <div id='ord_out' class='ord-zone'><em>Selecciona el primer paso abajo...</em></div>
             <div class='ord-pool'>`;
    ch.items.forEach((txt, i) => {
      body += `<button id='blk_${i}' class='blk-btn' onclick='pickBlock(${i})'>${i + 1}. ${txt}</button>`;
    });
    body += `</div>
             <button onclick='checkOrder()'>EJECUTAR SECUENCIA ▶</button>
             <button class='alt' onclick='resetOrder()'>LIMPIAR</button>`;
  } else if (ch.t === "bugfix") {
    body += `<div class='code-box'>`;
    ch.lines.forEach((ln, i) => {
      body += `<button class='code-line' onclick='pickBugLine(${i})'>${ln}</button>`;
    });
    body += `</div>`;
  } else if (ch.t === "choice") {
    ch.o.forEach((opt, i) => {
      body += `<button class='alt' style='display:block;width:100%;text-align:left' onclick='pickChoice(${i})'>${opt}</button>`;
    });
  }

  body += `<br><button class='alt mini' onclick='showHint()'>💡 PISTA (-5 PTS)</button><p id='msg'></p>`;
  boxWithPortrait(speakerId, `${guardianName} · RETO ${S.c + 1}/${list.length}`, ch.stage, body);
  hud();

  S.currentChallenge = {
    ch,
    pass: (customNote) => {
      S.sc += 15;
      S.c++;
      burst(S.px + 20, 90);
      beep(880, 0.16);
      hud();
      $("msg").innerHTML = `<span class='ok'>¡CORRECTO! ${customNote || ""}</span>`;
      if (S.boss) { S.hp--; S.hn = 28; S.sh = 12; }
      setTimeout(() => {
        if (S.c < list.length) renderChallenge(list, speakerId, guardianName, onAllDone);
        else onAllDone();
      }, 1100);
    },
    fail: (customErr) => {
      S.sc = Math.max(0, S.sc - 3);
      S.sh = 14;
      beep(130, 0.18);
      hud();
      $("msg").innerHTML = `<span class='er'>${customErr || "INCORRECTO. Analiza de nuevo e inténtalo."}</span>`;
    }
  };
}

function toggleSwitch(i) {
  S.swState[i] = S.swState[i] ? 0 : 1;
  const btn = $("sw_" + i);
  btn.textContent = S.swState[i];
  btn.classList.toggle("on", S.swState[i] === 1);
  beep(S.swState[i] ? 520 : 340, 0.06);
}

function checkSwitches() {
  const val = parseInt(S.swState.join(""), 2);
  const target = S.currentChallenge.ch.target;
  if (val === target) S.currentChallenge.pass(`Valor binario exacto (${S.swState.join("")} = ${val}).`);
  else S.currentChallenge.fail(`Obtuviste ${val} (${S.swState.join("")}), pero el sistema espera ${target}.`);
}

function pickBlock(i) {
  if (S.ordPicked.includes(i)) return;
  S.ordPicked.push(i);
  $("blk_" + i).classList.add("picked");
  beep(480 + S.ordPicked.length * 60, 0.07);
  renderPickedList();
}

function resetOrder() {
  S.ordPicked = [];
  S.currentChallenge.ch.items.forEach((_, i) => $("blk_" + i).classList.remove("picked"));
  renderPickedList();
}

function renderPickedList() {
  const items = S.currentChallenge.ch.items;
  if (!S.ordPicked.length) {
    $("ord_out").innerHTML = "<em>Selecciona el primer paso abajo...</em>";
    return;
  }
  $("ord_out").innerHTML = S.ordPicked
    .map((idx, pos) => `<div style='font-size:8px;color:var(--ok)'>${pos + 1}º → ${items[idx]}</div>`)
    .join("");
}

function checkOrder() {
  const ans = S.currentChallenge.ch.answer;
  if (S.ordPicked.length !== ans.length) {
    S.currentChallenge.fail("Debes ordenar todos los bloques antes de ejecutar.");
    return;
  }
  const ok = ans.every((val, idx) => val === S.ordPicked[idx]);
  ok ? S.currentChallenge.pass("Secuencia lógica perfecta.") : S.currentChallenge.fail("El orden no funciona. Pulsa LIMPIAR y revisa la dependencia de cada paso.");
}

function pickBugLine(i) {
  const ch = S.currentChallenge.ch;
  i === ch.badLine ? S.currentChallenge.pass(ch.fixNote) : S.currentChallenge.fail("Esa línea es válida. Busca dónde se rompe la lógica.");
}

function pickChoice(i) {
  i === S.currentChallenge.ch.c ? S.currentChallenge.pass() : S.currentChallenge.fail();
}

function showHint() {
  S.sc = Math.max(0, S.sc - 5);
  hud();
  $("msg").innerHTML = `<span style='color:var(--ac)'>💡 ${S.currentChallenge.ch.h}</span>`;
}

function startAct3() {
  S.jy = 0;
  S.jv = 0;
  S.st = "boss";
  S.mode = "dialog";
  S.boss = true;
  S.hp = 2;
  S.l = 0;
  S.c = 0;
  S.fl = 16;
  S.px = 85;
  S.dir = 1;
  S.camX = 0;
  S.nearObj = null;
  $("mapbtn").style.display = "none";
  hud();
  say(
    "nova",
    "REGRESO AL LABORATORIO (2026)",
    "Las 5 Llaves han abierto la cámara central",
    "Las 5 Llaves restauraron la energía del laboratorio, pero mi error original (ERROR 404) cobró forma física al fondo de la sala. Debo caminar hacia él y enfrentarlo.",
    () => { S.mode = "explore"; updateExploreBox(); },
    "AVANZAR HACIA EL BUG TEMPORAL [E] ▶"
  );
}

function talkBoss() {
  if (S.l < BOSS.intro.length) {
    say("boss", BOSS.n, "EL NÚCLEO DE CHRONOS", BOSS.intro[S.l], () => { S.l++; talkBoss(); });
  } else {
    renderChallenge(BOSS.challenges, "boss", BOSS.n, () => finalDecision());
  }
}

function finalDecision() {
  S.st = "choice_end";
  S.mode = "dialog";
  hud();
  const logsFound = S.logs.filter(Boolean).length;
  const canDebug = logsFound >= 3;

  const contextNote = canDebug
    ? `Recolectaste <strong>${logsFound}/5 Logs ocultos</strong>: comprendes exactamente cómo surgió el fallo y tienes el conocimiento de los 5 pioneros para depurarlo sin perder historia.`
    : `Solo recolectaste <strong>${logsFound}/5 Logs ocultos</strong> (se necesitan 3): sin suficientes registros técnicos del fallo, solo puedes eliminarlo a la fuerza.`;

  const debugBtn = canDebug
    ? `<button class='ok-btn' onclick='finishGame("good")'>🛠️ DEPURAR E INTEGRAR COMO GUARDIÁN DE PRUEBAS (FINAL VERDADERO)</button>`
    : `<button class='alt' disabled>🔒 DEPURAR E INTEGRAR (Requiere al menos 3/5 Logs ocultos · Tienes ${logsFound}/5)</button>`;

  boxWithPortrait(
    "nova",
    "DECISIÓN FINAL · EL DESTINO DEL BUG TEMPORAL",
    "Cierre de la historia en Chronos",
    `<p>El Bug Temporal está debilitado. Ahora entiendes que nació de aquel parche que subiste sin probar esa mañana. ${contextNote}</p>
     <button class='alt' onclick='finishGame("neutral")'>💥 ELIMINARLO A LA FUERZA (Estabiliza el reactor, pero borra registros históricos)</button><br>
     ${debugBtn}`
  );
}

function finishGame(endingType) {
  S.st = "end";
  S.mode = "dialog";
  S.boss = false;
  S.ending = endingType;
  S.sc += endingType === "good" ? 80 : 40;

  if (S.sc > best) {
    best = S.sc;
    try { localStorage.setItem("vh_best_v2", best); } catch (e) {}
  }
  hud();

  const titleEnd = endingType === "good"
    ? "¡FINAL VERDADERO: GUARDIÁN DEL CÓDIGO LIMPIO!"
    : "FINAL NEUTRO: REACTOR REINICIADO";

  const descEnd = endingType === "good"
    ? "En lugar de destruir su propio error, Nova aplicó lo aprendido de Ada, Hopper, Turing, Hamilton y Torvalds: depuró el parche y lo integró como el Subsistema Automático de Pruebas de Chronos. La historia quedó intacta y ningún commit volverá a subir sin verificación."
    : "Nova eliminó el Bug Temporal por la fuerza. El reactor volvió a funcionar, pero el borrado brusco se llevó consigo parte de los registros de las 5 épocas. Aprendió que ignorar la raíz de un error siempre tiene un costo.";

  boxWithPortrait(
    "nova",
    titleEnd,
    `Puntaje final: ${S.sc} PTS (Récord: ${best}) · Logs: ${S.logs.filter(Boolean).length}/5`,
    `<p>${descEnd}</p>
     <button onclick='resetAll()'>JUGAR DE NUEVO ▶</button>
     <button class='alt' onclick='credits()'>CRÉDITOS</button>`
  );
}

function resetAll() {
  S.sc = 0;
  S.keys = [false, false, false, false, false];
  S.logs = [false, false, false, false, false];
  S.lastNexusX = 55;
  showTitleScreen();
}

function credits() {
  S.st = "credits";
  S.mode = "dialog";
  S.boss = false;
  box(`<div class='nm'>CRÉDITOS · ERROR 404: LAS 5 LLAVES DE CHRONOS</div>
       <ul class='cred'>
         <li><strong>Proyecto Académico:</strong> Fundamentos de Investigación para la Innovación</li>
         <li><strong>Arquitectura:</strong> HTML5 Canvas 2D + CSS3 CRT + JavaScript Modular + WebAudio API</li>
         <li><strong>Personajes Históricos:</strong> Ada Lovelace (1843), Grace Hopper (1947), Alan Turing (1950), Margaret Hamilton (1969) y Linus Torvalds (1991)</li>
         <li><strong>Tipografía:</strong> Press Start 2P (Google Fonts · SIL Open Font License)</li>
       </ul>
       <button onclick='openMap()'>VOLVER AL NEXO</button>`);
}

hud();
showTitleScreen();