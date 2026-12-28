import { Design, themes } from "./collection";

// Draw in 1200 × 1800 print coordinates so thumbnails and exports match.
export function decorate(c: CanvasRenderingContext2D, d: Design) {
  const [, , paper, , petal, leaf, gold] = themes[d.theme];
  const tau = Math.PI * 2;
  function at(x: number, y: number, angle: number, paint: () => void) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    paint();
    c.restore();
  }
  function shape(path: string, fill = "", width = 3, stroke = gold) {
    const p = new Path2D(path);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (width) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(p);
    }
  }
  function oval(
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    line = 0,
  ) {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, tau);
    if (color) {
      c.fillStyle = color;
      c.fill();
    }
    if (line) {
      c.lineWidth = line;
      c.strokeStyle = gold;
      c.stroke();
    }
  }
  function radial(count: number, fn: (i: number) => void) {
    for (let i = 0; i < count; i++) at(0, 0, (tau * i) / count, () => fn(i));
  }
  function bloom(x: number, y: number, r: number) {
    at(x, y, 0, () => {
      c.scale(r / 100, r / 100);
      switch (d.theme) {
        case 0:
          for (let i = 3; i >= 0; i--)
            for (const sign of i ? [1, -1] : [1])
              at(0, 40, i * sign * 0.44, () => {
                shape(
                  "M0 0 Q-53 -49 0 -131 Q53 -49 0 0",
                  i % 2 ? petal : "#ed99a2",
                  3,
                  paper,
                );
              });
          shape("M-94 39 Q0 102 94 39 Q0 43 -94 39", leaf);
          break;
        case 1:
        case 7:
          radial(d.theme === 1 ? 8 : 12, (i) => {
            shape("M0 -8 L-23 -59 L0 -100 L23 -59 Z", i % 2 ? petal : paper);
            oval(0, -57, 6, 16, gold);
          });
          oval(0, 0, 26, 26, leaf, 4);
          break;
        case 2:
          for (let j = 0; j < 4; j++)
            radial(22 - j * 4, () =>
              oval(0, 72 - j * 19, 14, 28, j % 2 ? "#ffba0d" : petal, 2),
            );
          break;
        case 3:
          radial(5, () => {
            oval(0, 43, 18, 48, leaf);
            oval(0, 42, 2, 44, petal);
          });
          break;
        case 4:
          for (let j = 0; j < 4; j++)
            radial(9 - j, () =>
              oval(
                0,
                68 - j * 18,
                35 - j * 4,
                28,
                j % 2 ? petal : "#f2adac",
                2,
              ),
            );
          break;
        case 5:
          radial(6, () => {
            shape("M0 0 Q-56 -66 0 -102 Q56 -66 0 0", leaf);
            oval(0, -58, 19, 29, "#163566", 5);
            oval(0, -51, 9, 15, petal);
          });
          break;
        case 6:
          radial(12, () => shape("M0 0 Q-30 -76 0 -100 Q30 -76 0 0", "", 2));
          break;
      }
      oval(0, d.theme === 0 ? 38 : 0, 12, 12, gold);
    });
  }
  function vine(length: number) {
    shape("M0 0 V" + length, "", 4);
    for (let y = 18; y < length; y += 48)
      for (const s of [-1, 1])
        at(0, y, s * 0.9, () => {
          shape("M0 0 Q-20 -25 0 -58 Q20 -25 0 0", leaf, 1);
          shape("M0 0 V-48", "", 1);
        });
  }
  function cluster(x: number, y: number, r: number) {
    at(x, y, 0, () => {
      radial(8, () => oval(0, r * 0.89, r * 0.14, r * 0.46, leaf, 2));
      bloom(0, 0, r);
    });
  }
  c.fillStyle = paper;
  c.fillRect(0, 0, 1200, 1800);
  c.strokeStyle = gold;
  c.lineWidth = 3;
  c.strokeRect(32, 32, 1136, 1736);
  c.lineWidth = 1;
  c.strokeRect(43, 43, 1114, 1714);
  for (let i = 0; i < 2; i++)
    at(600, 900, i * Math.PI, () => {
      c.translate(-600, -900);
      switch (d.frame) {
        case 0:
          shape(
            "M96 940 V497 Q96 267 316 252 Q511 221 600 86 Q689 221 884 252 Q1104 267 1104 497 V940",
            "",
            8,
          );
          for (let j = 0; j < 5; j++)
            bloom(109 + j * 72, 110 + (j % 2) * 40, 49 - j * 5);
          cluster(600, 218, 70);
          break;
        case 1:
          at(110, 120, 0, () => vine(825));
          at(122, 112, -Math.PI / 2, () => vine(770));
          [
            [140, 144, 118],
            [332, 112, 82],
            [115, 350, 71],
            [519, 111, 47],
            [110, 542, 56],
            [230, 259, 59],
          ].forEach(([x, y, r]) => cluster(x, y, r));
          break;
        case 2:
          at(600, 12, 0, () => {
            for (const r of [184, 275, 294, 343]) oval(0, 0, r, r, "", 3);
            radial(36, () => {
              shape("M0 294 Q-48 339 0 374 Q48 339 0 294", petal);
              oval(0, 332, 8, 8, gold);
            });
            radial(18, () => bloom(0, 230, 41));
            bloom(0, 28, 152);
          });
          cluster(118, 124, 70);
          cluster(1082, 124, 70);
          break;
        case 3:
          for (let j = 0; j <= 16; j++) {
            const x = 88 + j * 64,
              y = 110 + 88 * Math.abs(Math.sin((j * Math.PI) / 8));
            shape("M" + x + " 44 V" + y);
            bloom(x, y, 38);
            if (j < 2 || j > 14) {
              const end = j === 0 || j === 16 ? 602 : 426;
              at(x, y + 40, 0, () => vine(end - y - 64));
              bloom(x, end, 45);
            }
          }
          cluster(600, 220, 89);
          break;
        case 4:
          oval(600, 900, 502, 780, "", 4);
          oval(600, 900, 527, 817, "", 2);
          for (let j = -7; j <= 7; j++) {
            const t = j * 0.155;
            at(600 + 512 * Math.sin(t), 900 - 792 * Math.cos(t), t, () => {
              oval(38, 8, 51, 14, leaf, 1);
              bloom(0, 0, j % 2 ? 27 : 51);
            });
          }
          cluster(600, 146, 105);
          break;
        case 6:
          for (const x of [35, 1165]) {
            at(x, 42, 0, () => {
              for (const radius of [155, 246, 300, 315])
                oval(0, 0, radius, radius, "", 4);
              radial(36, () => {
                shape("M0 153 Q-40 208 0 244 Q40 208 0 153", petal);
                oval(0, 202, 6, 17, gold);
                bloom(0, 277, 24);
                shape("M0 314 l-13 12 13 31 13 -31 Z", leaf);
              });
              cluster(0, 0, 126);
            });
            for (let j = 0; j < 7; j++)
              bloom(x === 35 ? 87 : 1113, 430 + 72 * j, 28);
          }
          break;
        case 7:
          for (const x of [95, 1105]) {
            at(x, 42, 0, () => {
              shape("M-51 0 V860 M51 0 V860", "", 5);
              for (let j = 0; j < 8; j++)
                at(0, 54 + j * 107, 0, () => {
                  shape("M0 -54 L51 0 0 54 -51 0 Z", petal);
                  bloom(0, 0, 32);
                  oval(0, 0, 10, 10, gold);
                });
            });
          }
          for (let i = 0; i < 15; i++) {
            const x = 187 + i * 59,
              y = 82 + Math.sin((i * Math.PI) / 7) ** 2 * 88;
            shape("M" + x + " 42 V" + y, "", 3);
            bloom(x, y, 32);
            oval(x, y + 48, 6, 13, gold);
          }
          break;
        case 5:
          shape("M124 946 V332 H1076 V946 M82 946 V280 H1118 V946", "", 6);
          for (let j = 0; j < 13; j++) bloom(120 + j * 80, 304, 30);
          for (let j = 0; j < 7; j++) {
            const x = 210 + j * 130;
            at(x, 260, 0, () => {
              shape("M-61 0 Q-79 -48 0 -98 Q79 -48 61 0 Z", petal);
              oval(0, -107, 7, 14, gold);
              bloom(0, -37, 28);
            });
          }
          cluster(110, 301, 76);
          cluster(1090, 301, 76);
          break;
      }
    });
}
