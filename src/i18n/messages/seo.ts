// Search-facing copy: page titles and descriptions, the "about the store" sentence on the home
// page, the category pages and the questions-and-answers block on the Visit page.
// Every fact (address, phone, hours, categories) is passed in from the store settings and the
// catalog, so these texts follow the dashboard. Titles get " · Linda China House" added by the
// layout unless the page says otherwise.

/** The store facts the texts below are written around. */
export type StoreFacts = {
  name: string;
  localName: string;
  address: string;
  area: string;
  landmark: string;
  hours: string;
  hoursNote: string;
  /** Local form, "0952 395 600". */
  phone: string;
  /** International form, "+963 952 395 600". */
  phoneIntl: string;
  categories: string[];
  productCount: number;
};

const arList = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join("، ")} و${items.at(-1)}`);
const arProducts = (n: number) => (n === 1 ? "منتج واحد" : n === 2 ? "منتجان" : n <= 10 ? `${n} منتجات` : `${n} منتجاً`);
/** Western digits inside Arabic text keep their order when wrapped in left-to-right marks. */
const ltr = (s: string) => `‎${s}‎`;

const ar = {
  home: {
    title: "Linda China House | المحل الصيني في باب توما، دمشق",
    description: (f: StoreFacts) =>
      `${f.name}: المحل الصيني في ${f.address} بدمشق، سوريا. ${arList(f.categories.slice(0, 4))} صينية أصلية، مع الأسعار والعنوان وساعات العمل.`,
    /** One plain sentence under the "visit us" heading that says what the store is and where. */
    about: (f: StoreFacts) =>
      `${f.name}، واسمه بالعربية «${f.localName}»، هو المحل الصيني في ${f.address}، ${f.area}. تجد على رفوفه ${arList(f.categories.slice(0, 6))}، كلها صينية أصلية بتغليفها الأصلي.`,
  },
  products: {
    title: "منتجات صينية في دمشق، سوريا: التشكيلة والأسعار",
    description: (f: StoreFacts) =>
      `${arProducts(f.productCount)} من المنتجات الصينية الأصلية مع أسعارها بالليرة السورية: ${arList(f.categories.slice(0, 5))}. متوفّرة في ${f.name}، ${f.address}، ${f.area}.`,
  },
  categories: {
    title: "فئات المنتجات الصينية في دمشق",
    description: (f: StoreFacts) => `تصفّح فئات ${f.name} في ${f.address}، ${f.area}: ${arList(f.categories)}.`,
  },
  category: {
    title: (name: string) => `${name} في دمشق، سوريا`,
    description: (f: StoreFacts, name: string, desc: string, count: number) =>
      `${name} في ${f.name}، ${f.address}، ${f.area}: ${arProducts(count)} مع الأسعار. ${desc}`,
    crumb: "الفئات",
    where: (f: StoreFacts) => `متوفّرة في متجر ${f.name}، ${f.address}، ${f.area}.`,
    count: arProducts,
    listLabel: (name: string) => `منتجات فئة ${name}`,
    empty: "لا توجد منتجات في هذه الفئة حالياً. راسلنا لنخبرك عند وصولها.",
    all: "كل المنتجات",
    others: "فئات أخرى",
    visit: "موقع المتجر وساعات العمل",
  },
  product: {
    title: (name: string, category: string) => `${name} | ${category} في دمشق`,
    description: (f: StoreFacts, name: string, desc: string, price: string, inStock: boolean) =>
      `${name}: ${price}، ${inStock ? "متوفّر" : "غير متوفّر حالياً"} في ${f.name}، ${f.address}، ${f.area}. ${desc}`,
  },
  visit: {
    title: "المحل الصيني في باب توما، دمشق: العنوان والخريطة وساعات العمل",
    description: (f: StoreFacts) =>
      `عنوان ${f.name} (${f.localName}) في ${f.address}، ${f.area}: الموقع على الخريطة وطريقة الوصول وساعات العمل ورقم الهاتف ${ltr(f.phoneIntl)}.`,
  },
  contact: {
    title: "رقم المحل الصيني في دمشق وطرق التواصل",
    description: (f: StoreFacts) =>
      `رقم ${f.name} في ${f.address}، ${f.area}: ${ltr(f.phoneIntl)} للاتصال وواتساب. اسأل عن توفّر منتج صيني أو اطلب صنفاً غير موجود.`,
  },
  about: {
    title: "من نحن: بيت ليندا الصيني في باب توما، دمشق",
    description: (f: StoreFacts) =>
      `حكاية ${f.name} (${f.localName})، متجر المنتجات الصينية في ${f.address}، ${f.area}، ومعنى الحرف الصيني في شعارنا وما يميّز تجربتك عندنا.`,
  },
  faq: {
    eyebrow: "أسئلة شائعة",
    title: "كل ما تسأل عنه قبل الزيارة",
    items: (f: StoreFacts) => [
      {
        q: "وين المحل الصيني بدمشق؟",
        a: `المحل الصيني ${f.name} (${f.localName}) موجود في ${f.address}، ${f.area}، ${f.landmark}. اضغط «احصل على الاتجاهات» في هذه الصفحة لتفتح موقعه الدقيق على خرائط Google.`,
      },
      {
        q: "شو اسم المحل الصيني بباب توما؟",
        a: `اسمه ${f.name}، وبالعربية «${f.localName}». قد تجده أيضاً باسم «محل ليندا» أو «ليندا مول» أو «المحل الصيني بباب توما»، وكلها تقصد المتجر نفسه.`,
      },
      {
        q: "كيف بوصل لمحل ليندا؟",
        a: `المتجر في ${f.address}، ${f.landmark}. زر «احصل على الاتجاهات» يفتح خرائط Google ويرسم لك الطريق من مكانك حتى باب المتجر.`,
      },
      {
        q: "إيمتى بيفتح المحل؟",
        a: `ساعات العمل: ${f.hours} بتوقيت دمشق.${f.hoursNote ? ` ${f.hoursNote}` : ""} في أعلى الصفحة تعرف إن كان المتجر مفتوحاً الآن.`,
      },
      {
        q: "شو رقم المحل الصيني وكيف بتواصل معكم؟",
        a: `رقم المتجر ${ltr(f.phoneIntl)} (من داخل سوريا ${ltr(f.phone)})، للاتصال ولواتساب على الرقم نفسه.`,
      },
      {
        q: "شو المنتجات الموجودة عند ليندا؟",
        a: `منتجات صينية أصلية بتغليفها الأصلي: ${arList(f.categories)}. في الموقع حالياً ${arProducts(f.productCount)} مع صورها.`,
      },
      {
        q: "كم أسعار المنتجات الصينية؟",
        a: "سعر كل منتج مكتوب في صفحته بالليرة السورية. الأسعار المعروضة للاطلاع وقد تتغيّر حسب التوفّر، والسعر النهائي في المتجر.",
      },
    ],
  },
  links: { map: "الموقع على الخريطة", whatsapp: "واتساب", call: "اتصال", intl: "من خارج سوريا" },
};

type Messages = typeof ar;

const zhList = (items: string[]) => items.join("、");

const zh: Messages = {
  home: {
    title: "Linda China House | 大马士革巴布图马的中国商店",
    description: (f) =>
      `${f.name}（${f.localName}）：位于叙利亚大马士革${f.address}的中国商品店，${zhList(f.categories.slice(0, 5))}，原装正品，附价格、地址和营业时间。`,
    about: (f) =>
      `${f.name}（${f.localName}）是一家位于${f.area}${f.address}的中国商品店，货架上有${zhList(f.categories.slice(0, 6))}，全部中国原装正品。`,
  },
  products: {
    title: "大马士革中国商品：全部商品与价格",
    description: (f) => `${f.productCount} 款中国原装商品，价格以叙利亚镑标示：${zhList(f.categories.slice(0, 5))}。${f.name}，${f.area}${f.address}。`,
  },
  categories: {
    title: "中国商品分类 · 大马士革",
    description: (f) => `${f.name}（${f.area}${f.address}）的商品分类：${zhList(f.categories)}。`,
  },
  category: {
    title: (name) => `${name} · 大马士革`,
    description: (f, name, desc, count) => `${name}：${count} 款商品及价格，${f.name}，${f.area}${f.address}。${desc}`,
    crumb: "分类",
    where: (f) => `${f.name} 有售，地址：${f.area}${f.address}。`,
    count: (n) => `${n} 款商品`,
    listLabel: (name) => `${name}分类的商品`,
    empty: "这个分类暂时没有商品，欢迎联系我们，到货后通知你。",
    all: "全部商品",
    others: "其他分类",
    visit: "门店位置与营业时间",
  },
  product: {
    title: (name, category) => `${name} | ${category} · 大马士革`,
    description: (f, name, desc, price, inStock) => `${name}：${price}，${inStock ? "有货" : "暂时缺货"}，${f.name}，${f.area}${f.address}。${desc}`,
  },
  visit: {
    title: "大马士革巴布图马的中国商店：地址、地图与营业时间",
    description: (f) => `${f.name}（${f.localName}）地址：${f.area}${f.address}。地图位置、到店路线、营业时间和电话 ${f.phoneIntl}。`,
  },
  contact: {
    title: "大马士革中国商店电话与联系方式",
    description: (f) => `${f.name}（${f.area}${f.address}）电话和 WhatsApp：${f.phoneIntl}。可咨询商品是否有货，或预订店里暂时没有的商品。`,
  },
  about: {
    title: "关于我们：大马士革巴布图马的琳达的中国之家",
    description: (f) => `${f.name}（${f.localName}）的故事：位于${f.area}${f.address}的中国商品店，店标上「福」字的寓意，以及我们的用心之处。`,
  },
  faq: {
    eyebrow: "常见问题",
    title: "到店前你可能想问",
    items: (f) => [
      { q: "大马士革的中国商店在哪里？", a: `${f.name}（${f.localName}）位于${f.area}${f.address}，${f.landmark}。点本页的“导航到店”即可在 Google 地图中打开准确位置。` },
      { q: "巴布图马那家中国商店叫什么？", a: `店名是 ${f.name}，中文名“${f.localName}”。你也可能听到有人叫它“琳达的店”“Linda Mall”或“巴布图马的中国商店”，指的都是同一家店。` },
      { q: "怎么去店里？", a: `门店在${f.address}，${f.landmark}。点“导航到店”，Google 地图会从你所在的位置规划路线。` },
      { q: "几点营业？", a: `营业时间（大马士革时间）：${f.hours}。${f.hoursNote ? `${f.hoursNote}。` : ""}页面上方会显示现在是否营业。` },
      { q: "店里的电话是多少？怎么联系？", a: `电话 ${f.phoneIntl}（叙利亚境内拨 ${f.phone}），同一号码也可以用 WhatsApp 联系。` },
      { q: "店里有哪些商品？", a: `全部是中国原装商品：${zhList(f.categories)}。网站上目前有 ${f.productCount} 款商品及图片。` },
      { q: "中国商品的价格是多少？", a: "每件商品的价格都标在商品页上，单位为叙利亚镑。网站价格仅供参考，可能随库存调整，以店内价格为准。" },
    ],
  },
  links: { map: "在地图上查看", whatsapp: "WhatsApp", call: "拨打电话", intl: "叙利亚境外拨打" },
};

export const seo = { ar, zh };
