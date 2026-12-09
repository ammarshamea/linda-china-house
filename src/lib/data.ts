// Store catalog and contact details in both languages.
// Edit this file to change products, prices or contact info. Every text has an Arabic (ar)
// and a Chinese (zh) version. Read it through `catalog(lang)`, which resolves the language.

import type { Lang } from "@/i18n/config";

type L = { ar: string; zh: string };
const tr = (l: L, lang: Lang) => l[lang];

const SITE = {
  name: "Linda China House",
  localName: { ar: "بيت ليندا الصيني", zh: "琳达的中国之家" },
  tagline: { ar: "سناك وحلويات ومشروبات وزينة صينية أصلية، بتغليفها الأصلي.", zh: "正宗中国零食、甜点、饮料与节庆装饰，原装进口。" },
  address: { ar: "شارع الياسمين 24، حي الروضة", zh: "茉莉花街24号，罗达区" },
  area: { ar: "وسط المدينة", zh: "市中心" },
  landmark: { ar: "مقابل حديقة الياسمين، والواجهة مزيّنة بالفوانيس الحمراء", zh: "茉莉花公园对面，门口挂着红灯笼" },
  hours: [
    { days: { ar: "من السبت إلى الخميس", zh: "周六至周四" }, time: { ar: "10:00 ص إلى 11:00 م", zh: "10:00 至 23:00" } },
    { days: { ar: "الجمعة", zh: "周五" }, time: { ar: "4:00 م إلى 11:00 م", zh: "16:00 至 23:00" } },
  ],
  holidayHours: { ar: "12:00 م إلى 10:00 م", zh: "12:00 至 22:00" },
  hoursShort: { ar: "يومياً من 10 ص إلى 11 م", zh: "每天 10:00 至 23:00" },
  parking: { ar: "مواقف مجانية قريبة", zh: "附近有免费停车位" },
  phone: "011 234 5678",
  phoneHref: "tel:+963112345678",
  whatsapp: "0912 345 678",
  whatsappNumber: "963912345678", // international format without + for wa.me links
  instagram: "@linda.chinahouse",
  instagramUrl: "https://instagram.com/linda.chinahouse",
  founded: 2019,
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

type RawCategory = { slug: string; name: L; cover: number; thumbs: number[]; desc: L };

const CATEGORIES: RawCategory[] = [
  {
    slug: "mochi-sweets", cover: 11, thumbs: [15, 10, 12, 27],
    name: { ar: "موتشي وحلويات", zh: "麻糬甜点" },
    desc: { ar: "موتشي طري بحشوات كريمية سائلة، كعكة الزهور التقليدية وجيلي الفواكه الملوّن، حلويات صينية تُقدَّم مع الشاي.", zh: "软糯流心麻糬、传统鲜花饼和缤纷水果果冻，最适合配茶的中式甜点。" },
  },
  {
    slug: "chips-snacks", cover: 7, thumbs: [13, 22, 9],
    name: { ar: "شيبس وسناك", zh: "薯片零食" },
    desc: { ar: "رقائق بنكهات صينية، لفائف الأعشاب البحرية وأصابع البطاطس المقرمشة.", zh: "中式口味薯片、海苔蛋卷和香脆薯条。" },
  },
  {
    slug: "spicy", cover: 25, thumbs: [17, 25],
    name: { ar: "سناك حار", zh: "辣味零食" },
    desc: { ar: "أعواد لاتياو وشرائح التوفو الحارة لعشّاق النكهة القوية.", zh: "辣条和香辣豆干，重口味爱好者的首选。" },
  },
  {
    slug: "noodles", cover: 28, thumbs: [29, 26, 28],
    name: { ar: "نودلز فورية", zh: "方便面" },
    desc: { ar: "أكواب نودلز بنكهات اللحم البقري والتوابل، جاهزة خلال دقائق.", zh: "牛肉味和香辣味杯面，几分钟即可享用。" },
  },
  {
    slug: "drinks-dairy", cover: 5, thumbs: [4, 2, 20],
    name: { ar: "مشروبات وألبان", zh: "饮料乳品" },
    desc: { ar: "حليب مخمّر، مشروبات فواكه بعبوات ملوّنة وزبادي بالحبوب.", zh: "乳酸菌饮品、彩色包装果味饮料和谷物酸奶。" },
  },
  {
    slug: "dried-fruit", cover: 18, thumbs: [19, 23],
    name: { ar: "فواكه مجففة", zh: "果干" },
    desc: { ar: "مانجو وموز وبرقوق مجفف، طري وبطعم الفاكهة الحقيقي.", zh: "芒果干、香蕉干和西梅干，软糯香甜，保留真实果味。" },
  },
  {
    slug: "decorations", cover: 3, thumbs: [1, 3],
    name: { ar: "زينة صينية", zh: "新年装饰" },
    desc: { ar: "معلّقات الحظ الحمراء والذهبية للعام الجديد والمناسبات.", zh: "红色与金色的吉祥挂饰，适合新年和各种节庆。" },
  },
];

const CATEGORY_DESC: Record<string, L> = {
  "mochi-sweets": { ar: "حلوى صينية طرية تُقدَّم باردة أو مع الشاي، بتغليف فردي يحفظ طراوتها.", zh: "软糯的中式甜点，冷藏后或配茶食用风味更佳，独立包装保持新鲜。" },
  "chips-snacks": { ar: "سناك مقرمش بنكهات آسيوية أصلية، مناسب للمشاركة ولسهرات الأفلام.", zh: "地道亚洲风味的香脆零食，适合分享和追剧时享用。" },
  spicy: { ar: "سناك حار على الطريقة الصينية، نكهة قوية لمحبّي التوابل.", zh: "中式香辣零食，味道浓郁，嗜辣者必备。" },
  noodles: { ar: "نودلز فورية تُحضَّر خلال 3 دقائق بإضافة الماء الساخن فقط.", zh: "只需加入热水，3分钟即可享用的方便面。" },
  "drinks-dairy": { ar: "مشروب منعش بعبوة صغيرة سهلة الحمل، يُقدَّم بارداً.", zh: "小包装清爽饮品，方便携带，冰镇饮用更佳。" },
  "dried-fruit": { ar: "فاكهة مجففة طرية بدون إضافات صناعية، وجبة خفيفة وصحية.", zh: "无人工添加的软果干，健康美味的小零食。" },
  decorations: { ar: "زينة تقليدية تجلب الحظ والبركة، مثالية للعام الصيني الجديد وللهدايا.", zh: "寓意好运与福气的传统装饰，春节和送礼的理想选择。" },
};

type RawProduct = {
  id: number; slug: string; name: L; category: string; price: number; weight: L;
  desc?: L; group?: string; flavor?: L; swatch?: string;
};

const g = (n: number) => ({ ar: `${n} غ`, zh: `${n}克` });
const ml = (n: number) => ({ ar: `${n} مل`, zh: `${n}毫升` });
const ONE_PIECE = { ar: "قطعة واحدة", zh: "1件" };
const MOCHI_WEIGHT = { ar: "150 غ (5 قطع)", zh: "150克（5枚）" };

const PRODUCTS: RawProduct[] = [
  { id: 15, slug: "strawberry-mochi", category: "mochi-sweets", price: 6.5, weight: MOCHI_WEIGHT, group: "mochi", swatch: "#F2B8C6",
    name: { ar: "موتشي الفراولة الوردي", zh: "草莓流心麻糬" }, flavor: { ar: "فراولة", zh: "草莓" },
    desc: { ar: "موتشي طري محشو بكريمة الفراولة، بقوام ناعم يذوب في الفم. كل قطعة مغلّفة على حدة لتبقى طرية، ويُقدَّم ألذّ بعد تبريده قليلاً.", zh: "软糯麻糬包裹草莓奶油流心，入口即化。每枚独立包装保持柔软，稍微冷藏后风味更佳。" } },
  { id: 11, slug: "cocoa-mochi", category: "mochi-sweets", price: 6.5, weight: MOCHI_WEIGHT, group: "mochi", swatch: "#7A4A3A",
    name: { ar: "موتشي الكاكاو الفاخر", zh: "可可流心麻糬" }, flavor: { ar: "كاكاو", zh: "可可" },
    desc: { ar: "موتشي طري بحشوة كاكاو غنية وطبقة خارجية ناعمة. كل قطعة مغلّفة على حدة لتبقى طرية.", zh: "柔软外皮包裹浓郁可可流心。每枚独立包装，保持软糯口感。" } },
  { id: 10, slug: "chocolate-coffee-mochi", category: "mochi-sweets", price: 6.9, weight: MOCHI_WEIGHT, group: "mochi", swatch: "#2E201C",
    name: { ar: "موتشي الشوكولا والقهوة", zh: "巧克力咖啡麻糬" }, flavor: { ar: "شوكولا وقهوة", zh: "巧克力咖啡" },
    desc: { ar: "موتشي بحشوة الشوكولا ولمسة قهوة، توازن لطيف بين الحلاوة والمرارة. كل قطعة مغلّفة على حدة.", zh: "巧克力流心带一丝咖啡香，甜与苦恰到好处。每枚独立包装。" } },
  { id: 12, slug: "flower-cake", category: "mochi-sweets", price: 3.2, weight: g(120), name: { ar: "كعكة الزهور التقليدية", zh: "传统鲜花饼" } },
  { id: 27, slug: "fruit-jelly", category: "mochi-sweets", price: 4.2, weight: g(300), name: { ar: "جيلي الفواكه الملوّن", zh: "缤纷水果果冻" } },
  { id: 7, slug: "chips-assortment", category: "chips-snacks", price: 2.4, weight: { ar: "4 × 40 غ", zh: "4 × 40克" }, name: { ar: "تشكيلة رقائق البطاطس", zh: "薯片组合装" } },
  { id: 13, slug: "tomato-chips", category: "chips-snacks", price: 2.9, weight: g(70), name: { ar: "رقائق البطاطس بالطماطم", zh: "番茄味薯片" } },
  { id: 16, slug: "potato-sticks", category: "chips-snacks", price: 1.8, weight: g(45), name: { ar: "أصابع البطاطس المقرمشة", zh: "香脆薯条" } },
  { id: 22, slug: "seaweed-egg-rolls", category: "chips-snacks", price: 3.4, weight: g(100), name: { ar: "لفائف البيض بالأعشاب البحرية", zh: "海苔蛋卷" } },
  { id: 9, slug: "grain-crisps", category: "chips-snacks", price: 2.2, weight: g(60), name: { ar: "رقائق الحبوب المحمّصة", zh: "烘烤谷物脆片" } },
  { id: 8, slug: "cream-biscuit-cup", category: "chips-snacks", price: 2.6, weight: g(50), name: { ar: "كوب البسكويت بالكريمة", zh: "奶油饼干杯" } },
  { id: 17, slug: "spicy-tofu-strips", category: "spicy", price: 1.9, weight: g(80), name: { ar: "شرائح التوفو الحارة", zh: "香辣豆干" } },
  { id: 25, slug: "spicy-latiao", category: "spicy", price: 1.5, weight: g(65), name: { ar: "أعواد لاتياو الحارة", zh: "麻辣辣条" } },
  { id: 28, slug: "yellow-cup-noodles", category: "noodles", price: 2.1, weight: g(110), name: { ar: "نودلز فورية بالكوب الأصفر", zh: "黄色经典杯面" } },
  { id: 29, slug: "spicy-noodles", category: "noodles", price: 2.1, weight: g(110), name: { ar: "نودلز فورية حارة", zh: "香辣方便面" } },
  { id: 26, slug: "beef-noodles", category: "noodles", price: 2.8, weight: g(120), name: { ar: "نودلز اللحم البقري", zh: "红烧牛肉面" } },
  { id: 4, slug: "fermented-milk-drink", category: "drinks-dairy", price: 2.3, weight: { ar: "5 × 100 مل", zh: "5 × 100毫升" }, name: { ar: "مشروب الحليب المخمّر", zh: "乳酸菌饮品" } },
  { id: 2, slug: "fruit-milk-drink", category: "drinks-dairy", price: 1.7, weight: ml(200), name: { ar: "مشروب الحليب بالفواكه", zh: "水果牛奶饮品" } },
  { id: 5, slug: "fruit-drinks-assortment", category: "drinks-dairy", price: 1.4, weight: ml(250), name: { ar: "تشكيلة مشروبات الفواكه", zh: "果味饮料组合" } },
  { id: 6, slug: "peach-lemon-drink", category: "drinks-dairy", price: 1.6, weight: ml(330), name: { ar: "مشروب الخوخ والليمون", zh: "蜜桃柠檬饮" } },
  { id: 20, slug: "colorful-cereal-yogurt", category: "drinks-dairy", price: 1.9, weight: g(150), name: { ar: "زبادي بالحبوب الملوّنة", zh: "彩色谷物酸奶" } },
  { id: 24, slug: "fruit-yogurt", category: "drinks-dairy", price: 1.9, weight: g(150), name: { ar: "زبادي الفواكه", zh: "水果酸奶" } },
  { id: 18, slug: "dried-mango", category: "dried-fruit", price: 3.8, weight: g(100), name: { ar: "مانجو مجفف", zh: "芒果干" } },
  { id: 19, slug: "dried-mango-slices", category: "dried-fruit", price: 3.5, weight: g(80), name: { ar: "شرائح المانجو المجففة", zh: "芒果干片" } },
  { id: 14, slug: "soft-dried-banana", category: "dried-fruit", price: 2.7, weight: g(100), name: { ar: "موز مجفف طري", zh: "软香蕉干" } },
  { id: 21, slug: "honey-dried-banana", category: "dried-fruit", price: 2.7, weight: g(100), name: { ar: "موز مجفف بالعسل", zh: "蜂蜜香蕉干" } },
  { id: 23, slug: "dried-plum", category: "dried-fruit", price: 3.1, weight: g(90), name: { ar: "برقوق مجفف", zh: "西梅干" } },
  { id: 1, slug: "red-lucky-ornament", category: "decorations", price: 9.5, weight: ONE_PIECE, name: { ar: "زينة الحظ الحمراء", zh: "红色吉祥挂饰" } },
  { id: 3, slug: "golden-lucky-hanging", category: "decorations", price: 12, weight: ONE_PIECE, name: { ar: "معلّقة الحظ الذهبية", zh: "金色福字挂饰" } },
];

export type Category = {
  slug: string;
  name: string; // in the current language
  accent: string; // the same name in the other language, used as a decorative accent
  cover: number; // product id used as the category picture
  thumbs: number[]; // product ids shown as small previews
  desc: string;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string; // category slug
  price: number; // USD, trial prices
  weight: string;
  desc: string;
  flavor?: string; // shown when the product belongs to a variant group
  swatch?: string;
  group?: string; // products sharing a group are shown as flavor variants of each other
};

export type Site = ReturnType<typeof resolveSite>;

const other = (lang: Lang): Lang => (lang === "ar" ? "zh" : "ar");

function resolveSite(lang: Lang) {
  return {
    name: SITE.name,
    localName: tr(SITE.localName, lang),
    tagline: tr(SITE.tagline, lang),
    address: tr(SITE.address, lang),
    area: tr(SITE.area, lang),
    landmark: tr(SITE.landmark, lang),
    hours: SITE.hours.map((h) => ({ days: tr(h.days, lang), time: tr(h.time, lang) })),
    holidayHours: tr(SITE.holidayHours, lang),
    hoursShort: tr(SITE.hoursShort, lang),
    parking: tr(SITE.parking, lang),
    phone: SITE.phone,
    phoneHref: SITE.phoneHref,
    whatsapp: SITE.whatsapp,
    whatsappNumber: SITE.whatsappNumber,
    instagram: SITE.instagram,
    instagramUrl: SITE.instagramUrl,
    founded: SITE.founded,
  };
}

/** Everything in the catalog, resolved to one language. */
export function catalog(lang: Lang) {
  const site = resolveSite(lang);
  const categories: Category[] = CATEGORIES.map((c) => ({
    slug: c.slug, cover: c.cover, thumbs: c.thumbs,
    name: tr(c.name, lang), accent: tr(c.name, other(lang)), desc: tr(c.desc, lang),
  }));
  const products: Product[] = PRODUCTS.map((p) => ({
    id: p.id, slug: p.slug, category: p.category, price: p.price, group: p.group, swatch: p.swatch,
    name: tr(p.name, lang), weight: tr(p.weight, lang),
    desc: tr(p.desc ?? CATEGORY_DESC[p.category], lang),
    flavor: p.flavor && tr(p.flavor, lang),
  }));
  return {
    lang,
    site,
    categories,
    products,
    productById: (id: number) => products.find((p) => p.id === id)!,
    productBySlug: (slug: string) => products.find((p) => p.slug === slug),
    categoryBySlug: (slug: string) => categories.find((c) => c.slug === slug),
    productsIn: (slug: string) => products.filter((p) => p.category === slug),
    countLabel: (n: number) => countLabel(n, lang),
  };
}

export type Catalog = ReturnType<typeof catalog>;

/** Language independent lists, e.g. for generateStaticParams. */
export const productSlugs = PRODUCTS.map((p) => p.slug);
export const categorySlugs = CATEGORIES.map((c) => c.slug);
export const site = { name: SITE.name, whatsappNumber: SITE.whatsappNumber };

export const img = (id: number) => `/products/p${id}.webp`;
export const formatPrice = (n: number) => `$${n.toFixed(2)}`;

export function countLabel(n: number, lang: Lang) {
  if (lang === "zh") return `${n} 件商品`;
  return n === 1 ? "منتج واحد" : n === 2 ? "منتجان" : `${n} منتجات`;
}
