"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowLeft, Check, ChevronDown, Link2, Loader2, Sparkles } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { LangLink } from "@/components/lang-link";
import { buildAds, detectVertical, nameFromHost, type AdLang, type AdVertical } from "@/lib/landing/ads";
import { COPY, LANG_LABEL } from "./copy";
import { FbCard, IgCard, WaCard, type Brand } from "./ad-cards";
import "./landing.css";

type Live = { name: string; city: string; vertical: AdVertical; host: string; image?: string; source: "site" | "domain" };
const SAMPLE_HUE: Record<AdVertical, number> = { clinic: 188, food: 24, beauty: 335, shop: 42, general: 215 };
type Phase = "idle" | "loading" | "done";

function Mark() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden>
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4ADE9B" />
          <stop offset="1" stopColor="#F5C26B" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#mk)" />
      <path d="M21.5 11.2c-1-1.6-2.9-2.5-5.2-2.5-3 0-5 1.5-5 3.7 0 2.2 1.7 3 4.6 3.7 2.4.6 3.1 1 3.1 1.9 0 .9-.9 1.5-2.3 1.5-1.6 0-2.8-.7-3.6-1.9l-2.1 1.7c1.1 1.8 3.2 2.9 5.7 2.9 3.2 0 5.2-1.6 5.2-4 0-2.3-1.7-3.2-4.5-3.8-2.2-.5-3.1-.9-3.1-1.7 0-.8.8-1.3 2-1.3 1.2 0 2.1.5 2.8 1.4z" fill="#07130D" />
    </svg>
  );
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.classList.add("sk-js");
    const els = root.querySelectorAll<HTMLElement>(".rv");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return ref;
}

function normalizeUrl(raw: string): string | null {
  const v = raw.trim();
  if (!v) return null;
  const withProto = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(withProto);
    if (!u.hostname.includes(".") || u.hostname.length < 4) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export function Landing() {
  const { locale, setLocale } = useI18n();
  const L = COPY[locale];
  const root = useReveal();
  const inputRef = useRef<HTMLInputElement>(null);

  const [url, setUrl] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [err, setErr] = useState("");
  const [live, setLive] = useState<Live | null>(null);
  const [sampleV, setSampleV] = useState<AdVertical>("clinic");
  const [adLang, setAdLang] = useState<AdLang>(locale);
  const [scrolled, setScrolled] = useState(false);

  // Keep the ad language aligned with the interface language when it changes.
  const [prevLocale, setPrevLocale] = useState(locale);
  if (prevLocale !== locale) {
    setPrevLocale(locale);
    setAdLang(locale);
  }
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const sample = COPY[adLang].samplesByLang[sampleV];
  const brandInput = live
    ? { name: live.name, city: live.city, vertical: live.vertical }
    : { name: sample.name, city: sample.city, vertical: sampleV };
  const brand: Brand = live
    ? { name: live.name || "—", host: live.host, image: live.image }
    : { name: sample.name, host: "example.com", hue: SAMPLE_HUE[sampleV] };
  const ads = useMemo(() => buildAds(brandInput, adLang), [brandInput.name, brandInput.city, brandInput.vertical, adLang]); // eslint-disable-line react-hooks/exhaustive-deps

  const run = useCallback(
    async (e?: React.FormEvent) => {
      e?.preventDefault();
      const norm = normalizeUrl(url);
      if (!norm) {
        setErr(L.stage.errInvalid);
        inputRef.current?.focus();
        return;
      }
      setErr("");
      setPhase("loading");
      setStep(0);
      const host = new URL(norm).hostname.replace(/^www\./, "");
      const t1 = setTimeout(() => setStep(1), 1200);
      const t2 = setTimeout(() => setStep(2), 2600);
      const started = Date.now();
      let next: Live;
      try {
        const res = await fetch("/api/demo-ads", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ url: norm }),
        });
        const data = await res.json();
        if (data?.ok && data.name) {
          next = {
            name: data.name,
            city: data.city || "",
            vertical: detectVertical(`${data.name} ${data.category} ${data.description}`),
            host: data.host || host,
            image: data.image || undefined,
            source: "site",
          };
        } else {
          next = { name: nameFromHost(host), city: "", vertical: detectVertical(host), host, source: "domain" };
        }
      } catch {
        next = { name: nameFromHost(host), city: "", vertical: detectVertical(host), host, source: "domain" };
      }
      const wait = Math.max(0, 2000 - (Date.now() - started));
      await new Promise((r) => setTimeout(r, wait));
      clearTimeout(t1);
      clearTimeout(t2);
      setLive(next);
      setPhase("done");
    },
    [url, L.stage.errInvalid],
  );

  const pickSample = (v: AdVertical) => {
    setSampleV(v);
    setLive(null);
    setPhase("idle");
  };

  const focusDemo = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 350);
  };

  const Arrow = locale === "en" ? ArrowRight : ArrowLeft;
  const editPanel = (cls: string) =>
    live && phase === "done" ? (
      <div className={`sk-edit ${cls}`}>
        <p>{live.source === "domain" ? L.stage.fromDomain : L.stage.fixName}</p>
        <div>
          <label>
            <span>{L.stage.name}</span>
            <input value={live.name} onChange={(e) => setLive({ ...live, name: e.target.value })} maxLength={48} />
          </label>
          <label>
            <span>{L.stage.city}</span>
            <input value={live.city} onChange={(e) => setLive({ ...live, city: e.target.value })} maxLength={32} />
          </label>
          <LangLink href="/task/ad" className="sk-btn sk-btn-ghost">
            {L.stage.next} <Arrow size={16} />
          </LangLink>
        </div>
      </div>
    ) : null;

  const sectionNav = [
    { id: "how", label: L.nav.how },
    { id: "samples", label: L.nav.samples },
    { id: "faq", label: L.nav.faq },
  ];
  const go = (id: string) => {

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={root} className={`sk sk-${locale}`} lang={locale} dir={locale === "en" ? "ltr" : "rtl"}>
      <div className="sk-glow" aria-hidden />

      <header className={`sk-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="sk-wrap sk-nav-in">
          <a className="sk-brand" href="#top" aria-label="SAWEK AD">
            <Mark />
            <span>SAWEK<i>AD</i></span>
          </a>
          <nav className="sk-links" aria-label="main">
            {sectionNav.map((n) => (
              <button key={n.id} type="button" onClick={() => go(n.id)}>{n.label}</button>
            ))}
          </nav>
          <div className="sk-nav-end">
            <div className="sk-langs" role="group" aria-label="language">
              {(["ar", "he", "en"] as AdLang[]).map((l) => (
                <button key={l} type="button" aria-pressed={locale === l} className={locale === l ? "on" : ""} onClick={() => setLocale(l)}>
                  {l === "ar" ? "ع" : l === "he" ? "עב" : "EN"}
                </button>
              ))}
            </div>
            <LangLink href="/task/ad" className="sk-btn sk-btn-sm sk-hide-sm">{L.nav.cta}</LangLink>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ------------------------------ HERO ------------------------------ */}
        <section className="sk-hero sk-wrap">
          <div className="sk-hero-copy">
            <p className="sk-pill hero-in" style={{ ["--d" as string]: "0ms" }}>
              <span className="dot" />{L.eyebrow}
            </p>
            <h1 className="hero-in" style={{ ["--d" as string]: "70ms" }}>
              {L.h1a} <span className="grad">{L.h1b}</span>
            </h1>
            <p className="sk-sub hero-in" style={{ ["--d" as string]: "140ms" }}>{L.sub}</p>

            <form className="sk-form hero-in" style={{ ["--d" as string]: "210ms" }} onSubmit={run} noValidate>
              <label className="sk-field">
                <Link2 size={18} aria-hidden />
                <input
                  ref={inputRef}
                  id="demo-url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="off"
                  spellCheck={false}
                  dir="ltr"
                  placeholder={L.placeholder}
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  aria-label={L.placeholder}
                  aria-invalid={!!err}
                />
              </label>
              <button type="submit" className="sk-btn sk-btn-lg" disabled={phase === "loading"}>
                {phase === "loading" ? <Loader2 size={18} className="spin" /> : <Sparkles size={18} />}
                <span>{phase === "loading" ? L.going : L.go}</span>
              </button>
            </form>
            {err ? <p className="sk-err" role="alert">{err}</p> : null}

            <div className="sk-try hero-in" style={{ ["--d" as string]: "280ms" }}>
              <span>{L.tryExample}</span>
              {(["clinic", "food", "beauty", "shop"] as AdVertical[]).map((v) => (
                <button key={v} type="button" className={!live && sampleV === v ? "on" : ""} onClick={() => pickSample(v)}>
                  {L.chips[v]}
                </button>
              ))}
            </div>
            <p className="sk-truth hero-in" style={{ ["--d" as string]: "340ms" }}>
              <Check size={14} aria-hidden /> {L.truth}
            </p>
            {editPanel("sk-edit-d")}
          </div>

          {/* ------------------------------ STAGE ------------------------------ */}
          <div className="sk-stage hero-in" style={{ ["--d" as string]: "260ms" }} aria-live="polite">
            <div className="sk-stage-bar">
              <div className="sk-tag">
                {phase === "loading" ? (
                  <><Loader2 size={13} className="spin" /> {L.stage.steps[step]}</>
                ) : live ? (
                  <><i className="ok" /> {L.stage.fromSite} <b dir="ltr">{live.host}</b></>
                ) : (
                  <><i /> {L.stage.example}</>
                )}
              </div>
              <div className="sk-langs sk-langs-ad" role="group" aria-label={L.stage.adLang}>
                {(["ar", "he", "en"] as AdLang[]).map((l) => (
                  <button key={l} type="button" aria-pressed={adLang === l} className={adLang === l ? "on" : ""} onClick={() => setAdLang(l)}>
                    {LANG_LABEL[l]}
                  </button>
                ))}
              </div>
            </div>

            {phase === "loading" ? (
              <div className="sk-skel" aria-hidden>
                <div className="sk-skel-card"><i /><i /><i /><b /></div>
                <div className="sk-skel-card s2"><b className="sq" /><i /><i /></div>
              </div>
            ) : (
              <div key={`${adLang}-${live?.host ?? sampleV}`} className="sk-cards">
                <div className="sk-c1"><FbCard ad={ads} brand={brand} L={L.card} /></div>
                <div className="sk-c2"><IgCard ad={ads} brand={brand} L={L.card} /></div>
                <div className="sk-c3"><WaCard ad={ads} brand={brand} L={L.card} /></div>
              </div>
            )}

            {editPanel("sk-edit-m")}
          </div>
        </section>

        {/* ------------------------------ BENEFITS ------------------------------ */}
        <section className="sk-sec sk-wrap" id="why">
          <h2 className="rv">{L.benefits.title}</h2>
          <div className="sk-grid3">
            {L.benefits.items.map((b, i) => (
              <article key={b.t} className="sk-card rv" style={{ ["--d" as string]: `${i * 80}ms` }}>
                <span className="sk-ico">{i === 0 ? <Zap /> : i === 1 ? <Globe /> : <Page />}</span>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ------------------------------ HOW ------------------------------ */}
        <section className="sk-sec sk-wrap" id="how">
          <h2 className="rv">{L.how.title}</h2>
          <ol className="sk-steps">
            {L.how.items.map((s, i) => (
              <li key={s.t} className="rv" style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="sk-num">{i + 1}</span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------ SAMPLES ------------------------------ */}
        <section className="sk-sec sk-wrap" id="samples">
          <div className="sk-sec-head rv">
            <h2>{L.samples.title}</h2>
            <p>{L.samples.sub}</p>
          </div>
          <div className="sk-seg rv" role="tablist">
            {L.samples.verticals.map((v) => (
              <button key={v.id} role="tab" aria-selected={sampleV === v.id && !live} className={sampleV === v.id && !live ? "on" : ""} onClick={() => pickSample(v.id)}>
                {v.label}
              </button>
            ))}
          </div>
          <SamplesRow vertical={sampleV} adLang={adLang} setAdLang={setAdLang} live={live} />
        </section>

        {/* ------------------------------ WHO ------------------------------ */}
        <section className="sk-sec sk-wrap" id="who">
          <h2 className="rv">{L.who.title}</h2>
          <div className="sk-grid2">
            {L.who.items.map((w, i) => (
              <article key={w.t} className="sk-card sk-card-lg rv" style={{ ["--d" as string]: `${i * 90}ms` }}>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ------------------------------ FAQ ------------------------------ */}
        <section className="sk-sec sk-wrap sk-faq" id="faq">
          <h2 className="rv">{L.faq.title}</h2>
          <div className="sk-faq-list rv">
            {L.faq.items.map((f) => (
              <details key={f.q}>
                <summary>
                  <span>{f.q}</span>
                  <ChevronDown size={18} aria-hidden />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ------------------------------ FINAL CTA ------------------------------ */}
        <section className="sk-wrap sk-final-wrap">
          <div className="sk-final rv">
            <h2>{L.final.title}</h2>
            <p>{L.final.sub}</p>
            <div className="sk-final-btns">
              <LangLink href="/task/ad" className="sk-btn sk-btn-lg">{L.final.primary}</LangLink>
              <button type="button" className="sk-btn sk-btn-ghost sk-btn-lg" onClick={focusDemo}>{L.final.secondary}</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="sk-foot sk-wrap">
        <div className="sk-brand sk-brand-sm"><Mark /><span>SAWEK<i>AD</i></span></div>
        <p>{L.footer.line}</p>
        <nav>
          <LangLink href="/about">{L.footer.about}</LangLink>
          <LangLink href="/privacy">{L.footer.privacy}</LangLink>
          <LangLink href="/terms">{L.footer.terms}</LangLink>
        </nav>
      </footer>
    </div>
  );
}

function SamplesRow({
  vertical,
  adLang,
  setAdLang,
  live,
}: {
  vertical: AdVertical;
  adLang: AdLang;
  setAdLang: (l: AdLang) => void;
  live: Live | null;
}) {
  // Samples always use the illustrative business, never the visitor's own scan.
  void live;
  const L = COPY[adLang];
  const s = L.samplesByLang[vertical];
  const brand: Brand = { name: s.name, host: "example.com", hue: SAMPLE_HUE[vertical] };
  const ads = useMemo(() => buildAds({ name: s.name, city: s.city, vertical }, adLang), [s.name, s.city, vertical, adLang]);
  return (
    <div className="rv">
      <div className="sk-langs sk-langs-ad sk-center" role="group">
        {(["ar", "he", "en"] as AdLang[]).map((l) => (
          <button key={l} type="button" aria-pressed={adLang === l} className={adLang === l ? "on" : ""} onClick={() => setAdLang(l)}>
            {LANG_LABEL[l]}
          </button>
        ))}
      </div>
      <div key={`${vertical}-${adLang}`} className="sk-row3">
        <FbCard ad={ads} brand={brand} L={L.card} />
        <IgCard ad={ads} brand={brand} L={L.card} />
        <WaCard ad={ads} brand={brand} L={L.card} />
      </div>
    </div>
  );
}

const ico = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
function Zap() {
  return <svg {...ico}><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>;
}
function Globe() {
  return <svg {...ico}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></svg>;
}
function Page() {
  return <svg {...ico}><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>;
}
