import type { Design } from "./collection";
const tones = [
  ["सुवर्ण", "#fff6df", "#ecd5ae", "#702625", "#ab762e"],
  ["दीपज्योत", "#393436", "#100f13", "#ffe8b3", "#e9b962"],
  ["चंदन", "#fffdf3", "#ffdfae", "#743416", "#bb7921"],
  ["नील", "#253952", "#081425", "#fff4dc", "#e1bc80"],
  ["शुभ्र", "#ffffff", "#dce6e6", "#28454b", "#967a48"],
  ["गुलाबी", "#fff7f3", "#edd1d3", "#75263f", "#ad7047"],
  ["हरित", "#204b42", "#0d2421", "#fcf0d7", "#dbb66d"],
  ["मखमल", "#6a2636", "#340f20", "#fff3db", "#f1b973"],
];
export const styles = [
  "स्मृती",
  "वंदन",
  "पुष्पहार",
  "समई",
  "चाफा",
  "स्मरण",
  "अर्पण",
  "प्रार्थना",
];
export function memorials(existing: Design[]): Design[] {
  return Array.from({ length: 64 }, (_, i) => {
    const theme = i % 8,
      frame = (theme + Math.floor(i / 8)) % 8;
    return {
      ...existing[theme],
      theme,
      frame,
      id: i < 8 ? existing[theme].id : "tribute-" + i,
      name: tones[theme][0] + " · " + styles[frame],
      ink: tones[theme][3],
    };
  });
}
export const tributeLabels = [
  [
    "शीर्षक",
    "दिवंगत व्यक्तीचे पूर्ण नाव",
    "स्मृतिसंदेश",
    "निधन दिनांक",
    "अंत्यविधी किंवा सभेचे स्थळ",
    "शोकाकुल परिवार",
    "संपर्क",
    "कार्यक्रम",
    "दिनांक व वेळ",
  ],
  [
    "Heading",
    "Full name",
    "Tribute",
    "Date of passing",
    "Venue",
    "Family",
    "Contact",
    "Service",
    "Date and time",
  ],
];
export const memories = [
  "घरातली प्रत्येक वस्तू जागेवर आहे, फक्त तुमची हाक ऐकू येत नाही.",
  "तुम्ही शिकवलेली माणुसकी जपताना रोज तुमची भेट होते.",
  "अजूनही एखादी आनंदाची बातमी आधी तुम्हालाच सांगावीशी वाटते.",
  "तुमची खुर्ची रिकामी आहे, पण तुमच्या गोष्टींनी घर अजूनही भरलेलं आहे.",
  "तुमच्या आठवणींचा दिवा आमच्या मनात सदैव तेवत राहील.",
  "तुमच्या हाताचा आधार आजही पावलोपावली जाणवतो.",
  "तुम्ही लावलेल्या रोपाला नवी पालवी फुटली की तुमची आठवण येते.",
  "तुम्ही दिलेलं प्रेम पुढे वाटत राहणं हीच आमची श्रद्धांजली.",
  "आई, तुझ्या हातची चव शोधताना तुझ्या मायेची आठवण येते.",
  "बाबा, कठीण वेळी आजही तुमचे शब्द मला धीर देतात.",
  "आजी, तुझ्या गोष्टी आता मी माझ्या मुलांना सांगतो तेव्हा तू जवळच असतेस.",
  "आजोबा, तुमचं बोट धरून चाललेली ती वाट आजही आठवते.",
];
export function tribute(en: boolean, d: Design) {
  return en
    ? [
        "In loving memory",
        "",
        "Your kindness and love will live on in our hearts.",
        "",
        "",
        "",
        "",
        "",
        "",
      ]
    : [
        "भावपूर्ण श्रद्धांजली",
        "",
        memories[(d.frame * 3 + d.theme * 2) % 8],
        "",
        "",
        "",
        "",
        "",
        "",
      ];
}
export function drawMemorial(
  c: CanvasRenderingContext2D,
  d: Design,
  v: string[],
  en: boolean,
  ink: string,
  face: string,
  art: HTMLImageElement,
  photo: HTMLImageElement | undefined,
  crop: number[],
  sample: boolean,
  portraits?: HTMLImageElement,
) {
  const [, paper, edge, , gold] = tones[d.theme],
    f = d.frame;
  const fill = c.createRadialGradient(600, 380, 10, 600, 690, 1190);
  fill.addColorStop(0, paper);
  fill.addColorStop(1, edge);
  c.fillStyle = fill;
  c.fillRect(0, 0, 1200, 1800);
  c.strokeStyle = gold;
  for (const m of [32, 45]) {
    c.lineWidth = m === 32 ? 4 : 1;
    c.strokeRect(m, m, 1200 - 2 * m, 1800 - 2 * m);
  }
  for (const x of [60, 1140])
    for (const y of [60, 1740]) {
      c.save();
      c.translate(x, y);
      c.scale(x === 60 ? 1 : -1, y === 60 ? 1 : -1);
      c.lineWidth = 3;
      c.stroke(
        new Path2D(
          "M0 150 Q0 24 71 24 Q128 24 84 0 M150 0 Q24 0 24 71 Q24 128 0 84 M0 0 Q65 0 65 65 Q0 65 0 0",
        ),
      );
      c.restore();
    }
  function line(
    t: string,
    y: number,
    size: number,
    font = "Khand",
    color = ink,
    width = 984,
  ) {
    if (!t) return;
    c.fillStyle = color;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = size + "px " + font + ", Display, Marathi, serif";
    c.fillText(t, 600, y, width);
  }
  function rule(y: number) {
    c.strokeStyle = gold;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(282, y);
    c.lineTo(918, y);
    c.stroke();
    c.save();
    c.translate(600, y);
    c.rotate(Math.PI / 4);
    c.fillStyle = gold;
    c.fillRect(-10, -10, 20, 20);
    c.restore();
  }
  const below = [0, 3, 5, 7].includes(f),
    cy = below ? 460 : 637;
  const rx = [1, 3, 7].includes(f) ? 248 : 286,
    ry = f === 0 ? 286 : 310;
  c.save();
  c.translate(600, cy);
  c.strokeStyle = gold;
  c.globalAlpha = 0.23;
  c.lineWidth = 2;
  for (let j = 0; j < 72; j++) {
    c.rotate(Math.PI / 36);
    c.stroke(new Path2D("M0 -270 Q-55 -335 0 -406 Q55 -335 0 -270"));
  }
  c.restore();
  const path = new Path2D();
  if (f === 5 || f === 6)
    path.roundRect(
      600 - rx,
      cy - ry,
      rx * 2,
      ry * 2,
      f === 5 ? 30 : [280, 280, 16, 16],
    );
  else path.ellipse(600, cy, rx, ry, 0, 0, 2 * Math.PI);
  c.save();
  c.clip(path);
  c.fillStyle = "#e6ded2";
  c.fillRect(280, cy - 340, 640, 680);
  if (photo) {
    const scale =
        Math.max((2 * rx) / photo.width, (2 * ry) / photo.height) * crop[0],
      w = photo.width * scale,
      h = photo.height * scale;
    c.drawImage(
      photo,
      600 - rx - (w - 2 * rx) * crop[1],
      cy - ry - (h - 2 * ry) * crop[2],
      w,
      h,
    );
  } else if (portraits) {
    const index = (d.theme + 2 * f) % 4,
      w = portraits.width / 2,
      h = portraits.height / 2;
    c.drawImage(
      portraits,
      (index % 2) * w + 4,
      Math.floor(index / 2) * h + 4,
      w - 8,
      h - 8,
      600 - ry,
      cy - ry,
      ry * 2,
      ry * 2,
    );
  }
  c.restore();
  c.strokeStyle = gold;
  c.lineWidth = 12;
  c.stroke(path);
  const ornament = (n: number, x: number, y: number, size: number) => {
    const [sx, sy, w, h] = [
      [10, 3, 586, 582],
      [601, 185, 645, 354],
      [116, 589, 324, 659],
      [447, 771, 805, 312],
    ][n];
    const scale = size / Math.max(w, h);
    c.drawImage(
      art,
      sx,
      sy,
      w,
      h,
      x - (w * scale) / 2,
      y - (h * scale) / 2,
      w * scale,
      h * scale,
    );
  };
  if (f === 0) ornament(0, 600, cy, 800);
  if ([1, 3, 7].includes(f))
    for (const x of [189, 1011]) ornament(2, x, cy + 75, 390);
  if ([2, 7].includes(f)) ornament(1, 600, cy + 219, 523);
  if ([4, 5, 6].includes(f)) ornament(3, 600, cy + 275, 382);
  line(v[0], below ? 942 : 178, 94, face, ink, 785);
  if (!below) rule(259);
  const index = (d.theme + 2 * f) % 4;
  const name =
    v[1] ||
    (sample
      ? (en
          ? ["Vijay Patil", "Sumati Joshi", "Malati Desai", "Madhav Shinde"]
          : ["कै. विजय पाटील", "कै. सुमती जोशी", "कै. मालती देसाई", "कै. माधव शिंदे"])[
          index
        ]
      : "");
  const rows: [string, number, string][] = [];
  function wrap(value: string, size: number, font: string, max: number) {
    if (!value.trim()) return;
    c.font = size + "px " + font + ", Display, Marathi, serif";
    let parts = [value];
    if (c.measureText(value).width > max) {
      const breaks = Array.from(value.matchAll(/\s+/g), (m) => m.index!).filter(
        (i) => i > 3 && i < value.length - 1,
      );
      const at = breaks.sort(
        (a, b) =>
          Math.abs(a - value.length / 2) - Math.abs(b - value.length / 2),
      )[0];
      if (at) parts = [value.slice(0, at), value.slice(at + 1)];
    }
    for (const t of parts) {
      const fit = Math.min(
        size,
        (size * max) / Math.max(1, c.measureText(t).width),
      );
      rows.push([t, Math.max(34, fit), font]);
    }
  }
  wrap(name, 79, "Names", 970);
  if (v[3])
    rows.push([(en ? "Passed away • " : "निधन • ") + v[3], 47, "Khand"]);
  rows.push(["", 26, ""]);
  wrap(v[2], 54, "Marathi", 925);
  const service = [v[7], v[8]].filter(Boolean).join(" • ");
  if (service || v[4]) rows.push([service, 52, "Names"]);
  if (v[4]) rows.push([v[4], 46, "Khand"]);
  if (v[5]) rows.push([(en ? "Family • " : "शोकाकुल • ") + v[5], 52, "Names"]);
  if (v[6]) rows.push([v[6], 39, "Khand"]);
  const height = rows.reduce((h, [, size]) => h + size * 1.48, 0);
  const scale = Math.min(1, 660 / height),
    gap = Math.min(58, (660 - height * scale) / rows.length);
  let y = 1020 + gap * 0.65;
  for (const [t, size, font] of rows) {
    const h = size * scale * 1.48;
    if (font) line(t, y + h / 2, size * scale, font);
    else rule(y + h / 2);
    y += h + gap;
  }
  if (y < 1660) ornament(3, 600, 1615, 345);
}
