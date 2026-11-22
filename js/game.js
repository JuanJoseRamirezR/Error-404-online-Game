var $ = function(i) {
  return document.getElementById(i);
};

var cv = $("cv");
var g = cv.getContext("2d");
g.imageSmoothingEnabled = false;

var S = {
  st: "title",
  p: 0,
  l: 0,
  c: 0,
  sc: 0,
  en: 0,
  hp: 3,
  t: 0,
  tx: "",
  ti: 0,
  anim: "in",
  af: 0,
  sh: 0,
  fl: 0,
  boss: false,
  hn: 0,
  nx: null,
  q: null,
  diff: "normal",
  lives: 3,
  tm: 0,
  tiId: null
};

var PAR = [];
var best = 0;
try {
  best = +localStorage.getItem("vh_best") || 0;
} catch (e) {}

function stopT() {
  if (S.tiId) {
    clearInterval(S.tiId);
    S.tiId = null;
  }
}

var M = {
  on: false,
  timer: null,
  step: 0,
  notes: [
    329.63, 392.00, 440.00, 440.00, 0,
    392.00, 440.00, 523.25, 493.88, 440.00, 392.00, 329.63, 329.63, 0,
    329.63, 392.00, 440.00, 440.00, 0,
    392.00, 440.00, 523.25, 493.88, 440.00, 392.00, 440.00, 440.00, 0,
    440.00, 493.88, 523.25, 587.33, 587.33, 0,
    493.88, 523.25, 587.33, 659.25, 659.25, 0,
    523.25, 587.33, 659.25, 698.46, 659.25, 587.33, 523.25, 493.88, 523.25, 523.25, 0, 0
  ]
};

function getAC() {
  return beep.a || (beep.a = new (window.AudioContext || window.webkitAudioContext)());
}

function beep(f, dur, vol, type) {
  if (!f) return;
  try {
    var A = getAC();
    if (A.state === "suspended") A.resume();
    var o = A.createOscillator();
    var v = A.createGain();
    o.type = type || "square";
    o.frequency.value = f;
    v.gain.value = vol || 0.04;
    o.connect(v);
    v.connect(A.destination);
    o.start();
    o.stop(A.currentTime + (dur || 0.12));
  } catch (e) {}
}

function toggleMusic() {
  M.on = !M.on;
  $("mbtn").textContent = M.on ? "♪ MÚSICA: ON" : "♪ MÚSICA: OFF";
  if (M.on) {
    try {
      var A = getAC();
      if (A.state === "suspended") A.resume();
    } catch (e) {}
    if (!M.timer) {
      M.timer = setInterval(function() {
        if (!M.on) return;
        var f = M.notes[M.step % M.notes.length];
        if (f > 0) {
          beep(f, 0.2, 0.018, "triangle");
          if (M.step % 4 === 0) beep(f / 2, 0.24, 0.014, "sine");
        }
        M.step++;
      }, 230);
    }
  }
}

function px(x, y, w, h, c) {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function spr(rows, pal, x, y, s, a) {
  g.globalAlpha = a;
  for (var j = 0; j < rows.length; j++) {
    for (var i = 0; i < rows[j].length; i++) {
      var c = pal[rows[j][i]];
      if (c) {
        g.fillStyle = c;
        g.fillRect(Math.round(x + i * s), Math.round(y + j * s), s, s);
      }
    }
  }
  g.globalAlpha = 1;
}

function burst(x, y, col) {
  var palette = ["#ffd34d", "#3df0ff", "#ff5c77", "#4cf08a", "#b8a6ff"];
  for (var i = 0; i < 32; i++) {
    PAR.push({
      x: x,
      y: y,
      vx: (Math.random() - 0.5) * 4.5,
      vy: -Math.random() * 4.5,
      l: 38 + Math.random() * 22,
      c: col || palette[i % 5]
    });
  }
}

var HUM = [
  "....OOOOOOOO....",
  "...OHHHHHHHHO...",
  "..OHHHhHHhHHHO..",
  ".OHHSSSSSSSSHO..",
  ".OHSSSSSSSSSSHO.",
  ".OSSSSSSSSSSSSO.",
  ".OSSSwwSSwwSSSO.",
  ".OSSSekSSekSSSO.",
  "..OSSSSnnSSSSO..",
  "..OSSSSMMSSSSO..",
  "...OOOssssOOO...",
  "..OCCCCCCCCCCO..",
  ".OCCCCcCCcCCCCO.",
  "OSSCCCcCCcCCCSSO",
  "OSSCCCCCCCCCCSSO",
  ".OOCCCCCCCCCCOO.",
  "..OCCCCCCCCCCO..",
  "...OOCcCCcCOO...",
  "...ODDD..DDDO...",
  "..OODDD..DDDOO.."
];

var BUGS = [
  "..DD........DD..",
  "...DD......DD...",
  "....DDDDDDDD....",
  "..GGGGGGGGGGGG..",
  ".GGgGGGGGGGGgGG.",
  "GGGGRRRGGGGRRRGG",
  "GGGGRWRGGGGRWRGG",
  "GGGGGGGGGGGGGGGG",
  "GGWWWWWWWWWWWWGG",
  ".GGDDDDDDDDDDGG.",
  "..GGGGGGGGGGGG..",
  "...DD..DD..DD..."
];

var BP = {
  G: "#3ddc84",
  g: "#80ffea",
  R: "#ff2e55",
  D: "#0b3d22",
  W: "#ffffff"
};

function mk(H, h, S2, s, C, c) {
  return {
    O: "#110b1d",
    H: H,
    h: h,
    S: S2,
    s: s,
    C: C,
    c: c,
    D: "#241b35",
    M: "#b84a4a",
    w: "#ffffff",
    e: "#1a1226",
    k: "#4d79ff",
    n: "#d99b78"
  };
}

var X = PEOPLE;
X[0].pal = mk("#5c3317", "#8c522b", "#f6d4b2", "#dfa882", "#8c44cc", "#5e2694");
X[0].ac = "#ffd34d";
X[0].acc = [[6, 0, "#5c3317"], [7, 0, "#5c3317"], [8, 0, "#5c3317"], [9, 0, "#5c3317"], [11, 2, "#ff6fa5"], [12, 2, "#ff6fa5"], [12, 3, "#ff6fa5"], [7, 12, "#ffd34d"], [8, 12, "#ffd34d"]];

X[1].pal = mk("#6b4423", "#946238", "#f2cfb0", "#d6a47e", "#4b6584", "#2f4259");
X[1].ac = "#3dffb0";
X[1].acc = [[7, 11, "#e74c3c"], [8, 11, "#e74c3c"], [7, 12, "#c0392b"], [8, 12, "#c0392b"], [7, 13, "#c0392b"], [8, 13, "#c0392b"], [7, 14, "#e74c3c"], [8, 14, "#e74c3c"]];

X[2].pal = mk("#d2d6e0", "#ffffff", "#f4d2b4", "#d9a782", "#1e326e", "#111d45");
X[2].ac = "#6f9bff";
X[2].acc = [[4, 0, "#ffffff"], [5, 0, "#ffffff"], [6, 0, "#ffffff"], [7, 0, "#ffffff"], [8, 0, "#ffffff"], [9, 0, "#ffffff"], [10, 0, "#ffffff"], [11, 0, "#ffffff"], [4, 1, "#ffd34d"], [11, 1, "#ffd34d"], [4, 13, "#ffd34d"], [11, 13, "#ffd34d"], [4, 14, "#ffd34d"], [11, 14, "#ffd34d"]];

X[3].pal = mk("#3d2212", "#633a20", "#f5d2b2", "#dba882", "#2b6e52", "#194734");
X[3].ac = "#74c69d";
X[3].acc = [[3, 6, "#111"], [4, 6, "#3df0ff"], [5, 6, "#3df0ff"], [6, 6, "#111"], [7, 6, "#111"], [8, 6, "#111"], [9, 6, "#111"], [10, 6, "#3df0ff"], [11, 6, "#3df0ff"], [12, 6, "#111"], [7, 11, "#fff"], [8, 11, "#fff"]];

X[4].pal = mk("#5c3d24", "#875c38", "#f2c9a2", "#d6a176", "#d97224", "#9e4b10");
X[4].ac = "#4cf08a";
X[4].acc = [[7, 12, "#ffd34d"], [8, 12, "#ffd34d"], [7, 13, "#ffd34d"], [8, 13, "#ffd34d"], [5, 15, "#1a1226"], [10, 15, "#1a1226"]];

var MOTES = [];
for (var m = 0; m < 28; m++) {
  MOTES.push({
    x: Math.random() * 320,
    y: Math.random() * 136,
    s: Math.random() * 6.28,
    v: 0.18 + Math.random() * 0.35
  });
}

function ditherSky(c1, c2, c3, h) {
  px(0, 0, 320, h, c1);
  for (var y = 28; y < 64; y += 2) {
    for (var x = (y % 4 ? 0 : 2); x < 320; x += 4) {
      px(x, y, 2, 2, c2);
    }
  }
  px(0, 64, 320, h - 64, c2);
  for (var y2 = 96; y2 < 128; y2 += 2) {
    for (var x2 = (y2 % 4 ? 0 : 2); x2 < 320; x2 += 4) {
      px(x2, y2, 2, 2, c3);
    }
  }
  px(0, 128, 320, h - 128, c3);
}

function ring(cx, cy, r, n, sz) {
  for (var a = 0; a < 6.28; a += 6.28 / n) {
    px(cx + Math.cos(a) * r, cy + Math.sin(a) * r, sz || 2, sz || 2, g.fillStyle);
  }
}

function hand(cx, cy, a, l) {
  for (var d = 0; d < l; d += 2) {
    px(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2, 2, g.fillStyle);
  }
}

function clock(cx, cy, r, t, col, col2) {
  g.fillStyle = col;
  ring(cx, cy, r, 64, 2);
  ring(cx, cy, r - 3, 64, 2);
  g.fillStyle = col2 || col;
  for (var i = 0; i < 12; i++) {
    px(cx + Math.cos(i * 0.5236) * (r - 7), cy + Math.sin(i * 0.5236) * (r - 7), 2, 2, g.fillStyle);
  }
  hand(cx, cy, -t * 0.09, r - 10);
  hand(cx, cy, -t * 0.012, r - 17);
  px(cx - 2, cy - 2, 4, 4, "#fff");
}

function gear(cx, cy, r, rot, col, col2) {
  g.fillStyle = col;
  ring(cx, cy, r - 2, 32, 3);
  for (var a = 0; a < 6.28; a += 0.5236) {
    px(cx + Math.cos(a + rot) * (r + 1), cy + Math.sin(a + rot) * (r + 1), 3, 3, col);
  }
  g.fillStyle = col2 || "#120c1f";
  ring(cx, cy, Math.max(2, r - 6), 20, 2);
}

function terminal(t, ac) {
  var out = S.anim === "out";
  g.globalCompositeOperation = "lighter";
  var rg = g.createRadialGradient(246, 92, 4, 246, 92, 48);
  rg.addColorStop(0, out ? "rgba(255,211,77,.55)" : "rgba(61,240,255,.26)");
  rg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = rg;
  g.fillRect(196, 42, 100, 100);
  g.globalCompositeOperation = "source-over";

  px(214, 124, 64, 6, "#342c54");
  px(216, 126, 60, 2, "#5b4e8c");
  px(220, 130, 5, 10, "#1c1733");
  px(267, 130, 5, 10, "#1c1733");

  px(222, 110, 48, 14, "#c7c3d6");
  px(224, 112, 44, 10, "#9893ad");
  px(227, 114, 16, 3, "#231d3b");
  px(229, 115, 12, 1, "#3df0ff");
  px(252, 115, 3, 3, t % 30 < 15 ? "#4cf08a" : "#1b4d36");
  px(258, 115, 3, 3, out ? "#ff3b6b" : "#ffd34d");

  px(238, 106, 16, 4, "#807a96");
  px(224, 72, 44, 34, "#d8d4e6");
  px(224, 72, 44, 2, "#ffffff");
  px(224, 104, 44, 2, "#8f89a6");
  px(228, 76, 36, 24, "#08131a");
  px(229, 77, 34, 22, out ? "#1e1438" : "#0b2630");

  var sc = out ? "#ffd34d" : ac;
  for (var i = 0; i < 4; i++) {
    var w = 10 + ((i * 7 + (t / 12 | 0)) % 18);
    px(232, 80 + i * 4, w, 2, i === 0 ? "#ffffff" : sc);
  }
  if (t % 24 < 12) px(232, 96, 4, 2, "#4cf08a");

  px(225, 119, 38, 4, "#2b2447");
  for (var k = 0; k < 9; k++) {
    px(227 + k * 4, 120, 2, 2, "#e2dfed");
  }
  if (out) {
    for (var b = 0; b < 5; b++) {
      var yy = 76 + ((t * 2 + b * 5) % 22);
      px(229, yy, 34, 1, "rgba(255,255,255,.75)");
    }
  }
}

function companion(p, x, y, t) {
  var bob = Math.sin(t / 8) * 2;
  if (p === 0) {
    px(x, y + bob, 12, 16, "#f5e6c8");
    px(x + 1, y + 1 + bob, 10, 14, "#d9c29c");
    for (var i = 0; i < 4; i++) {
      px(x + 3 + (i % 2) * 4, y + 3 + i * 3 + bob, 2, 2, "#3b2010");
    }
  } else if (p === 1) {
    px(x, y + bob, 14, 14, "#2c3e50");
    px(x + 2, y + 2 + bob, 10, 10, "#1abc9c");
    px(x + 5, y + 5 + bob, 4, 4, "#ffd34d");
  } else if (p === 2) {
    var w = t % 8 < 4 ? 5 : 2;
    px(x + 5 - w, y + 4 + bob, w, 4, "#ffeaa7");
    px(x + 7, y + 4 + bob, w, 4, "#ffeaa7");
    px(x + 5, y + 3 + bob, 2, 6, "#2d3436");
  } else if (p === 3) {
    for (var j = 0; j < 5; j++) {
      px(x, y + 12 - j * 3 + bob, 14, 2, j % 2 ? "#ecf0f1" : "#74c69d");
      px(x + 1, y + 11 - j * 3 + bob, 12, 1, "#1b4332");
    }
  } else {
    px(x + 3, y + 2 + bob, 8, 12, "#111");
    px(x + 4, y + 5 + bob, 6, 8, "#fff");
    px(x + 4, y + 3 + bob, 2, 2, "#fff");
    px(x + 8, y + 3 + bob, 2, 2, "#fff");
    px(x + 5, y + 5 + bob, 4, 2, "#f39c12");
    px(x + 2, y + 13 + bob, 3, 2, "#f39c12");
    px(x + 9, y + 13 + bob, 3, 2, "#f39c12");
  }
}

function human(P, x, y, s, al, t) {
  spr(HUM, P.pal, x, y, s, al);
  g.globalAlpha = al;
  P.acc.forEach(function(a) {
    px(x + a[0] * s, y + a[1] * s, s, s, a[2]);
  });
  var bl = t % 150 < 7;
  if (bl) {
    px(x + 4 * s, y + 7 * s, 2 * s, 1, "#1a1226");
    px(x + 10 * s, y + 7 * s, 2 * s, 1, "#1a1226");
  }
  if (S.ti < S.tx.length && t % 12 < 6) {
    px(x + 7 * s, y + 9 * s, 2 * s, s, P.pal.S);
  }
  g.globalAlpha = 1;
}

function scene(t, ig) {
  var i, k;
  if (ig && S.p === 0) {
    px(48, 22, 22, 22, "rgba(255,235,170,.16)");
    px(52, 26, 14, 14, "#fff3c4");
    px(56, 28, 4, 4, "#e6cf95");
    gear(138, 38, 11, t * 0.025, "#d4af37", "#3b2a1a");
    gear(160, 52, 8, -t * 0.035, "#b8860b", "#3b2a1a");
    px(24, 52, 18, 88, "#18100a");
    px(22, 48, 22, 6, "#24180f");
    px(27, 36, 12, 12, "#18100a");
    px(31, 26, 4, 10, "#18100a");
    px(29, 39, 8, 8, "#ffd34d");
    px(32, 40, 2, 4, "#18100a");
    for (i = 0; i < 9; i++) {
      var bh = 26 + (i * 37) % 34;
      var bx = i * 38 - 4;
      px(bx, 140 - bh, 34, bh, "#1a1109");
      px(bx + 4, 136 - bh, 26, 4, "#26190e");
      for (k = 0; k < 6; k++) {
        if (Math.sin(t / 45 + i * k) > -0.4) {
          px(bx + 5 + (k % 3) * 9, 144 - bh + ((k / 3) | 0) * 11, 4, 6, "#ffcf5a");
        }
      }
    }
  } else if (ig && S.p === 1) {
    for (i = 0; i < 5; i++) {
      var rx = i * 68 + 8;
      px(rx, 64, 42, 76, "#082028");
      px(rx + 2, 66, 38, 72, "#0e323d");
      for (k = 0; k < 3; k++) {
        var rt = (t / 15 + i + k) % 4 | 0;
        px(rx + 6 + k * 11, 74, 8, 8, "#164a59");
        px(rx + 8 + k * 11 + (rt % 2) * 2, 76 + ((rt / 2) | 0) * 2, 2, 2, "#ffd34d");
      }
      for (k = 0; k < 8; k++) {
        px(rx + 6 + (k % 4) * 8, 92 + ((k / 4) | 0) * 12, 4, 4, Math.sin(t / 8 + i * k) > 0 ? "#3dffb0" : "#134e3c");
      }
    }
    g.font = "7px monospace";
    for (i = 0; i < 22; i++) {
      var cy = (t * (1 + i % 3) * 0.55 + i * 47) % 165;
      for (k = 0; k < 5; k++) {
        g.globalAlpha = 1 - k * 0.19;
        g.fillStyle = k === 0 ? "#ffffff" : "#3dffb0";
        g.fillText(((i + k + (t / 12 | 0)) % 2) + "", i * 15 + 3, cy - k * 8);
      }
    }
    g.globalAlpha = 1;
  } else if (ig && S.p === 2) {
    px(252, 24, 14, 14, "#fff9db");
    px(256, 24, 10, 10, "#101a3a");
    px(36, 112, 38, 8, "#152554");
    px(44, 104, 20, 8, "#1e3575");
    px(52, 96, 4, 8, "#6f9bff");
    for (i = 0; i < 320; i += 4) {
      var wy = 124 + Math.sin(i / 14 + t / 18) * 3;
      px(i, wy, 4, 16, "#183882");
      px(i, wy, 4, 2, "#7aa7ff");
      if ((i + ((t / 4) | 0)) % 24 === 0) px(i, wy + 4, 6, 1, "#b8d2ff");
    }
    var mx = 175 + Math.sin(t / 28) * 68;
    var my = 48 + Math.sin(t / 11) * 11;
    var w = t % 10 < 5 ? 6 : 2;
    px(mx - w, my, w, 4, "#ffeaa7");
    px(mx + 2, my, w, 4, "#ffeaa7");
    px(mx, my - 1, 2, 6, "#2d3436");
  } else if (ig && S.p === 3) {
    px(44, 32, 20, 20, "#2b6cb0");
    px(48, 34, 8, 6, "#4cf08a");
    px(54, 42, 6, 6, "#4cf08a");
    px(46, 32, 16, 3, "#e2e8f0");
    px(0, 130, 320, 10, "#2d3748");
    px(20, 133, 18, 4, "#1a202c");
    px(130, 132, 24, 5, "#1a202c");
    px(270, 133, 20, 4, "#1a202c");
    var lx = 184;
    var ly = 54 + Math.sin(t / 16) * 4;
    px(lx - 9, ly, 18, 11, "#ffd34d");
    px(lx - 7, ly + 2, 14, 7, "#e09f1f");
    px(lx - 6, ly - 6, 12, 6, "#edf2f7");
    px(lx - 3, ly - 4, 6, 3, "#1a202c");
    px(lx - 13, ly + 11, 3, 7, "#cbd5e0");
    px(lx + 10, ly + 11, 3, 7, "#cbd5e0");
    px(lx - 15, ly + 17, 6, 2, "#ffd34d");
    px(lx + 9, ly + 17, 6, 2, "#ffd34d");
    g.font = "7px monospace";
    g.fillStyle = "#74c69d";
    g.fillText("PROG 1202 OK", 154, 32);
  } else if (ig) {
    px(110, 18, 128, 44, "#08140e");
    px(110, 18, 128, 7, "#1f4d36");
    px(113, 20, 3, 3, "#ff5c77");
    px(118, 20, 3, 3, "#ffd34d");
    px(123, 20, 3, 3, "#4cf08a");
    g.font = "7px monospace";
    g.fillStyle = "#4cf08a";
    g.fillText("$ git merge chronos", 116, 37);
    if (t % 30 < 15) px(116, 44, 5, 7, "#4cf08a");
    px(38, 32, 3, 96, "#4cf08a");
    px(38, 88, 36, 3, "#3df0ff");
    px(71, 44, 3, 47, "#3df0ff");
    [118, 96, 72, 46].forEach(function(yy, idx) {
      px(35, yy - 3, 9, 9, "#0a1a12");
      px(36, yy - 2, 7, 7, idx % 2 ? "#ffd34d" : "#4cf08a");
    });
    px(68, 68, 9, 9, "#0a1a12");
    px(69, 69, 7, 7, "#3df0ff");
    px(68, 42, 9, 9, "#0a1a12");
    px(69, 43, 7, 7, "#ff6fa5");
  } else {
    gear(112, 44, 12, t * 0.02, S.boss ? "#521028" : "#2d1b54", "#120824");
    gear(208, 78, 10, -t * 0.025, S.boss ? "#521028" : "#2d1b54", "#120824");
    clock(160, 60, 38, t, S.boss ? "#ff3b6b" : "#ffd34d", S.boss ? "#7a1a3a" : "#b07cff");
    g.font = "8px monospace";
    ["{ }", "01", "</>", "( )", "[ ]", "&&"].forEach(function(q, i) {
      g.fillStyle = S.boss ? "rgba(255,70,110,.75)" : "rgba(176,124,255,.75)";
      g.fillText(S.boss ? "ERR_404" : q, 18 + i * 51, (t * 0.38 + i * 38) % 148);
    });
    if (S.boss) {
      for (i = 0; i < 5; i++) {
        if (Math.random() < 0.35) {
          px(0, Math.random() * 140, 320, 2 + Math.random() * 5, "rgba(255,50,110,.28)");
        }
      }
    }
  }
}

function frame() {
  S.t++;
  var t = S.t;
  var P = PEOPLE[S.p] || PEOPLE[0];
  var ig = S.st === "game" && !S.boss;
  var ac = ig ? P.ac : S.boss ? "#ff3b6b" : "#b07cff";
  var i, k;

  var palSky = ig
    ? (S.p === 0 ? ["#26190e", "#52371c", "#825a2c"]
      : S.p === 1 ? ["#06161d", "#0d2d3a", "#174b5e"]
      : S.p === 2 ? ["#0a1229", "#162857", "#24428a"]
      : S.p === 3 ? ["#050b17", "#0d1c38", "#18315e"]
      : ["#091711", "#133023", "#1f4f3a"])
    : S.boss ? ["#1c0512", "#3b0b24", "#61123a"]
    : ["#110724", "#241047", "#3b1c6e"];

  g.save();
  if (S.sh > 0) {
    g.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    S.sh--;
  }

  ditherSky(palSky[0], palSky[1], palSky[2], 140);
  for (i = 0; i < 48; i++) {
    g.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t / 22 + i));
    px((i * 53) % 320, (i * 97) % 108, i % 4 ? 1 : 2, i % 4 ? 1 : 2, i % 5 === 0 ? "#ffd34d" : "#ffffff");
  }
  g.globalAlpha = 1;

  scene(t, ig);

  px(-8, 140, 336, 48, "#090714");
  for (i = 0; i < 320; i += 8) {
    px(i, 140, 4, 2, ac);
  }
  g.strokeStyle = ac;
  g.globalAlpha = 0.42;
  g.beginPath();
  for (i = -12; i <= 12; i++) {
    g.moveTo(160 + i * 9, 142);
    g.lineTo(160 + i * 48, 180);
  }
  for (k = 0; k < 6; k++) {
    var yy = 142 + Math.pow(((k + t / 38) % 6) / 6, 2) * 38;
    g.moveTo(0, yy);
    g.lineTo(320, yy);
  }
  g.stroke();
  g.globalAlpha = 1;

  if (S.st === "game") {
    terminal(t, ac);
  }

  if (ig) {
    px(6, 6, 92, 16, "rgba(10,8,24,.82)");
    px(6, 6, 92, 2, P.ac);
    px(6, 20, 92, 2, P.ac);
    g.font = "9px 'Press Start 2P',monospace";
    g.fillStyle = "#ffd34d";
    g.fillText("AÑO " + P.y, 12, 18);
  }

  if (S.st === "title") {
    px(68, 112, 184, 24, "rgba(10,8,24,.85)");
    px(68, 112, 184, 2, "#ffd34d");
    px(68, 134, 184, 2, "#3df0ff");
    var tx = "CHRONOS LAB";
    g.font = "13px 'Press Start 2P',monospace";
    g.fillStyle = "#ff3b6b";
    g.fillText(tx, 87, 128);
    g.fillStyle = "#3df0ff";
    g.fillText(tx, 90, 130);
    g.fillStyle = "#fff";
    g.fillText(tx, 88, 129);
  }

  if (S.st === "credits") {
    g.font = "12px 'Press Start 2P',monospace";
    g.fillStyle = "#000";
    g.fillText("CRÉDITOS", 107, 130);
    g.fillStyle = "#ffd34d";
    g.fillText("CRÉDITOS", 105, 128);
  }

  if (S.st === "gameover") {
    g.font = "12px 'Press Start 2P',monospace";
    g.fillStyle = "#000";
    g.fillText("GAME OVER", 100, 130);
    g.fillStyle = "#ff3b3b";
    g.fillText("GAME OVER", 98, 128);
  }

  if (S.st === "game") {
    var x = 82;
    var y = 58;
    var s = 4;
    var al = 1;
    var af = S.af;
    var m = S.anim;

    if (m === "in") {
      var e = Math.min(af / 40, 1);
      y = -90 + 148 * (e * e * (3 - 2 * e));
      al = af % 6 < 3 && af < 40 ? 0.5 : 1;
      if (af < 40) px(x + 12, 0, 40, 140, "rgba(120,220,255," + 0.45 * (1 - af / 40) + ")");
      S.af++;
      if (af >= 40) S.anim = "idle";
    } else if (m === "idle") {
      y += Math.sin(t / 9) * 1.5;
    } else {
      var q = Math.min(af / 70, 1);
      x = 82 + 148 * q;
      s = Math.max(1, Math.round(4 - 3 * q));
      y = 58 + q * 32;
      al = 1 - q * 0.9;
      S.af++;
    }

    g.fillStyle = "rgba(0,0,0,.48)";
    g.beginPath();
    g.ellipse(x + s * 8, 141, s * 7, 4, 0, 0, 6.3);
    g.fill();

    if (S.boss) {
      var bx = x - 14;
      var by = y + Math.sin(t / 7) * 3 - 6;
      var ba = S.hn > 0 && t % 6 < 3 ? 0.4 : 1;
      spr(BUGS, BP, bx, by, 6, ba);
      for (k = 0; k < 3; k++) {
        var lg = ((t / 5 | 0) + k) % 2 * 4;
        px(bx + 10 + k * 14, by + 72, 5, 8 + lg, "#0b3d22");
        px(bx + 78 - k * 14, by + 72, 5, 8 + (4 - lg), "#0b3d22");
      }
      if (S.hn > 0) S.hn--;
      px(94, 6, 132, 14, "#090714");
      px(96, 8, 128, 10, "#2a0a1e");
      for (k = 0; k < S.hp; k++) {
        px(98 + k * 42, 10, 38, 6, "#ff2e55");
      }
      g.font = "7px 'Press Start 2P',monospace";
      g.fillStyle = "#fff";
      g.fillText("BUG TEMPORAL", 108, 30);
    } else {
      if (m === "out") {
        for (k = 3; k > 0; k--) {
          human(P, x - k * 12, y, s, al * 0.25, t);
        }
      }
      human(P, x, y, s, al, t);
      if (m === "idle") {
        companion(S.p, x + 68, y + 44, t);
      }
    }

    if (m === "in" && af < 40) {
      for (k = 0; k < 6; k++) {
        px(x - 6 + Math.random() * 12, y + Math.random() * 80, 68, 2, "rgba(61,240,255,.65)");
      }
    }
  }

  MOTES.forEach(function(o) {
    o.s += 0.03;
    o.x = (o.x + o.v * 0.5) % 320;
    g.globalAlpha = 0.4 + 0.45 * Math.sin(o.s * 3);
    px(o.x, o.y + Math.sin(o.s) * 6, 2, 2, ac);
  });
  g.globalAlpha = 1;

  for (i = PAR.length - 1; i >= 0; i--) {
    var p = PAR[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.12;
    p.l--;
    px(p.x, p.y, 3, 3, p.c);
    if (p.l <= 0) PAR.splice(i, 1);
  }

  if ((S.st === "end" || S.st === "credits") && t % 8 === 0) {
    burst(Math.random() * 320, 40);
  }
  if (S.fl > 0) {
    px(0, 0, 320, 180, "rgba(255,255,255," + S.fl / 16 + ")");
    S.fl--;
  }

  g.restore();

  if (S.ti < S.tx.length && $("tw")) {
    S.ti += 0.9;
    $("tw").textContent = S.tx.slice(0, S.ti | 0);
  }

  requestAnimationFrame(frame);
}

function box(h) {
  $("box").innerHTML = h;
}

function hud() {
  $("sc").textContent = "PTS " + S.sc + (S.st === "game" && S.diff === "hard" ? " · ♥" + S.lives : "");
  $("bs").textContent = (S.st === "game" && S.diff === "hard" ? "DESAFÍO · " : "") + "MEJOR " + best;
  $("bar").style.width = Math.min(S.en / TOTAL * 100, 100) + "%";
}

function say(n, txt, next) {
  S.tx = txt;
  S.ti = 0;
  S.nx = next;
  box("<div class='nm'>" + n + "</div><p id='tw'></p><button onclick='nx()'>SIGUIENTE ▶</button>");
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

function showTitle() {
  stopT();
  S.st = "title";
  S.boss = false;
  box(
    "<div class='nm'>PRÓLOGO</div>" +
    "<p>Eres Nova, becaria del Laboratorio Chronos. Un bucle infinito rompió el reactor temporal y trajo a cinco leyendas de la programación a nuestra época. Ayúdalas a volver resolviendo desafíos de código y derrota al Bug Temporal.</p>" +
    "<button onclick='selectDiff()'>JUGAR ▶</button>" +
    "<button class='alt' onclick='credits()'>CRÉDITOS</button>"
  );
  hud();
}

function selectDiff() {
  beep(440);
  box(
    "<div class='nm'>SELECCIONA MODO</div>" +
    "<p><strong>NORMAL:</strong> Sin límite de tiempo, vidas ilimitadas y pistas disponibles.</p>" +
    "<p><strong>DESAFÍO:</strong> 25s por reto, 3 vidas (♥), sin pistas y mayor puntaje.</p>" +
    "<button onclick=\"begin('normal')\">NORMAL ▶</button>" +
    "<button onclick=\"begin('hard')\">DESAFÍO ▶</button>" +
    "<button class='alt' onclick='showTitle()'>VOLVER</button>"
  );
}

function begin(d) {
  stopT();
  S.diff = d || "normal";
  S.lives = 3;
  if (!M.on) toggleMusic();
  S.sc = 0;
  S.en = 0;
  S.boss = false;
  S.st = "game";
  go(0);
}

function go(p) {
  S.fl = 14;
  S.p = p;
  S.l = 0;
  S.c = 0;
  S.anim = "in";
  S.af = 0;
  if (p >= PEOPLE.length) return startBoss();
  talk();
}

function talk() {
  var P = PEOPLE[S.p];
  if (S.l < P.intro.length) {
    say(P.n, P.intro[S.l], function() {
      S.l++;
      talk();
    });
  } else {
    quiz(P.ch, P.n, function() {
      say(P.n, P.bye, function() {
        S.anim = "out";
        S.af = 0;
        box("<p>Transfiriendo a la terminal…</p>");
        beep(220);
        burst(246, 90, "#3df0ff");
        setTimeout(function() {
          go(S.p + 1);
        }, 1500);
      });
    });
  }
}

function quiz(list, nm, onDone) {
  stopT();
  var c = list[S.c];
  var hd = S.diff === "hard";
  S.tm = 25;

  var h = "<div class='nm'>" + nm + " · DESAFÍO " + (S.c + 1) + "/" + list.length + (hd ? " <span id='tm' class='er'>⏱ 25s</span>" : "") + "</div><p>" + c.q + "</p>";
  if (c.t === "input") {
    h += "<input id='ans' autocomplete='off' placeholder='respuesta' onkeydown=\"if(event.key==='Enter')chk()\"> <button onclick='chk()'>ENVIAR</button>";
  } else {
    c.o.forEach(function(o, i) {
      h += "<button class='alt' onclick='pk(" + i + ")'>" + o + "</button><br>";
    });
  }
  h += hd ? "<p id='msg'></p>" : "<br><button class='alt' onclick='hint()'>PISTA -5</button><p id='msg'></p>";
  box(h);
  if ($("ans")) $("ans").focus();

  S.q = {
    c: c,
    done: false,
    ok: function() {
      if (S.q.done) return;
      S.q.done = true;
      stopT();
      S.sc += hd ? 15 : 10;
      S.en++;
      S.c++;
      burst(114, 88);
      beep(880);
      hud();
      $("msg").innerHTML = "<span class='ok'>¡CORRECTO!</span>";
      if (S.boss) {
        S.hp--;
        S.hn = 30;
        S.sh = 12;
      }
      setTimeout(function() {
        if (S.c < list.length) {
          quiz(list, nm, onDone);
        } else {
          onDone();
        }
      }, 900);
    },
    bad: function(to) {
      if (S.q.done) return;
      S.sc = Math.max(0, S.sc - (hd ? 5 : 2));
      S.sh = 14;
      beep(120);
      if (hd) {
        S.lives--;
        hud();
        if (S.lives <= 0) {
          S.q.done = true;
          stopT();
          return gameOver(to ? "¡SE AGOTÓ EL TIEMPO!" : "¡SIN VIDAS RESTANTES!");
        }
        if (to) {
          S.tm = 25;
          if ($("tm")) $("tm").textContent = "⏱ 25s";
        }
        $("msg").innerHTML = "<span class='er'>" + (to ? "TIEMPO AGOTADO." : "ERROR.") + " Te quedan " + S.lives + " ♥</span>";
      } else {
        hud();
        $("msg").innerHTML = "<span class='er'>ERROR. Inténtalo de nuevo.</span>";
      }
    }
  };

  if (hd) {
    S.tiId = setInterval(function() {
      if (!S.q || S.q.done) return stopT();
      S.tm--;
      if ($("tm")) $("tm").textContent = "⏱ " + S.tm + "s";
      if (S.tm <= 0) S.q.bad(true);
    }, 1000);
  }
}

function chk() {
  var v = $("ans").value.trim().toLowerCase();
  if (S.q.c.a.indexOf(v) > -1) {
    S.q.ok();
  } else {
    S.q.bad();
  }
}

function pk(i) {
  if (S.q.c.c === i) {
    S.q.ok();
  } else {
    S.q.bad();
  }
}

function hint() {
  if (S.q.done || S.diff === "hard") return;
  S.sc = Math.max(0, S.sc - 5);
  hud();
  $("msg").textContent = "💡 " + S.q.c.h;
}

function startBoss() {
  S.fl = 14;
  S.hp = 3;
  S.boss = true;
  S.l = 0;
  S.c = 0;
  S.anim = "in";
  S.af = 0;
  bl();
}

function bl() {
  if (S.l < BOSS.intro.length) {
    say(BOSS.n, BOSS.intro[S.l], function() {
      S.l++;
      bl();
    });
  } else {
    quiz(BOSS.ch, BOSS.n, win);
  }
}

function gameOver(why) {
  stopT();
  S.st = "gameover";
  S.boss = false;
  hud();
  box(
    "<div class='nm er'>COLAPSO TEMPORAL</div>" +
    "<p>" + why + " El Bug Temporal sobrecargó el reactor de Chronos.</p>" +
    "<p>Puntaje alcanzado: " + S.sc + "</p>" +
    "<button onclick=\"begin('hard')\">REINTENTAR DESAFÍO ▶</button>" +
    "<button class='alt' onclick='showTitle()'>MENÚ PRINCIPAL</button>"
  );
}

function win() {
  stopT();
  S.st = "end";
  S.boss = false;
  S.en = TOTAL;
  S.sc += S.diff === "hard" ? 100 : 50;
  if (S.sc > best) {
    best = S.sc;
    try {
      localStorage.setItem("vh_best", best);
    } catch (e) {}
  }
  hud();
  box(
    "<div class='nm'>¡REACTOR PARCHEADO!</div>" +
    "<p>Nova derrotó al Bug Temporal en modo " + (S.diff === "hard" ? "DESAFÍO" : "NORMAL") + ". Los cinco pioneros volvieron a su época y la historia de la informática sigue intacta.</p>" +
    "<p class='ok'>Puntaje final: " + S.sc + " (Récord: " + best + ")</p>" +
    "<button onclick=\"begin('" + S.diff + "')\">JUGAR DE NUEVO</button>" +
    "<button class='alt' onclick='showTitle()'>MENÚ PRINCIPAL</button>" +
    "<button class='alt' onclick='credits()'>CRÉDITOS</button>"
  );
}

function credits() {
  stopT();
  S.st = "credits";
  S.boss = false;
  box(
    "<div class='nm'>CRÉDITOS · ERROR 404: ÉPOCA NO ENCONTRADA</div>" +
    "<ul class='cred'>" +
    "<li><strong>Diseño y Desarrollo:</strong> Equipo 1  Juan Jose Vargas Heno , Jose Manuel Lopez Estrada , Juan Jose Ramirez Ramirez</li>" +
    "<li><strong>Motor Gráfico y Audio:</strong> HTML5 Canvas 2D + CSS3 CRT + JavaScript Puro + WebAudio API</li>" +
    "<li><strong>Homenaje Histórico:</strong> Ada Lovelace, Alan Turing, Grace Hopper, Margaret Hamilton y Linus Torvalds</li>" +
    "<li><strong>Tipografía:</strong> Press Start 2P (Google Fonts)</li>" +
    "</ul>" +
    "<button onclick='showTitle()'>VOLVER AL INICIO</button>"
  );
}

showTitle();
frame();