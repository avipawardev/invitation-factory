import { memorials } from "./memorial";
import { events } from "./events";
export const themes = [
  ["Lotus", "Floral", "#fceadc", "#8b2942", "#cb546b", "#698564", "#bc8538"],
  ["Sapphire", "Royal", "#122844", "#ffedc5", "#437db0", "#88c1be", "#e7b968"],
  [
    "Genda",
    "Traditional",
    "#fff6d4",
    "#982d18",
    "#f08414",
    "#457448",
    "#d19b16",
  ],
  ["Olive", "Minimal", "#eef1e4", "#243d35", "#617d57", "#a8b48a", "#b28a48"],
  ["Gulab", "Floral", "#631e35", "#fff3d9", "#d96a85", "#84a883", "#efc082"],
  [
    "Paithani",
    "Traditional",
    "#183e37",
    "#ffe9bc",
    "#df546f",
    "#63b39d",
    "#f1bc60",
  ],
  ["Pearl", "Minimal", "#fffaf2", "#623e32", "#ae7554", "#d5b698", "#bc904e"],
  ["Amethyst", "Royal", "#332044", "#ffebcf", "#a185cb", "#c394bc", "#e4c481"],
];
export const frames = [
  "Arch",
  "Garden",
  "Medallion",
  "Garland",
  "Wreath",
  "Pavilion",
];
export type Design = {
  id: string;
  name: string;
  style: string;
  ink: string;
  theme: number;
  frame: number;
  heritage?: number;
  tile?: number;
  portraits?: boolean;
  scene?: number;
  layout?: "crest" | "arch" | "lake" | "wide" | "cameo";
  event?: number;
  series?: number;
  occasion?: string;
};
function compose(theme: number, frame: number): Design {
  const [title, style, , ink] = themes[theme];
  return {
    id: (title + "-" + frames[frame]).toLowerCase(),
    name: title + " " + frames[frame],
    theme,
    frame,
    ink,
    style,
  };
}
const illustrated: Design[] = [
  ["marigold", "Marigold Mandap", "Traditional", "#982e19"],
  ["rajwada", "Royal Rajwada", "Royal", "#ffe2a3"],
  ["rose", "Blush Garden", "Floral", "#903852"],
  ["mor", "Peacock Courtyard", "Traditional", "#075952"],
].map(([id, name, style, ink], tile) => ({
  id,
  name,
  style,
  ink,
  tile,
  theme: 0,
  frame: 0,
}));
const patrika: Design[] = [
  ["peshwai", "पेशवाई सोहळा", "Royal", "#ffe4af"],
  ["suvarna", "सुवर्ण महाल", "Royal", "#732b16"],
  ["mogra", "मोगरा आणि झेंडू", "Floral", "#781c46"],
  ["samai", "मंगल समई", "Traditional", "#ffdfa2"],
].map(([id, name, style, ink], i) => ({
  id,
  name,
  style,
  ink,
  tile: 4 + i,
  theme: 0,
  frame: 0,
}));
const portraits: Design[] = [...patrika, illustrated[1]].map((d, i) => ({
  ...d,
  id: d.id + "-portraits",
  name:
    ["राजेशाही जोडी", "सोनपावले", "फुलांचा साज", "रेशीमगाठ", "राजवाडा"][i] +
    " · फोटो",
  portraits: true,
}));
const motifs = ["कमळ", "नीलम", "झेंडू", "पर्ण", "गुलाब", "पैठणी", "मोती", "जांभळा"];
const artisan = Array.from({ length: 16 }, (_, i) => {
  const theme = i % 8,
    mandala = i < 8;
  return {
    ...compose(theme, mandala ? 6 : 7),
    id: themes[theme][0].toLowerCase() + (mandala ? "-rangoli" : "-zari"),
    name: motifs[theme] + (mandala ? " रांगोळी" : " जरी"),
  };
});
const scenes = ["गुलाब", "सप्तपदी", "चांदणे", "वसंत", "हळद"];
const formats = ["crest", "arch", "lake", "cameo", "wide"] as const;
const sceneDesigns: Design[] = Array.from({ length: 25 }, (_, i) => {
  const scene = i % 5;
  const format = (Math.floor(i / 5) + scene) % 5;
  const layout = formats[format];
  const palette = ["#67122b", "#154d40", "#162745", "#632350", "#863516"][
    scene
  ];
  return {
    id: "vivah-" + scene + "-" + layout,
    name:
      scenes[scene] +
      " · " +
      ["तोरण", "कमान", "क्षितिज", "मुद्रा", "विस्तार"][format],
    scene,
    layout,
    theme: scene,
    frame: format,
    style: ["Floral", "Traditional", "Royal", "Floral", "Traditional"][scene],
    ink: palette,
  };
});
const portraitScenes = sceneDesigns.filter((d) => d.layout !== "wide");
const landscapeScenes = sceneDesigns.filter((d) => d.layout === "wide");
const heritage: Design[] = [
  ["mandap", "मंगल अंगण", "#70311a"],
  ["shela", "पैठणी शेला", "#ffdc92"],
  ["thushi", "सुवर्ण ठुशी", "#ffe1a7"],
  ["ganaraya", "श्री गणराया", "#511368"],
  ["swarajya", "स्वराज्य", "#752907"],
  ["raigad", "रायगड", "#ffdf9b"],
  ["sahyadri", "सह्याद्री", "#74260f"],
  ["rajmudra", "राजवैभव", "#ffdf96"],
].map(([id, name, ink], heritage) => ({
  id,
  name,
  ink,
  heritage,
  theme: 0,
  frame: 0,
  style: heritage >= 4 ? "Maratha" : "Traditional",
}));
export const designs: Design[] = [
  ...heritage,
  ...portraitScenes.slice(0, 4),
  ...landscapeScenes.slice(0, 2),
  ...patrika,
  ...portraitScenes.slice(4, 8),
  ...landscapeScenes.slice(2, 4),
  portraits[3],
  artisan[5],
  artisan[8],
  portraits[2],
  ...artisan.filter((_, i) => i !== 5 && i !== 8).slice(0, 2),
  portraits[0],
  portraits[1],
  ...artisan.filter((_, i) => i !== 5 && i !== 8).slice(2),
  portraits[4],
  ...portraitScenes.slice(8, 12),
  landscapeScenes[4],
  ...portraitScenes.slice(12),
  ...illustrated,
  ...Array.from({ length: 48 }, (_, i) =>
    compose(i % 8, (Math.floor(i / 8) + (i % 8)) % 6),
  ),
];
const standard: Design[] = Array.from({ length: 8 }, (_, variant) =>
  events.map(([slug, name, occasion], event) => {
    const theme =
      event === 13
        ? [3, 1, 6, 7, 5, 4, 0, 2][variant]
        : (variant + [0, 3, 6, 5, 1, 2, 2, 6, 4, 0, 7, 5, 4, 3, 2][event]) % 8;
    const frame = (event + variant * 3) % 8;
    const old: Record<string, string> = {
      engagement: "engagement-sweet-pink",
      naming: "naming-pastel-tender",
      grahapravesh: "grahapravesh-sacred-green",
      haldi: "haldi-turmeric-joy",
    };
    return {
      ...compose(theme, frame),
      event,
      occasion,
      id: variant === 0 && old[slug] ? old[slug] : slug + "-" + theme,
      name: name + " · " + themes[theme][0],
    };
  }),
).flat();
const special = [2, 3].flatMap((event) =>
  Array.from({ length: 30 }, (_, series) => {
    const naming = event === 2;
    const art = series % 6,
      format = (Math.floor(series / 6) + art) % 5;
    const names = naming
      ? ["पाळणा", "राजपुत्र", "झेंडू", "चांदणी", "गुलाब", "मोरपंख"]
      : ["पर्णकुटी", "मयूर", "तोरण", "देवघर", "कमळ", "पैठणी"];
    const theme = [3, 4, 2, 6, 0, 5][art];
    const ink =
      (naming
        ? ["#803922", "#ffe3a2", "#852311", "#244575"]
        : ["#134935", "#811d3c", "#982b0d", "#792817"])[art] ||
      themes[theme][3];
    return {
      ...compose(theme, art === 4 ? 1 : 6),
      series,
      event,
      ink,
      occasion: events[event][2],
      id: events[event][0] + "-utsav-" + series,
      name: names[art] + " · " + ["मंगल", "उत्सव", "आनंद", "शुभक्षण", "स्नेह"][format],
    };
  }),
);
export const occasions = [
  ...memorials(standard.filter((d) => d.event === 13)),
  ...special,
  ...standard.filter((d) => d.event !== 13),
];
export const aliases: Record<string, string> = {
  "rose-marathi": "rose",
  "mor-english": "mor",
  "marigold-english": "marigold",
  "rajwada-english": "rajwada",
  "wedding-paithani-royal": "paithani-arch",
  "wedding-puneri-simple": "pearl-medallion",
  "wedding-konkani-coastal": "mor",
};

export function defaultEnglish(d: Design) {
  return (designs.indexOf(d) + 1) % 10 === 0 && !d.occasion;
}
