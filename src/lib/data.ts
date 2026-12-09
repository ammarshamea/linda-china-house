// Store catalog and contact details. Edit this file to change products, prices or contact info.

export type Category = {
  slug: string;
  name: string;
  zh: string;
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

export const site = {
  name: "Linda China House",
  nameAr: "بيت ليندا الصيني",
  tagline: "سناك وحلويات ومشروبات وزينة صينية أصلية، بتغليفها الأصلي.",
  address: "شارع الياسمين 24، حي الروضة",
  area: "وسط المدينة",
  landmark: "مقابل حديقة الياسمين، والواجهة مزيّنة بالفوانيس الحمراء",
  phone: "011 234 5678",
  phoneHref: "tel:+963112345678",
  whatsapp: "0912 345 678",
  whatsappNumber: "963912345678", // international format without + for wa.me links
  instagram: "@linda.chinahouse",
  instagramUrl: "https://instagram.com/linda.chinahouse",
  hours: [
    { days: "من السبت إلى الخميس", time: "10:00 ص إلى 11:00 م" },
    { days: "الجمعة", time: "4:00 م إلى 11:00 م" },
  ],
  holidayHours: "12:00 م إلى 10:00 م",
  hoursShort: "يومياً من 10 ص إلى 11 م",
  parking: "مواقف مجانية قريبة",
  founded: 2019,
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const categories: Category[] = [
  { slug: "mochi-sweets", name: "موتشي وحلويات", zh: "麻糬甜点", cover: 11, thumbs: [15, 10, 12, 27], desc: "موتشي طري بحشوات كريمية سائلة، كعكة الزهور التقليدية وجيلي الفواكه الملوّن، حلويات صينية تُقدَّم مع الشاي." },
  { slug: "chips-snacks", name: "شيبس وسناك", zh: "薯片零食", cover: 7, thumbs: [13, 22, 9], desc: "رقائق بنكهات صينية، لفائف الأعشاب البحرية وأصابع البطاطس المقرمشة." },
  { slug: "spicy", name: "سناك حار", zh: "辣味零食", cover: 25, thumbs: [17, 25], desc: "أعواد لاتياو وشرائح التوفو الحارة لعشّاق النكهة القوية." },
  { slug: "noodles", name: "نودلز فورية", zh: "方便面", cover: 28, thumbs: [29, 26, 28], desc: "أكواب نودلز بنكهات اللحم البقري والتوابل، جاهزة خلال دقائق." },
  { slug: "drinks-dairy", name: "مشروبات وألبان", zh: "饮料乳品", cover: 5, thumbs: [4, 2, 20], desc: "حليب مخمّر، مشروبات فواكه بعبوات ملوّنة وزبادي بالحبوب." },
  { slug: "dried-fruit", name: "فواكه مجففة", zh: "果干", cover: 18, thumbs: [19, 23], desc: "مانجو وموز وبرقوق مجفف، طري وبطعم الفاكهة الحقيقي." },
  { slug: "decorations", name: "زينة صينية", zh: "新年装饰", cover: 3, thumbs: [1, 3], desc: "معلّقات الحظ الحمراء والذهبية للعام الجديد والمناسبات." },
];

const D = {
  "mochi-sweets": "حلوى صينية طرية تُقدَّم باردة أو مع الشاي، بتغليف فردي يحفظ طراوتها.",
  "chips-snacks": "سناك مقرمش بنكهات آسيوية أصلية، مناسب للمشاركة ولسهرات الأفلام.",
  spicy: "سناك حار على الطريقة الصينية، نكهة قوية لمحبّي التوابل.",
  noodles: "نودلز فورية تُحضَّر خلال 3 دقائق بإضافة الماء الساخن فقط.",
  "drinks-dairy": "مشروب منعش بعبوة صغيرة سهلة الحمل، يُقدَّم بارداً.",
  "dried-fruit": "فاكهة مجففة طرية بدون إضافات صناعية، وجبة خفيفة وصحية.",
  decorations: "زينة تقليدية تجلب الحظ والبركة، مثالية للعام الصيني الجديد وللهدايا.",
} as const;

type Raw = [id: number, slug: string, name: string, category: keyof typeof D, price: number, weight: string, extra?: Partial<Product>];

const raw: Raw[] = [
  [15, "strawberry-mochi", "موتشي الفراولة الوردي", "mochi-sweets", 6.5, "150 غ (5 قطع)", { group: "mochi", flavor: "فراولة", swatch: "#F2B8C6", desc: "موتشي طري محشو بكريمة الفراولة، بقوام ناعم يذوب في الفم. كل قطعة مغلّفة على حدة لتبقى طرية، ويُقدَّم ألذّ بعد تبريده قليلاً." }],
  [11, "cocoa-mochi", "موتشي الكاكاو الفاخر", "mochi-sweets", 6.5, "150 غ (5 قطع)", { group: "mochi", flavor: "كاكاو", swatch: "#7A4A3A", desc: "موتشي طري بحشوة كاكاو غنية وطبقة خارجية ناعمة. كل قطعة مغلّفة على حدة لتبقى طرية." }],
  [10, "chocolate-coffee-mochi", "موتشي الشوكولا والقهوة", "mochi-sweets", 6.9, "150 غ (5 قطع)", { group: "mochi", flavor: "شوكولا وقهوة", swatch: "#2E201C", desc: "موتشي بحشوة الشوكولا ولمسة قهوة، توازن لطيف بين الحلاوة والمرارة. كل قطعة مغلّفة على حدة." }],
  [12, "flower-cake", "كعكة الزهور التقليدية", "mochi-sweets", 3.2, "120 غ"],
  [27, "fruit-jelly", "جيلي الفواكه الملوّن", "mochi-sweets", 4.2, "300 غ"],
  [7, "chips-assortment", "تشكيلة رقائق البطاطس", "chips-snacks", 2.4, "4 × 40 غ"],
  [13, "tomato-chips", "رقائق البطاطس بالطماطم", "chips-snacks", 2.9, "70 غ"],
  [16, "potato-sticks", "أصابع البطاطس المقرمشة", "chips-snacks", 1.8, "45 غ"],
  [22, "seaweed-egg-rolls", "لفائف البيض بالأعشاب البحرية", "chips-snacks", 3.4, "100 غ"],
  [9, "grain-crisps", "رقائق الحبوب المحمّصة", "chips-snacks", 2.2, "60 غ"],
  [8, "cream-biscuit-cup", "كوب البسكويت بالكريمة", "chips-snacks", 2.6, "50 غ"],
  [17, "spicy-tofu-strips", "شرائح التوفو الحارة", "spicy", 1.9, "80 غ"],
  [25, "spicy-latiao", "أعواد لاتياو الحارة", "spicy", 1.5, "65 غ"],
  [28, "yellow-cup-noodles", "نودلز فورية بالكوب الأصفر", "noodles", 2.1, "110 غ"],
  [29, "spicy-noodles", "نودلز فورية حارة", "noodles", 2.1, "110 غ"],
  [26, "beef-noodles", "نودلز اللحم البقري", "noodles", 2.8, "120 غ"],
  [4, "fermented-milk-drink", "مشروب الحليب المخمّر", "drinks-dairy", 2.3, "5 × 100 مل"],
  [2, "fruit-milk-drink", "مشروب الحليب بالفواكه", "drinks-dairy", 1.7, "200 مل"],
  [5, "fruit-drinks-assortment", "تشكيلة مشروبات الفواكه", "drinks-dairy", 1.4, "250 مل"],
  [6, "peach-lemon-drink", "مشروب الخوخ والليمون", "drinks-dairy", 1.6, "330 مل"],
  [20, "colorful-cereal-yogurt", "زبادي بالحبوب الملوّنة", "drinks-dairy", 1.9, "150 غ"],
  [24, "fruit-yogurt", "زبادي الفواكه", "drinks-dairy", 1.9, "150 غ"],
  [18, "dried-mango", "مانجو مجفف", "dried-fruit", 3.8, "100 غ"],
  [19, "dried-mango-slices", "شرائح المانجو المجففة", "dried-fruit", 3.5, "80 غ"],
  [14, "soft-dried-banana", "موز مجفف طري", "dried-fruit", 2.7, "100 غ"],
  [21, "honey-dried-banana", "موز مجفف بالعسل", "dried-fruit", 2.7, "100 غ"],
  [23, "dried-plum", "برقوق مجفف", "dried-fruit", 3.1, "90 غ"],
  [1, "red-lucky-ornament", "زينة الحظ الحمراء", "decorations", 9.5, "قطعة واحدة"],
  [3, "golden-lucky-hanging", "معلّقة الحظ الذهبية", "decorations", 12, "قطعة واحدة"],
];

export const products: Product[] = raw.map(([id, slug, name, category, price, weight, extra]) => ({
  id, slug, name, category, price, weight, desc: D[category], ...extra,
}));

export const img = (id: number) => `/products/p${id}.webp`;
export const formatPrice = (n: number) => `$${n.toFixed(2)}`;
export const productById = (id: number) => products.find((p) => p.id === id)!;
export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const productsIn = (slug: string) => products.filter((p) => p.category === slug);
export const countLabel = (n: number) => (n === 1 ? "منتج واحد" : n === 2 ? "منتجان" : `${n} منتجات`);
