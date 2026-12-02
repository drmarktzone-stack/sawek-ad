import type { AdLang, AdVertical } from "@/lib/landing/ads";

export type Copy = {
  nav: { how: string; samples: string; faq: string; cta: string };
  eyebrow: string;
  h1a: string;
  h1b: string;
  sub: string;
  placeholder: string;
  go: string;
  going: string;
  tryExample: string;
  truth: string;
  stage: {
    example: string;
    fromSite: string;
    fromDomain: string;
    fixName: string;
    name: string;
    city: string;
    adLang: string;
    next: string;
    steps: [string, string, string];
    errInvalid: string;
  };
  card: { sponsored: string; like: string; comment: string; share: string; copy: string; copied: string; biz: string };
  chips: Record<AdVertical, string>;
  samplesByLang: Record<AdVertical, { name: string; city: string }>;
  benefits: { title: string; items: Array<{ t: string; d: string }> };
  how: { title: string; items: Array<{ t: string; d: string }> };
  samples: { title: string; sub: string; verticals: Array<{ id: AdVertical; label: string }> };
  who: { title: string; items: Array<{ t: string; d: string }> };
  faq: { title: string; items: Array<{ q: string; a: string }> };
  final: { title: string; sub: string; primary: string; secondary: string };
  footer: { about: string; privacy: string; terms: string; line: string };
};

export const LANG_LABEL: Record<AdLang, string> = { ar: "العربية", he: "עברית", en: "English" };

export const COPY: Record<AdLang, Copy> = {
  ar: {
    nav: { how: "كيف يعمل", samples: "نماذج", faq: "أسئلة", cta: "ابدأ مجانًا" },
    eyebrow: "مجاني للبدء · بلا بطاقة ائتمان",
    h1a: "الصقوا رابط موقعكم،",
    h1b: "واحصلوا على إعلانات جاهزة بثلاث لغات",
    sub: "لعيادات ومحلات الحي: أدخلوا رابط موقعكم أو صفحتكم، فتحصلون خلال دقيقة على إعلان فيسبوك وإنستغرام ورسالة واتساب، بالعربية والعبرية والإنجليزية.",
    placeholder: "www.your-site.com",
    go: "جهّزوا إعلاناتي",
    going: "نقرأ صفحتكم…",
    tryExample: "أو جرّبوا بمثال:",
    truth: "نقرأ الاسم والمدينة من صفحتكم العامة فقط. لا نخترع أرقامًا ولا وعودًا.",
    stage: {
      example: "مثال توضيحي",
      fromSite: "مبني على",
      fromDomain: "تعذّرت قراءة الصفحة، فبنينا النماذج من اسم النطاق. صحّحوا الاسم هنا:",
      fixName: "عدّلوا وشاهدوا النص يتغيّر",
      name: "اسم النشاط",
      city: "المدينة",
      adLang: "لغة الإعلان",
      next: "أكملوا الحملة كاملة",
      steps: ["نفتح صفحتكم", "نقرأ الاسم والمدينة", "نكتب الإعلانات"],
      errInvalid: "هذا لا يبدو رابطًا صحيحًا. جرّبوا مثل www.example.com",
    },
    card: { sponsored: "ممول", like: "إعجاب", comment: "تعليق", share: "مشاركة", copy: "نسخ النص", copied: "تم النسخ", biz: "حساب تجاري" },
    chips: { clinic: "عيادة", food: "مطعم", beauty: "صالون", shop: "محل", general: "نشاط آخر" },
    samplesByLang: {
      clinic: { name: "عيادة النور", city: "الناصرة" },
      food: { name: "مطعم الزيتونة", city: "حيفا" },
      beauty: { name: "صالون لمسة", city: "عكا" },
      shop: { name: "بوتيك ياسمين", city: "طمرة" },
      general: { name: "خدمات الأمل", city: "" },
    },
    benefits: {
      title: "أقل وقتًا على الكتابة، وأكثر على عملكم",
      items: [
        { t: "جاهزة خلال دقيقة", d: "لا قالب فارغ ولا كتابة من الصفر. تلصقون الرابط فتظهر النصوص مرتبة في بطاقات جاهزة للنسخ." },
        { t: "ثلاث لغات، واتجاه صحيح", d: "العربية والعبرية والإنجليزية، كل نص مكتوب بلغته ومعروض باتجاهه الصحيح، من اليمين إلى اليسار حيث يلزم." },
        { t: "من صفحتكم أنتم", d: "نستخدم الاسم والمدينة كما في صفحتكم، ولا نضيف خصومات أو أرقامًا أو وعودًا لم تقولوها." },
      ],
    },
    how: {
      title: "ثلاث خطوات فقط",
      items: [
        { t: "الصقوا الرابط", d: "موقعكم الإلكتروني أو صفحة عامة للنشاط." },
        { t: "نقرأ ونكتب", d: "نلتقط الاسم والمدينة ونكتب نصوص الإعلانات بكل لغة." },
        { t: "انسخوا وانشروا", d: "انسخوا النص إلى فيسبوك وإنستغرام وواتساب، أو أكملوا لبناء حملة كاملة." },
      ],
    },
    samples: {
      title: "هكذا تبدو النتائج",
      sub: "أمثلة توضيحية لنشاطات افتراضية. نتائجكم تُبنى على اسمكم ومدينتكم.",
      verticals: [
        { id: "clinic", label: "عيادة" },
        { id: "food", label: "مطعم" },
        { id: "beauty", label: "صالون" },
        { id: "shop", label: "محل" },
      ],
    },
    who: {
      title: "مصمّم لنشاطات محلية",
      items: [
        { t: "للعيادات والمراكز الطبية", d: "لغة هادئة ومحترمة، بلا وعود علاجية ولا مقارنات. يُراجَع كل إعلان طبي وفق تعليمات وزارة الصحة قبل النشر." },
        { t: "للمحلات والمطاعم والصالونات", d: "رسائل مباشرة تدعو إلى الزيارة أو الحجز أو الطلب عبر واتساب، تناسب الجمهور المحلي." },
      ],
    },
    faq: {
      title: "أسئلة شائعة",
      items: [
        { q: "هل الخدمة مجانية؟", a: "البداية مجانية ولا نطلب بطاقة ائتمان." },
        { q: "ماذا تقرؤون من موقعي؟", a: "الصفحة العامة فقط: اسم النشاط والمدينة والوصف. لا نطلب كلمات سر ولا نصل إلى حساباتكم." },
        { q: "هل تنشرون الإعلانات عني؟", a: "لا ننشر شيئًا دون موافقتكم. تنسخون النص وتنشرونه بأنفسكم." },
        { q: "هل تضمنون نتائج؟", a: "لا. لا نعد بعدد عملاء أو عائد. نوفّر نصوصًا جاهزة تختصر عليكم الوقت." },
        { q: "هل النصوص نهائية؟", a: "هي نقطة انطلاق. عدّلوها كما تشاؤون قبل النشر." },
      ],
    },
    final: {
      title: "جرّبوا على رابطكم الآن",
      sub: "دقيقة واحدة، بلا بطاقة ائتمان.",
      primary: "ابدأ مجانًا",
      secondary: "جرّبوا العرض التوضيحي",
    },
    footer: { about: "عن المشروع", privacy: "الخصوصية", terms: "الشروط", line: "أدوات تسويق بسيطة للأنشطة المحلية" },
  },
  he: {
    nav: { how: "איך זה עובד", samples: "דוגמאות", faq: "שאלות", cta: "התחילו בחינם" },
    eyebrow: "חינם להתחלה · בלי כרטיס אשראי",
    h1a: "הדביקו קישור לאתר שלכם,",
    h1b: "וקבלו מודעות מוכנות בשלוש שפות",
    sub: "למרפאות ולעסקים מקומיים: מדביקים קישור לאתר או לדף, ותוך דקה מקבלים מודעת פייסבוק ואינסטגרם והודעת וואטסאפ בערבית, בעברית ובאנגלית.",
    placeholder: "www.your-site.com",
    go: "הכינו לי מודעות",
    going: "קוראים את הדף…",
    tryExample: "או נסו דוגמה:",
    truth: "קוראים רק שם ועיר מהדף הציבורי שלכם. בלי מספרים מומצאים ובלי הבטחות.",
    stage: {
      example: "דוגמה להמחשה",
      fromSite: "מבוסס על",
      fromDomain: "לא הצלחנו לקרוא את הדף, אז בנינו דוגמאות משם הדומיין. תקנו את השם כאן:",
      fixName: "ערכו וראו את הטקסט משתנה",
      name: "שם העסק",
      city: "עיר",
      adLang: "שפת המודעה",
      next: "המשיכו לקמפיין מלא",
      steps: ["פותחים את הדף", "קוראים שם ועיר", "כותבים מודעות"],
      errInvalid: "זה לא נראה כמו קישור תקין. נסו משהו כמו www.example.com",
    },
    card: { sponsored: "ממומן", like: "לייק", comment: "תגובה", share: "שיתוף", copy: "העתקת טקסט", copied: "הועתק", biz: "חשבון עסקי" },
    chips: { clinic: "מרפאה", food: "מסעדה", beauty: "מכון יופי", shop: "חנות", general: "עסק אחר" },
    samplesByLang: {
      clinic: { name: "מרפאת הנור", city: "נצרת" },
      food: { name: "מסעדת הזית", city: "חיפה" },
      beauty: { name: "סלון למסה", city: "עכו" },
      shop: { name: "בוטיק יסמין", city: "טמרה" },
      general: { name: "שירותי התקווה", city: "" },
    },
    benefits: {
      title: "פחות זמן על כתיבה, יותר זמן על העסק",
      items: [
        { t: "מוכן תוך דקה", d: "בלי תבנית ריקה ובלי כתיבה מאפס. מדביקים קישור והטקסטים מופיעים בכרטיסים מוכנים להעתקה." },
        { t: "שלוש שפות, כיוון נכון", d: "ערבית, עברית ואנגלית. כל טקסט נכתב בשפתו ומוצג בכיוון הנכון, מימין לשמאל איפה שצריך." },
        { t: "מהדף שלכם", d: "משתמשים בשם ובעיר כפי שמופיעים אצלכם, ולא מוסיפים הנחות, מספרים או הבטחות שלא אמרתם." },
      ],
    },
    how: {
      title: "שלושה צעדים בלבד",
      items: [
        { t: "מדביקים קישור", d: "האתר שלכם או דף ציבורי של העסק." },
        { t: "קוראים וכותבים", d: "לוקחים שם ועיר וכותבים את טקסטי המודעות בכל שפה." },
        { t: "מעתיקים ומפרסמים", d: "מעתיקים לפייסבוק, לאינסטגרם ולוואטסאפ, או ממשיכים לבניית קמפיין מלא." },
      ],
    },
    samples: {
      title: "ככה זה נראה",
      sub: "דוגמאות להמחשה לעסקים דמיוניים. אצלכם הכול נבנה לפי השם והעיר שלכם.",
      verticals: [
        { id: "clinic", label: "מרפאה" },
        { id: "food", label: "מסעדה" },
        { id: "beauty", label: "מכון יופי" },
        { id: "shop", label: "חנות" },
      ],
    },
    who: {
      title: "נבנה לעסקים מקומיים",
      items: [
        { t: "למרפאות ומרכזים רפואיים", d: "שפה רגועה ומכבדת, בלי הבטחות טיפוליות ובלי השוואות. כל מודעה רפואית נבדקת מול הנחיות משרד הבריאות לפני פרסום." },
        { t: "לחנויות, מסעדות ומכוני יופי", d: "מסרים ישירים שמזמינים לבקר, לקבוע תור או להזמין בוואטסאפ, בטון שמתאים לקהל המקומי." },
      ],
    },
    faq: {
      title: "שאלות נפוצות",
      items: [
        { q: "האם השירות חינמי?", a: "ההתחלה חינמית ואנחנו לא מבקשים כרטיס אשראי." },
        { q: "מה אתם קוראים מהאתר שלי?", a: "רק את הדף הציבורי: שם העסק, עיר ותיאור. לא מבקשים סיסמאות ולא ניגשים לחשבונות שלכם." },
        { q: "האם אתם מפרסמים במקומי?", a: "לא מפרסמים דבר בלי אישור שלכם. מעתיקים את הטקסט ומפרסמים בעצמכם." },
        { q: "האם יש הבטחה לתוצאות?", a: "לא. אנחנו לא מבטיחים מספר לקוחות או החזר. אנחנו נותנים טקסטים מוכנים שחוסכים זמן." },
        { q: "האם הטקסטים סופיים?", a: "זו נקודת פתיחה. ערכו כרצונכם לפני הפרסום." },
      ],
    },
    final: {
      title: "נסו על הקישור שלכם עכשיו",
      sub: "דקה אחת, בלי כרטיס אשראי.",
      primary: "התחילו בחינם",
      secondary: "לדוגמה החיה",
    },
    footer: { about: "אודות", privacy: "פרטיות", terms: "תנאים", line: "כלי שיווק פשוטים לעסקים מקומיים" },
  },
  en: {
    nav: { how: "How it works", samples: "Examples", faq: "FAQ", cta: "Start free" },
    eyebrow: "Free to start · no credit card",
    h1a: "Paste your website link,",
    h1b: "get ready‑made ads in three languages",
    sub: "For clinics and local shops: paste your site or page, and within a minute you get a Facebook and Instagram ad plus a WhatsApp message in Arabic, Hebrew and English.",
    placeholder: "www.your-site.com",
    go: "Make my ads",
    going: "Reading your page…",
    tryExample: "Or try an example:",
    truth: "We read only the name and city from your public page. No invented numbers, no promises.",
    stage: {
      example: "Illustrative example",
      fromSite: "Built from",
      fromDomain: "We could not read the page, so these use the domain name. Fix the name here:",
      fixName: "Edit and watch the copy change",
      name: "Business name",
      city: "City",
      adLang: "Ad language",
      next: "Continue to the full campaign",
      steps: ["Opening your page", "Reading name and city", "Writing the ads"],
      errInvalid: "That does not look like a valid link. Try something like www.example.com",
    },
    card: { sponsored: "Sponsored", like: "Like", comment: "Comment", share: "Share", copy: "Copy text", copied: "Copied", biz: "Business account" },
    chips: { clinic: "Clinic", food: "Restaurant", beauty: "Salon", shop: "Shop", general: "Other" },
    samplesByLang: {
      clinic: { name: "Noor Clinic", city: "Nazareth" },
      food: { name: "Zaytouna Kitchen", city: "Haifa" },
      beauty: { name: "Lamsa Salon", city: "Acre" },
      shop: { name: "Yasmine Boutique", city: "Tamra" },
      general: { name: "Amal Services", city: "" },
    },
    benefits: {
      title: "Less time writing, more time running your business",
      items: [
        { t: "Ready in a minute", d: "No blank template and no writing from scratch. Paste a link and the copy appears in neat cards, ready to copy." },
        { t: "Three languages, right direction", d: "Arabic, Hebrew and English. Each text is written in its own language and shown in the correct direction, right-to-left where it belongs." },
        { t: "From your own page", d: "We use the name and city from your page, and never add discounts, numbers or promises you did not make." },
      ],
    },
    how: {
      title: "Three simple steps",
      items: [
        { t: "Paste the link", d: "Your website or a public page for your business." },
        { t: "We read and write", d: "We pick up the name and city and write the ad copy in each language." },
        { t: "Copy and publish", d: "Copy the text to Facebook, Instagram and WhatsApp, or continue to build a full campaign." },
      ],
    },
    samples: {
      title: "What the results look like",
      sub: "Illustrative examples for imaginary businesses. Yours are built from your own name and city.",
      verticals: [
        { id: "clinic", label: "Clinic" },
        { id: "food", label: "Restaurant" },
        { id: "beauty", label: "Salon" },
        { id: "shop", label: "Shop" },
      ],
    },
    who: {
      title: "Built for local businesses",
      items: [
        { t: "For clinics and medical centres", d: "Calm, respectful language with no treatment promises or comparisons. Check every medical ad against Ministry of Health guidance before publishing." },
        { t: "For shops, restaurants and salons", d: "Direct messages that invite a visit, a booking or a WhatsApp order, in a tone that suits a local audience." },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "Is it free?", a: "Starting is free, and we never ask for a credit card." },
        { q: "What do you read from my website?", a: "Only the public page: business name, city and description. We never ask for passwords or access your accounts." },
        { q: "Do you post the ads for me?", a: "We never post anything without your approval. You copy the text and publish it yourself." },
        { q: "Do you guarantee results?", a: "No. We do not promise customers or returns. We give you ready copy that saves time." },
        { q: "Is the copy final?", a: "It is a starting point. Edit it however you like before publishing." },
      ],
    },
    final: {
      title: "Try it on your own link now",
      sub: "One minute, no credit card.",
      primary: "Start free",
      secondary: "Try the live demo",
    },
    footer: { about: "About", privacy: "Privacy", terms: "Terms", line: "Simple marketing tools for local businesses" },
  },
};
