// Prop painters: one small canvas drawing per kind of thing that can change.
//
// Every painter draws centred on (0,0) in a box roughly 44 units wide, in the
// colour it is handed plus a few fixed inks. paint.js scales, flips and
// recolours them to make the difference; the painters themselves only know
// how to draw the thing once, well.

const INK = "#26313d";
const PAPER = "#fff8ea";

function disc(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function box(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
}
function line(ctx, x1, y1, x2, y2, stroke, width = 2.4) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = "round"; ctx.stroke();
}
function eye(ctx, x, y, r = 1.9) { disc(ctx, x, y, r, INK); }

const PAINTERS = {
  gull(ctx, c) {
    ellipse(ctx, 0, 2, 15, 7, PAPER);
    disc(ctx, 13, -3, 6, PAPER);
    tri(ctx, 18, -3, 27, -1, 18, 1, "#f2a541");
    eye(ctx, 14, -4);
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.quadraticCurveTo(-20, -13, -27, -4);
    ctx.quadraticCurveTo(-15, -2, -6, 4); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    line(ctx, 2, 8, 2, 14, "#f2a541"); line(ctx, 8, 8, 8, 14, "#f2a541");
  },
  bird(ctx, c) {
    ellipse(ctx, 0, 2, 13, 9, c, -0.25);
    disc(ctx, 11, -6, 7, c);
    tri(ctx, 17, -6, 25, -4, 17, -2, "#f2a541");
    eye(ctx, 12, -7);
    ellipse(ctx, -2, 1, 8, 4.6, PAPER, -0.5);
    tri(ctx, -11, 4, -22, 10, -10, 10, c);
    line(ctx, 0, 11, 0, 16, INK, 2); line(ctx, 6, 10, 6, 16, INK, 2);
  },
  cloud(ctx, c) {
    ellipse(ctx, -12, 5, 15, 9, PAPER);
    ellipse(ctx, 3, -2, 17, 12, PAPER);
    ellipse(ctx, 16, 6, 13, 8, PAPER);
    ellipse(ctx, 2, 9, 19, 7, c === "#f2f2f2" ? "#dce8f2" : c);
  },
  kite(ctx, c) {
    tri(ctx, 0, -20, 14, 0, 0, 4, c);
    tri(ctx, 0, -20, -14, 0, 0, 4, PAPER);
    tri(ctx, 0, 4, 14, 0, 0, 22, "#ffd35c");
    tri(ctx, 0, 4, -14, 0, 0, 22, c);
    ctx.beginPath(); ctx.moveTo(0, 22);
    ctx.quadraticCurveTo(8, 32, -2, 40);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    disc(ctx, 5, 30, 3, "#e75480"); disc(ctx, 0, 38, 3, "#57c7d9");
  },
  balloon(ctx, c) {
    ellipse(ctx, 0, -8, 17, 20, c);
    ellipse(ctx, -6, -8, 6, 19, PAPER);
    ellipse(ctx, 7, -8, 5, 18, "#ffd35c");
    line(ctx, -8, 10, -5, 20, INK, 1.6); line(ctx, 8, 10, 5, 20, INK, 1.6);
    box(ctx, -7, 20, 14, 10, "#8a5a3b");
    box(ctx, -7, 20, 14, 3, "#6e452a");
  },
  sailboat(ctx, c) {
    tri(ctx, 2, -24, 2, 6, 20, 6, PAPER);
    tri(ctx, -3, -18, -3, 6, -17, 6, c);
    line(ctx, 0, -26, 0, 10, INK, 2.6);
    tri(ctx, 0, -26, 11, -22, 0, -18, "#e75480");
    ctx.beginPath(); ctx.moveTo(-22, 10); ctx.lineTo(22, 10);
    ctx.lineTo(15, 20); ctx.lineTo(-15, 20); ctx.closePath();
    ctx.fillStyle = "#8a5a3b"; ctx.fill();
    ellipse(ctx, 0, 25, 24, 3.4, "rgba(255,255,255,.55)");
  },
  boat(ctx, c) {
    ctx.beginPath(); ctx.moveTo(-24, 2); ctx.lineTo(24, 2);
    ctx.lineTo(16, 16); ctx.lineTo(-16, 16); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    box(ctx, -12, -12, 20, 14, PAPER);
    box(ctx, -9, -9, 6, 6, "#57c7d9"); box(ctx, 1, -9, 6, 6, "#57c7d9");
    box(ctx, 10, -20, 5, 10, INK);
    disc(ctx, 13, -24, 4, "rgba(255,255,255,.8)");
    ellipse(ctx, 0, 21, 26, 3.4, "rgba(255,255,255,.55)");
  },
  lighthouse(ctx, c) {
    tri(ctx, -11, 24, -6, -16, 6, -16, PAPER);
    tri(ctx, 11, 24, 6, -16, -6, -16, PAPER);
    box(ctx, -8.4, -2, 16.8, 8, c);
    box(ctx, -9.8, 12, 19.6, 8, c);
    box(ctx, -7, -24, 14, 9, INK);
    disc(ctx, 0, -19.5, 4, "#ffe98a");
    tri(ctx, -9, -24, 9, -24, 0, -33, c);
    tri(ctx, 7, -21, 34, -28, 34, -12, "rgba(255,233,138,.4)");
    box(ctx, -3.4, 15, 6.8, 9, INK);
  },
  lantern(ctx, c) {
    line(ctx, 0, -22, 0, -14, INK, 2);
    ellipse(ctx, 0, 0, 13, 16, c);
    ellipse(ctx, 0, 0, 7, 15, "rgba(255,255,255,.35)");
    box(ctx, -7, -17, 14, 4, INK);
    box(ctx, -7, 13, 14, 4, INK);
    line(ctx, 0, 17, 0, 25, "#ffd35c", 2.6);
    disc(ctx, 0, 0, 4.4, "#ffe98a");
  },
  flag(ctx, c) {
    line(ctx, -12, -24, -12, 24, INK, 3);
    ctx.beginPath(); ctx.moveTo(-12, -24);
    ctx.quadraticCurveTo(4, -29, 20, -21);
    ctx.quadraticCurveTo(4, -15, -12, -12);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    disc(ctx, -12, -26, 3.4, "#ffd35c");
  },
  anchor(ctx, c) {
    ctx.beginPath(); ctx.arc(0, -17, 5.5, 0, Math.PI * 2);
    ctx.strokeStyle = c; ctx.lineWidth = 3.4; ctx.stroke();
    line(ctx, 0, -12, 0, 18, c, 4.4);
    line(ctx, -13, -4, 13, -4, c, 4);
    ctx.beginPath(); ctx.arc(0, 2, 17, 0.25, Math.PI - 0.25);
    ctx.strokeStyle = c; ctx.lineWidth = 4.4; ctx.stroke();
    tri(ctx, -19, 8, -11, 4, -12, 14, c);
    tri(ctx, 19, 8, 11, 4, 12, 14, c);
  },
  barrel(ctx, c) {
    ellipse(ctx, 0, -14, 13, 4.4, "#a9744f");
    box(ctx, -13, -14, 26, 30, c === "#f2f2f2" ? "#8a5a3b" : c);
    ellipse(ctx, 0, 16, 13, 4.4, "#6e452a");
    box(ctx, -13, -6, 26, 3.6, INK);
    box(ctx, -13, 7, 26, 3.6, INK);
    line(ctx, -5, -13, -5, 15, "rgba(0,0,0,.25)", 2);
    line(ctx, 5, -13, 5, 15, "rgba(0,0,0,.25)", 2);
  },
  crab(ctx, c) {
    ellipse(ctx, 0, 4, 15, 10, c);
    disc(ctx, -19, -6, 8, c); disc(ctx, 19, -6, 8, c);
    tri(ctx, -19, -14, -13, -7, -24, -5, PAPER);
    tri(ctx, 19, -14, 13, -7, 24, -5, PAPER);
    line(ctx, -6, -4, -7, -12, c, 2.6); line(ctx, 6, -4, 7, -12, c, 2.6);
    disc(ctx, -7, -13, 3.4, PAPER); disc(ctx, 7, -13, 3.4, PAPER);
    eye(ctx, -7, -13, 1.7); eye(ctx, 7, -13, 1.7);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      line(ctx, s * 13, 8 + i * 3, s * 23, 13 + i * 4, c, 2.6);
    }
  },
  shell(ctx, c) {
    ctx.beginPath(); ctx.moveTo(0, 14);
    ctx.arc(0, 12, 19, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    for (let i = -2; i <= 2; i++) line(ctx, 0, 13, i * 8, -4 + Math.abs(i) * 3, "rgba(255,255,255,.65)", 2.2);
    ellipse(ctx, 0, 15, 10, 4.4, PAPER);
  },
  starfish(ctx, c) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 8 : 20;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    disc(ctx, 0, 0, 3, PAPER);
    disc(ctx, 0, -11, 2, PAPER); disc(ctx, -10, 7, 2, PAPER); disc(ctx, 10, 7, 2, PAPER);
  },
  pine(ctx, c) {
    box(ctx, -3, 12, 6, 12, "#6e452a");
    tri(ctx, 0, -30, 15, -4, -15, -4, c === "#f2f2f2" ? "#2e7d4f" : c);
    tri(ctx, 0, -18, 19, 8, -19, 8, "#2e7d4f");
    tri(ctx, 0, -6, 23, 18, -23, 18, "#256b42");
    disc(ctx, -8, 6, 2.6, "#e75480"); disc(ctx, 9, 12, 2.6, "#ffd35c");
    disc(ctx, 2, -8, 2.6, "#ff8f6b");
  },
  tree(ctx, c) { PAINTERS.maple(ctx, c); },
  maple(ctx, c) {
    box(ctx, -3.4, 4, 6.8, 20, "#6e452a");
    line(ctx, 0, 8, -13, -4, "#6e452a", 3.4);
    line(ctx, 0, 6, 13, -6, "#6e452a", 3.4);
    disc(ctx, -13, -10, 13, c);
    disc(ctx, 13, -12, 14, c);
    disc(ctx, 0, -20, 16, c);
    disc(ctx, -5, -14, 4, "rgba(255,255,255,.35)");
    disc(ctx, 10, -6, 3.4, "#ffd35c");
  },
  snowman(ctx, c) {
    disc(ctx, 0, 13, 15, PAPER);
    disc(ctx, 0, -6, 10.5, PAPER);
    box(ctx, -9, -21, 18, 4, INK);
    box(ctx, -6.4, -31, 12.8, 11, INK);
    tri(ctx, 0, -6, 13, -4, 0, -2.6, "#f2782c");
    eye(ctx, -3.6, -9); eye(ctx, 3.6, -9);
    box(ctx, -8, 1.4, 16, 5, c);
    line(ctx, -12, 8, -23, -3, "#6e452a", 2.8);
    line(ctx, 12, 8, 23, -1, "#6e452a", 2.8);
    disc(ctx, 0, 11, 2, INK); disc(ctx, 0, 18, 2, INK);
  },
  house(ctx, c) {
    box(ctx, -16, -2, 32, 24, PAPER);
    tri(ctx, -20, -2, 20, -2, 0, -20, c);
    box(ctx, 9, -17, 6, 10, "#9a9a9a");
    box(ctx, -5, 8, 10, 14, "#8a5a3b");
    disc(ctx, 2.6, 15, 1.6, "#ffd35c");
    box(ctx, -13, 3, 8, 8, "#ffe98a");
    box(ctx, 6, 3, 8, 8, "#ffe98a");
    line(ctx, -9, 3, -9, 11, INK, 1.6); line(ctx, 10, 3, 10, 11, INK, 1.6);
  },
  owl(ctx, c) {
    ellipse(ctx, 0, 2, 14, 18, c);
    ellipse(ctx, 0, 8, 9, 11, PAPER);
    tri(ctx, -13, -13, -6, -21, -4, -12, c);
    tri(ctx, 13, -13, 6, -21, 4, -12, c);
    disc(ctx, -6, -7, 5.6, PAPER); disc(ctx, 6, -7, 5.6, PAPER);
    eye(ctx, -6, -7, 2.6); eye(ctx, 6, -7, 2.6);
    tri(ctx, -3, -1, 3, -1, 0, 3.4, "#f2a541");
    ellipse(ctx, -14, 5, 4.6, 10, c, 0.3);
    ellipse(ctx, 14, 5, 4.6, 10, c, -0.3);
    line(ctx, -14, 22, 14, 22, "#6e452a", 3.4);
  },
  cat(ctx, c) {
    ellipse(ctx, 0, 10, 13, 10, c);
    disc(ctx, 9, -4, 9.5, c);
    tri(ctx, 2, -11, 4, -20, 9, -12, c);
    tri(ctx, 11, -12, 16, -20, 17, -10, c);
    eye(ctx, 6, -5); eye(ctx, 13, -5);
    tri(ctx, 9, -1.4, 11.4, -1.4, 10.2, 0.6, "#e75480");
    ctx.beginPath(); ctx.moveTo(-12, 12);
    ctx.quadraticCurveTo(-24, 8, -22, -6);
    ctx.strokeStyle = c; ctx.lineWidth = 4.6; ctx.lineCap = "round"; ctx.stroke();
    line(ctx, -4, 4, -4, 15, "rgba(0,0,0,.22)", 2.4);
    line(ctx, 3, 4, 3, 15, "rgba(0,0,0,.22)", 2.4);
  },
  fox(ctx, c) {
    ellipse(ctx, -2, 8, 16, 10, c === "#f2f2f2" ? "#e8722c" : c);
    tri(ctx, 10, -2, 26, 4, 11, 10, "#e8722c");
    tri(ctx, 8, -4, 9, -15, 15, -6, "#e8722c");
    eye(ctx, 15, 1.6);
    disc(ctx, 25, 4, 2.2, INK);
    ctx.beginPath(); ctx.moveTo(-16, 6);
    ctx.quadraticCurveTo(-30, 0, -27, -12);
    ctx.quadraticCurveTo(-18, -6, -13, 2); ctx.closePath();
    ctx.fillStyle = "#e8722c"; ctx.fill();
    disc(ctx, -26, -10, 4.4, PAPER);
    line(ctx, -8, 16, -8, 23, INK, 3); line(ctx, 8, 16, 8, 23, INK, 3);
  },
  penguin(ctx, c) {
    ellipse(ctx, 0, 2, 13, 19, INK);
    ellipse(ctx, 0, 7, 8.6, 13, PAPER);
    disc(ctx, -4.6, -10, 3.6, PAPER); disc(ctx, 4.6, -10, 3.6, PAPER);
    eye(ctx, -4.6, -10, 1.8); eye(ctx, 4.6, -10, 1.8);
    tri(ctx, -3.4, -5, 3.4, -5, 0, -0.6, "#f2a541");
    ellipse(ctx, -14, 4, 4.4, 11, INK, 0.35);
    ellipse(ctx, 14, 4, 4.4, 11, INK, -0.35);
    box(ctx, -9, -17, 18, 5, c);
    ellipse(ctx, -6, 22, 6, 2.8, "#f2a541");
    ellipse(ctx, 6, 22, 6, 2.8, "#f2a541");
  },
  panda(ctx, c) {
    ellipse(ctx, 0, 11, 15, 12, PAPER);
    disc(ctx, 0, -8, 13, PAPER);
    disc(ctx, -11, -18, 5.6, INK); disc(ctx, 11, -18, 5.6, INK);
    ellipse(ctx, -5.4, -9, 3.6, 4.6, INK, 0.4);
    ellipse(ctx, 5.4, -9, 3.6, 4.6, INK, -0.4);
    disc(ctx, -5, -9.4, 1.5, PAPER); disc(ctx, 5, -9.4, 1.5, PAPER);
    ellipse(ctx, 0, -2.4, 3, 2.2, INK);
    ellipse(ctx, -15, 9, 5, 9, INK, 0.5);
    ellipse(ctx, 15, 9, 5, 9, INK, -0.5);
    disc(ctx, 0, 12, 3.4, c);
  },
  frog(ctx, c) {
    ellipse(ctx, 0, 8, 16, 11, c === "#f2f2f2" ? "#57b84f" : c);
    ellipse(ctx, 0, 13, 10, 6, "#e6f7c8");
    disc(ctx, -8, -3, 5.6, "#57b84f"); disc(ctx, 8, -3, 5.6, "#57b84f");
    disc(ctx, -8, -4, 3.4, PAPER); disc(ctx, 8, -4, 3.4, PAPER);
    eye(ctx, -8, -4, 1.8); eye(ctx, 8, -4, 1.8);
    ctx.beginPath(); ctx.arc(0, 5, 8, 0.25, Math.PI - 0.25);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    disc(ctx, -12, 7, 3, "rgba(231,84,128,.55)");
    disc(ctx, 12, 7, 3, "rgba(231,84,128,.55)");
    ellipse(ctx, -16, 17, 7, 3.4, "#57b84f");
    ellipse(ctx, 16, 17, 7, 3.4, "#57b84f");
  },
  turtle(ctx, c) {
    ellipse(ctx, -2, 4, 18, 12, c === "#f2f2f2" ? "#3f9e6e" : c);
    ellipse(ctx, -2, 3, 12, 8, "#2e7d4f");
    disc(ctx, -2, 2, 4.6, "#57b84f");
    disc(ctx, 19, 0, 6.4, "#8fd94f");
    eye(ctx, 21, -2);
    ellipse(ctx, -13, 15, 7, 3.6, "#8fd94f", 0.5);
    ellipse(ctx, 10, 15, 7, 3.6, "#8fd94f", -0.5);
    disc(ctx, -10, -2, 2.6, "#e6f7c8"); disc(ctx, 6, 7, 2.6, "#e6f7c8");
  },
  fish(ctx, c) {
    ellipse(ctx, -2, 0, 17, 10, c);
    tri(ctx, 12, 0, 24, -10, 24, 10, c);
    tri(ctx, -4, -8, 4, -16, 8, -7, "#ffd35c");
    ellipse(ctx, -6, 2, 6, 4, PAPER, -0.4);
    eye(ctx, -13, -2, 2.2);
    line(ctx, -8, -8, -8, 8, "rgba(255,255,255,.6)", 2.6);
    line(ctx, 0, -9, 0, 9, "rgba(255,255,255,.6)", 2.6);
    disc(ctx, -22, -9, 2.6, "rgba(255,255,255,.75)");
    disc(ctx, -26, -16, 1.8, "rgba(255,255,255,.75)");
  },
  octopus(ctx, c) {
    ctx.beginPath(); ctx.arc(0, -2, 15, Math.PI, 0);
    ctx.lineTo(15, 6); ctx.lineTo(-15, 6); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    for (let i = 0; i < 5; i++) {
      const x = -12 + i * 6;
      ctx.beginPath(); ctx.moveTo(x, 6);
      ctx.quadraticCurveTo(x + 3, 15, x - 1, 20);
      ctx.strokeStyle = c; ctx.lineWidth = 4.6; ctx.lineCap = "round"; ctx.stroke();
    }
    disc(ctx, -5.4, -4, 3.8, PAPER); disc(ctx, 5.4, -4, 3.8, PAPER);
    eye(ctx, -5.4, -4, 2); eye(ctx, 5.4, -4, 2);
    disc(ctx, -10, 2, 2.8, "rgba(231,84,128,.6)");
    disc(ctx, 10, 2, 2.8, "rgba(231,84,128,.6)");
  },
  seahorse(ctx, c) {
    ctx.beginPath();
    ctx.moveTo(6, -18); ctx.quadraticCurveTo(-8, -14, -6, 0);
    ctx.quadraticCurveTo(-4, 12, 6, 14);
    ctx.quadraticCurveTo(16, 15, 13, 22);
    ctx.strokeStyle = c; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke();
    tri(ctx, 6, -20, 19, -15, 7, -11, c);
    tri(ctx, -7, -6, -18, -12, -14, 2, "#ffd35c");
    eye(ctx, 8, -16, 2);
    line(ctx, -4, -4, 5, -6, "rgba(255,255,255,.6)", 2.2);
    line(ctx, -3, 4, 6, 2, "rgba(255,255,255,.6)", 2.2);
  },
  jellyfish(ctx, c) {
    ctx.beginPath(); ctx.arc(0, -4, 15, Math.PI, 0);
    ctx.quadraticCurveTo(8, 3, 0, 1);
    ctx.quadraticCurveTo(-8, 3, -15, -4);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    ellipse(ctx, -5, -11, 5, 3.4, "rgba(255,255,255,.55)", -0.5);
    for (let i = 0; i < 5; i++) {
      const x = -11 + i * 5.5;
      ctx.beginPath(); ctx.moveTo(x, 2);
      ctx.quadraticCurveTo(x + 4, 11, x, 21);
      ctx.strokeStyle = c; ctx.lineWidth = 2.8; ctx.stroke();
    }
    eye(ctx, -4.6, -6, 1.8); eye(ctx, 4.6, -6, 1.8);
  },
  whale(ctx, c) {
    ellipse(ctx, -2, 3, 22, 11, c === "#f2f2f2" ? "#4a7fb5" : c);
    tri(ctx, 17, 0, 28, -9, 27, 3, "#4a7fb5");
    tri(ctx, 17, 5, 28, 12, 25, 2, "#4a7fb5");
    ellipse(ctx, -4, 10, 16, 5, PAPER);
    eye(ctx, -16, 0, 2.2);
    ellipse(ctx, 2, 13, 7, 3.4, "#4a7fb5", 0.5);
    for (const dx of [-7, 0, 7]) {
      ctx.beginPath(); ctx.moveTo(-12, -7);
      ctx.quadraticCurveTo(-12 + dx, -17, -12 + dx * 1.7, -13);
      ctx.strokeStyle = "#bfe6f7"; ctx.lineWidth = 2.6; ctx.stroke();
    }
  },
  butterfly(ctx, c) {
    ellipse(ctx, -11, -7, 11, 7.6, c, -0.6);
    ellipse(ctx, 11, -7, 11, 7.6, c, 0.6);
    ellipse(ctx, -9, 7, 8.6, 6, "#ffd35c", 0.6);
    ellipse(ctx, 9, 7, 8.6, 6, "#ffd35c", -0.6);
    ellipse(ctx, 0, 0, 3.2, 13, INK);
    disc(ctx, 0, -14, 3.6, INK);
    line(ctx, 0, -16, -8, -23, INK, 1.8);
    line(ctx, 0, -16, 8, -23, INK, 1.8);
    disc(ctx, -12, -8, 2.6, PAPER); disc(ctx, 12, -8, 2.6, PAPER);
  },
  bee(ctx, c) {
    ellipse(ctx, 0, 3, 14, 10, "#ffd35c");
    box(ctx, -6, -6, 5, 18, INK);
    box(ctx, 3, -6, 5, 18, INK);
    ellipse(ctx, -3, -10, 9, 5, "rgba(255,255,255,.8)", -0.5);
    ellipse(ctx, 7, -11, 8, 4.6, "rgba(255,255,255,.65)", 0.5);
    eye(ctx, -11, 0, 2);
    tri(ctx, 14, 3, 21, 5, 14, 8, INK);
    disc(ctx, -4, 8, 2.6, c);
  },
  flower(ctx, c) {
    line(ctx, 0, 4, 0, 22, "#2e7d4f", 3);
    ellipse(ctx, -7, 14, 7, 3.4, "#57b84f", -0.6);
    ellipse(ctx, 7, 17, 7, 3.4, "#57b84f", 0.6);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ellipse(ctx, Math.cos(a) * 9, -8 + Math.sin(a) * 9, 7, 5, c, a);
    }
    disc(ctx, 0, -8, 6, "#ffd35c");
    disc(ctx, -2, -10, 1.6, "#b8791f"); disc(ctx, 2.4, -6.4, 1.6, "#b8791f");
  },
  mushroom(ctx, c) {
    box(ctx, -5, 2, 10, 16, PAPER);
    ctx.beginPath(); ctx.arc(0, 4, 19, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    disc(ctx, -9, -7, 3.6, PAPER); disc(ctx, 4, -12, 4.4, PAPER);
    disc(ctx, 12, -3, 2.8, PAPER);
    ellipse(ctx, 0, 20, 15, 3.4, "rgba(0,0,0,.16)");
  },
  signpost(ctx, c) {
    box(ctx, -2.6, -16, 5.2, 38, "#6e452a");
    box(ctx, -3, -18, 24, 9, c);
    tri(ctx, 21, -18, 29, -13.5, 21, -9, c);
    box(ctx, -21, -6, 20, 8.6, "#a9744f");
    tri(ctx, -21, -6, -29, -1.7, -21, 2.6, "#a9744f");
    disc(ctx, 0, -13.5, 1.9, PAPER);
    disc(ctx, -2, -1.7, 1.9, PAPER);
  },
  umbrella(ctx, c) {
    ctx.beginPath(); ctx.arc(0, 2, 21, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 2, 12, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = PAPER; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 2, 5, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    line(ctx, 0, -19, 0, -24, INK, 2.4);
    line(ctx, 0, 2, 0, 18, INK, 2.8);
    ctx.beginPath(); ctx.arc(4, 18, 4.4, 0, Math.PI);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
  },
  chest(ctx, c) {
    box(ctx, -18, -4, 36, 20, "#8a5a3b");
    ctx.beginPath(); ctx.arc(0, -4, 18, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = "#a9744f"; ctx.fill();
    box(ctx, -18, -6, 36, 4.6, INK);
    box(ctx, -3.4, -16, 6.8, 32, c);
    box(ctx, -5, -2, 10, 11, "#ffd35c");
    disc(ctx, 0, 3, 2.6, INK);
    disc(ctx, -12, -11, 2.4, "#ffe98a"); disc(ctx, 12, -11, 2.4, "#ffe98a");
  },
  jar(ctx, c) {
    ctx.beginPath();
    ctx.moveTo(-7, -16); ctx.lineTo(7, -16);
    ctx.quadraticCurveTo(16, -6, 14, 8);
    ctx.quadraticCurveTo(12, 19, 0, 19);
    ctx.quadraticCurveTo(-12, 19, -14, 8);
    ctx.quadraticCurveTo(-16, -6, -7, -16);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    box(ctx, -8, -20, 16, 5, "#6e452a");
    ellipse(ctx, 0, 3, 9, 6.4, PAPER);
    disc(ctx, 0, 3, 2.8, "#e75480");
  },
  bicycle(ctx, c) {
    for (const x of [-15, 15]) {
      ctx.beginPath(); ctx.arc(x, 13, 10, 0, Math.PI * 2);
      ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
      disc(ctx, x, 13, 2, INK);
    }
    line(ctx, -15, 13, -4, -4, c, 3.2);
    line(ctx, -4, -4, 12, -3, c, 3.2);
    line(ctx, 12, -3, 15, 13, c, 3.2);
    line(ctx, -15, 13, 3, 13, c, 3.2);
    line(ctx, 3, 13, -4, -4, c, 3.2);
    line(ctx, -8, -7, 0, -7, INK, 3.4);
    line(ctx, 12, -3, 14, -10, INK, 2.8);
    line(ctx, 10, -11, 18, -11, INK, 2.8);
    disc(ctx, 3, 13, 3.4, "#ffd35c");
  },
  tent(ctx, c) {
    tri(ctx, -24, 18, 24, 18, 0, -18, c);
    tri(ctx, -9, 18, 9, 18, 0, -4, INK);
    tri(ctx, -9, 18, 0, -4, 0, 18, "#3d3d3d");
    line(ctx, 0, -18, 0, -27, INK, 2.2);
    tri(ctx, 0, -27, 12, -24, 0, -21, "#ffd35c");
    line(ctx, -24, 18, -30, 23, INK, 1.8);
    line(ctx, 24, 18, 30, 23, INK, 1.8);
  },
  campfire(ctx, c) {
    line(ctx, -14, 17, 12, 9, "#6e452a", 5);
    line(ctx, 14, 17, -12, 9, "#8a5a3b", 5);
    ctx.beginPath(); ctx.moveTo(0, -24);
    ctx.quadraticCurveTo(13, -6, 8, 8);
    ctx.quadraticCurveTo(4, 15, 0, 15);
    ctx.quadraticCurveTo(-6, 15, -9, 6);
    ctx.quadraticCurveTo(-13, -8, 0, -24);
    ctx.fillStyle = c === "#f2f2f2" ? "#f2782c" : c; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -11);
    ctx.quadraticCurveTo(7, 0, 4, 9);
    ctx.quadraticCurveTo(0, 13, -4, 8);
    ctx.quadraticCurveTo(-6, -2, 0, -11);
    ctx.fillStyle = "#ffd35c"; ctx.fill();
    disc(ctx, -9, -14, 2, "#ffb35c"); disc(ctx, 10, -18, 1.7, "#ffb35c");
  },
  igloo(ctx, c) {
    ctx.beginPath(); ctx.arc(0, 16, 24, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = PAPER; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 16, 24, Math.PI, 0);
    ctx.strokeStyle = "#bcd6ea"; ctx.lineWidth = 2.4; ctx.stroke();
    line(ctx, -18, 2, 18, 2, "#bcd6ea", 2);
    line(ctx, -12, -9, 12, -9, "#bcd6ea", 2);
    ctx.beginPath(); ctx.arc(8, 16, 8, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = INK; ctx.fill();
    box(ctx, -4, -26, 3, 12, INK);
    tri(ctx, -1, -26, 11, -23, -1, -20, c);
  },
  sled(ctx, c) {
    box(ctx, -18, 2, 36, 6, c);
    box(ctx, -18, -4, 7, 12, c);
    line(ctx, -20, 16, 20, 16, INK, 3);
    ctx.beginPath(); ctx.arc(22, 12, 5, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, -12, 8, -12, 16, INK, 2.6);
    line(ctx, 12, 8, 12, 16, INK, 2.6);
    box(ctx, -8, -11, 17, 9, "#ffd35c");
    box(ctx, -2, -11, 3.4, 9, "#e75480");
  },
  mug(ctx, c) {
    box(ctx, -12, -9, 22, 24, c);
    ctx.beginPath(); ctx.arc(14, 3, 7.6, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = c; ctx.lineWidth = 4.4; ctx.stroke();
    ellipse(ctx, -1, -9, 11, 3.4, "#6e452a");
    for (const x of [-6, 2]) {
      ctx.beginPath(); ctx.moveTo(x, -15);
      ctx.quadraticCurveTo(x + 4, -20, x, -25);
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2.4; ctx.stroke();
    }
    disc(ctx, -1, 4, 4.4, PAPER);
  },
  cablecar(ctx, c) {
    line(ctx, -30, -26, 30, -18, INK, 2);
    line(ctx, 0, -22, 0, -13, INK, 2.8);
    box(ctx, -16, -13, 32, 26, c);
    box(ctx, -16, -13, 32, 6, PAPER);
    box(ctx, -12, -4, 9, 11, "#bfe6f7");
    box(ctx, 2, -4, 9, 11, "#bfe6f7");
    box(ctx, -16, 9, 32, 4, INK);
  },
  torii(ctx, c) {
    box(ctx, -22, -20, 44, 6, c === "#f2f2f2" ? "#c0392b" : c);
    box(ctx, -17, -9, 34, 4.6, "#c0392b");
    box(ctx, -15, -14, 5.6, 36, "#c0392b");
    box(ctx, 9.4, -14, 5.6, 36, "#c0392b");
    box(ctx, -2.4, -14, 4.8, 12, "#c0392b");
  },
  bridge(ctx, c) {
    ctx.beginPath(); ctx.arc(0, 18, 26, Math.PI, 0);
    ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      line(ctx, i * 11, 18 - Math.sqrt(676 - (i * 11) ** 2) + 4, i * 11, 18, c, 2.6);
    }
    box(ctx, -28, 16, 56, 4.6, "#8a5a3b");
  },
  koi(ctx, c) { PAINTERS.fish(ctx, c); },
  camel(ctx, c) {
    ellipse(ctx, -2, 0, 19, 11, "#d9a05b");
    disc(ctx, -8, -11, 8, "#d9a05b");
    disc(ctx, 5, -11, 8, "#d9a05b");
    box(ctx, -8, -19, 16, 7, c);
    ctx.beginPath(); ctx.moveTo(14, -4);
    ctx.quadraticCurveTo(22, -14, 20, -20);
    ctx.strokeStyle = "#d9a05b"; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.stroke();
    ellipse(ctx, 23, -21, 7, 4.6, "#d9a05b");
    eye(ctx, 24, -22, 1.7);
    for (const x of [-13, -6, 8, 14]) line(ctx, x, 9, x, 23, "#c98d45", 3.6);
    line(ctx, -20, -2, -25, 9, "#c98d45", 3);
  },
  palm(ctx, c) {
    ctx.beginPath(); ctx.moveTo(0, 24);
    ctx.quadraticCurveTo(-3, 4, 3, -12);
    ctx.strokeStyle = "#8a5a3b"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.08 + i * 0.17);
      ctx.beginPath(); ctx.moveTo(3, -12);
      ctx.quadraticCurveTo(
        3 + Math.cos(a) * 16, -12 - Math.sin(a) * 13,
        3 + Math.cos(a) * 27, -12 - Math.sin(a) * 10 + 9);
      ctx.strokeStyle = c === "#f2f2f2" ? "#2e9e5b" : c;
      ctx.lineWidth = 4; ctx.stroke();
    }
    disc(ctx, 0, -9, 3.6, "#6e452a");
    disc(ctx, 7, -8, 3.6, "#6e452a");
  },
  cactus(ctx, c) {
    const green = c === "#f2f2f2" ? "#2e9e5b" : c;
    box(ctx, -6, -22, 12, 44, green);
    ellipse(ctx, 0, -22, 6, 4, green);
    box(ctx, -17, -10, 6, 16, green);
    box(ctx, -17, 0, 12, 6, green);
    box(ctx, 11, -16, 6, 18, green);
    box(ctx, 5, -4, 12, 6, green);
    disc(ctx, 0, -27, 4.4, "#e75480");
    disc(ctx, 0, -27, 1.9, "#ffd35c");
  },
  scorpion(ctx, c) {
    ellipse(ctx, 0, 8, 13, 7.6, c);
    disc(ctx, -17, -2, 6.4, c); disc(ctx, 17, -2, 6.4, c);
    ctx.beginPath(); ctx.moveTo(10, 5);
    ctx.quadraticCurveTo(24, -4, 17, -17);
    ctx.strokeStyle = c; ctx.lineWidth = 4.6; ctx.lineCap = "round"; ctx.stroke();
    tri(ctx, 17, -22, 12, -14, 21, -13, INK);
    eye(ctx, -4, 4, 1.7); eye(ctx, 4, 4, 1.7);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      line(ctx, s * 10, 11 + i * 2.6, s * 19, 16 + i * 3, c, 2.4);
    }
  },
  carpet(ctx, c) {
    ctx.beginPath();
    ctx.moveTo(-24, 12); ctx.quadraticCurveTo(0, 2, 24, 12);
    ctx.lineTo(20, 20); ctx.quadraticCurveTo(0, 11, -20, 20);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-16, 12); ctx.quadraticCurveTo(0, 5, 16, 12);
    ctx.strokeStyle = "#ffd35c"; ctx.lineWidth = 2.6; ctx.stroke();
    disc(ctx, 0, 10, 3.2, PAPER);
    for (const x of [-22, 22]) line(ctx, x, 15, x + (x < 0 ? -5 : 5), 19, "#ffd35c", 2);
  },
  vulture(ctx, c) {
    ctx.beginPath(); ctx.moveTo(-27, -4);
    ctx.quadraticCurveTo(-12, -13, 0, -3);
    ctx.quadraticCurveTo(12, -13, 27, -4);
    ctx.quadraticCurveTo(12, 1, 0, 3);
    ctx.quadraticCurveTo(-12, 1, -27, -4);
    ctx.fillStyle = c; ctx.fill();
    disc(ctx, 0, 2, 5, PAPER);
    tri(ctx, 4, 2, 10, 4, 4, 6, "#f2a541");
    tri(ctx, -5, 6, 5, 6, 0, 14, c);
  },
  "sun-disc"(ctx, c) {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, Math.cos(a) * 14, Math.sin(a) * 14,
        Math.cos(a) * 22, Math.sin(a) * 22, "#f2a541", 3.6);
    }
    disc(ctx, 0, 0, 13, c === "#f2f2f2" ? "#ffd35c" : c);
    disc(ctx, -4, -3, 4, "rgba(255,255,255,.5)");
  },
  parrot(ctx, c) {
    ellipse(ctx, 0, 4, 11, 16, c, 0.18);
    disc(ctx, 7, -13, 8, c);
    ctx.beginPath(); ctx.moveTo(13, -15);
    ctx.quadraticCurveTo(22, -12, 15, -6);
    ctx.quadraticCurveTo(12, -10, 13, -15);
    ctx.fillStyle = PAPER; ctx.fill();
    eye(ctx, 9, -14, 2);
    ellipse(ctx, -2, 4, 6.4, 11, "#ffd35c", 0.35);
    tri(ctx, -6, 17, 2, 17, -8, 31, "#57c7d9");
    line(ctx, -14, 24, 14, 24, "#6e452a", 3.4);
  },
  monkey(ctx, c) {
    ellipse(ctx, 0, 10, 12, 11, "#8a5a3b");
    ellipse(ctx, 0, 12, 7.6, 8, "#e8c39a");
    disc(ctx, 0, -8, 11, "#8a5a3b");
    disc(ctx, -11, -9, 4.6, "#e8c39a");
    disc(ctx, 11, -9, 4.6, "#e8c39a");
    ellipse(ctx, 0, -6, 8, 7, "#e8c39a");
    eye(ctx, -3.6, -9); eye(ctx, 3.6, -9);
    ellipse(ctx, 0, -1.6, 3.6, 2.4, "#c98d6b");
    ctx.beginPath(); ctx.moveTo(11, 14);
    ctx.quadraticCurveTo(24, 10, 21, -4);
    ctx.strokeStyle = "#8a5a3b"; ctx.lineWidth = 3.6; ctx.stroke();
    disc(ctx, 0, 10, 3, c);
  },
  "waterfall-rock"(ctx, c) {
    tri(ctx, -20, 22, 20, 22, 8, -14, "#6b7d8a");
    tri(ctx, -20, 22, -4, -8, 8, -14, "#8496a3");
    box(ctx, -4, -12, 9, 34, "#bfe6f7");
    line(ctx, -1, -10, -1, 20, PAPER, 2.4);
    line(ctx, 3, -10, 3, 20, PAPER, 2);
    ellipse(ctx, 0, 23, 17, 4, c);
  },
  snail(ctx, c) {
    ellipse(ctx, 2, 13, 19, 7, "#e8c39a");
    disc(ctx, -6, 2, 14, c);
    ctx.beginPath(); ctx.arc(-6, 2, 8.6, 0, Math.PI * 2);
    ctx.strokeStyle = PAPER; ctx.lineWidth = 2.8; ctx.stroke();
    ctx.beginPath(); ctx.arc(-6, 2, 4, 0, Math.PI * 2);
    ctx.strokeStyle = PAPER; ctx.lineWidth = 2.4; ctx.stroke();
    disc(ctx, 19, 6, 6.4, "#e8c39a");
    line(ctx, 20, 1, 17, -9, "#e8c39a", 2.6);
    line(ctx, 23, 1, 25, -9, "#e8c39a", 2.6);
    eye(ctx, 17, -10, 2); eye(ctx, 25, -10, 2);
  },
  leaf(ctx, c) {
    ctx.beginPath(); ctx.moveTo(0, -22);
    ctx.quadraticCurveTo(20, -8, 12, 12);
    ctx.quadraticCurveTo(5, 22, 0, 22);
    ctx.quadraticCurveTo(-5, 22, -12, 12);
    ctx.quadraticCurveTo(-20, -8, 0, -22);
    ctx.fillStyle = c === "#f2f2f2" ? "#57b84f" : c; ctx.fill();
    line(ctx, 0, -19, 0, 24, "#2e7d4f", 2.6);
    line(ctx, 0, -6, 10, -12, "#2e7d4f", 2);
    line(ctx, 0, 4, -10, -2, "#2e7d4f", 2);
  },
  "coral-fan"(ctx, c) {
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(0, 20);
      ctx.quadraticCurveTo(i * 5, 2, i * 7.6, -16 + Math.abs(i) * 3.4);
      ctx.strokeStyle = c; ctx.lineWidth = 4.2; ctx.lineCap = "round"; ctx.stroke();
      disc(ctx, i * 7.6, -16 + Math.abs(i) * 3.4, 3, c);
    }
    ellipse(ctx, 0, 21, 15, 3.6, "rgba(0,0,0,.18)");
  },
  telescope(ctx, c) {
    ctx.save(); ctx.rotate(-0.62);
    box(ctx, -24, -6, 40, 12, c);
    box(ctx, 12, -7.6, 9, 15.2, "#ffd35c");
    box(ctx, -29, -4, 6, 8, INK);
    ctx.restore();
    line(ctx, -4, 6, -15, 24, INK, 3.2);
    line(ctx, -4, 6, 9, 24, INK, 3.2);
    line(ctx, -4, 6, -3, 24, INK, 3.2);
    disc(ctx, -4, 5, 4, "#ffd35c");
  },
  comet(ctx, c) {
    for (let i = 0; i < 3; i++) {
      line(ctx, 8, -4 + i * 5, -26, -14 + i * 8, "rgba(184,233,255,.75)", 3.4 - i * 0.7);
    }
    disc(ctx, 12, 0, 10, c);
    disc(ctx, 9, -3, 4, PAPER);
    disc(ctx, 15, 3, 2.6, "rgba(0,0,0,.18)");
  },
  planet(ctx, c) {
    disc(ctx, 0, 0, 15, c);
    ellipse(ctx, -5, -5, 5, 3.4, "rgba(255,255,255,.45)", -0.5);
    disc(ctx, 6, 5, 3.4, "rgba(0,0,0,.18)");
    ctx.beginPath(); ctx.ellipse(0, 3, 26, 7.6, -0.32, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffd98a"; ctx.lineWidth = 4; ctx.stroke();
  },
  rocket(ctx, c) {
    ctx.beginPath(); ctx.moveTo(0, -26);
    ctx.quadraticCurveTo(11, -12, 10, 8);
    ctx.lineTo(-10, 8);
    ctx.quadraticCurveTo(-11, -12, 0, -26);
    ctx.fillStyle = PAPER; ctx.fill();
    tri(ctx, -10, 2, -19, 16, -9, 14, c);
    tri(ctx, 10, 2, 19, 16, 9, 14, c);
    disc(ctx, 0, -8, 5.6, "#57c7d9");
    ctx.beginPath(); ctx.arc(0, -8, 5.6, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5, 12);
    ctx.quadraticCurveTo(0, 27, 5, 12);
    ctx.closePath(); ctx.fillStyle = "#f2782c"; ctx.fill();
    disc(ctx, 0, 17, 2.8, "#ffd35c");
  },
  star(ctx, c) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 7.6 : 18;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fillStyle = c === "#f2f2f2" ? "#ffd35c" : c; ctx.fill();
    eye(ctx, -3.4, -1, 1.7); eye(ctx, 3.4, -1, 1.7);
    ctx.beginPath(); ctx.arc(0, 2.6, 3.6, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  },
  windmill(ctx, c) {
    tri(ctx, -11, 24, 11, 24, 5, -8, PAPER);
    tri(ctx, -11, 24, -5, -8, 5, -8, "#e8dcc2");
    box(ctx, -4, 12, 8, 12, "#8a5a3b");
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.5;
      const x = Math.cos(a) * 21, y = -13 + Math.sin(a) * 21;
      line(ctx, 0, -13, x, y, INK, 2.6);
      tri(ctx, x, y, x + Math.cos(a + 1.57) * 7, y + Math.sin(a + 1.57) * 7,
        Math.cos(a) * 9, -13 + Math.sin(a) * 9, c);
    }
    disc(ctx, 0, -13, 3.6, "#ffd35c");
  },
  stall(ctx, c) {
    box(ctx, -19, 2, 38, 20, "#a9744f");
    box(ctx, -19, 2, 38, 5, "#8a5a3b");
    for (let i = 0; i < 5; i++) {
      box(ctx, -21 + i * 8.6, -16, 8.6, 11, i % 2 ? PAPER : c);
    }
    tri(ctx, -22, -5, -17.4, -5, -19.7, 0, c);
    tri(ctx, 17.4, -5, 22, -5, 19.7, 0, c);
    line(ctx, -18, -5, -18, 22, INK, 2.6);
    line(ctx, 18, -5, 18, 22, INK, 2.6);
    disc(ctx, -11, 12, 4.4, "#e75480");
    disc(ctx, 0, 12, 4.4, "#ffd35c");
    disc(ctx, 11, 12, 4.4, "#57b84f");
  },
  pumpkin(ctx, c) {
    ellipse(ctx, 0, 4, 18, 14, c === "#f2f2f2" ? "#f2782c" : c);
    ellipse(ctx, -8, 4, 9, 13, "rgba(0,0,0,.12)");
    ellipse(ctx, 8, 4, 9, 13, "rgba(0,0,0,.12)");
    box(ctx, -2.6, -15, 5.2, 8, "#2e7d4f");
    tri(ctx, -11, -1, -4, -1, -7.6, 5, INK);
    tri(ctx, 4, -1, 11, -1, 7.6, 5, INK);
    ctx.beginPath(); ctx.moveTo(-10, 10);
    ctx.quadraticCurveTo(0, 16, 10, 10);
    ctx.quadraticCurveTo(0, 12.6, -10, 10);
    ctx.fillStyle = INK; ctx.fill();
  },
  volcano(ctx, c) {
    tri(ctx, -27, 22, 27, 22, 8, -16, "#5e4a52");
    tri(ctx, -27, 22, -8, -16, 8, -16, "#75606a");
    ellipse(ctx, 0, -16, 9, 3.6, "#f2782c");
    ctx.beginPath(); ctx.moveTo(-3, -14);
    ctx.quadraticCurveTo(-6, 2, -11, 20);
    ctx.lineTo(-4, 20);
    ctx.quadraticCurveTo(0, 2, 3, -14);
    ctx.closePath(); ctx.fillStyle = c === "#f2f2f2" ? "#f2782c" : c; ctx.fill();
    disc(ctx, -7, -25, 5, "rgba(255,255,255,.75)");
    disc(ctx, 3, -31, 6.6, "rgba(255,255,255,.6)");
    disc(ctx, 13, -26, 4.4, "rgba(255,255,255,.5)");
  },
  ferris(ctx, c) {
    ctx.beginPath(); ctx.arc(0, -4, 23, 0, Math.PI * 2);
    ctx.strokeStyle = PAPER; ctx.lineWidth = 2.8; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + 0.4;
      const x = Math.cos(a) * 23, y = -4 + Math.sin(a) * 23;
      line(ctx, 0, -4, x, y, "rgba(255,255,255,.7)", 1.8);
      box(ctx, x - 5, y - 1, 10, 8, i % 2 ? c : "#ffd35c");
    }
    line(ctx, 0, -4, -15, 24, INK, 3.2);
    line(ctx, 0, -4, 15, 24, INK, 3.2);
    disc(ctx, 0, -4, 4, "#ffd35c");
  },
  crystal(ctx, c) {
    tri(ctx, 0, -26, 11, 16, -11, 16, c);
    tri(ctx, 0, -26, 11, 16, 0, 16, "rgba(255,255,255,.4)");
    tri(ctx, -19, 16, -9, -8, -2, 16, c);
    tri(ctx, 19, 16, 10, -5, 3, 16, c);
    ellipse(ctx, 0, 19, 20, 3.6, "rgba(255,255,255,.25)");
    disc(ctx, -4, -12, 2.2, PAPER);
  },
  // --- v3 additions: fifteen new kinds for the eight new worlds ---
  elephant(ctx, c) {
    ellipse(ctx, -2, 2, 19, 13, "#9aa7b8");
    disc(ctx, 15, -4, 10, "#aab6c6");
    ellipse(ctx, 10, -3, 7, 9, c);
    ctx.beginPath(); ctx.moveTo(22, 0);
    ctx.quadraticCurveTo(30, 8, 26, 18); ctx.lineWidth = 6;
    ctx.strokeStyle = "#9aa7b8"; ctx.lineCap = "round"; ctx.stroke();
    tri(ctx, 18, 4, 27, 9, 17, 9, PAPER);
    eye(ctx, 17, -7);
    box(ctx, -14, 12, 6, 11, "#8b98a9"); box(ctx, 6, 12, 6, 11, "#8b98a9");
    line(ctx, -20, -4, -25, 8, "#8b98a9", 3);
  },
  giraffe(ctx, c) {
    ellipse(ctx, -4, 8, 16, 10, "#f2c063");
    ctx.save(); ctx.translate(10, -4); ctx.rotate(-0.5);
    box(ctx, -4, -22, 8, 26, "#f2c063"); ctx.restore();
    ellipse(ctx, 20, -20, 9, 6, "#f7cf82", 0.4);
    line(ctx, 15, -26, 13, -32, INK, 2.6); line(ctx, 21, -27, 21, -33, INK, 2.6);
    disc(ctx, 13, -33, 3, c); disc(ctx, 21, -34, 3, c);
    eye(ctx, 21, -21);
    for (const [x, y, r] of [[-10, 4, 4.4], [2, 10, 3.6], [-2, 0, 3], [8, -8, 3.2]]) {
      disc(ctx, x, y, r, c === "#f2f2f2" ? "#c97b3d" : c);
    }
    box(ctx, -15, 15, 5, 10, "#e8ae4e"); box(ctx, 6, 15, 5, 10, "#e8ae4e");
  },
  lion(ctx, c) {
    disc(ctx, 12, -4, 14, "#c97b3d");
    disc(ctx, 12, -4, 9.5, "#f2c063");
    disc(ctx, 4, -15, 4.6, "#c97b3d"); disc(ctx, 20, -15, 4.6, "#c97b3d");
    eye(ctx, 9, -6); eye(ctx, 16, -6);
    tri(ctx, 10, 0, 15, 0, 12.5, 3.4, "#a85b4a");
    ellipse(ctx, -8, 8, 15, 9, "#e8ae4e");
    box(ctx, -18, 14, 5.4, 10, "#d99c42"); box(ctx, 0, 14, 5.4, 10, "#d99c42");
    ctx.beginPath(); ctx.moveTo(-22, 4);
    ctx.quadraticCurveTo(-30, -6, -26, -14); ctx.lineWidth = 3.4;
    ctx.strokeStyle = "#d99c42"; ctx.stroke();
    disc(ctx, -26, -15, 4.4, c === "#f2f2f2" ? "#c97b3d" : c);
  },
  zebra(ctx, c) {
    ellipse(ctx, -2, 6, 18, 10.5, PAPER);
    ctx.save(); ctx.translate(13, -2); ctx.rotate(-0.55);
    box(ctx, -4.4, -16, 8.8, 18, PAPER); ctx.restore();
    ellipse(ctx, 22, -14, 8, 5.4, PAPER, 0.5);
    tri(ctx, 16, -20, 19, -27, 21, -19, INK);
    eye(ctx, 23, -15);
    for (const x of [-14, -6, 2, 9]) {
      ctx.beginPath(); ctx.moveTo(x, -3);
      ctx.quadraticCurveTo(x + 3, 6, x, 15); ctx.lineWidth = 4;
      ctx.strokeStyle = c === "#f2f2f2" ? INK : c; ctx.stroke();
    }
    box(ctx, -15, 14, 5, 10, PAPER); box(ctx, 7, 14, 5, 10, PAPER);
    line(ctx, -19, 0, -24, 12, INK, 3);
  },
  castle(ctx, c) {
    box(ctx, -20, -6, 13, 30, "#b8c2d4"); box(ctx, 7, -6, 13, 30, "#a9b5c9");
    box(ctx, -9, -16, 18, 40, "#c6d0e0");
    tri(ctx, -22, -6, -5, -6, -13.5, -20, c);
    tri(ctx, 5, -6, 22, -6, 13.5, -20, c);
    tri(ctx, -11, -16, 11, -16, 0, -32, c);
    line(ctx, 0, -32, 0, -39, INK, 2);
    tri(ctx, 0, -39, 11, -35.6, 0, -32.4, "#ffd35c");
    box(ctx, -4.4, 8, 8.8, 16, "#5a4030");
    ctx.beginPath(); ctx.arc(0, 8, 4.4, Math.PI, 0); ctx.fillStyle = "#5a4030"; ctx.fill();
    box(ctx, -16, 2, 5, 8, "#ffe98a"); box(ctx, 11, 2, 5, 8, "#ffe98a");
    box(ctx, -2.6, -10, 5.2, 8, "#ffe98a");
  },
  dragon(ctx, c) {
    ellipse(ctx, -2, 8, 17, 10, c);
    ctx.beginPath(); ctx.moveTo(-4, 0);
    ctx.quadraticCurveTo(-22, -24, -6, -26);
    ctx.quadraticCurveTo(-12, -12, 4, -4); ctx.closePath();
    ctx.fillStyle = "rgba(255,248,234,.75)"; ctx.fill();
    disc(ctx, 15, -6, 8.6, c);
    tri(ctx, 21, -8, 30, -4, 21, -1, c);
    tri(ctx, 10, -13, 7, -21, 15, -14, "#ffd35c");
    eye(ctx, 17, -8, 2.2);
    disc(ctx, 29, -6, 2.6, "#ff8f6b"); disc(ctx, 34, -9, 3.6, "rgba(255,143,107,.55)");
    for (const x of [-12, -4, 4]) tri(ctx, x - 3.4, 0, x + 3.4, 0, x, -8, "#ffd35c");
    ctx.beginPath(); ctx.moveTo(-18, 10);
    ctx.quadraticCurveTo(-30, 16, -27, 4); ctx.lineWidth = 5;
    ctx.strokeStyle = c; ctx.lineCap = "round"; ctx.stroke();
    tri(ctx, -27, -2, -22, 6, -32, 6, "#ffd35c");
    box(ctx, -12, 15, 5.4, 9, c); box(ctx, 6, 15, 5.4, 9, c);
  },
  ship(ctx, c) {
    ctx.beginPath(); ctx.moveTo(-26, 10); ctx.lineTo(26, 10);
    ctx.lineTo(18, 22); ctx.lineTo(-17, 22); ctx.closePath();
    ctx.fillStyle = "#6e452a"; ctx.fill();
    box(ctx, -26, 6, 52, 5, "#8a5a3b");
    line(ctx, -8, 8, -8, -26, INK, 3); line(ctx, 10, 8, 10, -20, INK, 3);
    tri(ctx, -8, -26, -8, -2, 6, -2, PAPER);
    tri(ctx, -8, -26, -8, -4, -20, -4, c);
    tri(ctx, 10, -20, 10, -1, 21, -1, PAPER);
    tri(ctx, -8, -26, 3, -23, -8, -20, "#26313d");
    for (const x of [-16, -5, 6, 16]) disc(ctx, x, 15.4, 2.8, "#ffd35c");
  },
  lollipop(ctx, c) {
    line(ctx, 0, 2, 0, 26, PAPER, 4.4);
    disc(ctx, 0, -10, 17, c);
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 5.2; a += 0.35) {
      const r = 2 + a * 0.92;
      const x = Math.cos(a) * r, y = -10 + Math.sin(a) * r;
      if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = PAPER; ctx.lineWidth = 3.6; ctx.lineCap = "round"; ctx.stroke();
    tri(ctx, -4, 4, 4, 4, 0, 12, "#ffd35c");
  },
  cupcake(ctx, c) {
    ctx.beginPath(); ctx.moveTo(-15, 2); ctx.lineTo(15, 2);
    ctx.lineTo(10, 23); ctx.lineTo(-10, 23); ctx.closePath();
    ctx.fillStyle = "#f2a65a"; ctx.fill();
    for (const x of [-8, -2.6, 2.6, 8]) line(ctx, x, 4, x * 0.72, 21, "#c97b3d", 2.2);
    disc(ctx, -10, -2, 8.4, c); disc(ctx, 10, -2, 8.4, c);
    disc(ctx, 0, -8, 10.4, c); disc(ctx, 0, -16, 6.4, c);
    disc(ctx, 0, -24, 4.6, "#ff5c5c");
    line(ctx, 0, -27, 4, -31, "#2e7d4f", 2.2);
    for (const [x, y] of [[-8, -6], [6, -11], [0, -3], [11, -4]]) {
      disc(ctx, x, y, 1.9, PAPER);
    }
  },
  satellite(ctx, c) {
    box(ctx, -7, -7, 14, 14, "#d7dee8");
    disc(ctx, 0, 0, 4.4, c);
    ctx.save(); ctx.rotate(-0.5);
    box(ctx, -34, -5.4, 22, 10.8, "#35507a"); box(ctx, 12, -5.4, 22, 10.8, "#35507a");
    ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1.4;
    for (const x of [-27, -20, 19, 26]) { ctx.beginPath(); ctx.moveTo(x, -5.4); ctx.lineTo(x, 5.4); ctx.stroke(); }
    ctx.restore();
    line(ctx, 0, 7, 6, 16, INK, 2.4);
    ctx.beginPath(); ctx.arc(9, 18, 6, Math.PI * 0.9, Math.PI * 1.9);
    ctx.strokeStyle = PAPER; ctx.lineWidth = 2.6; ctx.stroke();
    disc(ctx, -3, -11, 2.2, "#ff5c5c");
  },
  astronaut(ctx, c) {
    disc(ctx, 0, -13, 11, PAPER);
    ellipse(ctx, 0, -13, 7.6, 6.4, "#35507a");
    ellipse(ctx, -2.6, -16, 3, 2, "rgba(255,255,255,.75)", -0.5);
    box(ctx, -9, -3, 18, 17, PAPER);
    box(ctx, -5.4, 1, 10.8, 8, c);
    disc(ctx, -2.4, 4, 1.8, "#ff5c5c"); disc(ctx, 2.6, 4, 1.8, "#57d977");
    line(ctx, -9, 2, -17, 10, PAPER, 6); line(ctx, 9, 2, 17, -4, PAPER, 6);
    disc(ctx, 18, -5, 3.8, c);
    line(ctx, -5, 14, -8, 24, PAPER, 6.4); line(ctx, 5, 14, 9, 23, PAPER, 6.4);
    box(ctx, -13, -6, 4.6, 15, "#c6d0e0");
  },
  tractor(ctx, c) {
    box(ctx, -4, -16, 17, 15, c);
    box(ctx, -1.4, -13.4, 11.4, 9, "#bfe3f2");
    box(ctx, -24, -4, 22, 10, c);
    box(ctx, -24, -8, 9, 5, INK);
    line(ctx, -19, -8, -19, -17, INK, 3.4);
    disc(ctx, -19, -19, 3, "rgba(255,255,255,.7)");
    disc(ctx, 8, 13, 11.4, INK); disc(ctx, 8, 13, 5.6, "#ffd35c");
    disc(ctx, -18, 16, 7.6, INK); disc(ctx, -18, 16, 3.6, "#ffd35c");
    line(ctx, 13, -1, 22, 6, INK, 3);
  },
  cow(ctx, c) {
    ellipse(ctx, -2, 6, 18, 11, PAPER);
    for (const [x, y, rx, ry] of [[-11, 2, 6.4, 4.6], [4, 10, 7, 4.4], [8, 0, 4.6, 3.6]]) {
      ellipse(ctx, x, y, rx, ry, c === "#f2f2f2" ? INK : c, 0.4);
    }
    ellipse(ctx, 19, -4, 8.6, 7.6, PAPER);
    ellipse(ctx, 23, 1.4, 6, 4.4, "#f2a8c0");
    disc(ctx, 21, 1, 1.5, "#a85b7a"); disc(ctx, 26, 1.4, 1.5, "#a85b7a");
    eye(ctx, 18, -7);
    tri(ctx, 13, -11, 9, -17, 17, -13, "#e8d8a8");
    tri(ctx, 24, -11, 27, -17, 20, -13, "#e8d8a8");
    ellipse(ctx, 10, -6, 5.4, 2.8, "#f2a8c0", -0.7);
    box(ctx, -15, 14, 5, 10, PAPER); box(ctx, 7, 14, 5, 10, PAPER);
    line(ctx, -19, 0, -23, 13, INK, 2.8);
    disc(ctx, -23, 15, 3, INK);
  },
  bat(ctx, c) {
    ellipse(ctx, 0, 0, 7, 9, "#4a3a5e");
    disc(ctx, 0, -9, 6, "#57456e");
    tri(ctx, -5, -13, -7, -20, -1, -14, "#57456e");
    tri(ctx, 5, -13, 7, -20, 1, -14, "#57456e");
    eye(ctx, -2.4, -10, 1.5); eye(ctx, 2.4, -10, 1.5);
    tri(ctx, -2.6, -5, -0.8, -5, -1.7, -2, PAPER);
    tri(ctx, 0.8, -5, 2.6, -5, 1.7, -2, PAPER);
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(s * 5, -4);
      ctx.quadraticCurveTo(s * 20, -16, s * 28, -6);
      ctx.quadraticCurveTo(s * 21, -3, s * 19, 3);
      ctx.quadraticCurveTo(s * 13, -1, s * 11, 6);
      ctx.quadraticCurveTo(s * 7, 2, s * 5, 6);
      ctx.closePath(); ctx.fillStyle = c === "#f2f2f2" ? "#6a5486" : c; ctx.fill();
    }
  },
  train(ctx, c) {
    box(ctx, -26, -6, 34, 16, c);
    box(ctx, 8, -15, 15, 25, c);
    box(ctx, 11, -12, 9, 8, "#bfe3f2");
    box(ctx, -23, -15, 7, 9, INK);
    disc(ctx, -20, -19, 4, "rgba(255,255,255,.75)");
    disc(ctx, -13, -23, 5.4, "rgba(255,255,255,.55)");
    tri(ctx, -26, 10, -33, 16, -26, 16, "#ffd35c");
    disc(ctx, -27, 2, 3.4, "#ffe98a");
    for (const x of [-18, -6, 14]) { disc(ctx, x, 14, 5.6, INK); disc(ctx, x, 14, 2.4, "#ffd35c"); }
    line(ctx, -32, 20, 28, 20, INK, 2.6);
    for (const x of [-26, -14, -2, 10, 22]) line(ctx, x, 18, x, 22.4, "#6e452a", 2.6);
  },
  acacia(ctx, c) {
    ctx.beginPath(); ctx.moveTo(0, 24);
    ctx.quadraticCurveTo(-2, 4, -13, -8); ctx.lineWidth = 5;
    ctx.strokeStyle = "#6e452a"; ctx.lineCap = "round"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 24);
    ctx.quadraticCurveTo(3, 2, 14, -9); ctx.stroke();
    ellipse(ctx, 0, -13, 27, 8.6, c === "#f2f2f2" ? "#5da05e" : c);
    ellipse(ctx, -13, -8, 15, 6, "rgba(0,0,0,.14)");
    ellipse(ctx, 8, -17, 16, 5.4, "rgba(255,255,255,.22)");
    for (const [x, y] of [[-18, -14], [2, -10], [17, -15]]) disc(ctx, x, y, 2.2, "#ffd35c");
  },
};

export function drawProp(ctx, kind, x, y, size, colour, flip = 1) {
  const painter = PAINTERS[kind] || PAINTERS.star;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((size / 44) * flip, size / 44);
  // A soft shadow grounds every prop in the picture.
  ellipse(ctx, 0, 23, 19, 4.2, "rgba(20,30,40,.18)");
  painter(ctx, colour);
  ctx.restore();
}

export const PROP_KINDS = Object.keys(PAINTERS);
