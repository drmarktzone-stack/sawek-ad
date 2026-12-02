import type { Metadata } from "next";
import { Landing } from "@/components/landing/landing";
import { marketingMetadata } from "@/lib/seo";

export const metadata: Metadata = marketingMetadata({
  path: "/",
  title: "SAWEK AD — إعلانات جاهزة بالعربية والعبرية والإنجليزية",
  description:
    "الصقوا رابط موقعكم واحصلوا على إعلانات فيسبوك وإنستغرام ورسالة واتساب بالعربية والعبرية والإنجليزية. מדביקים קישור ומקבלים מודעות בשלוש שפות. Paste your link, get ads in three languages.",
});

export default function HomePage() {
  return <Landing />;
}
