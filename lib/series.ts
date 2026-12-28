import type { Design } from "./collection";
import { decorate } from "./ornaments";

export function drawSeries(
  c: CanvasRenderingContext2D,
  d: Design,
  v: string[],
  en: boolean,
  ink: string,
  face: string,
  icons: HTMLImageElement,
  bg?: HTMLImageElement,
  photo?: HTMLImageElement,
) {
  const n = d.series!,
    art = n % 6,
    format = (Math.floor(n / 6) + art) % 5,
    baby = d.event === 2;
  if (bg) {
    const w = bg.width / 2,
      h = bg.height / 2;
    c.drawImage(
      bg,
      (art % 2) * w + 4,
      Math.floor(art / 2) * h + 4,
      w - 8,
      h - 8,
      0,
      0,
      1200,
      1800,
    );
  } else decorate(c, d);
  // Reserve the illustrated part of each frame before laying out text.
  const [top, end, width] = (baby
    ? [
        [467, 1570, 930],
        [450, 1580, 948],
        [220, 1230, 950],
        [267, 1310, 925],
      ]
    : [
        [150, 1220, 827],
        [95, 1250, 942],
        [349, 1280, 960],
        [225, 1480, 750],
      ])[art] || [280, 1490, 790];
  const k = (end - top) / 1200,
    y = (p: number) => top + p * k;
  const dark = art === 5 || (baby && art === 1);
  const accent = dark ? "#ffda83" : baby && art === 3 ? "#424188" : "#961d30";
  const gold = dark ? "#ffcf74" : "#b57e29";
  function line(
    t: string,
    p: number,
    size: number,
    font = "Khand",
    color = ink,
    max = width,
    x = 600,
  ) {
    if (!t) return;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = color;
    c.font = size * k + "px " + font + ", Display, Marathi, serif";
    c.fillText(t, x, y(p), max);
  }
  function plaque(p: number, w: number) {
    c.beginPath();
    c.roundRect(600 - w / 2, y(p) - 42 * k, w, 84 * k, 42 * k);
    c.fillStyle = dark ? "#ffdda1" : d.ink;
    c.fill();
    c.strokeStyle = gold;
    c.lineWidth = 3;
    c.stroke();
  }
  function separator(p: number) {
    c.save();
    c.translate(600, y(p));
    c.strokeStyle = gold;
    c.lineWidth = 2;
    c.stroke(
      new Path2D(
        "M-252 0H-18 M18 0H252 M-13 0 Q-55 -29 -76 0 Q-55 29 -13 0 M13 0 Q55 -29 76 0 Q55 29 13 0",
      ),
    );
    c.rotate(Math.PI / 4);
    c.fillStyle = gold;
    c.fillRect(-8, -8, 16, 16);
    c.restore();
  }
  const r = 77 * k;
  if (photo) {
    const side = Math.min(photo.width, photo.height);
    c.save();
    c.beginPath();
    c.arc(600, y(79), r, 0, 2 * Math.PI);
    c.clip();
    c.drawImage(
      photo,
      (photo.width - side) / 2,
      (photo.height - side) / 2,
      side,
      side,
      600 - r,
      y(79) - r,
      r * 2,
      r * 2,
    );
    c.restore();
    c.strokeStyle = gold;
    c.lineWidth = 4;
    c.stroke();
  } else {
    const w = icons.width / 4,
      h = icons.height / 4;
    const symbol = art >= 4 ? (baby ? 2 : 3) : 8;
    c.drawImage(
      icons,
      (symbol % 4) * w,
      Math.floor(symbol / 4) * h,
      w,
      h,
      600 - r,
      y(79) - r,
      2 * r,
      2 * r,
    );
  }
  line(v[9], 188, 40, "Khand", ink, 520);
  const reversed = format === 3;
  const heading = reversed ? 432 : 324;
  if (format === 4) plaque(heading, width * 0.98);
  line(
    v[0],
    heading,
    format === 4 ? 53 : 112,
    face,
    format === 4 ? (dark ? "#65251e" : "#fff9df") : accent,
    width * 0.91,
  );
  line(v[1], reversed ? 292 : 453, 56, "Rozha");
  line(v[2], 532, 45);
  separator(600);
  const label = (a: string, b: string) => (en ? a : b);
  const ribbon = format === 1 || format === 3;
  if (ribbon) plaque(692, width * 0.96);
  line(
    v[3],
    692,
    48,
    "Rozha",
    ribbon ? (dark ? "#5f2416" : "#fffaf0") : ink,
    width * 0.9,
  );
  const meal = v[7] ? label("Meal", "स्नेहभोजन") + " • " + v[7] : "";
  const narrow = !baby && (art === 0 || art === 3);
  const safe = narrow ? 510 : width;
  const columns = (format === 2 || format === 4) && !narrow;
  if (columns) {
    line(
      label("Venue", "स्थळ"),
      829,
      51,
      "Names",
      accent,
      width * 0.45,
      600 - width * 0.25,
    );
    line(v[4], 909, 48, "Rozha", ink, width * 0.45, 600 - width * 0.25);
    line(v[8], 970, 41, "Khand", ink, width * 0.45, 600 - width * 0.25);
    line(
      label("Meal", "स्नेहभोजन"),
      829,
      51,
      "Names",
      accent,
      width * 0.45,
      600 + width * 0.25,
    );
    line(v[7], 920, 45, "Khand", ink, width * 0.45, 600 + width * 0.25);
    c.fillStyle = gold;
    c.fillRect(599, y(793), 2, 195 * k);
  } else {
    line(meal, 789, 46, "Khand", ink, safe);
    line(label("Venue", "॥ स्थळ ॥"), 881, 49, "Names", accent, safe);
    line(v[4], 952, 53, "Rozha", ink, safe);
    line(v[8], 1014, 42, "Khand", ink, safe);
  }
  line(
    v[5] ? label("Hosts", "निमंत्रक") + " • " + v[5] : "",
    1102,
    48,
    "Rozha",
    accent,
    safe,
  );
  line(v[6], 1170, 40, "Khand", ink, safe);
}
