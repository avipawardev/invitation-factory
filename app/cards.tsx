"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Download, LockKeyhole, Share2 } from "lucide-react";
import { Design, designs, occasions } from "@/lib/collection";
import { decorate } from "@/lib/ornaments";
import {
  asset,
  background,
  details,
  wedding,
  sections,
  mrLabels,
  enLabels,
  Photos,
} from "@/lib/patrika";
import { defaultFace, lettering, sceneCard } from "@/lib/scenes";
import { heritageCard } from "@/lib/heritage";
import { finalize, pay } from "./checkout";
import Video from "./record";

import { drawSeries } from "@/lib/series";
import { memories, drawMemorial, tribute, tributeLabels } from "@/lib/memorial";
import { drawEvent, eventText, events } from "@/lib/events";
const printers = new WeakMap<HTMLCanvasElement, () => HTMLCanvasElement>();
function sample(d: Design, en: boolean) {
  if (d.event === 13) return tribute(en, d);
  return d.occasion ? eventText(d, en) : details(en);
}
function paint(
  c: CanvasRenderingContext2D,
  d: Design,
  text: string[],
  ink: string,
  english: boolean,
  photos: Photos,
  icons: HTMLImageElement,
  bg?: HTMLImageElement,
  preview?: HTMLImageElement,
  face = defaultFace(d),
  crop = [1, 0.5, 0.5],
  sampleCard = false,
) {
  if (d.heritage !== undefined && bg)
    return heritageCard(c, d, text, english, ink, icons, bg, face);
  if (d.layout && preview)
    return sceneCard(c, d, text, english, ink, icons, preview, face, photos[0]);
  c.setTransform(c.canvas.width / 1200, 0, 0, c.canvas.width / 1200, 0, 0);
  if (d.series !== undefined)
    return drawSeries(c, d, text, english, ink, face, icons, bg, photos[0]);
  if (d.event === 13)
    return drawMemorial(
      c,
      d,
      text,
      english,
      ink,
      face,
      icons,
      photos[0],
      crop,
      sampleCard,
      preview,
    );
  if (bg && d.tile !== undefined) background(c, bg, d.tile);
  else decorate(c, d);
  if (!d.occasion)
    return wedding(c, d, text, english, ink, icons, photos, preview, face);
  drawEvent(c, d, text, ink, face, icons, photos[0]);
}
type Props = {
  design: Design;
  english: boolean;
  lines?: string[];
  ink?: string;
  photos?: Photos;
  crop?: number[];
  face?: string;
  onReady?: (canvas?: HTMLCanvasElement) => void;
};
export function Card({
  design,
  english,
  lines,
  ink,
  photos,
  onReady,
  face = defaultFace(design),
  crop,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [error, fail] = useState(false);
  const size = onReady ? 1200 : 456;
  const wide = design.layout === "wide";
  useEffect(() => {
    let active = true;
    const canvas = ref.current!;
    async function render() {
      try {
        const [bg, icons, preview] = await Promise.all([
          design.series !== undefined && design.series % 6 < 4
            ? asset(design.event === 2 ? "/barse.jpg" : "/vastu.jpg")
            : design.heritage !== undefined
              ? asset(design.heritage < 4 ? "/tradition.jpg" : "/swarajya.jpg")
              : design.tile === undefined
                ? undefined
                : asset(design.tile < 4 ? "/stationery.jpg" : "/patrika.jpg"),
          asset(
            design.event === 13
              ? "/tribute.png"
              : design.occasion
                ? "/events.png"
                : "/mangal.png",
          ),
          design.event === 13
            ? asset("/portraits.jpg")
            : design.layout
              ? asset(design.scene ? "/scenes.jpg" : "/couple.jpg")
              : design.portraits && !onReady
                ? asset("/couple.jpg")
                : undefined,
          ...["Names", "DevaSerif", "Khand", "Rozha", face].map((f) =>
            document.fonts.load("48px " + f),
          ),
          document.fonts.load("48px Marathi"),
          document.fonts.load("48px Display"),
        ]);
        if (!active) return;
        const renderTo = (target: HTMLCanvasElement) =>
          paint(
            target.getContext("2d")!,
            design,
            lines || sample(design, english),
            ink || design.ink,
            english,
            photos || [],
            icons,
            bg,
            preview,
            face,
            crop,
            !onReady,
          );
        renderTo(canvas);
        // Paint into the sample itself so saving the canvas retains the marks.
        {
          const ctx = canvas.getContext("2d")!;
          ctx.save();
          ctx.resetTransform();
          ctx.translate(canvas.width / 2, canvas.height / 2);
          if (onReady) ctx.scale(2.5, 2.5);
          ctx.rotate(-Math.PI / 7);
          ctx.font = "bold 20px sans-serif";
          ctx.textAlign = "center";
          ctx.lineWidth = 3;
          ctx.strokeStyle = "rgba(255,255,255,.32)";
          ctx.fillStyle = "rgba(58,24,30,.32)";
          for (let row = -4; row <= 4; row++) {
            for (let col = -2; col <= 2; col++) {
              const x = col * 232 + (row % 2) * 116;
              const mark = english ? "SAMPLE" : "नमुना";
              ctx.strokeText(mark, x, row * 105);
              ctx.fillText(mark, x, row * 105);
            }
          }
          ctx.restore();
        }
        if (onReady) {
          printers.set(canvas, () => {
            const output = document.createElement("canvas");
            output.width = wide ? 3840 : 2560;
            output.height = wide ? 2560 : 3840;
            renderTo(output);
            return output;
          });
          onReady(canvas);
        }
      } catch {
        if (active) fail(true);
      }
    }
    if (onReady) {
      onReady(undefined);
      render();
      return () => {
        active = false;
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          render();
        }
      },
      { rootMargin: "450px" },
    );
    observer.observe(canvas);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [design, english, lines, ink, photos, onReady, face, crop]);
  return error ? (
    <p role="alert">
      Unable to load preview.{" "}
      <button onClick={() => location.reload()}>Retry</button>
    </p>
  ) : (
    <canvas
      ref={ref}
      width={wide ? size * 1.5 : size}
      height={wide ? size : size * 1.5}
      aria-label={design.name}
      className="w-full rounded-xl shadow-md"
    />
  );
}

export function Personalize({
  design,
  english,
  video = false,
}: {
  design: Design;
  english: boolean;
  video?: boolean;
}) {
  const [current, select] = useState(design);
  const [typeface, setTypeface] = useState("");
  const face = typeface || defaultFace(current);
  const [en, language] = useState(english);
  const [lines, setLines] = useState(() => sample(design, en));
  const [ink, setInk] = useState(design.ink);
  const [canvas, ready] = useState<HTMLCanvasElement>();
  const [photos, setPhotos] = useState<Photos>([]);
  const memorial = current.event === 13;
  const [crop, setCrop] = useState([1, 0.5, 0.5]);
  const incomplete = memorial && (!photos[0] || !lines[1].trim());
  const [message, report] = useState("");
  const [share, enable] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    enable(
      !!navigator.canShare?.({
        files: [new File([""], "card.png", { type: "image/png" })],
      }),
    );
  }, []);
  function change(next: Design, english: boolean) {
    const old = sample(current, en),
      defaults = sample(next, english);
    setLines(
      defaults.map((v, i) =>
        lines[i] === undefined || lines[i] === old[i] ? v : lines[i],
      ),
    );
    if (current !== next) setInk(next.ink);
    select(next);
    language(english);
    report("");
  }
  async function upload(index: number, file?: File) {
    if (!file) return;
    const img = new Image();
    img.src = URL.createObjectURL(file);
    try {
      await img.decode();
      setCrop([1, 0.5, 0.5]);
      setPhotos((old) => {
        const next = [...old];
        next[index] = img;
        return next;
      });
      report("");
    } catch {
      report("कृपया JPEG, PNG किंवा WebP फोटो निवडा.");
    } finally {
      URL.revokeObjectURL(img.src);
    }
  }
  const purchase = "template:" + current.id;
  const [access, unlock] = useState<{purchase:string; receipt: Exclude<Awaited<ReturnType<typeof pay>>, false>}>();
  const paid = access?.purchase === purchase;
  const [finished, finish] = useState<{png: Blob; output: HTMLCanvasElement}>();
  const [downloaded, markDownloaded] = useState(false);
  useEffect(() => {
    if (!finished || downloaded) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [finished, downloaded]);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    let active = true;
    setChecking(true);
    pay(purchase, en, true)
      .then(ok => { if (active && ok) unlock({ purchase, receipt: ok }); })
      .catch(() => { /* Checkout retries verification before opening Razorpay. */ })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [purchase]);
  async function checkout() {
    setBusy(true);
    report("");
    try {
      const ok = await pay(purchase, en);
      if (ok) unlock({ purchase, receipt: ok });
    } catch (err) {
      report((err as Error).message === "offline"
        ? (en ? "Payments are currently unavailable." : "सध्या ऑनलाइन पेमेंट उपलब्ध नाही.")
        : (en ? "Unable to confirm payment. If debited, retry verification without paying again."
              : "पेमेंटची खात्री झाली नाही. पैसे वजा झाले असल्यास पुन्हा पैसे भरू नका. थोड्या वेळाने पडताळणी करा."));
    } finally {
      setBusy(false);
    }
  }
  async function save() {
    if (!paid || !canvas || incomplete || busy || finished) return;
    if (!window.confirm(en
      ? "Check names, photos and dates. Finalizing uses this payment. Changes afterwards require another ₹21. Continue?"
      : "नावे, फोटो आणि तारीख तपासा. पत्रिका अंतिम केल्यानंतर बदल करण्यासाठी पुन्हा ₹21 भरावे लागतील. पुढे जायचे आहे का?")) return;
    report("");
    setBusy(true);
    try {
      let output: HTMLCanvasElement;
      if (memorial) {
        const art = await asset("/tribute.png");
        await document.fonts.load("79px Names");
        output = document.createElement("canvas");
        output.width = 2560;
        output.height = 3840;
        paint(
          output.getContext("2d")!,
          current,
          lines,
          ink,
          en,
          photos,
          art,
          undefined,
          undefined,
          face,
          crop,
        );
      } else output = printers.get(canvas)!();
      const blob = await new Promise<Blob>((resolve, reject) =>
        output.toBlob((v) => (v ? resolve(v) : reject())),
      );
      await finalize(access.receipt, blob);
      finish({ png: blob, output });
    } catch (e) {
      if ((e as Error).message === "used") {
        unlock(undefined);
        report(en ? "This payment has already been used." : "या पेमेंटवर आधीच पत्रिका तयार झाली आहे.");
      } else {
        report(en ? "Could not confirm export. Keep this page open and retry without changing the card."
          : "पत्रिका अंतिम करता आली नाही. पान बंद करू नका. बदल न करता पुन्हा प्रयत्न करा.");
      }
    } finally {
      setBusy(false);
    }
  }
  if (finished) {
    const png = finished.png;
    function download() {
      if (downloaded) return;
      const link = document.createElement("a");
      link.download = current.id + ".png";
      link.href = URL.createObjectURL(png);
      link.click();
      markDownloaded(true);
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }
    return (
      <main className="studio editing">
        <h1>{en ? "Your invitation is ready" : "तुमची पत्रिका तयार आहे"}</h1>
        <p>{en ? "Save your final copy before leaving this page. A new invitation costs ₹21."
          : "हे पान बंद करण्यापूर्वी अंतिम प्रत जतन करा. नवीन पत्रिकेसाठी पुन्हा ₹21 भरावे लागतील."}</p>
        <div className="actions">
          <button className="primary" disabled={downloaded} onClick={download}>
            <Download size={18} /> {downloaded ? (en ? "Download started" : "डाउनलोड सुरू झाले") : (en ? "Download 4K PNG" : "4K PNG डाउनलोड करा")}
          </button>
          {share && <button onClick={() => navigator.share({
            files: [new File([png], current.id + ".png", { type: "image/png" })],
          }).catch(() => report(en ? "Sharing cancelled" : "शेअर करणे रद्द झाले"))}>
            <Share2 size={17} /> {en ? "Share final copy" : "अंतिम प्रत शेअर करा"}
          </button>}
        </div>
        <p role="status">{message}</p>
        {video && <Video canvas={finished.output} />}
        <a href={video ? "/video/" : "/templates/" + current.id + "/"}>{en ? "New invitation · ₹21" : "नवीन पत्रिका · ₹21"}</a>
      </main>
    );
  }
  function field(i: number, label: string) {
    return (
      <label key={i}>
        {label}
        <input
          value={lines[i]}
          maxLength={
            current.occasion
              ? 90
              : i === 16
                ? 100
                : i === 2 || i === 4
                  ? 32
                  : 64
          }
          onChange={(e) =>
            setLines(lines.map((v, j) => (i === j ? e.target.value : v)))
          }
        />
      </label>
    );
  }
  const list = design.occasion
    ? occasions.filter((d) => d.event === design.event)
    : designs;
  return (
    <main className="studio editing">
      <a
        onClick={(event) => {
          if (!document.referrer || event.ctrlKey || event.metaKey) return;
          const from = new URL(document.referrer);
          if (
            from.origin === location.origin &&
            ["/", "/templates","/templates/"].includes(from.pathname) &&
            history.length > 1
          ) {
            event.preventDefault();
            history.back();
          }
        }}
        href={
          design.event !== undefined
            ? "/templates?category=" + events[design.event][0]
            : "/#designs"
        }
      >
        <ArrowLeft size={17} /> {en ? "Back to templates" : "सर्व नमुने"}
      </a>
      <section className={paid ? undefined : "lockedPreview"}>
        {!paid ? (
          <aside>
            <Card key={current.id} design={current} english={en} />
          </aside>
        ) : (
        <aside>
          <Card
            design={current}
            english={en}
            lines={lines}
            ink={ink}
            photos={photos}
            crop={crop}
            onReady={ready}
            face={face}
          />
          {incomplete && (
            <p className="missing">
              {en
                ? "Add a portrait and full name to download."
                : "डाउनलोडसाठी फोटो आणि पूर्ण नाव आवश्यक आहे."}
            </p>
          )}
          <p role="status">{message}</p>
          <div className="actions">
            <button
              className="primary"
              disabled={!canvas || busy || incomplete}
              onClick={save}
            >
              <LockKeyhole size={18} />
              {busy ? (en ? "Finalizing…" : "कृपया थांबा…") : (en ? "Finalize invitation" : "पत्रिका अंतिम करा")}
            </button>
          </div>
        </aside>
        )}
        <div className="fields">
          <h1>{video && paid ? "Video invitation" : current.name}</h1>
          {!paid ? (
            <>
            {video && (
              <div className="choices">
                <label>
                  {en ? "Choose a video template" : "व्हिडिओसाठी नमुना निवडा"}
                  <select disabled={busy} value={current.id} onChange={e => {
                    const next = list.find(d => d.id === e.target.value);
                    if (next) change(next, en);
                  }}>
                    {list.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </label>
              </div>
            )}
            <p>{en
              ? "Preview the fields below. Pay once to edit and download without a watermark."
              : "खालील माहिती तुम्ही पाहू शकता. पैसे भरल्यानंतर त्यात बदल करता येतील आणि वॉटरमार्कशिवाय पत्रिका डाउनलोड करता येईल."}</p>
            <button className="primary my-5" disabled={busy || checking} onClick={checkout}>
              <LockKeyhole size={18} />
              {busy || checking ? (en ? "Checking…" : "तपासत आहोत…")
                : en ? "Pay ₹21 to edit" : "₹21 भरून संपादन करा"}
            </button>
            <p role="status">{message}</p>
            <p className="text-sm">{en
              ? "₹21 covers one final invitation and one 4K PNG download."
              : "₹21 मध्ये एक पत्रिका आणि एकदाच 4K PNG डाउनलोड करता येईल."}</p>
            </>
          ) : (
          <p>
            {en
              ? "Check every detail before finalizing. Further edits require a new payment."
              : "अंतिम करण्यापूर्वी सर्व माहिती तपासा. त्यानंतर बदल करण्यासाठी पुन्हा पैसे भरावे लागतील."}
          </p>
          )}
          <fieldset disabled={!paid || busy} className="min-w-0">
          <div className="choices">
            {(paid || !video) && <label>
              {en ? "Design" : "नमुना"}
              <select
                value={current.id}
                onChange={(e) => {
                  const next = list.find(d => d.id === e.target.value);
                  if (!next) return;
                  if (video) change(next, en);
                  else location.assign("/templates/" + next.id + "/?lang=" + (en ? "en" : "mr"));
                }}
              >
                {list.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>}
            <label>
              {en ? "Language" : "भाषा"}
              <select
                value={en ? "en" : "mr"}
                onChange={(e) => change(current, e.target.value === "en")}
              >
                <option value="mr">मराठी</option>
                <option value="en">English</option>
              </select>
            </label>
          </div>
          {memorial && !photos[0] && (
            <p className="tributeHint">
              {en
                ? "The example portrait is fictional. Replace it with your own photo before downloading."
                : "हा नमुना फोटो काल्पनिक आहे. डाउनलोड करण्यापूर्वी दिवंगत व्यक्तीचा फोटो निवडा."}
            </p>
          )}
          {(current.occasion || current.layout || current.portraits) && (
            <div className="portraits" key={String(current.portraits)}>
              {(current.portraits
                ? en
                  ? ["Groom photo", "Bride photo"]
                  : ["वराचा फोटो", "वधूचा फोटो"]
                : current.layout
                  ? [
                      en
                        ? "Replace illustration with couple photo"
                        : "चित्राऐवजी जोडप्याचा फोटो",
                    ]
                  : memorial
                    ? [
                        en
                          ? "Portrait (required)"
                          : "दिवंगत व्यक्तीचा फोटो (आवश्यक)",
                      ]
                    : [en ? "Optional photo" : "फोटो (ऐच्छिक)"]
              ).map((label, i) => (
                <div key={i}>
                  <label>
                    {label}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => {
                        upload(i, e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {photos[i] && (
                    <button
                      onClick={() =>
                        setPhotos((old) =>
                          old.map((img, j) => (i === j ? undefined : img)),
                        )
                      }
                    >
                      {en ? "Remove photo" : "फोटो काढा"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
          {memorial && photos[0] && (
            <div className="cropControls">
              {(en
                ? ["Zoom", "Horizontal", "Vertical"]
                : ["आकार", "डावीकडे / उजवीकडे", "वर / खाली"]
              ).map((t, i) => (
                <label key={i}>
                  {t}
                  <input
                    type="range"
                    min={i ? 0 : 1}
                    max={i ? 1 : 3}
                    step=".01"
                    value={crop[i]}
                    onChange={(e) =>
                      setCrop(
                        crop.map((v, j) => (j === i ? +e.target.value : v)),
                      )
                    }
                  />
                </label>
              ))}
            </div>
          )}
          {memorial && (
            <>
              {field(1, tributeLabels[+en][1])}
              {field(0, tributeLabels[+en][0])}
              {!en && (
                <label>
                  स्मृतिसंदेश निवडा
                  <select
                    className="tributeSelect"
                    value={memories.includes(lines[2]) ? lines[2] : ""}
                    onChange={(e) =>
                      setLines(
                        lines.map((t, i) => (i === 2 ? e.target.value : t)),
                      )
                    }
                  >
                    <option value="">स्वतःचा संदेश लिहा</option>
                    {memories.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </label>
              )}
              {[2, 3, 7, 8, 4, 5, 6].map((i) =>
                field(i, tributeLabels[+en][i]),
              )}
            </>
          )}
          {!en && (
            <fieldset className="mt-4">
              <legend>नाव व शीर्षकाची अक्षरशैली</legend>
              <div className="lettering">
                {lettering.map((font) => (
                  <button
                    aria-label={font}
                    title={font}
                    aria-pressed={face === font}
                    key={font}
                    style={{ fontFamily: font }}
                    onClick={() => setTypeface(font)}
                  >
                    {memorial
                      ? "श्रद्धांजली"
                      : current.occasion
                        ? "निमंत्रण"
                        : "शुभविवाह"}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          {memorial
            ? null
            : current.occasion
              ? (en
                  ? [
                      "Heading",
                      "Name or occasion",
                      "Message",
                      "Date and time",
                      "Venue",
                      "Hosts or sender",
                      "Contact or note",
                      ...(current.series === undefined
                        ? []
                        : ["Meal time", "Full address", "Blessing"]),
                    ]
                  : [
                      "शीर्षक",
                      "नाव किंवा प्रसंग",
                      "संदेश",
                      "दिनांक व वेळ",
                      "स्थळ",
                      "निमंत्रक / प्रेषक",
                      "संपर्क किंवा सूचना",
                      ...(current.series === undefined
                        ? []
                        : ["स्नेहभोजन", "संपूर्ण पत्ता", "मंगलाचरण"]),
                    ]
                ).map((label, i) => field(i, label))
              : sections.map((group, i) => (
                  <details key={group.en} open={i === 1 || i === 2}>
                    <summary>{en ? group.en : group.title}</summary>
                    {group.fields.map((index) =>
                      field(index, (en ? enLabels : mrLabels)[index]),
                    )}
                  </details>
                ))}
          <label>
            {en ? "Text colour" : "अक्षरांचा रंग"}
            <input
              type="color"
              value={ink}
              onChange={(e) => setInk(e.target.value)}
            />
          </label>
          </fieldset>

        </div>
      </section>
    </main>
  );
}
