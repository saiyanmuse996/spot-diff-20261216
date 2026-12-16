// Scene painting: one seeded picture per world, drawn twice.
//
// The left panel paints every prop as laid out. The right panel paints the
// same seeded scene with the round's chosen props changed — vanished,
// recoloured, shrunk, grown, flipped or striped — and nothing else touched,
// so every difference the player hunts is a real, fair, visible change.

import { WORLD_W, WORLD_H, rng, hashSeed } from "./worlds.js";
import { drawProp } from "./props.js";

const RECOLOUR = {
  "#e75480": "#57c7d9", "#ffd35c": "#b8a9ff", "#57c7d9": "#ff8f6b",
  "#ff8f6b": "#57c7d9", "#8fd94f": "#e75480", "#b8a9ff": "#ffd35c",
  "#ff5c5c": "#4fd9a8", "#4fd9a8": "#ff5c5c", "#f2f2f2": "#ffd35c",
  "#ffb35c": "#6ba8ff", "#6ba8ff": "#ffb35c", "#e8e06b": "#e75480",
};

function gradient(ctx, y0, y1, top, bottom) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  return g;
}

function paintSky(ctx, world, rand) {
  ctx.fillStyle = gradient(ctx, 0, 340, world.sky[0], world.sky[1]);
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  if (world.weather === "stars" || world.body === "moon") {
    for (let i = 0; i < 90; i++) {
      const x = rand() * WORLD_W;
      const y = rand() * 250;
      const r = 0.8 + rand() * 1.7;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,248,220,${0.35 + rand() * 0.6})`;
      ctx.fill();
    }
  }
  if (world.id === "aurora") paintAurora(ctx, rand);
  if (world.body === "sun") {
    const sx = 90 + rand() * 90;
    const sy = 66 + rand() * 40;
    const glow = ctx.createRadialGradient(sx, sy, 6, sx, sy, 92);
    glow.addColorStop(0, "rgba(255,236,170,.95)");
    glow.addColorStop(0.35, "rgba(255,205,110,.45)");
    glow.addColorStop(1, "rgba(255,205,110,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(sx - 95, sy - 95, 190, 190);
    ctx.beginPath(); ctx.arc(sx, sy, 27, 0, Math.PI * 2);
    ctx.fillStyle = "#ffe9a8"; ctx.fill();
  }
  if (world.body === "moon") {
    const mx = 520 + rand() * 50;
    const my = 62 + rand() * 26;
    ctx.beginPath(); ctx.arc(mx, my, 25, 0, Math.PI * 2);
    ctx.fillStyle = "#fdf3d0"; ctx.fill();
    ctx.beginPath(); ctx.arc(mx - 11, my - 6, 21, 0, Math.PI * 2);
    ctx.fillStyle = world.sky[0]; ctx.fill();
  }
  // Drifting background clouds, identical in both panels.
  for (let i = 0; i < 5; i++) {
    const cx = rand() * WORLD_W;
    const cy = 34 + rand() * 130;
    const s = 0.7 + rand() * 0.9;
    ctx.save();
    ctx.translate(cx, cy); ctx.scale(s, s * 0.62);
    ctx.fillStyle = "rgba(255,255,255,.5)";
    for (const [dx, dy, r] of [[-26, 6, 20], [0, -4, 27], [27, 7, 19]]) {
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}

function paintAurora(ctx, rand) {
  const bands = ["rgba(110,242,192,.34)", "rgba(120,190,255,.26)", "rgba(200,140,255,.2)"];
  bands.forEach((colour, band) => {
    ctx.beginPath();
    const base = 44 + band * 30;
    ctx.moveTo(-20, base + 30);
    for (let x = -20; x <= WORLD_W + 20; x += 40) {
      ctx.lineTo(x, base + Math.sin(x / 130 + band * 1.7) * 26 + rand() * 5);
    }
    for (let x = WORLD_W + 20; x >= -20; x -= 40) {
      ctx.lineTo(x, base + 52 + Math.sin(x / 130 + band * 1.7) * 26);
    }
    ctx.closePath();
    ctx.fillStyle = colour;
    ctx.fill();
  });
}

function paintFar(ctx, world, rand) {
  ctx.fillStyle = world.far;
  ctx.beginPath();
  ctx.moveTo(0, 330);
  const peaks = 7;
  for (let i = 0; i <= peaks; i++) {
    const x = (i / peaks) * WORLD_W;
    const y = 196 + rand() * 74;
    ctx.lineTo(x, y);
    if (i < peaks) ctx.lineTo(x + WORLD_W / peaks / 2, y + 34 + rand() * 26);
  }
  ctx.lineTo(WORLD_W, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.globalAlpha = 0.82;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function paintBand(ctx, world, rand) {
  const baseY = 344;
  const count = 9;
  for (let i = 0; i < count; i++) {
    const x = 24 + (i / (count - 1)) * (WORLD_W - 48) + (rand() - 0.5) * 26;
    const h = 44 + rand() * 52;
    if (world.band === "houses") {
      const w = 40 + rand() * 26;
      ctx.fillStyle = ["#f2e2c4", "#e8cfae", "#f7ecd8", "#dfc4a0"][i % 4];
      ctx.fillRect(x - w / 2, baseY - h, w, h);
      ctx.beginPath();
      ctx.moveTo(x - w / 2 - 5, baseY - h);
      ctx.lineTo(x + w / 2 + 5, baseY - h);
      ctx.lineTo(x, baseY - h - 22 - rand() * 12);
      ctx.closePath();
      ctx.fillStyle = ["#b5543d", "#8a4a3a", "#c96a4a"][i % 3];
      ctx.fill();
      ctx.fillStyle = "#ffe98a";
      ctx.fillRect(x - w / 4 - 4, baseY - h + 14, 8, 10);
      ctx.fillRect(x + w / 4 - 4, baseY - h + 14, 8, 10);
      ctx.fillStyle = "#6e452a";
      ctx.fillRect(x - 5, baseY - 20, 10, 20);
    } else if (world.band === "pines") {
      ctx.fillStyle = "#5a4030";
      ctx.fillRect(x - 3, baseY - 16, 6, 16);
      for (let tier = 0; tier < 3; tier++) {
        const w = 46 - tier * 11;
        const y = baseY - 12 - tier * (h / 3.4);
        ctx.beginPath();
        ctx.moveTo(x - w / 2, y);
        ctx.lineTo(x + w / 2, y);
        ctx.lineTo(x, y - h / 2.6);
        ctx.closePath();
        ctx.fillStyle = ["#2c5e46", "#357052", "#2c5e46"][tier];
        ctx.fill();
      }
    } else if (world.band === "bamboo") {
      for (let stalk = -1; stalk <= 1; stalk++) {
        const sx = x + stalk * 11;
        ctx.fillStyle = stalk === 0 ? "#4d9c5f" : "#3f8a52";
        ctx.fillRect(sx - 3.4, baseY - h - 26, 6.8, h + 26);
        ctx.fillStyle = "rgba(255,255,255,.35)";
        for (let seg = 1; seg < 5; seg++) {
          ctx.fillRect(sx - 3.4, baseY - seg * ((h + 26) / 5), 6.8, 2.4);
        }
        ctx.beginPath();
        ctx.ellipse(sx + 12, baseY - h - 18, 13, 4.6, -0.6, 0, Math.PI * 2);
        ctx.fillStyle = "#57b84f";
        ctx.fill();
      }
    } else if (world.band === "coral") {
      const colours = ["#ff8f6b", "#e75480", "#ffb35c", "#b8a9ff"];
      ctx.strokeStyle = colours[i % 4];
      ctx.lineCap = "round";
      for (let branch = -2; branch <= 2; branch++) {
        ctx.beginPath();
        ctx.moveTo(x, baseY + 6);
        ctx.quadraticCurveTo(x + branch * 8, baseY - h / 2, x + branch * 13, baseY - h);
        ctx.lineWidth = 6 - Math.abs(branch);
        ctx.stroke();
      }
    } else if (world.band === "crystals") {
      ctx.beginPath();
      ctx.moveTo(x, baseY - h - 18);
      ctx.lineTo(x + 15, baseY);
      ctx.lineTo(x - 15, baseY);
      ctx.closePath();
      ctx.fillStyle = ["#8f7fe8", "#6ba8ff", "#b8a9ff"][i % 3];
      ctx.globalAlpha = 0.88;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(x, baseY - h - 18);
      ctx.lineTo(x + 15, baseY);
      ctx.lineTo(x, baseY);
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,.35)";
      ctx.fill();
    } else if (world.band === "rocks" || world.band === "dunes") {
      ctx.beginPath();
      ctx.ellipse(x, baseY + 4, 52 + rand() * 26, h * 0.62, 0, Math.PI, 0);
      ctx.fillStyle = world.band === "rocks" ? "#5e7484" : "#eac078";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - 14, baseY - h * 0.34, 30, h * 0.3, -0.3, Math.PI, 0);
      ctx.fillStyle = "rgba(255,255,255,.22)";
      ctx.fill();
    } else {
      // Leafy trees for the garden and town worlds.
      ctx.fillStyle = "#6e452a";
      ctx.fillRect(x - 3.4, baseY - 26, 6.8, 26);
      const greens = world.id === "maple"
        ? ["#d96a30", "#e8903d", "#c94f30"]
        : world.id === "sakura"
          ? ["#f2a8c0", "#f7c0d2", "#eda0ba"]
          : ["#4d8a52", "#5da05e", "#42784a"];
      for (const [dx, dy, r] of [[-16, -34, 21], [15, -38, 23], [0, -56, 27]]) {
        ctx.beginPath();
        ctx.arc(x + dx, baseY + dy - h * 0.22, r, 0, Math.PI * 2);
        ctx.fillStyle = greens[(i + Math.abs(dx)) % 3];
        ctx.fill();
      }
    }
  }
}

function paintGround(ctx, world, rand) {
  ctx.fillStyle = gradient(ctx, 330, WORLD_H, world.ground[1], world.ground[0]);
  ctx.beginPath();
  ctx.moveTo(0, 348);
  for (let x = 0; x <= WORLD_W; x += 40) {
    ctx.lineTo(x, 342 + Math.sin(x / 150 + hashSeed(world.id) % 7) * 7);
  }
  ctx.lineTo(WORLD_W, WORLD_H);
  ctx.lineTo(0, WORLD_H);
  ctx.closePath();
  ctx.fill();
  const watery = ["harbor", "lighthouse", "reef", "sakura"].includes(world.id);
  for (let i = 0; i < 70; i++) {
    const x = rand() * WORLD_W;
    const y = 356 + rand() * 112;
    if (watery) {
      ctx.beginPath();
      ctx.ellipse(x, y, 9 + rand() * 17, 2.1, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.1 + rand() * 0.22})`;
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 1.6 + rand() * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.1 + rand() * 0.2})`;
      ctx.fill();
    }
  }
  // A winding path or shore line gives the eye a route through the scene.
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.bezierCurveTo(190, 404, 420, 466, WORLD_W, 420);
  ctx.strokeStyle = "rgba(255,248,220,.28)";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  ctx.stroke();
  // Foreground detail: grass tufts, pebbles, tiny flowers and bushes, so the
  // lower third is a place to search rather than an empty field.
  const tuftColours = ["rgba(255,255,255,.5)", world.accent, "rgba(20,40,30,.35)"];
  for (let i = 0; i < 64; i++) {
    const x = rand() * WORLD_W;
    const y = 364 + rand() * 104;
    const s = 0.6 + (y - 364) / 104;
    if (watery) {
      ctx.beginPath();
      ctx.ellipse(x, y, 13 * s, 2.6 * s, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,.2)";
      ctx.fill();
      continue;
    }
    ctx.strokeStyle = "rgba(24,64,40,.5)";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    for (const dx of [-4, 0, 4]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y);
      ctx.quadraticCurveTo(x + dx * 1.6, y - 7 * s, x + dx * 2.2, y - 11 * s);
      ctx.stroke();
    }
    if (i % 4 === 0) {
      ctx.beginPath(); ctx.arc(x, y - 12 * s, 3.1 * s, 0, Math.PI * 2);
      ctx.fillStyle = tuftColours[i % 3];
      ctx.fill();
      ctx.beginPath(); ctx.arc(x, y - 12 * s, 1.3 * s, 0, Math.PI * 2);
      ctx.fillStyle = "#fff8ea";
      ctx.fill();
    }
  }
  for (let i = 0; i < 7; i++) {
    const x = 30 + rand() * (WORLD_W - 60);
    const y = 372 + rand() * 84;
    const r = 13 + rand() * 17;
    ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0);
    ctx.fillStyle = watery ? "rgba(255,255,255,.14)" : "rgba(24,64,40,.3)";
    ctx.fill();
    ctx.beginPath(); ctx.arc(x - r * 0.4, y - r * 0.42, r * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,.16)";
    ctx.fill();
  }
}

function paintWeather(ctx, world, rand, tick) {
  const kind = world.weather;
  if (kind === "none" || kind === "stars") return;
  const count = kind === "rain" ? 90 : 56;
  for (let i = 0; i < count; i++) {
    const speed = kind === "rain" ? 0.55 : 0.07;
    const x = (rand() * WORLD_W + tick * speed * (0.4 + rand())) % WORLD_W;
    const y = (rand() * WORLD_H + tick * speed * 1.7) % WORLD_H;
    if (kind === "rain") {
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 13);
      ctx.strokeStyle = "rgba(210,240,255,.55)";
      ctx.lineWidth = 1.7; ctx.stroke();
    } else if (kind === "bubbles") {
      ctx.beginPath(); ctx.arc(x, WORLD_H - y, 2 + rand() * 3.6, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(220,248,255,.7)";
      ctx.lineWidth = 1.5; ctx.stroke();
    } else {
      const colours = {
        snow: "rgba(255,255,255,.9)", petals: "rgba(247,168,192,.9)",
        leaves: "rgba(232,144,61,.9)", embers: "rgba(255,179,92,.95)",
      };
      ctx.beginPath();
      ctx.ellipse(x, y, 3.4, 2.2, rand() * 3, 0, Math.PI * 2);
      ctx.fillStyle = colours[kind] || "rgba(255,255,255,.85)";
      ctx.fill();
    }
  }
}

function paintPropVariant(ctx, prop, changed) {
  if (!changed) {
    drawProp(ctx, prop.kind, prop.x, prop.y, prop.size, prop.colour, prop.flipSeed);
    return;
  }
  switch (prop.change) {
    case "vanish":
      return;
    case "recolour":
      drawProp(ctx, prop.kind, prop.x, prop.y, prop.size,
        RECOLOUR[prop.colour] || "#e75480", prop.flipSeed);
      return;
    case "shrink":
      drawProp(ctx, prop.kind, prop.x, prop.y + prop.size * 0.16,
        prop.size * 0.52, prop.colour, prop.flipSeed);
      return;
    case "grow":
      drawProp(ctx, prop.kind, prop.x, prop.y - prop.size * 0.1,
        prop.size * 1.5, prop.colour, prop.flipSeed);
      return;
    case "flip":
      drawProp(ctx, prop.kind, prop.x, prop.y, prop.size,
        prop.colour, -prop.flipSeed);
      return;
    case "stripe": {
      drawProp(ctx, prop.kind, prop.x, prop.y, prop.size, prop.colour, prop.flipSeed);
      ctx.save();
      ctx.translate(prop.x, prop.y);
      ctx.rotate(-0.5);
      const s = prop.size;
      ctx.fillStyle = "#ffd35c";
      ctx.fillRect(-s * 0.46, -s * 0.07, s * 0.92, s * 0.13);
      ctx.fillStyle = "#26313d";
      ctx.fillRect(-s * 0.46, s * 0.06, s * 0.92, s * 0.045);
      ctx.restore();
      return;
    }
    default:
      drawProp(ctx, prop.kind, prop.x, prop.y, prop.size, prop.colour, prop.flipSeed);
  }
}

// A seeded detail layer so every scene rewards studying: distant specks in
// the sky band, texture strokes on the ground, and a scatter of tiny accent
// glints. Painted from the same seed on both panels, so it never differs.
function paintDetailLayer(ctx, world, rand) {
  ctx.save();
  for (let i = 0; i < 110; i++) {
    const x = rand() * WORLD_W;
    const y = rand() * WORLD_H * 0.62;
    const r = 0.8 + rand() * 2.2;
    ctx.globalAlpha = 0.10 + rand() * 0.30;
    ctx.fillStyle = rand() > 0.5 ? "#ffffff" : world.accent;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.lineCap = "round";
  for (let i = 0; i < 130; i++) {
    const x = rand() * WORLD_W;
    const y = WORLD_H * 0.66 + rand() * WORLD_H * 0.32;
    const h = 5 + rand() * 11;
    const lean = (rand() - 0.5) * 7;
    ctx.globalAlpha = 0.14 + rand() * 0.30;
    ctx.strokeStyle = rand() > 0.45 ? world.accent : "#10233a";
    ctx.lineWidth = 1.4 + rand() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h);
    ctx.stroke();
  }
  for (let i = 0; i < 26; i++) {
    const x = rand() * WORLD_W;
    const y = WORLD_H * 0.55 + rand() * WORLD_H * 0.42;
    ctx.globalAlpha = 0.35 + rand() * 0.45;
    ctx.fillStyle = world.accent;
    ctx.beginPath(); ctx.arc(x, y, 1.6 + rand() * 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// Diagonal light shafts for the deep and dusk worlds: god-rays through
// reef water, aurora glow spilling down, harbor light over the bay. Same
// seed on both panels, so the light itself is never a difference.
function paintLightShafts(ctx, world, rand) {
  const deep = ["reef", "aurora", "observatory", "harbor", "lighthouse",
    "bamboo", "rainforest"];
  if (!deep.includes(world.id)) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 6; i++) {
    const x = 40 + rand() * (WORLD_W - 80);
    const w = 26 + rand() * 58;
    const lean = 90 + rand() * 70;
    const beam = ctx.createLinearGradient(x, 0, x + lean, WORLD_H * 0.78);
    const tint = world.id === "aurora" ? "110,242,192" : "255,236,170";
    beam.addColorStop(0, `rgba(${tint},${0.13 + rand() * 0.1})`);
    beam.addColorStop(1, `rgba(${tint},0)`);
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, -10);
    ctx.lineTo(x + w / 2, -10);
    ctx.lineTo(x + lean + w * 0.9, WORLD_H * 0.78);
    ctx.lineTo(x + lean - w * 0.9, WORLD_H * 0.78);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// Distant life in the upper picture: a loose school of fish silhouettes in
// the water worlds, far birds everywhere else. Small, soft and identical in
// both panels — depth for the eye, never a hidden change.
function paintDistantLife(ctx, world, rand) {
  const watery = ["reef", "harbor", "lighthouse", "sakura"].includes(world.id);
  ctx.save();
  for (let i = 0; i < 14; i++) {
    const x = 30 + rand() * (WORLD_W - 60);
    const y = 46 + rand() * 190;
    const s = 5 + rand() * 8;
    ctx.globalAlpha = 0.16 + rand() * 0.2;
    if (watery) {
      ctx.fillStyle = world.id === "reef" ? "#bfeaff" : "#10344d";
      ctx.beginPath();
      ctx.ellipse(x, y, s, s * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - s, y);
      ctx.lineTo(x - s * 1.7, y - s * 0.55);
      ctx.lineTo(x - s * 1.7, y + s * 0.55);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.strokeStyle = "#1d2c3d";
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - s, y);
      ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.7, x, y);
      ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.7, x + s, y);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// A soft foreground frame along the bottom corners — kelp and rock in the
// reef, dark grass and stone elsewhere — so each panel reads as a place
// with depth instead of a flat backdrop. Kept to the edges, under the
// props, and identical in both panels.
function paintForegroundFrame(ctx, world, rand) {
  const tones = {
    reef: "rgba(6,58,74,.55)", aurora: "rgba(38,64,88,.5)",
    observatory: "rgba(16,22,48,.55)", harbor: "rgba(10,42,64,.5)",
    lighthouse: "rgba(12,44,66,.5)",
  };
  ctx.save();
  ctx.fillStyle = tones[world.id] || "rgba(22,52,34,.42)";
  for (const side of [0, 1]) {
    for (let i = 0; i < 9; i++) {
      const inset = rand() * 86;
      const x = side ? WORLD_W - inset : inset;
      const h = 34 + rand() * 74;
      const sway = (rand() - 0.5) * 30 + (side ? -12 : 12);
      ctx.beginPath();
      ctx.moveTo(x - 5, WORLD_H + 4);
      ctx.quadraticCurveTo(x - 3, WORLD_H - h * 0.6, x + sway, WORLD_H - h);
      ctx.quadraticCurveTo(x + 4, WORLD_H - h * 0.55, x + 6, WORLD_H + 4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(side ? WORLD_W - 26 : 26, WORLD_H + 6, 88, 34, 0, Math.PI, 0);
    ctx.fill();
  }
  ctx.restore();
}

// Paint one panel. `changedIds` is null for the original, or the set of prop
// ids that differ in the changed panel.
export function paintScene(ctx, world, seed, props, changedIds, tick = 0) {
  const rand = rng(seed ^ hashSeed(world.id) ^ 0x51ab);
  paintSky(ctx, world, rand);
  paintLightShafts(ctx, world, rng(seed ^ hashSeed(world.id) ^ 0x1a17));
  paintDistantLife(ctx, world, rng(seed ^ hashSeed(world.id) ^ 0xb12d));
  paintFar(ctx, world, rand);
  paintBand(ctx, world, rand);
  paintGround(ctx, world, rand);
  paintDetailLayer(ctx, world, rng(seed ^ hashSeed(world.id) ^ 0xd37a));
  paintForegroundFrame(ctx, world, rng(seed ^ hashSeed(world.id) ^ 0xf04e));
  const ordered = [...props].sort((a, b) => a.y - b.y);
  for (const prop of ordered) {
    // A soft contact shadow grounds every prop in the picture.
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(prop.x, prop.y + prop.size * 0.44,
      prop.size * 0.42, prop.size * 0.13, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(8,24,38,.22)";
    ctx.fill();
    ctx.restore();
    paintPropVariant(ctx, prop, changedIds ? changedIds.has(prop.id) : false);
  }
  paintWeather(ctx, world, rng(seed ^ 0x77), tick);
  const vignette = ctx.createRadialGradient(
    WORLD_W / 2, WORLD_H / 2, WORLD_H * 0.42,
    WORLD_W / 2, WORLD_H / 2, WORLD_H * 0.86);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(10,16,28,.26)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);
}

// The satisfying ring stamped on a found difference, on both panels: a
// tight green ring hugging the prop, a fine gold inner line, and a check
// badge — clear at a glance without swallowing its neighbours.
export function paintFoundRing(ctx, prop, pulse = 0) {
  const r = prop.size * 0.5 + 4 + pulse * 2.4;
  ctx.save();
  ctx.beginPath(); ctx.arc(prop.x, prop.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(62,224,111,.97)";
  ctx.lineWidth = 4.4;
  ctx.shadowColor = "rgba(30,160,80,.85)";
  ctx.shadowBlur = 9;
  ctx.stroke();
  ctx.beginPath(); ctx.arc(prop.x, prop.y, r - 4.6, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,211,92,.75)";
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.beginPath(); ctx.arc(prop.x, prop.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(240,255,244,.9)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const bx = prop.x + r * 0.72;
  const by = prop.y - r * 0.72;
  ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2);
  ctx.fillStyle = "#57d977";
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 5, by);
  ctx.lineTo(bx - 1.4, by + 4);
  ctx.lineTo(bx + 5.6, by - 4.4);
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2.8;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.restore();
}

// The hint ring is gold on a dark under-stroke: it has to read instantly
// over deep reef water and pale snow alike, where a blue ring vanished.
export function paintHintRing(ctx, prop, tick) {
  const r = prop.size * 0.72 + 9 + Math.sin(tick / 130) * 5;
  ctx.save();
  ctx.setLineDash([11, 8]);
  ctx.lineDashOffset = -tick / 24;
  ctx.beginPath(); ctx.arc(prop.x, prop.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(40,26,4,.85)";
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath(); ctx.arc(prop.x, prop.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,211,92,.98)";
  ctx.lineWidth = 4;
  ctx.shadowColor = "rgba(255,180,60,.8)";
  ctx.shadowBlur = 8;
  ctx.stroke();
  ctx.restore();
}

export function paintCrosshair(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,.95)";
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#ff8f6b";
  for (const [dx, dy] of [[0, -25], [0, 25], [-25, 0], [25, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = "#ff8f6b"; ctx.fill();
  ctx.restore();
}

export function paintWrongMark(ctx, x, y, age) {
  const alpha = Math.max(0, 1 - age / 650);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#ff5c5c";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  const s = 13 + age / 60;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.restore();
}
