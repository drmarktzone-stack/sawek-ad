/**
 * Template-mode ad copy for the landing demo. No model call, no invented facts:
 * the only business facts used are the name and (optionally) the city.
 */
export type AdLang = "ar" | "he" | "en";
export type AdVertical = "clinic" | "food" | "beauty" | "shop" | "general";

export type AdInput = { name: string; city?: string; vertical: AdVertical };
export type AdSet = {
  lang: AdLang;
  dir: "rtl" | "ltr";
  fbPrimary: string;
  fbHeadline: string;
  fbSub: string;
  cta: string;
  igHeadline: string;
  igCaption: string;
  wa: string;
};

const VERTICAL_RE: Array<[AdVertical, RegExp]> = [
  [
    "clinic",
    /عيادة|مستشفى|طبيب|دكتور|أسنان|اسنان|أطفال|مركز طبي|صيدلية|מרפאה|רופא|שיניים|ילדים|רפואי|קופת|בית מרקחת|clinic|dental|dentist|doctor|medical|pediatric|health|physio|pharmacy/i,
  ],
  [
    "food",
    /مطعم|مقهى|كافيه|مخبز|حلويات|بيتزا|شاورما|حمص|فلافل|מסעדה|קפה|מאפייה|פיצה|שווארמה|חומוס|פלאפל|גלידה|restaurant|cafe|coffee|bakery|pizza|grill|burger|food|kitchen|sweets/i,
  ],
  [
    "beauty",
    /صالون|تجميل|حلاقة|مزين|سبا|عناية|ليزر|מספרה|קוסמטיקה|יופי|ספא|טיפוח|salon|beauty|barber|spa|nails|cosmetic|hair|laser/i,
  ],
  [
    "shop",
    /محل|متجر|بوتيك|ملابس|أحذية|هدايا|كهرب|חנות|בוטיק|אופנה|הנעלה|מתנות|shop|store|boutique|fashion|gift|market|retail|jewel/i,
  ],
];

export function detectVertical(text: string): AdVertical {
  for (const [v, re] of VERTICAL_RE) if (re.test(text)) return v;
  return "general";
}

type Tpl = {
  fbPrimary: string;
  fbHeadline: string;
  fbSub: string;
  cta: string;
  igHeadline: string;
  igCaption: string;
  wa: string;
};

const T: Record<AdLang, Record<AdVertical, Tpl>> = {
  ar: {
    clinic: {
      fbPrimary: "تبحثون عن عيادة قريبة وموعد مريح؟\n{N}{inC} بانتظاركم. احجزوا موعدكم اليوم بالهاتف أو عبر واتساب.",
      fbHeadline: "احجزوا موعدكم في {N}",
      fbSub: "موعد بسيط، وفريق يستمع إليكم",
      cta: "احجز موعدًا",
      igHeadline: "صحتكم تبدأ بموعد",
      igCaption: "راسلونا على واتساب واحجزوا الوقت المناسب لكم.",
      wa: "أهلًا بكم 👋 معكم {N}.\nإذا أردتم حجز موعد أو عندكم سؤال، اكتبوا لنا هنا وسنرتّب لكم الوقت المناسب.",
    },
    food: {
      fbPrimary: "جاهزين لوجبة تستحق الجلوس؟ 🍽️\n{N}{inC} يستقبلكم. تعالوا جرّبوا، أو اطلبوا عبر واتساب.",
      fbHeadline: "طاولتكم جاهزة في {N}",
      fbSub: "زورونا اليوم أو اطلبوا عبر واتساب",
      cta: "اطلب الآن",
      igHeadline: "طعم يستحق الزيارة",
      igCaption: "تعالوا جرّبوا، ونحن بانتظاركم.",
      wa: "أهلًا بكم 👋 معكم {N}.\nاكتبوا لنا ما تودّون طلبه وسنرد عليكم بالتفاصيل.",
    },
    beauty: {
      fbPrimary: "وقتٌ لكم وحدكم ✨\n{N}{inC} يرحّب بكم. احجزوا موعدكم عبر واتساب أو بالهاتف.",
      fbHeadline: "احجزوا موعد العناية في {N}",
      fbSub: "اختاروا الوقت الذي يناسبكم",
      cta: "احجز الآن",
      igHeadline: "خذوا وقتًا للعناية",
      igCaption: "راسلونا واحجزوا موعدكم.",
      wa: "أهلًا بكم 👋 معكم {N}.\nأخبرونا بالخدمة التي تهمّكم وسنقترح عليكم أقرب موعد.",
    },
    shop: {
      fbPrimary: "جديدنا بانتظاركم 🛍️\nزوروا {N}{inC} أو راسلونا عبر واتساب لمعرفة المتوفر.",
      fbHeadline: "تسوّقوا من {N}",
      fbSub: "زوروا المحل أو راسلونا",
      cta: "تواصل معنا",
      igHeadline: "اكتشفوا جديدنا",
      igCaption: "راسلونا على واتساب لمعرفة المتوفر.",
      wa: "أهلًا بكم 👋 معكم {N}.\nاكتبوا لنا اسم المنتج الذي تبحثون عنه وسنخبركم إن كان متوفرًا.",
    },
    general: {
      fbPrimary: "{N}{inC}\nخدمة تعتمدون عليها. تواصلوا معنا اليوم بالهاتف أو عبر واتساب.",
      fbHeadline: "تواصلوا مع {N}",
      fbSub: "نردّ عليكم بسرعة",
      cta: "تواصل معنا",
      igHeadline: "نحن بخدمتكم",
      igCaption: "راسلونا على واتساب.",
      wa: "أهلًا بكم 👋 معكم {N}.\nكيف نقدر نساعدكم؟ اكتبوا لنا هنا.",
    },
  },
  he: {
    clinic: {
      fbPrimary: "מחפשים מרפאה קרובה ותור נוח?\n{N}{inC} כאן בשבילכם. קבעו תור היום בטלפון או בוואטסאפ.",
      fbHeadline: "קבעו תור ב-{N}",
      fbSub: "תור פשוט, וצוות שמקשיב",
      cta: "קביעת תור",
      igHeadline: "הבריאות מתחילה בתור",
      igCaption: "כתבו לנו בוואטסאפ ונקבע זמן שמתאים לכם.",
      wa: "שלום 👋 כאן {N}.\nרוצים לקבוע תור או יש לכם שאלה? כתבו לנו כאן ונתאם איתכם זמן מתאים.",
    },
    food: {
      fbPrimary: "מוכנים לארוחה שאפשר לשבת עליה? 🍽️\n{N}{inC} מזמין אתכם. בואו לטעום, או הזמינו בוואטסאפ.",
      fbHeadline: "השולחן שלכם מוכן ב-{N}",
      fbSub: "בואו היום או הזמינו בוואטסאפ",
      cta: "להזמנה",
      igHeadline: "טעם שמצדיק ביקור",
      igCaption: "בואו לטעום, אנחנו מחכים לכם.",
      wa: "שלום 👋 כאן {N}.\nכתבו לנו מה תרצו להזמין ונחזור אליכם עם הפרטים.",
    },
    beauty: {
      fbPrimary: "זמן שמגיע רק לכם ✨\n{N}{inC} מזמין אתכם. קבעו תור בוואטסאפ או בטלפון.",
      fbHeadline: "קבעו תור טיפוח ב-{N}",
      fbSub: "בחרו את הזמן שנוח לכם",
      cta: "קביעת תור",
      igHeadline: "קחו זמן לטיפוח",
      igCaption: "כתבו לנו וקבעו תור.",
      wa: "שלום 👋 כאן {N}.\nספרו לנו איזה טיפול מעניין אתכם ונציע את התור הקרוב ביותר.",
    },
    shop: {
      fbPrimary: "החדש אצלנו מחכה לכם 🛍️\nבקרו ב-{N}{inC} או כתבו לנו בוואטסאפ לבדוק מה במלאי.",
      fbHeadline: "קנו ב-{N}",
      fbSub: "בואו לחנות או כתבו לנו",
      cta: "דברו איתנו",
      igHeadline: "גלו את החדש אצלנו",
      igCaption: "כתבו לנו בוואטסאפ לבדוק זמינות.",
      wa: "שלום 👋 כאן {N}.\nכתבו לנו איזה מוצר אתם מחפשים ונעדכן אם יש במלאי.",
    },
    general: {
      fbPrimary: "{N}{inC}\nשירות שאפשר לסמוך עליו. צרו קשר היום בטלפון או בוואטסאפ.",
      fbHeadline: "צרו קשר עם {N}",
      fbSub: "נחזור אליכם מהר",
      cta: "דברו איתנו",
      igHeadline: "אנחנו כאן בשבילכם",
      igCaption: "כתבו לנו בוואטסאפ.",
      wa: "שלום 👋 כאן {N}.\nבמה נוכל לעזור? כתבו לנו כאן.",
    },
  },
  en: {
    clinic: {
      fbPrimary: "Looking for a nearby clinic and a convenient appointment?\n{N}{inC} is here for you. Book today by phone or WhatsApp.",
      fbHeadline: "Book your visit at {N}",
      fbSub: "A simple appointment with a team that listens",
      cta: "Book now",
      igHeadline: "Good health starts with a visit",
      igCaption: "Message us on WhatsApp and pick the time that suits you.",
      wa: "Hello 👋 this is {N}.\nWould you like to book an appointment or ask a question? Write to us here and we will find a time that works.",
    },
    food: {
      fbPrimary: "Ready for a meal worth sitting down for? 🍽️\n{N}{inC} welcomes you. Come by, or order on WhatsApp.",
      fbHeadline: "Your table is ready at {N}",
      fbSub: "Visit today or order on WhatsApp",
      cta: "Order now",
      igHeadline: "A taste worth the visit",
      igCaption: "Come and try us. We are waiting for you.",
      wa: "Hello 👋 this is {N}.\nTell us what you would like to order and we will reply with the details.",
    },
    beauty: {
      fbPrimary: "Some time just for you ✨\n{N}{inC} welcomes you. Book by WhatsApp or phone.",
      fbHeadline: "Book your care session at {N}",
      fbSub: "Choose the time that suits you",
      cta: "Book now",
      igHeadline: "Take time for yourself",
      igCaption: "Message us to book your appointment.",
      wa: "Hello 👋 this is {N}.\nTell us which service you are interested in and we will suggest the nearest slot.",
    },
    shop: {
      fbPrimary: "Something new is waiting for you 🛍️\nVisit {N}{inC} or message us on WhatsApp to check what is in stock.",
      fbHeadline: "Shop at {N}",
      fbSub: "Visit the store or message us",
      cta: "Contact us",
      igHeadline: "Discover what is new",
      igCaption: "Message us on WhatsApp to check availability.",
      wa: "Hello 👋 this is {N}.\nTell us which product you are looking for and we will let you know if it is in stock.",
    },
    general: {
      fbPrimary: "{N}{inC}\nA service you can rely on. Get in touch today by phone or WhatsApp.",
      fbHeadline: "Get in touch with {N}",
      fbSub: "We reply quickly",
      cta: "Contact us",
      igHeadline: "Here to help",
      igCaption: "Message us on WhatsApp.",
      wa: "Hello 👋 this is {N}.\nHow can we help? Write to us here.",
    },
  },
};

const IN_CITY: Record<AdLang, (c: string) => string> = {
  ar: (c) => ` في ${c}`,
  he: (c) => ` ב-${c}`,
  en: (c) => ` in ${c}`,
};

export function buildAds(input: AdInput, lang: AdLang): AdSet {
  const tpl = T[lang][input.vertical];
  const name = input.name.trim() || (lang === "en" ? "Your business" : lang === "he" ? "העסק שלכם" : "نشاطكم التجاري");
  const inC = input.city?.trim() ? IN_CITY[lang](input.city.trim()) : "";
  const fill = (s: string) => s.replaceAll("{N}", name).replaceAll("{inC}", inC);
  return {
    lang,
    dir: lang === "en" ? "ltr" : "rtl",
    fbPrimary: fill(tpl.fbPrimary),
    fbHeadline: fill(tpl.fbHeadline),
    fbSub: fill(tpl.fbSub),
    cta: tpl.cta,
    igHeadline: fill(tpl.igHeadline),
    igCaption: fill(tpl.igCaption),
    wa: fill(tpl.wa),
  };
}

const HUES = [168, 205, 232, 258, 14, 38, 330, 150];
export function hueFor(name: string): number {
  let h = 7;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return HUES[h % HUES.length]!;
}

export function nameFromHost(host: string): string {
  const base = host.replace(/^www\./, "").split(".")[0] ?? host;
  const words = base.replace(/[-_]+/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : host;
}
