import { NextResponse } from "next/server";
import { ingestUrl, inspectUrl } from "@/lib/url-ingest";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const hits = new Map<string, number[]>();
function allowed(req: Request): boolean {
  const ip = (req.headers.get("x-forwarded-for") ?? "anon").split(",")[0]!.trim().slice(0, 60);
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (arr.length >= 12) return false;
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 500) hits.clear();
  return true;
}

function cleanName(title: string): string {
  const first = title.split(/\s[|–—·•\-:]\s|\s\|\s|\s[-–—]\s/)[0] ?? title;
  return first.replace(/\s+/g, " ").trim().slice(0, 48);
}

export async function POST(req: Request) {
  if (!allowed(req)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  let url = "";
  try {
    const body = (await req.json()) as { url?: unknown };
    url = typeof body.url === "string" ? body.url : "";
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_url" }, { status: 400 });
  }
  const host = req.headers.get("host")?.split(":")[0] ?? "";
  const inspected = inspectUrl(url, host ? [host] : []);
  if (!inspected.ok) return NextResponse.json({ ok: false, error: inspected.error }, { status: 400 });

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      ingestUrl(url, host ? [host] : []),
      new Promise<null>((r) => {
        timer = setTimeout(() => r(null), 12_000);
      }),
    ]);
    if (!result || !result.ok) {
      return NextResponse.json({ ok: false, error: result ? result.error : "timeout", host: inspected.url.hostname });
    }
    const f = result.fields;
    const JUNK = /redirect|הפניה מחדש|إعادة توجيه|just a moment|access denied|403|404|error|שגיאה|خطأ|attention required|login|sign in/i;
    let name = (f.businessName || result.scanTruth?.identityName || cleanName(result.title || "")).trim();
    if (!name || JUNK.test(name) || !/^[\p{L}\p{N}]/u.test(name) || /עמוד הבית|דף הבית|home ?page|الصفحة الرئيسية|الرئيسية/i.test(name)) name = "";
    if (!name) return NextResponse.json({ ok: false, error: "empty", host: inspected.url.hostname });
    const rawCity = (f.location || "").split(/[,،\n]/)[0]?.trim() ?? "";
    const city = /\d|מתחם|רחוב|street|\bst\b|center|centre|building|בניין|شارع|مجمع/i.test(rawCity) || rawCity.length > 24 ? "" : rawCity;
    return NextResponse.json({
      ok: true,
      host: inspected.url.hostname.replace(/^www\./, ""),
      name: name.slice(0, 48),
      city,
      category: (f.category || "").slice(0, 80),
      description: (f.description || "").slice(0, 240),
      image: result.ogImage || result.images?.[0] || "",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "network", host: inspected.url.hostname });
  } finally {
    if (timer) clearTimeout(timer);
  }
}
