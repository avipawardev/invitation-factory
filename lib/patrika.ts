import { Design } from "./collection";

export const sections = [
  { title: "श्रीगणेश व शीर्षक", en: "Blessing and heading", fields: [0, 1] },
  { title: "वराचा परिचय", en: "Groom and family", fields: [2, 8, 9, 10] },
  { title: "वधूचा परिचय", en: "Bride and family", fields: [4, 11, 12, 13] },
  {
    title: "विवाह मुहूर्त व स्थळ",
    en: "Wedding and venue",
    fields: [5, 14, 6, 15, 16],
  },
  {
    title: "हळद व स्वागत समारंभ",
    en: "Haldi and reception",
    fields: [17, 18, 19, 20, 21, 22],
  },
  { title: "निमंत्रक व संपर्क", en: "Hosts and contact", fields: [23, 7] },
];
export const mrLabels = [
  "मंगलाचरण",
  "शीर्षक",
  "वराचे नाव",
  "",
  "वधूचे नाव",
  "विवाह दिनांक",
  "विवाहस्थळ",
  "संपर्क / विशेष सूचना",
  "वराचे आई-वडील",
  "गाव, तालुका व जिल्हा",
  "नाते",
  "वधूचे आई-वडील",
  "गाव, तालुका व जिल्हा",
  "नाते",
  "शुभमुहूर्त",
  "संपूर्ण पत्ता",
  "आग्रहाचे निमंत्रण",
  "पहिला कार्यक्रम",
  "दिनांक व वेळ",
  "स्थळ",
  "दुसरा कार्यक्रम",
  "दिनांक व वेळ",
  "स्थळ",
  "निमंत्रक",
];
export const enLabels = [
  "Blessing",
  "Heading",
  "Groom",
  "",
  "Bride",
  "Wedding date",
  "Venue",
  "Contact or note",
  "Groom’s parents",
  "Groom’s hometown",
  "Relationship",
  "Bride’s parents",
  "Bride’s hometown",
  "Relationship",
  "Wedding time",
  "Full address",
  "Invitation message",
  "First ceremony",
  "Date and time",
  "Location",
  "Second ceremony",
  "Date and time",
  "Location",
  "Hosts",
];
export function details(en: boolean) {
  return en
    ? [
        "॥ श्री गणेशाय नमः ॥",
        "Wedding Invitation",
        "Atharva",
        "",
        "Aditi",
        "Sunday, 14 February 2027",
        "Royal Gardens",
        "",
        "Sunita & Rajesh Patil",
        "Wai, Satara",
        "Son of",
        "Anita & Sanjay Shinde",
        "Kothrud, Pune",
        "Daughter of",
        "6:15 PM",
        "Karve Road, Kothrud, Pune",
        "Please join us to bless the couple.",
        "Haldi",
        "13 February • 4 PM",
        "Patil residence, Wai",
        "Reception",
        "14 February • 7:30 PM",
        "Royal Gardens, Pune",
        "The Patil & Shinde families",
      ]
    : [
        "॥ श्री गणेशाय नमः ॥",
        "शुभविवाह",
        "चि. अथर्व",
        "",
        "चि. सौ. कां. अदिती",
        "रविवार, दि. १४ फेब्रुवारी २०२७",
        "श्री गणेश मंगल कार्यालय",
        "",
        "सौ. सुनीता व श्री. राजेश पाटील",
        "रा. वाई, ता. वाई, जि. सातारा",
        "यांचे ज्येष्ठ चिरंजीव",
        "सौ. अनिता व श्री. संजय शिंदे",
        "रा. कोथरूड, ता. हवेली, जि. पुणे",
        "यांची सुकन्या",
        "सायंकाळी ६ वा. १५ मि.",
        "कर्वे रोड, कोथरूड, पुणे",
        "आपण सहकुटुंब उपस्थित राहून वधूवरांस शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
        "हळदीचा समारंभ",
        "शनिवार, दि. १३ फेब्रुवारी, दु. ४ वा.",
        "पाटील निवास, वाई",
        "स्वागत व स्नेहभोजन",
        "रविवार, दि. १४ फेब्रुवारी, सायं. ७:३० वा.",
        "विवाहस्थळी",
        "समस्त पाटील व शिंदे परिवार",
      ];
}
export type Photos = (HTMLImageElement | undefined)[];
const cache = new Map<string, Promise<HTMLImageElement>>();
export function asset(src: string) {
  let promise = cache.get(src);
  if (!promise) {
    const image = new Image();
    image.src = src;
    promise = image
      .decode()
      .then(() => image)
      .catch((e) => {
        cache.delete(src);
        throw e;
      });
    cache.set(src, promise);
  }
  return promise;
}
export function background(
  c: CanvasRenderingContext2D,
  image: HTMLImageElement,
  tile: number,
) {
  const w = image.width / 2,
    split = tile >= 4 ? image.height * 0.48 : image.height * 0.5;
  const y = tile % 4 >= 2 ? split : 0;
  c.drawImage(
    image,
    (tile % 2) * w + 4,
    y + 4,
    w - 8,
    (y ? image.height - split : split) - 8,
    0,
    0,
    1200,
    1800,
  );
}
// Top and bottom bounds follow the painted decorations on each sheet.
const bounds = [
  [318, 1120, 830],
  [270, 1340, 810],
  [302, 1350, 830],
  [345, 1270, 790],
  [135, 1090, 754],
  [144, 1450, 808],
  [193, 1385, 805],
  [65, 1630, 866],
];
const inset = [310, 272, 405, 322, 300, 357, 170, 180];
export function wedding(
  c: CanvasRenderingContext2D,
  d: Design,
  v: string[],
  en: boolean,
  ink: string,
  icons: HTMLImageElement,
  photos: Photos,
  preview?: HTMLImageElement,
  face = "Names",
) {
  const [top, bottom, width] =
    d.tile === undefined
      ? [inset[d.frame], 1800 - inset[d.frame], d.frame === 4 ? 756 : 850]
      : bounds[d.tile];
  const scale = (bottom - top) / 1300;
  const Y = (n: number) => top + n * scale;
  const dark = parseInt(d.ink.slice(1, 3), 16) > 200;
  const accent = dark
    ? "#ffc968"
    : d.style === "Floral"
      ? "#a42d55"
      : "#a54217";
  const titleFont = en ? "Display" : face;
  const foil = c.createLinearGradient(190, 0, 1010, 0);
  foil.addColorStop(0, dark ? "#ffcb78" : ink);
  foil.addColorStop(0.48, dark ? "#fff0bc" : accent);
  foil.addColorStop(1, dark ? "#ffc56b" : ink);
  function line(
    text: string,
    pos: number,
    size: number,
    max = width,
    x = 600,
    font = "Khand",
    color: string | CanvasGradient = ink,
  ) {
    if (!text.trim()) return;
    const face = (n: number) => n + "px " + font + ", Display, Marathi, serif";
    c.font = face(size * Math.min(1.1, scale));
    const ratio = Math.min(1, max / c.measureText(text).width);
    if (ratio < 1)
      c.font = face(Math.max(27, size * Math.min(1.1, scale) * ratio));
    c.fillStyle = color;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, x, Y(pos), max);
  }
  function icon(n: number, x: number, y: number, r: number) {
    const w = icons.width / 2,
      h = icons.height / 2;
    c.drawImage(
      icons,
      (n % 2) * w,
      Math.floor(n / 2) * h,
      w,
      h,
      x - r / 2,
      Y(y) - r / 2,
      r,
      r,
    );
  }
  function portrait(i: number, x: number) {
    const img = photos[i] || preview;
    if (!img) return;
    const y = Y(144),
      r = Math.min(width * 0.128, 103 * scale);
    const sample = !photos[i];
    const side = sample ? img.height * 0.34 : Math.min(img.width, img.height);
    const cx = sample ? (i === 0 ? 0.66 : 0.46) : 0.5,
      cy = sample ? (i === 0 ? 0.29 : 0.44) : 0.5;
    c.save();
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.clip();
    c.drawImage(
      img,
      img.width * cx - side / 2,
      img.height * cy - side / 2,
      side,
      side,
      x - r,
      y - r,
      r * 2,
      r * 2,
    );
    c.restore();
    c.strokeStyle = "#dba54a";
    c.lineWidth = 7;
    c.stroke();
    c.beginPath();
    c.arc(x, y, r + 8, 0, Math.PI * 2);
    c.lineWidth = 2;
    c.stroke();
  }
  function divider(pos: number, len: number) {
    c.save();
    c.strokeStyle = accent;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(600 - len, Y(pos));
    c.lineTo(584, Y(pos));
    c.moveTo(616, Y(pos));
    c.lineTo(600 + len, Y(pos));
    c.stroke();
    c.translate(600, Y(pos));
    c.rotate(Math.PI / 4);
    c.fillStyle = accent;
    c.fillRect(-7, -7, 14, 14);
    c.restore();
  }
  const pair = d.portraits;
  const left = 600 - width * 0.258,
    right = 600 + width * 0.258;
  if (pair) {
    portrait(0, left);
    portrait(1, right);
  }
  icon(dark ? 1 : 0, 600, 81, 156 * scale);
  line(v[0], 190, 38, pair ? width * 0.218 : 460);
  const stacked = d.tile === undefined && [1, 5, 7].includes(d.frame);
  const titleFirst = stacked || d.frame === 6 || d.tile === 4 || d.tile === 6;
  const heading = titleFirst ? 328 : 640;
  const names = titleFirst ? 465 : 326;
  line(v[1], heading, 111, width * 0.72, 600, titleFont, foil);
  for (let i = 0; i < 2; i++) {
    const x = i ? right : left;
    const start = i ? 11 : 8;
    if (stacked) {
      const pos = 451 + i * 153;
      line(v[i ? 4 : 2], pos, 56, width * 0.8, 600, titleFont, foil);
      line(
        en
          ? [v[start + 2], v[start]].join(" ")
          : [v[start], v[start + 2]].join(" "),
        pos + 54,
        37,
        width * 0.88,
      );
      line(v[start + 1], pos + 94, 35, width * 0.78);
      continue;
    }
    const max = width * 0.397;
    line(v[i ? 4 : 2], names, 65, max, x, titleFont, foil);
    const lines = en
      ? [v[start + 2], v[start], v[start + 1]]
      : v.slice(start, start + 3);
    lines.forEach((value, j) => line(value, names + 66 + 44 * j, 39, max, x));
  }
  const dateY = stacked ? 765 : titleFirst ? 724 : 752;
  if (titleFirst) divider(stacked ? 729 : 675, 240);
  line(
    [v[5], v[14]].filter(Boolean).join("  •  "),
    dateY,
    48,
    width * 0.94,
    600,
    "Rozha",
  );
  line(v[16], dateY + 55, 38, width * 0.98);
  divider(dateY + 97, 276);
  const venueY = dateY + 143;
  line(
    en ? "Wedding venue" : "॥ विवाहस्थळ ॥",
    venueY,
    46,
    540,
    600,
    "Names",
    accent,
  );
  line(v[6], venueY + 56, 53, width, 600, "Rozha");
  line(v[15], venueY + 104, 39, d.tile === 7 ? 620 : width);
  const events = [17, 20].filter((i) =>
    v.slice(i, i + 3).some((s) => s.trim()),
  );
  const narrow = d.frame === 6 || [3, 5, 6, 7].includes(d.tile ?? -1);
  const eventWidth = narrow
    ? d.tile === 7
      ? 625
      : 685
    : d.frame === 4
      ? 700
      : width;
  events.forEach((i, j) => {
    const x =
      events.length === 1 ? 600 : 600 + (j ? 1 : -1) * eventWidth * 0.26;
    const w = events.length === 1 ? eventWidth : eventWidth * 0.47;
    line(v[i], 1065, 43, w, x, "Names", accent);
    line(v[i + 1], 1113, 37, w, x);
    line(v[i + 2], 1156, 36, w, x);
  });
  if (events.length === 2) {
    c.fillStyle = accent;
    c.fillRect(599, Y(1048), 2, 112 * scale);
  }
  const hostWidth =
    narrow || d.frame === 4 || d.tile === 0 ? 488 : width * 0.82;
  if (v[23])
    line(
      (en ? "Hosted by • " : "निमंत्रक • ") + v[23],
      1224,
      45,
      hostWidth,
      600,
      "Rozha",
    );
  line(v[7], 1275, 36, hostWidth);
}
