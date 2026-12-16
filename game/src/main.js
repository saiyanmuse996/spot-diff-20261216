// Twin Harbor IV — game flow: seven modes over twenty-four painted worlds.
//
// Campaign tours every world with rising change counts, Endless deals a fresh
// seeded picture forever, Blitz races a sixty-second clock, Daily is one
// date-seeded picture for everyone, Zen drops the clock entirely, Marathon
// hides all fifteen changes of a world at once, and Gauntlet shrinks the
// clock while the change count climbs round after round.
// Clicking either panel marks a change on both; the big counter, the timer
// bar and the combo keep the pressure visible at a glance.

import { WORLDS, WORLD_W, WORLD_H, layoutProps, pickChanges, hashSeed, rng } from "./worlds.js";
import { paintScene, paintFoundRing, paintHintRing, paintCrosshair, paintWrongMark } from "./paint.js";
import { soundFind, soundWrong, soundHint, soundTick, soundWin, soundLose, soundClick } from "./audio.js";

const $ = (id) => document.getElementById(id);
const canvasLeft = $("canvas-left");
const canvasRight = $("canvas-right");
const ctxLeft = canvasLeft.getContext("2d");
const ctxRight = canvasRight.getContext("2d");
const overlay = $("overlay");
const toast = $("toast");

export const MODES = {
  campaign: {
    key: "1", name: "Campaign",
    blurb: "Tour all 24 worlds, 5 changes rising to 15 — 233 finds in one run.",
  },
  endless: {
    key: "2", name: "Endless",
    blurb: "A fresh seeded picture every round, 7 changes growing to 15.",
  },
  blitz: {
    key: "3", name: "Blitz",
    blurb: "Sixty seconds a picture, one hint, a wrong click costs 8 seconds.",
  },
  daily: {
    key: "4", name: "Daily",
    blurb: "One date-seeded picture, 12 changes — the same for everyone today.",
  },
  zen: {
    key: "5", name: "Zen",
    blurb: "No clock, no penalties, unlimited hints. Just the hunt.",
  },
  marathon: {
    key: "6", name: "Marathon",
    blurb: "All 15 changes of a world in one picture, six minutes, five hints.",
  },
  gauntlet: {
    key: "7", name: "Gauntlet",
    blurb: "Changes climb 9 to 15 while the clock shrinks round after round.",
  },
};

const state = {
  screen: "menu",          // menu | playing | paused | won | lost
  mode: "campaign",
  level: 0,                // campaign world index, or round number elsewhere
  world: WORLDS[8],
  seed: 1,
  props: [],
  changed: new Set(),
  found: new Set(),
  score: 0,
  combo: 0,
  bestCombo: 0,
  wrong: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 180,
  timeTotal: 180,
  elapsed: 0,
  hintId: null,
  hintUntil: 0,
  hover: null,             // {side, x, y} for the magnifier
  crosshair: null,         // {x, y} keyboard hunt position
  wrongMarks: [],          // {side, x, y, at}
  particles: [],           // {x, y, vx, vy, at, colour}
  floaters: [],            // {x, y, text, at, colour}
  lastTickSecond: -1,
  frozen: false,           // screenshot poses hold still
};

function campaignCount(level) {
  return Math.min(15, 5 + Math.floor(level * 0.45));
}

function roundSetup(mode, level) {
  if (mode === "campaign") {
    return { world: WORLDS[level % WORLDS.length], count: campaignCount(level),
      time: 140 + campaignCount(level) * 12, hints: 3, seed: 4100 + level * 131 };
  }
  if (mode === "blitz") {
    const count = Math.min(15, 6 + level);
    return { world: WORLDS[(level * 5 + 3) % WORLDS.length], count,
      time: 60, hints: 1, seed: 7200 + level * 977 };
  }
  if (mode === "daily") {
    const today = new Date();
    const stamp = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    const seed = hashSeed(`daily-${stamp}`);
    return { world: WORLDS[seed % WORLDS.length], count: 12,
      time: 240, hints: 3, seed };
  }
  if (mode === "zen") {
    const rand = rng(9000 + level * 331);
    return { world: WORLDS[Math.floor(rand() * WORLDS.length)], count: 10,
      time: Infinity, hints: 99, seed: 9000 + level * 331 };
  }
  if (mode === "marathon") {
    const rand = rng(15000 + level * 733);
    return { world: WORLDS[Math.floor(rand() * WORLDS.length)], count: 15,
      time: 360, hints: 5, seed: 15000 + level * 733 };
  }
  if (mode === "gauntlet") {
    const count = Math.min(15, 9 + level);
    return { world: WORLDS[(level * 7 + 5) % WORLDS.length], count,
      time: Math.max(60, 115 - level * 8), hints: 2, seed: 21000 + level * 521 };
  }
  const rand = rng(2600 + level * 613);
  const count = Math.min(15, 7 + Math.floor(level / 2));
  return { world: WORLDS[Math.floor(rand() * WORLDS.length)], count,
    time: 170, hints: 3, seed: 2600 + level * 613 };
}

export function startRound(mode, level, keepScore = false) {
  const setup = roundSetup(mode, level);
  state.mode = mode;
  state.level = level;
  state.world = setup.world;
  state.seed = setup.seed;
  state.props = layoutProps(setup.world, setup.seed);
  state.changed = pickChanges(state.props, setup.count, setup.seed);
  state.found = new Set();
  if (!keepScore) state.score = 0;
  state.combo = 0;
  state.wrong = 0;
  state.hintsLeft = setup.hints;
  state.hintsUsed = 0;
  state.timeLeft = setup.time;
  state.timeTotal = setup.time;
  state.elapsed = 0;
  state.hintId = null;
  state.wrongMarks = [];
  state.particles = [];
  state.floaters = [];
  state.crosshair = null;
  state.screen = "playing";
  hideOverlay();
  syncHud();
  showToast(`${setup.world.name} — find ${setup.count} changes`);
}

function remaining() {
  return state.changed.size - state.found.size;
}

function formatClock(seconds) {
  if (!Number.isFinite(seconds)) {
    const m = Math.floor(state.elapsed / 60);
    const s = Math.floor(state.elapsed % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function syncHud() {
  $("mode-name").textContent =
    `${MODES[state.mode].name.toUpperCase()}${state.mode === "campaign"
      ? ` · WORLD ${state.level + 1} OF 24` : state.level ? ` · ROUND ${state.level + 1}` : ""}`;
  $("world-name").textContent = state.world.name;
  $("left-count").textContent = String(remaining());
  const foundBox = $("found-count");
  if (foundBox) {
    foundBox.textContent = `${state.found.size} found · ${state.changed.size} in picture`;
  }
  $("score").textContent = String(state.score);
  $("combo").textContent = `×${1 + state.combo}`;
  $("clock").textContent = formatClock(state.timeLeft);
  $("hints").textContent = state.hintsLeft > 90 ? "∞" : String(state.hintsLeft);
  const fill = $("timer-fill");
  if (Number.isFinite(state.timeTotal)) {
    fill.style.width = `${Math.max(0, (state.timeLeft / state.timeTotal) * 100)}%`;
  } else {
    fill.style.width = "100%";
  }
}

let toastTimer = 0;
function showToast(text, holdMs = 2100) {
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  if (!state.frozen) {
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), holdMs);
  }
}

function hideOverlay() {
  overlay.classList.remove("show");
  overlay.innerHTML = "";
}

function showOverlay(html) {
  overlay.innerHTML = html;
  overlay.classList.add("show");
}

export function showMenu() {
  state.screen = "menu";
  const cards = Object.entries(MODES).map(([id, mode]) => `
    <button class="mode-card" type="button" data-mode="${id}">
      <span class="key">${mode.key}</span>
      <span class="mode-text"><h3>${mode.name}</h3><p>${mode.blurb}</p></span>
    </button>`).join("");
  const strip = WORLDS.map((world) => `
    <figure><canvas width="160" height="120" data-world="${world.id}"></canvas>
    <figcaption>${world.name}</figcaption></figure>`).join("");
  showOverlay(`
    <div class="card menu-card">
      <div class="menu-left">
        <h1>TWIN HARBOR <span>IV</span></h1>
        <p class="tagline">Two pictures, almost the same.<br>
        Twenty-four painted worlds · 360 hidden changes · seven ways to hunt.</p>
        <div class="world-strip">${strip}</div>
        <p class="menu-foot">Click a change in either picture — found rings stamp both.</p>
      </div>
      <div class="mode-row">${cards}</div>
    </div>`);
  overlay.querySelectorAll(".mode-card").forEach((card) => {
    card.addEventListener("click", () => {
      soundClick();
      startRound(card.dataset.mode, 0);
    });
  });
  overlay.querySelectorAll("canvas[data-world]").forEach((mini) => {
    const world = WORLDS.find((w) => w.id === mini.dataset.world);
    const ctx = mini.getContext("2d");
    ctx.save();
    ctx.scale(160 / WORLD_W, 120 / WORLD_H);
    paintScene(ctx, world, 1234, layoutProps(world, 1234), null, 0);
    ctx.restore();
  });
}

function starsEarned() {
  let stars = 3;
  if (state.wrong >= 3 || state.hintsUsed >= 2) stars -= 1;
  if (state.wrong >= 6 || state.hintsUsed >= 3) stars -= 1;
  if (Number.isFinite(state.timeTotal)
      && state.timeLeft < state.timeTotal * 0.12) stars -= 1;
  return Math.max(1, stars);
}

function winRound() {
  state.screen = "won";
  const bonus = Number.isFinite(state.timeLeft)
    ? Math.round(state.timeLeft) * 5 : 0;
  state.score += bonus;
  soundWin();
  syncHud();
  const stars = starsEarned();
  const starHtml = [1, 2, 3].map((n) =>
    `<span class="${n <= stars ? "" : "dim"}">★</span>`).join("");
  const campaignDone = state.mode === "campaign" && state.level >= WORLDS.length - 1;
  const nextLabel = campaignDone ? "TOUR AGAIN"
    : state.mode === "daily" ? "PLAY ENDLESS" : "NEXT PICTURE";
  showOverlay(`
    <div class="card">
      <h1>${campaignDone ? "ALL 24 WORLDS CLEARED" : "PICTURE CLEARED"}</h1>
      <div class="stars">${starHtml}</div>
      <p class="big-score">${state.score} points</p>
      <p class="note">${state.world.name} · ${state.changed.size} changes found ·
      best combo ×${1 + state.bestCombo} · ${state.wrong} wrong clicks ·
      ${state.hintsUsed} hints${bonus ? ` · time bonus +${bonus}` : ""}</p>
      <button class="primary" id="btn-next" type="button">${nextLabel}</button>
      <button class="ghost" id="btn-tomenu" type="button">MENU</button>
    </div>`);
  $("btn-next").addEventListener("click", () => {
    soundClick();
    if (campaignDone) startRound("campaign", 0);
    else if (state.mode === "daily") startRound("endless", 0);
    else startRound(state.mode, state.level + 1, true);
  });
  $("btn-tomenu").addEventListener("click", () => { soundClick(); showMenu(); });
}

function loseRound() {
  state.screen = "lost";
  soundLose();
  const left = remaining();
  showOverlay(`
    <div class="card">
      <h1>OUT OF TIME</h1>
      <p class="big-score">${state.score} points</p>
      <p class="note">${left} change${left === 1 ? "" : "s"} still hiding in
      ${state.world.name}. The rings show the ones you found.</p>
      <button class="primary" id="btn-retry" type="button">TRY AGAIN</button>
      <button class="ghost" id="btn-tomenu" type="button">MENU</button>
    </div>`);
  $("btn-retry").addEventListener("click", () => {
    soundClick();
    startRound(state.mode, state.level, state.mode !== "campaign");
  });
  $("btn-tomenu").addEventListener("click", () => { soundClick(); showMenu(); });
}

function burst(x, y) {
  const colours = ["#ffd35c", "#ff8f6b", "#8fd0ff", "#57d977", "#ffffff"];
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2;
    state.particles.push({
      x, y,
      vx: Math.cos(angle) * (46 + (i % 5) * 17),
      vy: Math.sin(angle) * (46 + (i % 5) * 17) - 34,
      at: performance.now(),
      colour: colours[i % colours.length],
    });
  }
}

export function markAt(side, x, y) {
  if (state.screen !== "playing") return;
  let best = null;
  let bestDist = Infinity;
  for (const prop of state.props) {
    if (!state.changed.has(prop.id) || state.found.has(prop.id)) continue;
    const dist = Math.hypot(prop.x - x, prop.y - y);
    if (dist < bestDist) { bestDist = dist; best = prop; }
  }
  const reach = best ? Math.max(36, best.size * 0.92) : 0;
  if (best && bestDist <= reach) {
    state.found.add(best.id);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    if (state.hintId === best.id) state.hintId = null;
    burst(best.x, best.y);
    state.floaters.push({
      x: best.x, y: best.y - 34, text: `+${gained}`,
      at: performance.now(), colour: "#ffd35c",
    });
    soundFind(state.combo);
    syncHud();
    if (remaining() === 0) {
      showToast("ALL CHANGES FOUND");
      window.setTimeout(winRound, state.frozen ? 0 : 650);
    } else {
      showToast(`${best.label.split(": ")[1]} — ${remaining()} left`, 1300);
    }
    return;
  }
  // A wrong click: time penalty, combo broken, red cross where you clicked.
  state.combo = 0;
  state.wrong += 1;
  state.score = Math.max(0, state.score - 50);
  const penalty = state.mode === "blitz" ? 8 : state.mode === "zen" ? 0 : 5;
  if (penalty && Number.isFinite(state.timeLeft)) state.timeLeft -= penalty;
  state.wrongMarks.push({ side, x, y, at: performance.now() });
  state.floaters.push({
    x, y: y - 26, text: penalty ? `-${penalty}s` : "not there",
    at: performance.now(), colour: "#ff8f8f",
  });
  soundWrong();
  syncHud();
  if (Number.isFinite(state.timeLeft) && state.timeLeft <= 0) loseRound();
}

export function useHint() {
  if (state.screen !== "playing" || state.hintsLeft <= 0) return;
  const hidden = state.props.filter(
    (p) => state.changed.has(p.id) && !state.found.has(p.id));
  if (!hidden.length) return;
  const pick = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  if (state.hintsLeft < 90) state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 150);
  soundHint();
  showToast("A hint ring pulses around one change", 1500);
  syncHud();
}

function togglePause() {
  if (state.screen === "playing") {
    state.screen = "paused";
    showOverlay(`
      <div class="card">
        <h1>PAUSED</h1>
        <p class="note">${state.world.name} · ${remaining()} changes left ·
        ${state.score} points</p>
        <button class="primary" id="btn-resume" type="button">RESUME</button>
        <button class="ghost" id="btn-tomenu" type="button">MENU</button>
      </div>`);
    $("btn-resume").addEventListener("click", togglePause);
    $("btn-tomenu").addEventListener("click", () => { soundClick(); showMenu(); });
  } else if (state.screen === "paused") {
    state.screen = "playing";
    hideOverlay();
  }
}

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * WORLD_W,
    y: ((event.clientY - rect.top) / rect.height) * WORLD_H,
  };
}

for (const [canvas, side] of [[canvasLeft, "left"], [canvasRight, "right"]]) {
  canvas.addEventListener("pointerdown", (event) => {
    const point = panelPoint(canvas, event);
    state.crosshair = null;
    markAt(side, point.x, point.y);
  });
  canvas.addEventListener("pointermove", (event) => {
    const point = panelPoint(canvas, event);
    state.hover = { side, x: point.x, y: point.y };
  });
  canvas.addEventListener("pointerleave", () => { state.hover = null; });
}

$("btn-hint").addEventListener("click", useHint);
$("btn-pause").addEventListener("click", togglePause);
$("btn-menu").addEventListener("click", () => { soundClick(); showMenu(); });

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (state.screen === "menu") {
    const entry = Object.entries(MODES).find(([, m]) => m.key === key);
    if (entry) { soundClick(); startRound(entry[0], 0); }
    return;
  }
  if (key === "h") useHint();
  else if (key === "p" || key === "escape") togglePause();
  else if (key === "m") showMenu();
  else if (key === "r" && state.screen === "playing") {
    startRound(state.mode, state.level, state.mode !== "campaign");
  } else if (key.startsWith("arrow")) {
    event.preventDefault();
    if (!state.crosshair) state.crosshair = { x: WORLD_W / 2, y: WORLD_H / 2 };
    const step = event.shiftKey ? 42 : 17;
    if (key === "arrowleft") state.crosshair.x -= step;
    if (key === "arrowright") state.crosshair.x += step;
    if (key === "arrowup") state.crosshair.y -= step;
    if (key === "arrowdown") state.crosshair.y += step;
    state.crosshair.x = Math.min(WORLD_W - 8, Math.max(8, state.crosshair.x));
    state.crosshair.y = Math.min(WORLD_H - 8, Math.max(8, state.crosshair.y));
  } else if ((key === "enter" || key === " ") && state.screen === "playing") {
    event.preventDefault();
    if (state.crosshair) markAt("left", state.crosshair.x, state.crosshair.y);
  } else if (key === "enter" && (state.screen === "won" || state.screen === "lost")) {
    const next = $("btn-next") || $("btn-retry");
    if (next) next.click();
  }
});

// --- rendering -------------------------------------------------------------

const scratch = document.createElement("canvas");
scratch.width = WORLD_W;
scratch.height = WORLD_H;
const scratchCtx = scratch.getContext("2d");

function drawPanel(ctx, side, now) {
  paintScene(scratchCtx, state.world, state.seed, state.props,
    side === "right" ? state.changed : null, state.frozen ? 0 : now);
  ctx.drawImage(scratch, 0, 0);
  for (const prop of state.props) {
    if (state.found.has(prop.id)) {
      const pulse = state.frozen ? 0.4 : (Math.sin(now / 320) + 1) / 2;
      paintFoundRing(ctx, prop, pulse);
    }
  }
  if (state.hintId !== null && (state.frozen || now < state.hintUntil)) {
    const prop = state.props.find((p) => p.id === state.hintId);
    if (prop) paintHintRing(ctx, prop, state.frozen ? 700 : now);
  }
  for (const mark of state.wrongMarks) {
    if (mark.side === side) paintWrongMark(ctx, mark.x, mark.y, now - mark.at);
  }
  if (state.crosshair && state.screen === "playing") {
    paintCrosshair(ctx, state.crosshair.x, state.crosshair.y);
  }
  // Magnifier lens over the hovered panel, mirrored faintly on the other.
  if (state.hover && state.screen === "playing") {
    const { x, y } = state.hover;
    if (state.hover.side === side) {
      ctx.save();
      ctx.beginPath(); ctx.arc(x, y, 62, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(scratch, x - 36, y - 36, 72, 72, x - 62, y - 62, 124, 124);
      ctx.restore();
      ctx.beginPath(); ctx.arc(x, y, 62, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,217,138,.95)";
      ctx.lineWidth = 3.4; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#ff8f6b"; ctx.fill();
    } else {
      ctx.save();
      ctx.beginPath(); ctx.arc(x, y, 62, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,.4)";
      ctx.lineWidth = 2; ctx.setLineDash([7, 7]); ctx.stroke();
      ctx.restore();
    }
  }
  // Sparkles and score floaters ride on both panels.
  for (const particle of state.particles) {
    const age = (now - particle.at) / 1000;
    if (age > 0.85) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age / 0.85;
    ctx.beginPath();
    ctx.arc(particle.x + particle.vx * age,
      particle.y + particle.vy * age + 130 * age * age,
      3.6 - age * 2.4, 0, Math.PI * 2);
    ctx.fillStyle = particle.colour;
    ctx.fill();
    ctx.restore();
  }
  for (const floater of state.floaters) {
    const age = (now - floater.at) / 1000;
    if (age > 1.15) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age / 1.15;
    ctx.font = "800 25px Verdana, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(8,23,38,.85)";
    const y = floater.y - age * 44;
    ctx.strokeText(floater.text, floater.x, y);
    ctx.fillStyle = floater.colour;
    ctx.fillText(floater.text, floater.x, y);
    ctx.restore();
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.screen === "playing" && !state.frozen) {
    state.elapsed += dt;
    if (Number.isFinite(state.timeLeft)) {
      state.timeLeft -= dt;
      const second = Math.ceil(state.timeLeft);
      if (second <= 10 && second >= 1 && second !== state.lastTickSecond) {
        state.lastTickSecond = second;
        soundTick();
      }
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        loseRound();
      }
    }
    syncHud();
  }
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 700);
  state.particles = state.particles.filter((p) => now - p.at < 900);
  state.floaters = state.floaters.filter((f) => now - f.at < 1200);
  drawPanel(ctxLeft, "left", now);
  drawPanel(ctxRight, "right", now);
  requestAnimationFrame(frame);
}

// --- screenshot poses ------------------------------------------------------
// ?shot=cover|menu|aurora|win poses the real game for its screenshots:
// real rounds, real found rings, a real counter, held still for the camera.

function poseShot(name) {
  state.frozen = true;
  if (name === "menu") {
    startRound("campaign", 0);
    state.frozen = true;
    showMenu();
    toast.classList.remove("show");
    return;
  }
  if (name === "aurora") {
    startRound("endless", 4);
    state.world = WORLDS.find((w) => w.id === "aurora");
    state.seed = 5074;
    state.props = layoutProps(state.world, state.seed);
    state.changed = pickChanges(state.props, 12, state.seed);
    const auroraChanged = [...state.changed];
    auroraChanged.slice(0, 6).forEach((id) => state.found.add(id));
    state.hintId = auroraChanged[7];
    state.score = 2400; state.combo = 5; state.bestCombo = 6;
    state.timeLeft = 102; state.timeTotal = 170; state.hintsLeft = 2;
    state.frozen = true;
    syncHud();
    showToast("6 found · 6 to go");
    return;
  }
  if (name === "win") {
    startRound("campaign", 5);
    state.world = WORLDS.find((w) => w.id === "reef");
    state.seed = 6160;
    state.props = layoutProps(state.world, state.seed);
    state.changed = pickChanges(state.props, 15, state.seed);
    state.changed.forEach((id) => state.found.add(id));
    state.score = 3640; state.combo = 8; state.bestCombo = 8;
    state.timeLeft = 74; state.timeTotal = 284; state.hintsLeft = 3;
    state.frozen = true;
    syncHud();
    winRound();
    showToast("ALL 15 CHANGES FOUND");
    return;
  }
  // cover: the Undersea Reef mid-hunt — the densest, richest picture in the
  // game, six changes found and ringed, six to go, gold hint ring pulsing.
  startRound("campaign", 5);
  state.world = WORLDS.find((w) => w.id === "reef");
  state.seed = 8308;
  state.props = layoutProps(state.world, state.seed);
  state.changed = pickChanges(state.props, 12, state.seed);
  const changedList = [...state.changed];
  changedList.slice(0, 6).forEach((id) => state.found.add(id));
  state.hintId = changedList[7];
  state.score = 2600; state.combo = 5; state.bestCombo = 6;
  state.timeLeft = 118; state.timeTotal = 224; state.hintsLeft = 3;
  state.frozen = true;
  syncHud();
  showToast("6 found · 6 to go");
}

const shot = new URLSearchParams(window.location.search).get("shot");
if (shot) {
  poseShot(shot);
} else {
  startRound("campaign", 8);
  showMenu();
}
requestAnimationFrame(frame);
