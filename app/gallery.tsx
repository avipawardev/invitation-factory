"use client";
import { useEffect, useState, useRef } from "react";
import {
  ArrowRight,
  Heart,
  ChevronDown,
  X,
  Menu,
  LayoutGrid,
} from "lucide-react";
import { defaultEnglish, designs, occasions, aliases } from "@/lib/collection";
import { styles } from "@/lib/memorial";
import { events } from "@/lib/events";
import { Card } from "./cards";

export default function Gallery({
  other = false,
  category,
}: {
  other?: boolean;
  category?: string;
}) {
  const [limit, more] = useState(12);
  const [query, search] = useState("");
  const [style, filter] = useState("All");
  const [language, change] = useState("Marathi");
  const [saved, setSaved] = useState<string[]>([]);
  const [only, show] = useState(false);
  const [open, toggle] = useState(false);
  const help = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("favorites") || "[]");
      if (Array.isArray(ids))
        setSaved(
          Array.from(new Set(ids.map((id) => aliases[id] || id))).filter((id) =>
            [...designs, ...occasions].some((d) => d.id === id),
          ),
        );
    } catch {}
  }, []);
  useEffect(() => {
    const state = history.state?.gallery;
    if (!state || location.hash !== "#gallery") return;
    more(state.limit);
    search(state.query);
    filter(state.style);
    change(state.language);
    show(state.only);
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        window.scrollTo({ top: state.top, behavior: "instant" }),
      ),
    );
  }, []);
  function remember() {
    const gallery = {
      limit,
      query,
      style,
      language,
      only,
      top: window.scrollY,
    };
    history.replaceState({ ...history.state, gallery }, "", "#gallery");
  }
  function favorite(id: string) {
    const next = saved.includes(id)
      ? saved.filter((v) => v !== id)
      : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem("favorites", JSON.stringify(next));
    } catch {}
  }
  function browse(favorites = false) {
    more(12);
    search("");
    show(favorites);
    filter("All");
    change("Marathi");
    toggle(false);
  }
  const selected = events.findIndex((e) => e[0] === category);
  const hub = other && !only && selected < 0;
  const source = only
    ? [...designs, ...occasions].filter((d) => saved.includes(d.id))
    : other
      ? selected < 0
        ? occasions
        : occasions.filter((d) => d.event === selected)
      : designs;
  const visible = source.filter(
    (d) =>
      (style === "All" ||
        style === d.style ||
        (d.event === 13 && style === styles[d.frame]) ||
        (style === "Photo" && (d.portraits || d.layout || d.occasion)) ||
        (style === "Landscape" && d.layout === "wide") ||
        (style === "Illustrated" && d.layout)) &&
      [
        d.style,
        d.name,
        d.occasion,
        d.event !== undefined ? events[d.event][1] : "",
        d.style === "Maratha"
          ? "Chhatrapati Shivaji Maharaj छत्रपती शिवाजी महाराज मराठा"
          : "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  function english(d: (typeof designs)[number]) {
    return language === "Mixed previews"
      ? defaultEnglish(d)
      : language === "English";
  }
  return (
    <main className="studio">
      <header className="wrap">
        <a className="brand" href="/">
          <svg
            width="43"
            height="42"
            viewBox="0 0 48 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            {[0, 1].map((i) => (
              <g key={i} transform={i ? "translate(48) scale(-1 1)" : ""}>
                <path d="M24 37Q8 23 24 4Q40 23 24 37M24 37Q5 34 7 12L16 17M24 37Q7 41 1 23L9 25" />
              </g>
            ))}
            <path fill="currentColor" d="M24 31Q17 22 24 14Q31 22 24 31" />
          </svg>
          Marathi Invites
        </a>
        <nav className={open ? "expanded" : ""}>
          <a
            className={other ? "" : "active"}
            href="/#designs"
            onClick={() => browse()}
          >
            लग्नपत्रिका
          </a>
          <a className={other ? "active" : ""} href="/templates">
            सर्व प्रसंग
          </a>
          <a href="/video">व्हिडिओ निमंत्रण</a>
          <button
            onClick={() => {
              toggle(false);
              help.current?.showModal();
            }}
          >
            पत्रिका कशी बनवावी?
          </button>
        </nav>
        <a
          aria-label="Saved templates"
          className="saved"
          href="#designs"
          onClick={() => browse(true)}
        >
          <Heart size={18} /> जतन केलेले
          {saved.length ? " (" + saved.length + ")" : ""}
        </a>
        <button
          aria-label="Toggle menu"
          className="mobile"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      {!other && (
        <section className="hero">
          <div className="wrap">
            <div className="blessing" lang="mr">
              ॥ श्री गणेशाय नमः ॥
            </div>
            <h1>
              मराठी लग्नपत्रिका
              <br />
              <em>स्वतः बनवा</em>
            </h1>
            <p>
              आवडता नमुना निवडा आणि तुमची माहिती भरा.
              <br />
              नमुने मोफत पाहा. संपादन व 4K डाउनलोडसाठी प्रति पत्रिका ₹21.
            </p>
            <a href="#designs" className="primary" onClick={() => browse()}>
              नमुने पाहा <ArrowRight size={19} />
            </a>
          </div>
        </section>
      )}
      <section id="designs" className="wrap">
        {!other && !only && (
          <div className="eventLinks">
            <a href="/templates">सर्व प्रसंग</a>
            <a href="/templates?category=shradhanjali">भावपूर्ण श्रद्धांजली</a>
            {events.slice(0, 4).map((e) => (
              <a key={e[0]} href={"/templates?category=" + e[0]}>
                {e[2]}
              </a>
            ))}
            <a href="/templates">आणखी →</a>
          </div>
        )}
        <div className="heading">
          <h2>
            {only
              ? "जतन केलेले नमुने"
              : other
                ? selected < 0
                  ? "सर्व प्रसंग"
                  : events[selected][2]
                : "लग्नपत्रिकांचे नमुने"}{" "}
            <small>{hub && !query ? events.length + 1 : visible.length}</small>
          </h2>
          <input
            aria-label="Search designs"
            type="search"
            placeholder="नमुना शोधा…"
            value={query}
            onChange={(e) => {
              search(e.target.value);
              more(12);
            }}
          />
        </div>
        {other && !only && selected >= 0 && (
          <a className="returnLink" href="/templates">
            ← सर्व प्रसंग
          </a>
        )}
        <div className="filters">
          {(!other || only || selected === 13) &&
            (other && !only
              ? ["All", ...styles]
              : [
                  "All",
                  "Traditional",
                  "Royal",
                  "Floral",
                  "Photo",
                  "Maratha",
                  "Illustrated",
                  "Landscape",
                  "Minimal",
                ]
            ).map((s) => (
              <button
                key={s}
                aria-pressed={s === style}
                onClick={() => {
                  filter(s);
                  more(12);
                }}
              >
                {s === "All" && <LayoutGrid size={15} />}
                {(
                  {
                    All: "सर्व",
                    Traditional: "पारंपरिक",
                    Royal: "राजेशाही",
                    Floral: "फुलांची सजावट",
                    Photo: "फोटो",
                    Maratha: "मराठा",
                    Illustrated: "चित्रमय",
                    Landscape: "आडवे",
                    Minimal: "साधे",
                  } as Record<string, string>
                )[s] || s}
              </button>
            ))}
          <label>
            <select
              aria-label="Card language"
              value={language}
              onChange={(e) => change(e.target.value)}
            >
              <option value="Mixed previews">दोन्ही भाषा</option>
              <option value="Marathi">मराठी</option>
              <option>English</option>
            </select>
            <ChevronDown size={16} />
          </label>
        </div>
        <div className="collection">
          {hub &&
            !query &&
            [
              designs[0],
              ...events.map((_, i) => occasions.find((d) => d.event === i)!),
            ].map((d) => (
              <article key={d.id}>
                <a
                  href={
                    d.event === undefined
                      ? "/#designs"
                      : "/templates?category=" + events[d.event][0]
                  }
                >
                  <Card design={d} english={english(d)} />
                  <strong>
                    {d.event === undefined ? "लग्नपत्रिका" : events[d.event][2]}
                  </strong>
                  {d.event === undefined ? "Wedding" : events[d.event][1]} ·{" "}
                  {d.event === undefined
                    ? designs.length
                    : occasions.filter((t) => t.event === d.event).length}{" "}
                  नमुने
                </a>
              </article>
            ))}
          {(!hub || !!query) &&
            visible.slice(0, limit).map((d) => (
              <article key={d.id} className={d.layout === "wide" ? "wide" : ""}>
                <a
                  onClick={remember}
                  href={
                    "/templates/" + d.id + "?lang=" + (english(d) ? "en" : "mr")
                  }
                >
                  <Card design={d} english={english(d)} />
                  <strong>{d.name}</strong>
                  {d.portraits
                    ? "Bride & groom photos"
                    : d.layout === "wide"
                      ? "Landscape"
                      : d.layout
                        ? "Illustrated"
                        : d.occasion || d.style}{" "}
                  · {english(d) ? "English" : "मराठी"}
                </a>
                <button
                  aria-label={"Save " + d.name}
                  aria-pressed={saved.includes(d.id)}
                  onClick={() => favorite(d.id)}
                >
                  <Heart
                    size={18}
                    fill={saved.includes(d.id) ? "currentColor" : "none"}
                  />
                </button>
              </article>
            ))}
        </div>
        {(!hub || !!query) && limit < visible.length && (
          <button className="primary load" onClick={() => more(limit + 12)}>
            आणखी नमुने पाहा ({visible.length - limit} उरलेले)
          </button>
        )}
        {!visible.length && (
          <p>
            नमुने सापडले नाहीत.{" "}
            <button onClick={() => browse()}>सर्व नमुने पाहा →</button>
          </p>
        )}
        {only && visible.length > 0 && (
          <button onClick={() => browse()}>सर्व नमुने पाहा →</button>
        )}
      </section>
      <dialog ref={help}>
        <button
          aria-label="Close"
          className="float-right"
          onClick={() => help.current?.close()}
        >
          <X />
        </button>
        <h2>पत्रिका कशी बनवावी?</h2>
        <p>1. तुमच्या प्रसंगासाठी नमुना निवडा.</p>
        <p>2. ₹21 भरून संपादन सुरू करा. नाव, तारीख, स्थळ आणि फोटो भरा.</p>
        <p>3. पत्रिका तपासा आणि 4K PNG डाउनलोड करा.</p>
      </dialog>
    </main>
  );
}
