let RUN = false;
S.jy = 0;
S.jv = 0;
S.card = 0;

const px_ = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
const fl_ = (n) => Math.round(S.camX * n);

function dust(x, y, n) {
  for (let i = 0; i < n; i++) {
    PAR.push({ x: x + Math.random() * 8, y, vx: (Math.random() - 0.5) * 1.2, vy: -Math.random() * 0.9, l: 18 + Math.random() * 10, c: "rgba(225,205,170,0.75)" });
  }
}

function triggerJump() {
  if (S.jv === 0 && S.jy <= 0.01 && isExploreState() && S.mode === "explore" && S.teleportT === 0) {
    S.jv = 5.6;
    beep(520, 0.08, 0.02, "square");
    dust(S.px + 18, 140, 5);
  }
}

addEventListener("keydown", (e) => {
  if (e.target && e.target.tagName === "INPUT") return;
  if (e.key === "Shift") RUN = true;
  if (e.code === "Space" || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
    if (isExploreState() && S.mode === "explore") {
      e.preventDefault();
      triggerJump();
    }
  }
});

addEventListener("keyup", (e) => {
  if (e.key === "Shift") RUN = false;
});

function tux(x, y) {
  g.fillStyle = "#111"; g.beginPath(); g.ellipse(x, y, 9, 13, 0, 0, 6.3); g.fill();
  g.fillStyle = "#f4f4f4"; g.beginPath(); g.ellipse(x, y + 3, 5, 8, 0, 0, 6.3); g.fill();
  px_(x - 3, y - 6, 6, 3, "#ffb02e"); px_(x - 4, y - 9, 2, 2, "#fff"); px_(x + 2, y - 9, 2, 2, "#fff");
  px_(x - 8, y + 11, 6, 3, "#ffb02e"); px_(x + 2, y + 11, 6, 3, "#ffb02e");
}

function bgHome(t) {
  const ox = fl_(0.8);
  px_(18 - ox, 98, 72, 42, "#312e81");
  px_(18 - ox, 86, 14, 54, "#4338ca");
  px_(22 - ox, 92, 22, 10, "#f8fafc");
  px_(36 - ox, 98, 52, 16, "#6366f1");

  px_(60 - ox, 86, 12, 12, "#1e293b");
  px_(62 - ox, 88, 8, 6, t % 30 < 15 ? "#ef4444" : "#fbbf24");

  const wx = 115 - ox;
  px_(wx - 3, 24, 96, 64, "#1e293b");
  px_(wx, 27, 90, 58, "#7dd3fc");
  g.fillStyle = "#fde047"; g.beginPath(); g.arc(wx + 66, 42, 10, 0, 6.3); g.fill();
  drawGlow(wx + 66, 42, 44, "rgba(253,224,71,0.35)");
  px_(wx + 43, 27, 3, 58, "#1e293b");
  px_(wx, 55, 90, 3, "#1e293b");

  const dx = 160 - ox;
  px_(dx, 106, 66, 6, "#78350f");
  px_(dx + 4, 112, 5, 28, "#451a03");
  px_(dx + 57, 112, 5, 28, "#451a03");
  px_(dx + 16, 86, 28, 18, "#cbd5e1");
  px_(dx + 18, 88, 24, 14, "#0f172a");
  px_(dx + 20, 91, 16, 2, "#4cf08a");
  px_(dx + 20, 95, 12, 2, "#3df0ff");
  px_(dx + 12, 104, 36, 2, "#94a3b8");
  px_(dx + 50, 98, 8, 8, "#f8fafc");
  g.fillStyle = "rgba(255,255,255,0.4)";
  g.fillRect(dx + 53, Math.round(90 - ((t * 0.2) % 8)), 2, 4);

  const doorX = 285 - ox;
  px_(doorX, 54, 42, 86, "#78350f");
  px_(doorX + 4, 58, 34, 82, "#92400e");
  px_(doorX + 30, 98, 4, 4, "#fbbf24");
  px_(doorX + 10, 40, 22, 10, "#1e293b");
  drawText("SALIR", doorX + 21, 47, 5, "#4cf08a", "center", false);

  for (let x = -(S.camX % 28) - 28; x < VW; x += 28) {
    px_(x, 142, 26, 38, "#451a03");
  }
}

function bgExpo(t) {
  const ox = fl_(0.8);
  for (let i = 0; i < 4; i++) {
    const bx = 40 + i * 110 - ox;
    px_(bx, 20, 64, 24, "#1e1b4b");
    g.strokeStyle = "#3df0ff";
    g.strokeRect(bx, 20, 64, 24);
    drawText("EXPO 2026", bx + 32, 34, 5, "#ffd34d", "center", false);
  }

  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(185 - ox, 141, 18, 4, 0, 0, 6.3); g.fill();
  human(HOST_DATA, 161 - ox, 76 + Math.sin(t / 12) * 0.8, 4, 1, t, 0, S.px + 24 < 185);

  const rx = 285 - ox;
  drawGlow(rx, 84, 52, "rgba(61,240,255,0.4)");
  px_(rx - 28, 38, 56, 102, "#141033");
  g.strokeStyle = "#3df0ff";
  g.strokeRect(rx - 28, 38, 56, 102);
  g.fillStyle = "#3df0ff";
  g.beginPath(); g.arc(rx, 84, 14 + Math.sin(t / 7) * 2.5, 0, 6.3); g.fill();

  const tx = 350 - ox;
  drawGlow(tx + 12, 114, 24, "rgba(76,240,138,0.35)");
  px_(tx, 104, 26, 36, "#1e293b");
  px_(tx + 3, 107, 20, 14, "#064e3b");
  px_(tx + 5, 110, 14, 2, "#4cf08a");
  px_(tx + 5, 115, 10, 2, "#ffd34d");
}

function bgLondon(t) {
  drawGlow(80 - fl_(0.05), 40, 50, "rgba(246,231,180,0.35)");
  g.fillStyle = "#f6e7b4"; g.beginPath(); g.arc(80 - fl_(0.05), 40, 14, 0, 6.3); g.fill();
  gear(220 - fl_(0.1), 50, 14, t * 0.02, "#c9a45c");
  gear(250 - fl_(0.1), 66, 8, -t * 0.03, "#a8843c");
  for (let i = 0; i < 26; i++) {
    const h = 40 + (i * 53) % 34, x = i * 34 - fl_(0.15);
    px_(x, 140 - h, 36, h, "#3a2816");
    if (i % 4 === 1) px_(x + 10, 128 - h, 5, 12, "#3a2816");
  }
  const bx = 300 - fl_(0.15);
  px_(bx, 40, 30, 100, "#33220f"); px_(bx + 5, 24, 20, 16, "#33220f");
  g.fillStyle = "#ffe9a8"; g.beginPath(); g.arc(bx + 15, 58, 8, 0, 6.3); g.fill();
  g.strokeStyle = "#33220f"; g.beginPath(); g.moveTo(bx + 15, 58); g.lineTo(bx + 15 + Math.cos(t * 0.01) * 6, 58 + Math.sin(t * 0.01) * 6); g.stroke();
  for (let i = 0; i < 8; i++) {
    const x = i * 136 + 20 - fl_(0.35);
    for (let j = 0; j < 5; j++) {
      g.fillStyle = `rgba(200,190,180,${0.2 - j * 0.03})`;
      g.beginPath(); g.arc(x + Math.sin(t / 30 + j) * 4, 96 - ((t * 0.3 + j * 12) % 60), 3 + j, 0, 6.3); g.fill();
    }
  }
  for (let i = 0; i < 18; i++) {
    const h = 50 + (i * 37) % 44, x = i * 52 - fl_(0.4);
    px_(x, 140 - h, 46, h, "#1a1008");
    g.fillStyle = "#1a1008"; g.beginPath(); g.moveTo(x - 2, 140 - h); g.lineTo(x + 23, 128 - h); g.lineTo(x + 48, 140 - h); g.fill();
    for (let k = 0; k < 6; k++) px_(x + 6 + (k % 3) * 13, 148 - h + ((k / 3) | 0) * 16, 7, 9, Math.sin(t / 50 + i * k) > -0.3 ? "#ffcf5a" : "#2a1c10");
  }
  for (let r = 0; r < 4; r++) for (let x = -(S.camX % 14) - 14; x < VW; x += 14) px_(x + (r % 2) * 7, 143 + r * 9, 12, 7, "#33261a");
  for (let i = 0; i < 8; i++) {
    const x = i * 150 + 60 - S.camX, f = 26 + Math.sin(t / 5 + i) * 2;
    px_(x, 96, 3, 44, "#120c06"); px_(x - 2, 88, 7, 8, "#ffd34d");
    drawGlow(x + 1, 92, f, "rgba(255,200,90,0.4)");
  }
}

function bgLab(t) {
  px_(0, 14, VW, 126, "#1b2c58"); px_(0, 14, VW, 6, "#2a3d73");
  px_(90 - fl_(0.2), 26, 80, 44, "#0a1230");
  for (let i = 0; i < 9; i++) px_(96 - fl_(0.2) + (i * 31) % 70, 32 + (i * 17) % 30, 1, 1, "#fff");
  g.fillStyle = "#fff7d6"; g.beginPath(); g.arc(150 - fl_(0.2), 40, 6, 0, 6.3); g.fill();
  for (let i = 0; i < 16; i++) {
    const x = i * 60 - fl_(0.5);
    px_(x, 52, 52, 88, "#26396e"); px_(x + 2, 54, 48, 84, "#1d2d5c");
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) px_(x + 6 + c * 7, 60 + r * 13, 4, 4, ((t / 9 | 0) * 7 + i * 13 + r * 5 + c * 3) % 5 < 2 ? "#ffd34d" : "#3a2f14");
  }
  const lx = 200 - fl_(0.7), sw = Math.sin(t / 40) * 14;
  g.strokeStyle = "#8aa0d8"; g.beginPath(); g.moveTo(lx, 20); g.lineTo(lx + sw, 52); g.stroke();
  drawGlow(lx + sw, 56, 40, "rgba(255,240,180,0.45)");
  px_(lx + sw - 6, 50, 12, 6, "#ffe9a8");
  const mx = lx + sw + Math.sin(t / 9) * 22, my = 56 + Math.cos(t / 7) * 12, w = t % 8 < 4 ? 5 : 2;
  px_(mx - w, my, w, 2, "#e8d6a8"); px_(mx + 1, my, w, 2, "#e8d6a8"); px_(mx, my, 1, 4, "#222");
  for (let x = -(S.camX % 32) - 32; x < VW; x += 16) for (let r = 0; r < 3; r++) px_(x, 142 + r * 12, 16, 12, ((((x + S.camX) / 16 | 0) + r) % 2) ? "#2d3f78" : "#222f5e");
}

function bgBrick(t) {
  for (let r = 0; r < 9; r++) for (let x = -(fl_(0.5) % 24) - 24; x < VW + 24; x += 24) px_(x + (r % 2) * 12, 14 + r * 14, 22, 12, "#4b3629");
  const bx = 70 - fl_(0.5);
  px_(bx - 3, 30, 126, 66, "#6b4b2a"); px_(bx, 33, 120, 60, "#10281f");
  g.font = "6px monospace"; g.fillStyle = "#d8f3dc";
  g.fillText("1010 XOR 0110 = 1100", bx + 8, 52); g.fillText("A -> 0 / 1 / R", bx + 8, 66); g.fillText("E(k) = D(k) ?", bx + 8, 80);
  for (let i = 0; i < 6; i++) {
    const x = 250 + i * 48 - fl_(0.7);
    px_(x, 52, 42, 88, "#243a44"); px_(x + 2, 54, 38, 84, "#1b2d35");
    for (let k = 0; k < 3; k++) {
      const cx = x + 21, cy = 70 + k * 26, a = t * 0.05 * (k + 1 + i % 2);
      g.fillStyle = "#0e1c22"; g.beginPath(); g.arc(cx, cy, 9, 0, 6.3); g.fill();
      g.strokeStyle = "#3dffb0"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8); g.stroke();
    }
    px_(x + 18, 46, 6, 4, Math.sin(t / 10 + i) > 0 ? "#3dffb0" : "#14523f");
  }
  g.strokeStyle = "#d8f3dc"; g.beginPath();
  for (let x = 0; x <= VW; x += 6) g.lineTo(x, 22 + Math.sin(x / 12 + t / 25) * 3);
  g.stroke();
  for (let r = 0; r < 4; r++) px_(0, 141 + r * 10, VW, 1, "#2a1d14");
  for (let x = -(S.camX % 40) - 40; x < VW; x += 40) for (let r = 0; r < 4; r++) px_(x + r * 11, 141 + r * 10, 1, 10, "#2a1d14");
}

function bgControl(t) {
  const sx = 60 - fl_(0.3);
  px_(sx - 3, 16, 246, 86, "#0a1224"); px_(sx, 19, 240, 80, "#06101e");
  g.strokeStyle = "#8d99ae"; g.beginPath(); g.moveTo(sx, 90); g.lineTo(sx + 70, 86); g.lineTo(sx + 130, 92); g.lineTo(sx + 240, 84); g.stroke();
  const ly = 28 + ((t * 0.12) % 50), lx = sx + 150;
  px_(lx, ly, 10, 8, "#ffd34d"); px_(lx - 2, ly + 8, 2, 4, "#ddd"); px_(lx + 10, ly + 8, 2, 4, "#ddd"); px_(lx + 3, ly + 8, 4, 3 + Math.random() * 4, "#ff8a3c");
  g.font = "6px monospace"; g.fillStyle = "#4cf08a";
  g.fillText("ALT " + (3000 - ((t * 0.12) % 50) * 55 | 0), sx + 8, 32); g.fillText("1202 ALARM", sx + 8, 42);
  for (let i = 0; i < 10; i++) {
    const x = i * 90 - fl_(0.7);
    px_(x, 106, 70, 34, "#152238"); px_(x + 6, 94, 58, 24, "#0b3d2a");
    drawGlow(x + 35, 106, 28, "rgba(76,240,138,0.2)");
    for (let k = 0; k < 4; k++) px_(x + 10, 98 + k * 5, 8 + ((t / 6 + i * k * 3) % 38 | 0), 2, "#4cf08a");
  }
  for (let x = -(S.camX % 20) - 20; x < VW; x += 20) px_(x, 142, 1, 38, "#16294a");
}

function bgDorm(t) {
  const wx = 40 - fl_(0.3);
  px_(wx - 3, 22, 136, 86, "#2a1b10"); px_(wx, 25, 130, 80, "#0a1a2f");
  px_(wx + 64, 25, 2, 80, "#2a1b10"); px_(wx, 64, 130, 2, "#2a1b10");
  g.fillStyle = "#e8f0ff"; g.beginPath(); g.arc(wx + 100, 44, 7, 0, 6.3); g.fill();
  px_(30 - fl_(0.5), 120, 120, 4, "#3b2814");
  const dx = 190 - fl_(0.7);
  px_(dx, 104, 170, 8, "#5a3b22"); px_(dx + 6, 112, 5, 28, "#3b2814"); px_(dx + 158, 112, 5, 28, "#3b2814");
  px_(dx + 30, 56, 58, 48, "#bfb8a8"); px_(dx + 35, 61, 48, 34, "#021a0c");
  drawGlow(dx + 59, 78, 50, "rgba(76,240,138,0.25)");
  for (let k = 0; k < 5; k++) px_(dx + 38, 65 + k * 6, 12 + ((t / 8 + k * 7) % 26 | 0), 2, "#4cf08a");
  if (t % 40 < 20) px_(dx + 38, 95, 4, 2, "#4cf08a");
  px_(dx + 36, 98, 46, 6, "#a49d8d");
  tux(dx + 130, 92 + Math.sin(t / 20) * 1.5);
  px_(dx + 100, 96, 14, 8, "#e0c040");
  for (let x = -(S.camX % 36) - 36; x < VW; x += 36) for (let r = 0; r < 3; r++) px_(x + (r % 2) * 18, 142 + r * 12, 34, 10, "#4a331c");
}

const NPCS = [
  [[150, "#3b2010", "#b5524a", ["¡Dicen que lady Ada escribe poesía para máquinas!", "Su amigo Babbage sueña con engranajes."]],
   [295, "#222", "#6a7a8a", ["El telar de Jacquard usa tarjetas con agujeros.", "Ada cree que una máquina podría componer música."]],
   [445, "#5a3418", "#8a46c8", ["Ada es hija del poeta Lord Byron.", "Y ahora estudia matemáticas, ¡qué dama!"]],
   [610, "#777", "#3a5a3a", ["En 1843 Ada publicó las notas del primer programa."]]],
  [[150, "#222", "#e8e8e8", ["La almirante Hopper halló una polilla en el Mark II.", "La pegó en la bitácora: el primer bug real."]],
   [295, "#6a3a1a", "#24367a", ["Grace quiere programar con palabras, no solo con números."]],
   [445, "#333", "#f4f4f4", ["Su compilador A-0 traduce símbolos a código máquina."]],
   [610, "#8a6a3a", "#16224f", ["Grace dice que es mejor pedir perdón que pedir permiso."]]],
  [[150, "#222", "#56708c", ["Turing propone una prueba: ¿puede una máquina imitar a un humano?"]],
   [295, "#5a3a1a", "#4b3629", ["Alan ayudó a descifrar Enigma con su máquina Bombe."]],
   [445, "#333", "#6a7a8a", ["Dicen que Turing corre maratones para pensar mejor."]],
   [610, "#8a6a3a", "#3a5068", ["Su máquina universal es una idea matemática pura."]]],
  [[150, "#222", "#2d6a4f", ["Margaret Hamilton lidera el software del Apolo."]],
   [295, "#5a3a1a", "#d97724", ["En la alarma 1202 su sistema priorizó las tareas críticas."]],
   [445, "#333", "#f4f4f4", ["Ella popularizó el término ingeniería de software."]],
   [610, "#777", "#1b4332", ["Su hija Lauren descubrió un fallo jugando en el simulador."]]],
  [[150, "#5a3a1a", "#3a5a8a", ["Linus Torvalds publicó un kernel libre llamado Linux."]],
   [295, "#222", "#8a3a3a", ["Cualquiera puede leer y mejorar su código."]],
   [445, "#8a6a3a", "#4a6a4a", ["Empezó como un proyecto de aficionado en Helsinki."]],
   [610, "#333", "#2a2a6a", ["Su mascota es un pingüino llamado Tux."]]]
];

function drawNPCs(t) {
  (NPCS[S.eraIdx] || []).forEach((n, i) => {
    const x = n[0] - S.camX;
    if (x < -40 || x > VW) return;
    const P = { pal: mkPal(n[1], n[1], "#f2cfae", "#d9ab86", n[2], n[2]), acc: [] };
    g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(x + 18, 141, 14, 3, 0, 0, 6.3); g.fill();
    human(P, x, 92 + Math.sin(t / 14 + i * 2) * 0.8, 3, 1, t + i * 40, 0, S.px + 24 < n[0] + 18);
  });
}

const _bgOrig = drawParallaxBg;
drawParallaxBg = function (t, inEra) {
  if (S.st === "home") { bgHome(t); return; }
  if (S.st === "expo") { bgExpo(t); return; }
  if (!inEra) { _bgOrig(t, inEra); return; }
  [bgLondon, bgLab, bgBrick, bgControl, bgDorm][S.eraIdx](t);
  drawNPCs(t);
};

const CARDS = [["LONDRES", "1843"], ["CAMBRIDGE · HARVARD", "1947"], ["MANCHESTER", "1950"], ["HOUSTON · MIT", "1969"], ["HELSINKI", "1991"]];
const AMB = [["rgba(190,180,170,0.5)", 0.15, 0.2], ["rgba(255,255,230,0.4)", 0.1, 0.1], ["rgba(220,240,230,0.4)", 0.1, 0.12], ["rgba(150,200,255,0.4)", 0.12, 0.1], ["rgba(255,255,255,0.85)", 0.25, 0.55]];

function wrapTxt(s, n) {
  const o = []; let l = "";
  s.split(" ").forEach((w) => { if ((l + " " + w).trim().length > n) { o.push(l); l = w; } else l = (l + " " + w).trim(); });
  o.push(l);
  return o;
}

const NPC_TALK = { i: -1, l: 0, t0: 0, e: -1 };

function talkNPC(i) {
  const lines = NPCS[S.eraIdx][i][3];
  if (NPC_TALK.i === i && NPC_TALK.l < lines.length - 1) NPC_TALK.l++;
  else if (NPC_TALK.i === i) { NPC_TALK.i = -1; beep(300, 0.05, 0.02, "square"); return; }
  else { NPC_TALK.i = i; NPC_TALK.l = 0; }
  NPC_TALK.t0 = S.t;
  beep(660, 0.05, 0.02, "square");
}

function drawBubbles(t) {
  if (S.st !== "era") return;
  if (NPC_TALK.e !== S.eraIdx) { NPC_TALK.e = S.eraIdx; NPC_TALK.i = -1; }
  const list = NPCS[S.eraIdx] || [];
  if (NPC_TALK.i >= 0) {
    const n = list[NPC_TALK.i];
    if (Math.abs(S.px + 24 - n[0] - 18) > 110) NPC_TALK.i = -1;
    else {
      const full = n[3][NPC_TALK.l], lines = wrapTxt(full, 26);
      let left = ((S.t - NPC_TALK.t0) * 0.8) | 0;
      g.font = "6px 'Press Start 2P',monospace";
      const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 14, h = lines.length * 10 + 12;
      const cx = n[0] - S.camX + 18, bx = Math.max(4, Math.min(VW - w - 4, cx - w / 2)), by = 78 - h;
      px_(bx - 1, by - 1, w + 2, h + 2, "#1b1740"); px_(bx, by, w, h, "#f8f7ff"); px_(cx - 2, by + h, 4, 3, "#f8f7ff");
      g.fillStyle = "#141033";
      lines.forEach((l, k) => { g.fillText(l.slice(0, Math.max(0, left)), bx + 7, by + 12 + k * 10); left -= l.length + 1; });
      if (left > 4 && t % 40 < 24) { g.fillStyle = "#5b3fd9"; g.fillText("E ▶", bx + w - 24, by + h - 4); }
    }
  }
}

function drawOverlayFX(t) {
  if (S.st === "era") {
    const a = AMB[S.eraIdx];
    g.fillStyle = a[0];
    for (let i = 0; i < 34; i++) {
      const x = (i * 47 + t * a[1] * (i % 3 + 1) + Math.sin(t / 40 + i) * 6) % VW, y = (i * 31 + t * a[2] * (1 + i % 2)) % H - YO;
      g.fillRect(Math.round(x), Math.round(y), i % 4 ? 1 : 2, i % 4 ? 1 : 2);
    }
    const sx = S.px - S.camX + 24;
    const vg = g.createRadialGradient(sx, 110, 30, sx, 110, VW * 0.75);
    vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.5)");
    g.fillStyle = vg; g.fillRect(0, -YO, VW, H + YO);
  }
  if (S.card > 0) {
    const al = Math.min(1, S.card / 30, (210 - S.card) / 25), c = CARDS[S.eraIdx] || CARDS[0];
    g.fillStyle = `rgba(0,0,0,${0.78 * al})`; g.fillRect(0, 56, VW, 56);
    g.globalAlpha = al;
    drawText(c[0], VW / 2, 76, 8, "#f1eeff", "center", false);
    drawText(c[1], VW / 2, 100, 18, "#ffd34d", "center", false);
    g.globalAlpha = 1;
    S.card--;
  }
  drawBubbles(t);
  if (isExploreState() && S.mode === "explore" && S.card <= 0 && S.teleportT === 0) {
    const m = "◀ ▶ MOVER · ESPACIO SALTAR · SHIFT CORRER · E INTERACTUAR";
    g.fillStyle = "rgba(8, 6, 20, 0.78)"; g.fillRect(VW / 2 - 156, 179, 312, 13);
    g.globalAlpha = 0.85 + Math.sin(t / 25) * 0.15;
    drawText(m, VW / 2, 188, 5.5, "#f8f7ff", "center", false);
    g.globalAlpha = 1;
  }
}

const _gi = getInteractables;
getInteractables = function () {
  const l = _gi();
  if (S.st === "era") (NPCS[S.eraIdx] || []).forEach((n, i) => l.push({ id: "npc" + i, x: n[0] + 18, label: "💬 HABLAR" }));
  return l;
};

const _ti = triggerInteract;
triggerInteract = function () {
  const o = S.nearObj;
  if (S.st === "era" && S.mode === "explore" && o && String(o.id).indexOf("npc") === 0) { talkNPC(+o.id.slice(3)); return; }
  _ti();
};

const _frame0 = frame;
frame = function () {
  try {
    _frame0();
  } catch (e) {
    console.error(e);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
};

frame();