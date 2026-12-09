import * as THREE from "three";
import type { TelemetryStats } from "./studioStore";

/** Editorial palette, shared by every 3D material and canvas texture. */
export const PALETTE = {
  paper: "#FAF8F5",
  card: "#FFFFFF",
  ink: "#141413",
  inkSoft: "#57554E",
  accent: "#D95D39",
  sand: "#F3F1EC",
  birch: "#E8D5B5",
  birchDark: "#CDB48E",
  blue: "#2563EB",
  green: "#15803D",
};

const SANS = `"Plus Jakarta Sans", system-ui, sans-serif`;
const SERIF = `"Instrument Serif", Georgia, serif`;
const HAND = `"Caveat", cursive`;
const MONO = `"JetBrains Mono", ui-monospace, monospace`;

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

export function makeCanvasTexture(w: number, h: number, draw: Draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Redraw an existing canvas texture in place (used once web fonts load). */
export function redraw(tex: THREE.CanvasTexture, draw: Draw) {
  const canvas = tex.image as HTMLCanvasElement;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  draw(ctx, canvas.width, canvas.height);
  tex.needsUpdate = true;
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function dotGrid(ctx: CanvasRenderingContext2D, w: number, h: number, gap = 26, alpha = 0.08) {
  ctx.fillStyle = `rgba(20,20,19,${alpha})`;
  for (let x = gap / 2; x < w; x += gap)
    for (let y = gap / 2; y < h; y += gap) {
      ctx.beginPath();
      ctx.arc(x, y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
}

function windowChrome(ctx: CanvasRenderingContext2D, w: number, title: string) {
  ctx.fillStyle = PALETTE.sand;
  ctx.fillRect(0, 0, w, 56);
  ["#D95D39", "#E5B567", "#9DB58A"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(32 + i * 26, 28, 8, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = `500 20px ${MONO}`;
  ctx.textAlign = "center";
  ctx.fillText(title, w / 2, 35);
  ctx.textAlign = "left";
}

/* ───────────────────────── Monitor screens ───────────────────────── */

export const drawCodeScreen: Draw = (ctx, w, h) => {
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, w, h);
  windowChrome(ctx, w, "~/alish/studio — agent.py");
  const lines: [string, string][][] = [
    [
      ["from ", PALETTE.accent],
      ["langgraph.graph ", PALETTE.ink],
      ["import ", PALETTE.accent],
      ["StateGraph", PALETTE.blue],
    ],
    [
      ["from ", PALETTE.accent],
      ["studio ", PALETTE.ink],
      ["import ", PALETTE.accent],
      ["coffee, curiosity", PALETTE.blue],
    ],
    [["", PALETTE.ink]],
    [
      ["def ", PALETTE.accent],
      ["build_something", PALETTE.blue],
      ["(idea: str):", PALETTE.ink],
    ],
    [
      ["    graph = ", PALETTE.ink],
      ["StateGraph", PALETTE.blue],
      ["(Ideas)", PALETTE.ink],
    ],
    [
      ["    graph.add_node(", PALETTE.ink],
      ['"retrieve"', PALETTE.green],
      [", rag)", PALETTE.ink],
    ],
    [
      ["    graph.add_node(", PALETTE.ink],
      ['"reason"', PALETTE.green],
      [", llm)", PALETTE.ink],
    ],
    [
      ["    graph.add_node(", PALETTE.ink],
      ['"ship"', PALETTE.green],
      [", deploy)", PALETTE.ink],
    ],
    [
      ["    ", PALETTE.ink],
      ["return ", PALETTE.accent],
      ["graph.compile()", PALETTE.ink],
    ],
    [["", PALETTE.ink]],
    [["# fuelled by filter coffee ☕", PALETTE.inkSoft]],
  ];
  ctx.font = `500 26px ${MONO}`;
  lines.forEach((parts, i) => {
    let x = 92;
    const y = 120 + i * 44;
    ctx.fillStyle = "rgba(20,20,19,0.28)";
    ctx.fillText(String(i + 1).padStart(2, " "), 36, y);
    parts.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });
  });
  ctx.fillStyle = PALETTE.accent;
  ctx.fillRect(92 + 14, 120 + 10 * 44 + 18, 14, 30);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(0, h - 44, w, 44);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = `500 18px ${MONO}`;
  ctx.fillText("● main   ✓ 0 errors   python 3.12   UTF-8", 24, h - 16);
};

export const drawElderCareScreen: Draw = (ctx, w, h) => {
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, w, h);
  windowChrome(ctx, w, "guardian.vision — live");
  // Camera feed panel with pose skeleton
  rr(ctx, 32, 80, 560, 500, 22);
  ctx.fillStyle = PALETTE.sand;
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(32, 80, 560, 500, 22);
  ctx.clip();
  dotGrid(ctx, 620, 600, 28, 0.1);
  ctx.restore();
  const joints: Record<string, [number, number]> = {
    head: [312, 190],
    neck: [312, 240],
    lsh: [262, 255],
    rsh: [362, 255],
    lel: [240, 330],
    rel: [388, 320],
    lha: [236, 400],
    rha: [402, 392],
    hip: [312, 380],
    lkn: [282, 460],
    rkn: [344, 462],
    lft: [276, 540],
    rft: [352, 540],
  };
  const bones = [
    ["neck", "lsh"],
    ["neck", "rsh"],
    ["lsh", "lel"],
    ["lel", "lha"],
    ["rsh", "rel"],
    ["rel", "rha"],
    ["neck", "hip"],
    ["hip", "lkn"],
    ["lkn", "lft"],
    ["hip", "rkn"],
    ["rkn", "rft"],
  ];
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  bones.forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(...joints[a]);
    ctx.lineTo(...joints[b]);
    ctx.stroke();
  });
  ctx.fillStyle = PALETTE.ink;
  Object.entries(joints).forEach(([k, [x, y]]) => {
    ctx.beginPath();
    ctx.arc(x, y, k === "head" ? 30 : 9, 0, Math.PI * 2);
    if (k === "head") {
      ctx.lineWidth = 6;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
    } else {
      ctx.fill();
    }
  });
  ctx.strokeStyle = "rgba(21,128,61,0.9)";
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 8]);
  ctx.strokeRect(200, 140, 230, 420);
  ctx.setLineDash([]);
  ctx.fillStyle = PALETTE.green;
  ctx.font = `600 20px ${MONO}`;
  ctx.fillText("PERSON · 0.98", 204, 132);
  // Stat tiles
  const tiles: [string, string, string][] = [
    ["POSTURE", "Normal · 99.4%", PALETTE.ink],
    ["FALL RISK", "Low", PALETTE.green],
    ["LANGGRAPH", "Agent ready", PALETTE.blue],
  ];
  tiles.forEach(([label, value, color], i) => {
    const y = 80 + i * 132;
    rr(ctx, 620, y, 372, 112, 18);
    ctx.fillStyle = PALETTE.card;
    ctx.fill();
    ctx.strokeStyle = "rgba(20,20,19,0.1)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 18px ${MONO}`;
    ctx.fillText(label, 646, y + 40);
    ctx.fillStyle = color;
    ctx.font = `700 34px ${SANS}`;
    ctx.fillText(value, 646, y + 86);
  });
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `400 italic 40px ${SERIF}`;
  ctx.fillText("AI Elder Care Guardian", 622, 520);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `600 20px ${MONO}`;
  ctx.fillText("● monitoring · 3 rooms", 624, 560);
};

export const drawInventoryScreen: Draw = (ctx, w, h) => {
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, w, h);
  windowChrome(ctx, w, "pantry.track — expiry board");
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `400 italic 46px ${SERIF}`;
  ctx.fillText("Smart Inventory & Expiry Tracker", 40, 128);
  const rows: [string, string, number, string][] = [
    ["Greek Yogurt", "2 days", 0.15, PALETTE.accent],
    ["Basmati Rice", "8 months", 0.92, PALETTE.green],
    ["Paneer", "4 days", 0.3, "#E5B567"],
    ["Oat Milk", "11 days", 0.55, PALETTE.green],
    ["Spinach", "today", 0.05, PALETTE.accent],
  ];
  rows.forEach(([name, left, frac, color], i) => {
    const y = 170 + i * 76;
    rr(ctx, 40, y, w - 80, 62, 14);
    ctx.fillStyle = PALETTE.card;
    ctx.fill();
    ctx.strokeStyle = "rgba(20,20,19,0.08)";
    ctx.lineWidth = 2;
    ctx.stroke();
    // barcode
    ctx.fillStyle = PALETTE.ink;
    for (let b = 0; b < 16; b++) ctx.fillRect(60 + b * 5, y + 16, b % 3 === 0 ? 3 : 1.5, 30);
    ctx.font = `600 26px ${SANS}`;
    ctx.fillText(name, 160, y + 41);
    rr(ctx, 520, y + 24, 280, 14, 7);
    ctx.fillStyle = PALETTE.sand;
    ctx.fill();
    rr(ctx, 520, y + 24, Math.max(18, 280 * frac), 14, 7);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `500 20px ${MONO}`;
    ctx.fillText(left, 830, y + 39);
  });
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `600 20px ${MONO}`;
  ctx.fillText("⚠ 2 items expiring soon · notify household", 40, h - 24);
};

export const drawPdfChatScreen: Draw = (ctx, w, h) => {
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, w, h);
  windowChrome(ctx, w, "docs.chat — research_paper.pdf");
  // PDF page
  rr(ctx, 36, 80, 380, 520, 10);
  ctx.fillStyle = PALETTE.card;
  ctx.fill();
  ctx.strokeStyle = "rgba(20,20,19,0.1)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 24px ${SANS}`;
  ctx.fillText("Attention Is All…", 62, 128);
  for (let i = 0; i < 14; i++) {
    const y = 160 + i * 28;
    ctx.fillStyle = i === 5 || i === 6 ? "rgba(217,93,57,0.28)" : "rgba(20,20,19,0.12)";
    ctx.fillRect(62, y, i % 4 === 3 ? 220 : 328, 10);
  }
  // Chat bubbles
  const bubble = (x: number, y: number, bw: number, lines: string[], mine: boolean) => {
    rr(ctx, x, y, bw, 30 + lines.length * 34, 20);
    ctx.fillStyle = mine ? PALETTE.ink : PALETTE.card;
    ctx.fill();
    if (!mine) {
      ctx.strokeStyle = "rgba(20,20,19,0.1)";
      ctx.stroke();
    }
    ctx.fillStyle = mine ? PALETTE.paper : PALETTE.ink;
    ctx.font = `500 24px ${SANS}`;
    lines.forEach((l, i) => ctx.fillText(l, x + 22, y + 44 + i * 34));
  };
  bubble(560, 100, 430, ["What does section 3.2 claim?"], true);
  bubble(
    450,
    200,
    540,
    [
      "Scaled dot-product attention",
      "lets every token attend to all",
      "others in O(1) sequential ops.",
    ],
    false,
  );
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `600 18px ${MONO}`;
  ctx.fillText("↳ cited: p.4 ¶2 · ChromaDB hit 0.91", 470, 370);
  bubble(640, 410, 350, ["Summarize for me ✦"], true);
  rr(ctx, 450, h - 96, w - 490, 60, 30);
  ctx.fillStyle = PALETTE.card;
  ctx.fill();
  ctx.strokeStyle = "rgba(20,20,19,0.12)";
  ctx.stroke();
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = `500 22px ${SANS}`;
  ctx.fillText("Ask your PDF anything…", 478, h - 58);
};

export const PROJECT_SCREENS = [drawElderCareScreen, drawInventoryScreen, drawPdfChatScreen];

/* ───────────────────────── Telemetry display ───────────────────────── */

export function drawTelemetry(t: TelemetryStats): Draw {
  return (ctx, w, h) => {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `600 22px ${MONO}`;
    ctx.fillText("TELEMETRY", 36, 56);
    ctx.fillStyle = PALETTE.accent;
    ctx.beginPath();
    ctx.arc(w - 46, 48, 9, 0, Math.PI * 2);
    ctx.fill();

    const solved = t.leetcodeSolved;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 20px ${MONO}`;
    ctx.fillText("LEETCODE · SOLVED", 36, 120);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `800 96px ${SANS}`;
    ctx.fillText(solved != null ? String(solved) : "—", 32, 214);

    const parts: [string, number | undefined, string][] = [
      ["E", t.leetcodeEasy, PALETTE.green],
      ["M", t.leetcodeMedium, "#E5B567"],
      ["H", t.leetcodeHard, PALETTE.accent],
    ];
    const total = parts.reduce((s, [, v]) => s + (v ?? 0), 0) || 1;
    let x = 36;
    parts.forEach(([, v, color]) => {
      const bw = ((v ?? 0) / total) * (w - 72) || (w - 72) / 3;
      ctx.fillStyle = color;
      rr(ctx, x, 240, Math.max(8, bw - 6), 18, 9);
      ctx.fill();
      x += bw;
    });
    ctx.font = `500 18px ${MONO}`;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(parts.map(([k, v]) => `${k} ${v ?? "–"}`).join("   "), 36, 290);

    ctx.strokeStyle = "rgba(20,20,19,0.1)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(36, 318);
    ctx.lineTo(w - 36, 318);
    ctx.stroke();

    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 20px ${MONO}`;
    ctx.fillText("GITHUB", 36, 362);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `800 52px ${SANS}`;
    ctx.fillText(`${t.githubRepos ?? "—"}`, 36, 424);
    ctx.fillText(`${t.githubFollowers ?? "—"}`, w / 2 + 10, 424);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `500 18px ${MONO}`;
    ctx.fillText("repos", 36, 452);
    ctx.fillText("followers", w / 2 + 10, 452);

    ctx.beginPath();
    ctx.moveTo(36, 482);
    ctx.lineTo(w - 36, 482);
    ctx.stroke();

    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 20px ${MONO}`;
    ctx.fillText("AWS CERTIFIED", 36, 526);
    const certs = [
      "Generative AI · Professional",
      "Data Engineer · Associate",
      "Developer · Associate",
    ];
    certs.forEach((c, i) => {
      const y = 556 + i * 58;
      rr(ctx, 36, y, w - 72, 46, 12);
      ctx.fillStyle = PALETTE.card;
      ctx.fill();
      ctx.strokeStyle = "rgba(20,20,19,0.1)";
      ctx.stroke();
      ctx.fillStyle = PALETTE.accent;
      ctx.font = `700 20px ${SANS}`;
      ctx.fillText("◆", 54, y + 31);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `600 20px ${SANS}`;
      ctx.fillText(c, 86, y + 31);
    });
  };
}

/* ───────────────────────── Paper props ───────────────────────── */

export const drawNotebookLeft: Draw = (ctx, w, h) => {
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(37,99,235,0.14)";
  ctx.lineWidth = 2;
  for (let y = 90; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(217,93,57,0.35)";
  ctx.beginPath();
  ctx.moveTo(56, 0);
  ctx.lineTo(56, h);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 64px ${HAND}`;
  ctx.fillText("NITK Surathkal", 76, 150);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `700 88px ${HAND}`;
  ctx.fillText("class of '26", 90, 250);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = `600 38px ${HAND}`;
  [
    "B.Tech · Electrical & Electronics",
    "2022 → 2026",
    "NIRF Rank 17",
    "→ fell in love with ML",
  ].forEach((l, i) => ctx.fillText(l, 80, 330 + i * 52));
  // little circuit doodle
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(90, 580);
  ctx.lineTo(170, 580);
  for (let i = 0; i < 4; i++) ctx.lineTo(180 + i * 20, i % 2 ? 560 : 600);
  ctx.lineTo(270, 580);
  ctx.lineTo(360, 580);
  ctx.stroke();
};

export const drawNotebookRight: Draw = (ctx, w, h) => {
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(37,99,235,0.14)";
  ctx.lineWidth = 2;
  for (let y = 90; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 54px ${HAND}`;
  ctx.fillText("what I build:", 40, 140);
  [
    "01  AI + Machine Learning",
    "02  Full Stack Development",
    "03  Android Apps",
    "04  Backend & Databases",
  ].forEach((l, i) => {
    ctx.fillStyle = i % 2 ? PALETTE.ink : PALETTE.accent;
    ctx.font = `600 44px ${HAND}`;
    ctx.fillText(l, 44, 230 + i * 78);
  });
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(250, 600, 200, 40, -0.04, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 40px ${HAND}`;
  ctx.fillText("ship it ✦", 170, 614);
};

export function drawStickyNote(num: string, title: string, color: string): Draw {
  return (ctx, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(20,20,19,0.06)";
    ctx.fillRect(0, 0, w, 26);
    ctx.fillStyle = PALETTE.accent;
    ctx.font = `600 30px ${MONO}`;
    ctx.fillText(num, 26, 80);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 50px ${HAND}`;
    const words = title.split(" ");
    let line = "";
    let y = 150;
    words.forEach((wd) => {
      const test = line ? `${line} ${wd}` : wd;
      if (ctx.measureText(test).width > w - 50) {
        ctx.fillText(line, 26, y);
        line = wd;
        y += 52;
      } else line = test;
    });
    ctx.fillText(line, 26, y);
  };
}

export function drawMilestoneCard(year: string, title: string, org: string, note: string): Draw {
  return (ctx, w, h) => {
    ctx.fillStyle = PALETTE.card;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(20,20,19,0.12)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = PALETTE.accent;
    ctx.font = `400 italic 92px ${SERIF}`;
    ctx.fillText(year, 34, 118);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `800 40px ${SANS}`;
    ctx.fillText(title, 36, 190);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 30px ${SANS}`;
    ctx.fillText(org, 36, 236);
    ctx.fillStyle = PALETTE.accent;
    ctx.font = `700 44px ${HAND}`;
    ctx.fillText(note, 36, h - 40);
  };
}

export const drawPostcard: Draw = (ctx, w, h) => {
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(20,20,19,0.12)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w * 0.55, 40);
  ctx.lineTo(w * 0.55, h - 40);
  ctx.stroke();
  // stamp
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = PALETTE.accent;
  ctx.strokeRect(w - 150, 30, 110, 130);
  ctx.setLineDash([]);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `700 64px ${SANS}`;
  ctx.fillText("☼", w - 124, 118);
  ctx.font = `600 16px ${MONO}`;
  ctx.fillText("NITK '26", w - 136, 146);

  ctx.fillStyle = PALETTE.ink;
  ctx.font = `400 italic 58px ${SERIF}`;
  ctx.fillText("Greetings from", 36, 96);
  ctx.fillText("the Daylight", 36, 156);
  ctx.fillText("Studio", 36, 216);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = `600 34px ${HAND}`;
  ["Open to impactful", "engineering roles &", "ambitious projects."].forEach((l, i) =>
    ctx.fillText(l, 38, 290 + i * 40),
  );
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 40px ${HAND}`;
  ctx.fillText("— Alish", 40, h - 40);

  ctx.strokeStyle = "rgba(20,20,19,0.2)";
  ctx.lineWidth = 2;
  [230, 290, 350].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(w * 0.6, y);
    ctx.lineTo(w - 36, y);
    ctx.stroke();
  });
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `500 22px ${MONO}`;
  ctx.fillText("github/Alishron", w * 0.6, 220);
  ctx.fillText("in/alishsahdev", w * 0.6, 280);
  ctx.fillText("say hi ✉", w * 0.6, 340);
};

export function drawKeycapLabel(icon: string, name: string, active: boolean): Draw {
  return (ctx, w, h) => {
    ctx.fillStyle = active ? "#FBE9E2" : "#FFFFFF";
    ctx.fillRect(0, 0, w, h);
    ctx.textAlign = "center";
    ctx.fillStyle = active ? PALETTE.accent : PALETTE.ink;
    ctx.font = `700 ${icon.length > 2 ? 54 : 70}px ${SANS}`;
    ctx.fillText(icon, w / 2, h * 0.5);
    ctx.font = `700 ${name.length > 8 ? 26 : 32}px ${SANS}`;
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(name, w / 2, h * 0.84);
    ctx.textAlign = "left";
  };
}

export const drawLaptopLid: Draw = (ctx, w, h) => {
  ctx.fillStyle = "#2B2A27";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `400 italic 120px ${SERIF}`;
  ctx.textAlign = "center";
  ctx.fillText("a.", w / 2, h / 2 + 36);
  ctx.textAlign = "left";
};
