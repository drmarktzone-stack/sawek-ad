"use client";

import { useState } from "react";
import { Bookmark, Check, Copy, Heart, MessageCircle, Send, Share2, ThumbsUp } from "lucide-react";
import type { AdSet } from "@/lib/landing/ads";
import { hueFor } from "@/lib/landing/ads";

export type Brand = { name: string; host: string; image?: string; hue?: number };

function Art({ brand, className, children }: { brand: Brand; className?: string; children?: React.ReactNode }) {
  const [broken, setBroken] = useState(false);
  const h = brand.hue ?? hueFor(brand.name);
  const showImg = brand.image && !broken;
  return (
    <div
      className={`ad-art ${showImg ? "has-img" : ""} ${className ?? ""}`}
      style={{
        ["--h" as string]: h,
      }}
    >
      {showImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={brand.image} alt="" referrerPolicy="no-referrer" loading="lazy" onError={() => setBroken(true)} className="ad-art-img" />
      ) : null}
      <span className="ad-art-shade" />
      {children}
    </div>
  );
}

function Avatar({ brand }: { brand: Brand }) {
  const h = brand.hue ?? hueFor(brand.name);
  const ch = Array.from(brand.name.trim())[0] ?? "S";
  return (
    <span className="ad-avatar" style={{ ["--h" as string]: h }} aria-hidden>
      {ch}
    </span>
  );
}

function CopyBtn({ text, label, done }: { text: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="ad-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          /* clipboard blocked */
        }
        setOk(true);
        setTimeout(() => setOk(false), 1600);
      }}
    >
      {ok ? <Check size={14} /> : <Copy size={14} />}
      <span>{ok ? done : label}</span>
    </button>
  );
}

type CardLabels = { sponsored: string; like: string; comment: string; share: string; copy: string; copied: string; biz: string };

export function FbCard({ ad, brand, L }: { ad: AdSet; brand: Brand; L: CardLabels }) {
  return (
    <article className={`ad ad-fb ad-${ad.lang}`} dir={ad.dir} lang={ad.lang}>
      <header className="ad-head">
        <Avatar brand={brand} />
        <div className="ad-who">
          <b>{brand.name}</b>
          <small>{L.sponsored} · 🌐</small>
        </div>
      </header>
      <p className="ad-primary">{ad.fbPrimary}</p>
      <Art brand={brand} className="ad-fb-art">
        <span className="ad-mono">{Array.from(brand.name.trim())[0]}</span>
      </Art>
      <div className="ad-fb-bar">
        <div>
          <small>{brand.host}</small>
          <b>{ad.fbHeadline}</b>
          <span>{ad.fbSub}</span>
        </div>
        <span className="ad-btn">{ad.cta}</span>
      </div>
      <footer className="ad-react">
        <span><ThumbsUp size={15} />{L.like}</span>
        <span><MessageCircle size={15} />{L.comment}</span>
        <span><Share2 size={15} />{L.share}</span>
      </footer>
      <CopyBtn text={`${ad.fbPrimary}\n\n${ad.fbHeadline}`} label={L.copy} done={L.copied} />
    </article>
  );
}

export function IgCard({ ad, brand, L }: { ad: AdSet; brand: Brand; L: CardLabels }) {
  return (
    <article className={`ad ad-ig ad-${ad.lang}`} dir={ad.dir} lang={ad.lang}>
      <header className="ad-head">
        <Avatar brand={brand} />
        <div className="ad-who">
          <b>{brand.name}</b>
          <small>{L.sponsored}</small>
        </div>
      </header>
      <Art brand={brand} className="ad-ig-art">
        <div className="ad-ig-copy">
          <b>{ad.igHeadline}</b>
          <span>{brand.name}</span>
        </div>
      </Art>
      <div className="ad-ig-cta"><span>{ad.cta}</span></div>
      <div className="ad-ig-icons">
        <span><Heart size={20} /><MessageCircle size={20} /><Send size={20} /></span>
        <Bookmark size={20} />
      </div>
      <p className="ad-ig-cap"><b>{brand.name}</b> {ad.igCaption}</p>
      <CopyBtn text={`${ad.igHeadline}\n\n${ad.igCaption}`} label={L.copy} done={L.copied} />
    </article>
  );
}

export function WaCard({ ad, brand, L }: { ad: AdSet; brand: Brand; L: CardLabels }) {
  return (
    <article className={`ad ad-wa ad-${ad.lang}`} dir={ad.dir} lang={ad.lang}>
      <header className="ad-wa-head">
        <Avatar brand={brand} />
        <div className="ad-who">
          <b>{brand.name}</b>
          <small>{L.biz}</small>
        </div>
      </header>
      <div className="ad-wa-body">
        <p className="ad-wa-bubble">
          {ad.wa}
          <time>10:24 ✓✓</time>
        </p>
      </div>
      <CopyBtn text={ad.wa} label={L.copy} done={L.copied} />
    </article>
  );
}
