import { Design } from "./collection";

// Optical centres of the blessing and the text area, in print pixels.
const layout = [
  [600, 200, 600, 500, 1200, 900],
  [530, 252, 483, 575, 1410, 837],
  [318, 140, 459, 475, 1470, 800],
  [880, 0, 600, 610, 1500, 1000],
  [786, 171, 600, 591, 1400, 1000],
  [600, 589, 600, 791, 1435, 1030],
  [600, 133, 600, 430, 1010, 1000],
  [404, 177, 600, 570, 1360, 1000],
];
export function heritageCard(
  c: CanvasRenderingContext2D,
  d: Design,
  v: string[],
  en: boolean,
  ink: string,
  icons: HTMLImageElement,
  bg: HTMLImageElement,
  face: string,
) {
  c.setTransform(c.canvas.width / 1200, 0, 0, c.canvas.width / 1200, 0, 0);
  const i = d.heritage!,
    w = bg.width / 2,
    h = bg.height / 2;
  c.drawImage(
    bg,
    (i % 2) * w + 3,
    (Math.floor(i / 2) % 2) * h + 3,
    w - 6,
    h - 6,
    0,
    0,
    1200,
    1800,
  );
  const [hx, hy, x, top, end, width] = layout[i];
  const dark = [1, 2, 5, 7].includes(i),
    gold = dark ? "#ffca69" : "#a06a2b";
  const accent = dark ? "#ffe09b" : i === 3 ? "#721886" : "#951d17";
  function label(
    s: string,
    y: number,
    size: number,
    max = width,
    font = "Khand",
    cx = x,
    color = ink,
  ) {
    if (!s.trim()) return;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = color;
    c.font = size + "px " + font + ", Display, Marathi, serif";
    c.fillText(s, cx, y, max);
  }
  function rule(y: number) {
    c.save();
    c.translate(x, y);
    c.strokeStyle = gold;
    c.fillStyle = gold;
    c.lineWidth = 2;
    for (const side of [1, -1]) {
      c.scale(side, 1);
      c.stroke(new Path2D("M15 0 H255 M18 0 Q48 -23 81 0 Q48 23 18 0"));
    }
    c.rotate(Math.PI / 4);
    c.fillRect(-7, -7, 14, 14);
    c.restore();
  }
  if (i === 3) {
    label(v[0], 85, 39, 435, "Khand", hx, "#fff2cc");
    label(
      en ? "Invitation" : "सस्नेह निमंत्रण",
      187,
      72,
      470,
      "DevaSerif",
      hx,
      "#fff8ef",
    );
  } else {
    const r = i === 5 ? 115 : 157;
    c.drawImage(
      icons,
      dark ? icons.width / 2 : 0,
      0,
      icons.width / 2,
      icons.height / 2,
      hx - r / 2,
      hy - r / 2,
      r,
      r,
    );
    label(v[0], hy + r / 2 + 34, 39, 456, "Khand", hx);
  }
  const scale = (end - top) / 940;
  const Y = (p: number) => top + p * scale;
  const stacked = i === 1 || i === 2;
  const titleSide = i === 4 || i === 7;
  const headingY = titleSide ? hy + 254 : i === 3 ? Y(355) : Y(44);
  label(
    v[1],
    headingY,
    titleSide ? 110 : Math.min(134, 120 * scale),
    titleSide ? 536 : width * 0.72,
    face,
    titleSide ? hx : x,
    accent,
  );
  if (stacked) rule(Y(148));
  for (let j = 0; j < 2; j++) {
    const cx = stacked ? x : x + (j ? 1 : -1) * width * 0.259;
    const k = j ? 11 : 8;
    const pos = stacked ? 227 + j * 238 : titleSide || i === 3 ? 52 : 211;
    const max = stacked ? width : width * 0.458;
    label(
      v[j ? 4 : 2],
      Y(pos),
      Math.min(110, scale * (stacked ? 96 : 86)),
      max,
      face,
      cx,
      accent,
    );
    const info = en ? [v[k + 2], v[k], v[k + 1]] : v.slice(k, k + 3);
    const rows = stacked ? [info.slice(0, 2).join(" "), info[2]] : info;
    rows.forEach((t, a) =>
      label(
        t,
        Y(pos + 88 + a * 48),
        Math.min(43, scale * 44),
        max,
        "Khand",
        cx,
      ),
    );
  }
  const date = stacked ? 685 : titleSide ? 410 : i === 3 ? 501 : 515;
  rule(Y(date - 63));
  label(
    [v[5], v[14]].filter(Boolean).join("  •  "),
    Y(date),
    Math.min(54, scale * 56),
    width,
    "Rozha",
  );
  label(v[16], Y(date + 58), Math.min(42, 44 * scale));
  const venue = stacked ? 795 : date + 155;
  label(v[6], Y(venue), Math.min(59, 57 * scale), width, "Rozha", x, accent);
  label(v[15], Y(venue + 51), Math.min(41, 42 * scale));
  const events = [17, 20].filter((k) =>
    v.slice(k, k + 3).some((t) => t.trim()),
  );
  const eventY = stacked ? 915 : titleSide ? 720 : 827;
  events.forEach((k, j) => {
    const cx = events.length === 1 ? x : x + (j ? 1 : -1) * width * 0.25;
    const max = events.length === 1 ? width : width * 0.47;
    label(v[k], Y(eventY), 42 * scale, max, "Names", cx, accent);
    label(
      [v[k + 1], v[k + 2]].filter(Boolean).join(" • "),
      Y(eventY + 48),
      38 * scale,
      max,
      "Khand",
      cx,
    );
  });
  const host = stacked ? 1040 : titleSide ? 897 : 959;
  if (v[23])
    label(
      (en ? "Hosted by • " : "निमंत्रक • ") + v[23],
      Y(host),
      46 * scale,
      width * 0.86,
      "Rozha",
    );
  label(v[7], Y(host + 50), 38 * scale, width * 0.76);
}
