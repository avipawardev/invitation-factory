import { Design } from "./collection";

export const lettering = [
  "DevaSerif",
  "Tillana",
  "Names",
  "Rozha",
  "Kalam",
  "Marathi",
];
export function defaultFace(d: Design) {
  return lettering[(d.theme + d.frame + (d.tile ?? 0)) % 4];
}

export function sceneCard(
  c: CanvasRenderingContext2D,
  d: Design,
  v: string[],
  en: boolean,
  ink: string,
  icons: HTMLImageElement,
  art: HTMLImageElement,
  face: string,
  photo?: HTMLImageElement,
) {
  const wide = d.layout === "wide",
    W = wide ? 1800 : 1200,
    H = wide ? 1200 : 1800;
  const n = d.scene!;
  const base = d.ink,
    gold = "#c48b37",
    light = "#ffe3a1";
  const paper = ["#fff3e9", "#fff9e9", "#f4f3fc", "#fff4f7", "#fff6d9"][n];
  const ratio = c.canvas.width / W;
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  const wash = c.createLinearGradient(0, 0, W, H);
  wash.addColorStop(0, paper);
  wash.addColorStop(0.46, "#fffdf6");
  wash.addColorStop(1, paper);
  c.fillStyle = wash;
  c.fillRect(0, 0, W, H);
  const accent = c.createLinearGradient(wide ? 680 : 160, 0, W - 90, 0);
  accent.addColorStop(0, base);
  accent.addColorStop(0.5, n === 1 ? "#0c695a" : "#a51253");
  accent.addColorStop(1, "#c44413");
  function text(
    value: string,
    x: number,
    y: number,
    size: number,
    max: number,
    font = "Khand",
    color: string | CanvasGradient = ink,
  ) {
    if (!value.trim()) return;
    const type = (px: number) =>
      px + "px " + font + ", Display, Marathi, serif";
    c.font = type(size);
    const shrink = Math.min(1, max / c.measureText(value).width);
    c.font = type(Math.max(26, shrink * size));
    c.fillStyle = color;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(value, x, y, max);
  }
  function icon(i: number, x: number, y: number, r: number) {
    const w = icons.width / 2,
      h = icons.height / 2;
    c.drawImage(
      icons,
      (i % 2) * w,
      Math.floor(i / 2) * h,
      w,
      h,
      x - r / 2,
      y - r / 2,
      r,
      r,
    );
  }
  function image(path: Path2D, x: number, y: number, w: number, h: number) {
    const img = photo || art,
      grid = !photo && n > 0;
    const sw = img.width / (grid ? 2 : 1),
      sh = img.height / (grid ? 2 : 1);
    const sx = grid ? ((n - 1) % 2) * sw : 0,
      sy = grid && n > 2 ? sh : 0;
    const factor = Math.min((sw - 6) / w, (sh - 6) / h);
    const anchor = photo ? 0.5 : [0.61, 0.49, 0.55, 0.5, 0.46][n];
    const offset = Math.min(
      sw - w * factor - 3,
      Math.max(3, sw * anchor - (w * factor) / 2),
    );
    c.save();
    c.clip(path);
    c.drawImage(
      img,
      sx + offset,
      sy + 3 + (sh - h * factor - 6) * (photo ? 0.5 : 0.13),
      w * factor,
      h * factor,
      x,
      y,
      w,
      h,
    );
    c.restore();
    c.strokeStyle = gold;
    c.lineWidth = 8;
    c.stroke(path);
  }
  function scroll(x: number, y: number, length: number) {
    c.save();
    c.translate(x, y);
    c.strokeStyle = gold;
    c.lineWidth = 2.4;
    c.fillStyle = gold;
    for (const sign of [-1, 1]) {
      c.save();
      c.scale(sign, 1);
      c.beginPath();
      c.moveTo(15, 0);
      c.lineTo(length, 0);
      c.stroke();
      c.stroke(
        new Path2D(
          "M10 0 Q36 -30 63 -7 Q74 3 85 -6 M10 0 Q36 30 63 7 Q74 -3 85 6",
        ),
      );
      c.fill(new Path2D("M20 0 Q44 -16 51 0 Q44 16 20 0"));
      c.restore();
    }
    c.rotate(Math.PI / 4);
    c.fillRect(-7, -7, 14, 14);
    c.restore();
  }
  // The illustration is drawn before the text so uploads cannot cover the lettering.
  let start = 0,
    end = 0;
  if (wide) {
    image(
      new Path2D("M0 0 H655 Q570 238 648 402 Q719 605 628 820 H0Z"),
      0,
      0,
      692,
      825,
    );
  } else if (d.layout === "lake") {
    image(
      new Path2D("M0 1260 Q300 1140 600 1240 T1200 1230 V1800 H0Z"),
      0,
      1190,
      W,
      610,
    );
    start = 52;
    end = 1170;
  } else if (d.layout === "crest") {
    image(new Path2D("M0 0 H1200 V480 Q600 730 0 480Z"), 0, 0, W, 612);
    start = 610;
    end = 1750;
  } else if (d.layout === "arch") {
    c.fillStyle = base;
    c.fillRect(0, 0, W, 594);
    image(
      new Path2D(
        "M173 592 V260 Q173 112 394 107 Q515 105 600 35 Q685 105 806 107 Q1027 112 1027 260 V592Z",
      ),
      170,
      34,
      860,
      560,
    );
    for (const x of [95, 1105]) {
      c.fillStyle = gold;
      c.fillRect(x, 0, 3, 336);
      for (let i = 0; i < 12; i++) {
        c.beginPath();
        c.arc(x, 50 + i * 24, 6, 0, Math.PI * 2);
        c.fill();
      }
    }
    start = 603;
    end = 1745;
  } else {
    c.fillStyle = base;
    c.fillRect(0, 0, W, 540);
    image(new Path2D("M80 48 H1120 V488 H80 Z"), 80, 48, 1040, 440);
    start = 560;
    end = 1750;
  }
  const mid = wide ? 1220 : 600;
  const top = wide ? 0 : start;
  const y = (a: number) => top + a * (wide ? 1 : (end - start) / 1170);
  icon(0, mid, y(83), 146);
  text(v[0], mid, y(181), 38, 620);
  for (const i of [0, 1]) {
    const x = mid + (i ? 1 : -1) * (wide ? 267 : 263),
      k = i ? 11 : 8;
    text(v[i ? 4 : 2], x, y(276), 82, 460, face, accent);
    const family = en ? [v[k + 2], v[k], v[k + 1]] : v.slice(k, k + 3);
    family.forEach((t, j) => text(t, x, y(358 + 47 * j), 40, 452));
    scroll(x, y(502), 187);
  }

  text(v[1], mid, y(604), 134, 706, face, accent);

  text(
    [v[5], v[14]].filter(Boolean).join("  •  "),
    mid,
    y(716),
    54,
    1000,
    "Rozha",
  );
  text(v[16], mid, y(773), 41, 1010);
  const bar = y(826),
    span = wide ? W : W - 76;
  c.fillStyle = base;
  c.fillRect((W - span) / 2, bar, span, wide ? H - bar : end - bar);
  c.fillStyle = gold;
  c.fillRect((W - span) / 2, bar, span, 6);
  for (let x = (W - span) / 2 + 15; x < W - (W - span) / 2; x += 30) {
    c.beginPath();
    c.arc(x, bar, 9, Math.PI, 2 * Math.PI);
    c.fill();
  }
  const groups = [
    [v[17], v[18], v[19]],
    [en ? "Venue" : "विवाहस्थळ", v[6], v[15]],
    [v[20], v[21], v[22]],
  ].filter((a) => a.some((t) => t.trim()));
  const gap = (span - 44) / groups.length;
  groups.forEach(([heading, a, b], i) => {
    const x = W / 2 + (i - (groups.length - 1) / 2) * gap;
    if (i) {
      c.fillStyle = gold;
      c.fillRect(x - gap / 2, y(868), 2, 151);
    }
    text(heading, x, y(894), 48, gap - 27, "Names", light);
    text(a, x, y(959), 43, gap - 26, "Khand", "#fffdf4");
    text(b, x, y(1010), 40, gap - 26, "Khand", "#fffdf4");
  });
  if (v[23])
    text(
      (en ? "Hosted by • " : "निमंत्रक • ") + v[23],
      W / 2,
      y(1088),
      47,
      span - 120,
      "Rozha",
      light,
    );
  text(v[7], W / 2, y(1140), 36, span - 110, "Khand", "#fffdf4");
  c.strokeStyle = gold;
  c.lineWidth = 3;
  c.strokeRect(22, 22, W - 44, H - 44);
  c.lineWidth = 1;
  c.strokeRect(30, 30, W - 60, H - 60);
}
