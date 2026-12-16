// The twenty-four painted worlds of Twin Harbor III.
//
// Every world is a recipe, not a picture: a sky, a far silhouette, a middle
// band of buildings or trees, a ground, and fifteen named props. Each prop is
// one hidden change waiting to happen, so the twenty-four recipes below hold
// 24 x 15 = 360 differences between them. A round picks a seeded subset of a
// world's fifteen props and changes exactly those in the right-hand panel.
//
// Prop kinds name a painter in props.js. The zone of a kind (sky, middle or
// ground) decides where in the picture it is placed, so a gull never ends up
// buried in the grass and a crab never floats in the clouds.

export const WORLD_W = 640;
export const WORLD_H = 480;

// sky: [top, horizon]   far: silhouette colour   ground: [near, far]
// band: what fills the middle distance   body: sun, moon or none
// weather: drifting particles drawn over the scene
export const WORLDS = [
  {
    id: "harbor", name: "Harbor at Dusk", sky: ["#2b4a7a", "#f2a65a"],
    far: "#3d5a80", ground: ["#1d4e6b", "#2e7ea6"], band: "houses",
    body: "sun", weather: "none", accent: "#ffd98a",
    props: ["gull", "sailboat", "lantern", "flag", "cloud", "anchor",
      "barrel", "lighthouse", "boat", "crab", "shell", "kite",
      "fish", "starfish", "umbrella"],
  },
  {
    id: "alpine", name: "Alpine Village", sky: ["#7fb2dd", "#dceefb"],
    far: "#e8f2fa", ground: ["#f4f9fd", "#cfe4f2"], band: "pines",
    body: "sun", weather: "snow", accent: "#d94f4f",
    props: ["cablecar", "cloud", "bird", "pine", "snowman", "house",
      "lantern", "flag", "sled", "mushroom", "signpost", "owl",
      "fox", "star", "tree"],
  },
  {
    id: "sakura", name: "Sakura Shrine", sky: ["#f7c8d8", "#fff1e0"],
    far: "#b5839e", ground: ["#7fae6d", "#a8cc8f"], band: "trees",
    body: "sun", weather: "petals", accent: "#e75480",
    props: ["torii", "lantern", "bird", "butterfly", "cat", "umbrella",
      "flower", "bridge", "koi", "frog", "signpost", "kite",
      "bee", "mushroom", "snail"],
  },
  {
    id: "oasis", name: "Desert Oasis", sky: ["#f6b352", "#fde8c8"],
    far: "#e08e45", ground: ["#f2d492", "#e8bd72"], band: "dunes",
    body: "sun", weather: "none", accent: "#2e8b74",
    props: ["camel", "palm", "tent", "vulture", "sun-disc", "jar",
      "cactus", "scorpion", "carpet", "lantern", "bird", "chest",
      "flower", "signpost", "kite"],
  },
  {
    id: "rainforest", name: "Rainforest Falls", sky: ["#9fd8c9", "#e6f7df"],
    far: "#3f7d5a", ground: ["#2f6b4f", "#57a773"], band: "trees",
    body: "none", weather: "rain", accent: "#ffd35c",
    props: ["parrot", "butterfly", "frog", "mushroom", "flower", "monkey",
      "waterfall-rock", "turtle", "bee", "leaf", "snail", "bird",
      "cat", "umbrella", "signpost"],
  },
  {
    id: "reef", name: "Undersea Reef", sky: ["#0b3d66", "#1b7f9e"],
    far: "#0e5274", ground: ["#e8d8a8", "#cdb87e"], band: "coral",
    body: "none", weather: "bubbles", accent: "#ff8f6b",
    props: ["turtle", "fish", "octopus", "seahorse", "shell", "crab",
      "starfish", "chest", "anchor", "jellyfish", "coral-fan", "whale",
      "snail", "leaf", "mushroom"],
  },
  {
    id: "observatory", name: "Hilltop Observatory", sky: ["#101736", "#33406e"],
    far: "#232c52", ground: ["#2c3a5e", "#42548a"], band: "pines",
    body: "moon", weather: "stars", accent: "#ffe9b8",
    props: ["telescope", "comet", "planet", "rocket", "owl", "lantern",
      "flag", "cat", "mushroom", "signpost", "star", "house",
      "crystal", "butterfly", "fox"],
  },
  {
    id: "aurora", name: "Aurora Ice Camp", sky: ["#0a1f3d", "#1d4e5e"],
    far: "#bfd9e8", ground: ["#eef6fb", "#c4ddef"], band: "pines",
    body: "moon", weather: "snow", accent: "#6ef2c0",
    props: ["igloo", "penguin", "campfire", "sled", "lantern", "flag",
      "fox", "pine", "star", "mug", "signpost", "owl",
      "crystal", "cat", "mushroom"],
  },
  {
    id: "balloons", name: "Balloon Valley", sky: ["#5aa7e8", "#ffe3b3"],
    far: "#7fae8d", ground: ["#69a85e", "#9ccb7d"], band: "trees",
    body: "sun", weather: "none", accent: "#e75480",
    props: ["balloon", "balloon", "kite", "cloud", "bird", "windmill",
      "house", "flower", "bee", "butterfly", "signpost", "umbrella",
      "cat", "mushroom", "lantern"],
  },
  {
    id: "market", name: "Market Lane", sky: ["#f2c063", "#fdeecb"],
    far: "#c98a5a", ground: ["#b08968", "#cbb08a"], band: "houses",
    body: "sun", weather: "none", accent: "#c0392b",
    props: ["stall", "lantern", "cat", "bicycle", "jar", "flag",
      "bird", "barrel", "umbrella", "signpost", "chest", "kite",
      "flower", "mushroom", "bee"],
  },
  {
    id: "maple", name: "Autumn Maple Town", sky: ["#e8906b", "#fbe3c2"],
    far: "#a85b4a", ground: ["#8a5a3b", "#b07d4f"], band: "trees",
    body: "sun", weather: "leaves", accent: "#d94f30",
    props: ["maple", "house", "cat", "lantern", "bicycle", "mushroom",
      "bird", "signpost", "pumpkin", "umbrella", "fox", "kite",
      "chest", "bee", "snail"],
  },
  {
    id: "lighthouse", name: "Lighthouse Coast", sky: ["#35507a", "#f4b183"],
    far: "#4a6b8a", ground: ["#27567d", "#3d84ad"], band: "rocks",
    body: "sun", weather: "none", accent: "#ffffff",
    props: ["lighthouse", "gull", "sailboat", "whale", "anchor", "shell",
      "crab", "starfish", "boat", "lantern", "flag", "cloud",
      "turtle", "chest", "kite"],
  },
  {
    id: "bamboo", name: "Bamboo Grove", sky: ["#bfe3c0", "#f2f7dc"],
    far: "#5d9c6e", ground: ["#6fae6d", "#9ccb8f"], band: "bamboo",
    body: "none", weather: "leaves", accent: "#2e7d4f",
    props: ["panda", "lantern", "bird", "butterfly", "frog", "mushroom",
      "signpost", "flower", "snail", "kite", "cat", "umbrella",
      "bee", "leaf", "fox"],
  },
  {
    id: "volcano", name: "Volcano Island", sky: ["#4a2c4a", "#e8704a"],
    far: "#5e3a4a", ground: ["#3d5a4a", "#5e8266"], band: "pines",
    body: "sun", weather: "embers", accent: "#ffb35c",
    props: ["volcano", "palm", "boat", "turtle", "crab", "shell",
      "parrot", "campfire", "signpost", "chest", "bird", "flag",
      "lantern", "kite", "flower"],
  },
  {
    id: "fair", name: "Winter Fair", sky: ["#2c3e70", "#7a5a8e"],
    far: "#3d4a7a", ground: ["#e8eef7", "#c2d2e8"], band: "houses",
    body: "moon", weather: "snow", accent: "#ffd35c",
    props: ["ferris", "stall", "lantern", "snowman", "flag", "balloon",
      "cat", "mug", "signpost", "star", "sled", "owl",
      "umbrella", "kite", "chest"],
  },
  {
    id: "moongarden", name: "Moon Garden", sky: ["#141c3d", "#3d4a7a"],
    far: "#2c3560", ground: ["#3a4a6e", "#55689a"], band: "crystals",
    body: "moon", weather: "stars", accent: "#b8a9ff",
    props: ["planet", "rocket", "crystal", "flower", "owl", "lantern",
      "comet", "cat", "mushroom", "star", "signpost", "butterfly",
      "telescope", "flag", "kite"],
  },
  {
    id: "savannah", name: "Golden Savannah", sky: ["#f2a65a", "#fde8c8"],
    far: "#d98a4a", ground: ["#e8bd72", "#f2d492"], band: "trees",
    body: "sun", weather: "none", accent: "#c96a2e",
    props: ["elephant", "giraffe", "lion", "zebra", "acacia", "sun-disc",
      "bird", "cloud", "tent", "campfire", "signpost", "flower",
      "butterfly", "kite", "jar"],
  },
  {
    id: "dragonkeep", name: "Dragon Keep", sky: ["#3d2c5e", "#e8704a"],
    far: "#4a3560", ground: ["#3d4a3a", "#5e7a52"], band: "pines",
    body: "sun", weather: "embers", accent: "#ff8f6b",
    props: ["castle", "dragon", "flag", "lantern", "owl", "cat",
      "mushroom", "signpost", "chest", "star", "pine", "house",
      "barrel", "kite", "crystal"],
  },
  {
    id: "canyon", name: "Grand Canyon", sky: ["#5aa7e8", "#fde3c2"],
    far: "#c96a4a", ground: ["#d98a5a", "#e8b07d"], band: "rocks",
    body: "sun", weather: "none", accent: "#a84a30",
    props: ["vulture", "cactus", "tent", "campfire", "signpost", "balloon",
      "cloud", "sun-disc", "scorpion", "jar", "fox", "pine",
      "star", "flag", "lantern"],
  },
  {
    id: "pirate", name: "Pirate Cove", sky: ["#2b6a8a", "#f2c063"],
    far: "#3d7a8a", ground: ["#1d5e7a", "#2e8aa6"], band: "rocks",
    body: "sun", weather: "none", accent: "#ffd35c",
    props: ["ship", "chest", "anchor", "parrot", "palm", "crab",
      "shell", "flag", "barrel", "gull", "sailboat", "lantern",
      "starfish", "turtle", "kite"],
  },
  {
    id: "candy", name: "Candy Land", sky: ["#f7a8d8", "#fff1e0"],
    far: "#d98ab8", ground: ["#f7c8e0", "#fce0ee"], band: "trees",
    body: "sun", weather: "petals", accent: "#e75480",
    props: ["lollipop", "cupcake", "house", "balloon", "butterfly", "flower",
      "bee", "cloud", "cat", "mushroom", "star", "kite",
      "umbrella", "signpost", "lantern"],
  },
  {
    id: "spacestation", name: "Orbital Station", sky: ["#0a1030", "#2c3560"],
    far: "#1d2748", ground: ["#2c3a5e", "#42548a"], band: "crystals",
    body: "moon", weather: "stars", accent: "#8fd0ff",
    props: ["rocket", "planet", "comet", "star", "satellite", "astronaut",
      "telescope", "crystal", "lantern", "cat", "owl", "flag",
      "signpost", "mushroom", "flower"],
  },
  {
    id: "farm", name: "Sunny Farm", sky: ["#6bb8e8", "#e6f7df"],
    far: "#7fae8d", ground: ["#69a85e", "#9ccb7d"], band: "trees",
    body: "sun", weather: "none", accent: "#d94f4f",
    props: ["tractor", "cow", "house", "windmill", "flower", "bird",
      "cat", "signpost", "pumpkin", "bee", "butterfly", "cloud",
      "kite", "umbrella", "tree"],
  },
  {
    id: "cavern", name: "Crystal Cavern", sky: ["#141c2e", "#2c3a52"],
    far: "#232c42", ground: ["#2c3548", "#42506a"], band: "crystals",
    body: "none", weather: "stars", accent: "#6ef2c0",
    props: ["crystal", "mushroom", "lantern", "owl", "bat", "frog",
      "snail", "chest", "star", "flower", "signpost", "turtle",
      "cat", "butterfly", "jar"],
  },
];

// Where a prop kind lives in the picture: sky, middle or ground band.
const SKY_KINDS = new Set([
  "gull", "bird", "cloud", "kite", "balloon", "comet", "planet", "rocket",
  "star", "vulture", "cablecar", "sun-disc", "parrot", "bee", "butterfly",
  "jellyfish", "fish", "seahorse", "whale", "dragon", "satellite",
  "astronaut", "bat",
]);
const GROUND_KINDS = new Set([
  "crab", "shell", "anchor", "barrel", "snowman", "sled", "mushroom",
  "signpost", "cat", "frog", "koi", "jar", "cactus", "scorpion", "carpet",
  "chest", "turtle", "snail", "flower", "starfish", "campfire", "pumpkin",
  "mug", "fox", "panda", "penguin", "bicycle", "monkey",
]);

export function zoneOf(kind) {
  if (SKY_KINDS.has(kind)) return "sky";
  if (GROUND_KINDS.has(kind)) return "ground";
  return "mid";
}

// A tiny seeded random generator (mulberry32) so both panels, and every
// replay of the same seed, paint exactly the same picture.
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const PROP_COLOURS = [
  "#e75480", "#ffd35c", "#57c7d9", "#ff8f6b", "#8fd94f", "#b8a9ff",
  "#ff5c5c", "#4fd9a8", "#f2f2f2", "#ffb35c", "#6ba8ff", "#e8e06b",
];
const CHANGE_KINDS = ["vanish", "recolour", "shrink", "flip", "stripe", "grow"];

// Lay out a world's fifteen props for one seed: spread across the width in
// their zones, each with a colour and the kind of change it will suffer.
export function layoutProps(world, seed) {
  const rand = rng(seed ^ hashSeed(world.id));
  const byZone = { sky: [], mid: [], ground: [] };
  world.props.forEach((kind, index) => {
    byZone[zoneOf(kind)].push({ kind, index });
  });
  const placed = [];
  const zoneY = { sky: [52, 168], mid: [212, 330], ground: [356, 438] };
  for (const zone of ["sky", "mid", "ground"]) {
    const items = byZone[zone];
    items.forEach((item, i) => {
      const slot = (i + 0.5) / Math.max(items.length, 1);
      const x = 46 + slot * (WORLD_W - 92) + (rand() - 0.5) * 44;
      const [y0, y1] = zoneY[zone];
      const y = y0 + rand() * (y1 - y0);
      placed.push({
        id: item.index,
        kind: item.kind,
        label: `${world.name}: the ${item.kind.replace(/-/g, " ")}`,
        x: Math.round(x),
        y: Math.round(y),
        size: 42 + Math.round(rand() * 24),
        colour: PROP_COLOURS[(item.index + Math.floor(rand() * 3)) % PROP_COLOURS.length],
        change: CHANGE_KINDS[item.index % CHANGE_KINDS.length],
        flipSeed: rand() > 0.5 ? 1 : -1,
      });
    });
  }
  return placed.sort((a, b) => a.id - b.id);
}

// Pick which props change this round: a seeded shuffle, first `count` win.
export function pickChanges(props, count, seed) {
  const rand = rng(seed ^ 0x9e3779b9);
  const order = props.map((p) => p.id);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return new Set(order.slice(0, count));
}

export const TOTAL_CHANGES = WORLDS.reduce((sum, w) => sum + w.props.length, 0);
