import type { Design } from "./collection";
// Slug, English and Marathi titles, featured names and invitation copy.
export const events = [
  [
    "engagement",
    "Engagement",
    "साखरपुडा",
    "अथर्व आणि अदिती",
    "Atharva & Aditi",
    "आमच्या साखरपुड्याला उपस्थित राहून आशीर्वाद द्यावेत.",
    "Join us as we exchange rings.",
  ],
  [
    "baby-shower",
    "Baby Shower",
    "डोहाळे जेवण",
    "सौ. श्रेया पाटील",
    "Shreya Patil",
    "होणाऱ्या आईचे लाड करायला नक्की या!",
    "Join us to celebrate the mother-to-be.",
  ],
  [
    "naming",
    "Naming Ceremony",
    "नामकरण सोहळा",
    "आमच्या चिमुकल्याचे बारसे",
    "Our little one",
    "बाळाचे नाव ऐकायला आणि आशीर्वाद द्यायला या.",
    "Join us as we name our little one.",
  ],
  [
    "grahapravesh",
    "Housewarming",
    "वास्तुशांती व गृहप्रवेश",
    "आमचे नवे घर",
    "Our new home",
    "आमच्या नव्या घराच्या वास्तुशांतीसाठी सहकुटुंब यावे.",
    "Come warm our new home with your blessings.",
  ],
  [
    "save-date",
    "Save the Date",
    "लग्नाची तारीख ठरली!",
    "अथर्व आणि अदिती",
    "Atharva & Aditi",
    "हा दिवस आमच्यासाठी राखून ठेवा.",
    "Save the day for our wedding.",
  ],
  [
    "jagran",
    "Jagran Gondhal",
    "जागरण गोंधळ",
    "येळकोट येळकोट जय मल्हार",
    "Jai Malhar",
    "कुलदैवताच्या जागरण गोंधळासाठी सहकुटुंब यावे.",
    "Please join our family for the devotional gathering.",
  ],
  [
    "satyanarayan",
    "Satyanarayan Puja",
    "श्री सत्यनारायण महापूजा",
    "सप्रेम निमंत्रण",
    "You are invited",
    "कथाश्रवण व तीर्थप्रसादासाठी सहकुटुंब यावे.",
    "Join us for the katha and prasad.",
  ],
  [
    "parinay",
    "Mangal Parinay",
    "मंगल परिणय",
    "अथर्व आणि अदिती",
    "Atharva & Aditi",
    "आमच्या मंगल परिणय सोहळ्यास आपली उपस्थिती प्रार्थनीय आहे.",
    "Please celebrate our marriage with us.",
  ],
  [
    "ganesh",
    "Ganesh Chaturthi",
    "श्री गणेशचतुर्थी",
    "गणपती बाप्पा मोरया!",
    "Ganpati Bappa Morya!",
    "आमच्या बाप्पाच्या दर्शनासाठी व आरतीसाठी नक्की या.",
    "Join our family for darshan and aarti.",
  ],
  [
    "birthday",
    "Birthday",
    "वाढदिवसाचे निमंत्रण",
    "आरवचा पहिला वाढदिवस",
    "Aarav turns one",
    "केक कापायला आणि धमाल करायला नक्की या!",
    "Come for cake, games and a little birthday magic!",
  ],
  [
    "new-year",
    "New Year",
    "नववर्षाच्या शुभेच्छा",
    "२०२७",
    "2027",
    "नवे वर्ष आनंद, आरोग्य व समृद्धी घेऊन येवो!",
    "Wishing you good health and happiness this year.",
  ],
  [
    "anniversary",
    "Anniversary",
    "लग्नाचा वाढदिवस",
    "स्नेहा आणि अक्षय",
    "Sneha & Akshay",
    "सहजीवनाचा आनंद साजरा करण्यासाठी आपण आवर्जून यावे.",
    "Celebrate another year of togetherness with us.",
  ],
  [
    "diwali",
    "Diwali",
    "दीपावलीच्या शुभेच्छा",
    "शुभ दीपावली",
    "Happy Diwali",
    "दिव्यांच्या प्रकाशाने आपले आयुष्य उजळून निघो!",
    "May the light of Diwali brighten your home.",
  ],
  [
    "shradhanjali",
    "Shradhanjali",
    "भावपूर्ण श्रद्धांजली",
    "कै. श्री. माधव पाटील",
    "In memory of Madhav Patil",
    "आपल्या आठवणी सदैव आमच्या मनात राहतील.",
    "Your memory will always be with us.",
  ],
  [
    "haldi",
    "Haldi",
    "हळदीचा समारंभ",
    "अथर्व आणि अदिती",
    "Atharva & Aditi",
    "हळदीच्या रंगात रंगायला सहकुटुंब या!",
    "Join our families for the Haldi ceremony.",
  ],
];
export function eventText(d: Design, en: boolean) {
  if (d.series !== undefined) {
    const baby = d.event === 2;
    return en
      ? [
          baby ? "Naming Ceremony" : "Vastu Shanti",
          baby ? "Our little one's naming day" : "Our new home",
          "Please join us with your family and bless this new beginning.",
          "Sunday, 14 February 2027 • 11 AM",
          baby ? "Lotus Hall" : "Shree Nivas",
          "The Patil family",
          "",
          "Lunch at 1 PM",
          "Karve Road, Kothrud, Pune",
          "॥ श्री गणेशाय नमः ॥",
        ]
      : [
          baby
            ? ["नामकरण सोहळा", "नामकरण समारंभ", "बारसे"][d.series % 3]
            : ["वास्तुशांती", "वास्तुशांती व गृहप्रवेश", "वास्तुशांती व सत्यनारायण महापूजा"][
                Math.floor(d.series / 6) % 3
              ],
          baby ? "सौ. स्नेहा व श्री. अक्षय यांचे लाडके बाळ" : "आमच्या नवीन वास्तूचे पूजन",
          baby
            ? "बाळाच्या नामकरणासाठी सहकुटुंब येऊन शुभाशीर्वाद द्यावेत."
            : "या शुभप्रसंगी आपण सहकुटुंब उपस्थित राहावे, ही नम्र विनंती.",
          "रविवार, दि. १४ फेब्रुवारी २०२७ • सकाळी ११ वा.",
          baby ? "श्री कमल मंगल कार्यालय" : "श्री निवास",
          "समस्त पाटील परिवार",
          "",
          "दुपारी १ वाजल्यापासून",
          "कर्वे रोड, कोथरूड, पुणे",
          "॥ श्री गणेशाय नमः ॥",
        ];
  }
  const i = d.event!,
    a = events[i],
    greeting = i === 10 || i === 12,
    memorial = i === 13;
  return [
    en ? a[1] : a[2],
    a[en ? 4 : 3],
    a[en ? 6 : 5],
    greeting || memorial || i === 8
      ? ""
      : en
        ? "14 February 2027 · 6 PM"
        : "१४ फेब्रुवारी २०२७ • सायं. ६ वा.",
    greeting || memorial
      ? ""
      : en
        ? "Patil Residence, Pune"
        : "पाटील निवास, कोथरूड, पुणे",
    en
      ? "The Patil family"
      : memorial
        ? "शोकाकुल • पाटील परिवार"
        : greeting
          ? "शुभेच्छुक • पाटील परिवार"
          : "निमंत्रक • पाटील परिवार",
    "",
  ];
}
export function drawEvent(
  c: CanvasRenderingContext2D,
  d: Design,
  v: string[],
  ink: string,
  face: string,
  art: HTMLImageElement,
  photo?: HTMLImageElement,
) {
  const i = d.event!,
    compact = d.frame === 2 || d.frame === 5;
  const factor = compact ? 0.83 : d.frame === 4 ? 0.89 : 1;
  const y = (n: number) => 900 + n * factor;
  c.fillStyle = ink;
  c.strokeStyle = ink;
  c.textAlign = "center";
  c.textBaseline = "middle";
  function line(
    t: string,
    offset: number,
    size: number,
    font = "Khand",
    width = 785,
  ) {
    c.font = size + "px " + font + ", Display, Marathi, serif";
    c.font =
      Math.max(32, size * Math.min(1, width / c.measureText(t).width)) +
      "px " +
      font +
      ", Display, Marathi, serif";
    c.fillText(t, 600, y(offset), width);
  }
  const titleFirst = [1, 3, 6].includes(d.frame);
  const cy = y(titleFirst ? -268 : -422),
    r = 130 * factor;
  if (photo) {
    const side = Math.min(photo.width, photo.height);
    c.save();
    c.beginPath();
    c.arc(600, cy, r, 0, 2 * Math.PI);
    c.clip();
    c.drawImage(
      photo,
      (photo.width - side) / 2,
      (photo.height - side) / 2,
      side,
      side,
      600 - r,
      cy - r,
      2 * r,
      2 * r,
    );
    c.restore();
    c.lineWidth = 4;
    c.stroke();
  } else {
    const w = art.width / 4,
      h = art.height / 4;
    c.drawImage(
      art,
      (i % 4) * w,
      Math.floor(i / 4) * h,
      w,
      h,
      600 - r,
      cy - r,
      2 * r,
      2 * r,
    );
  }
  line(v[0], titleFirst ? -493 : -188, 99, face, titleFirst ? 660 : 790);
  line(v[1], -36, 77, "Rozha");
  line(v[2], 71, 46);
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(405, y(155));
  c.lineTo(795, y(155));
  c.stroke();
  c.save();
  c.translate(600, y(155));
  c.rotate(Math.PI / 4);
  c.fillRect(-9, -9, 18, 18);
  c.restore();
  const noPlace = !v[3] && !v[4];
  line(v[3], 249, 57, "Rozha");
  line(v[4], 335, 51);
  line(v[5], noPlace ? 293 : 465, 52, "Names", 660);
  line(v[6], noPlace ? 390 : 548, 41, "Khand", 590);
}
