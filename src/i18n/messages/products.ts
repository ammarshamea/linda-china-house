// Texts of the products listing, product detail and categories pages.
// Same { ar, zh } shape as common.ts: `zh` must have exactly the keys of `ar`.

/** Arabic count wording: `num` is empty for 1 and 2, where the word carries the number. */
function arCount(n: number, genitive = false) {
  if (n === 1) return { num: "", word: "منتج واحد" };
  if (n === 2) return { num: "", word: genitive ? "منتجين" : "منتجان" };
  return { num: String(n), word: n >= 3 && n <= 10 ? "منتجات" : "منتجاً" };
}

const ar = {
  productsPage: {
    metaTitle: "المنتجات",
    metaDescription: "تشكيلة مختارة من السناك والحلويات والمشروبات وزينة الحظ الصينية، اختر الفئة واكتشف المزيد.",
    title: "منتجاتنا",
    accent: "产品",
    crumb: "المنتجات",
    intro: "تشكيلة مختارة من السناك والحلويات والمشروبات وزينة الحظ الصينية، اختر الفئة واكتشف المزيد.",
    introShort: "سناك وحلويات ومشروبات وزينة الحظ الصينية.",
  },
  categoriesPage: {
    metaTitle: "الفئات",
    metaDescription: "سبع فئات تجمع ما نحبّه من الصين: الحلو والحار والمالح، المشروبات، وزينة الحظ.",
    title: "الفئات",
    accent: "分类",
    crumb: "الفئات",
    intro: "سبع فئات تجمع ما نحبّه من الصين: الحلو والحار والمالح، المشروبات، وزينة الحظ.",
    introShort: "الحلو والحار والمالح، المشروبات، وزينة الحظ.",
    featured: "الفئة الأشهر",
    restLabel: "باقي الفئات",
    browse: "تصفّح الفئة",
  },
  browser: {
    sectionLabel: "تصفية وترتيب المنتجات",
    filterLabel: "تصفية حسب الفئة",
    all: "الكل",
    allProducts: "كل المنتجات",
    sortLabel: "ترتيب",
    sortLabelMore: " حسب",
    sorts: { default: "الأحدث", asc: "السعر: من الأقل", desc: "السعر: من الأعلى" },
    /** Short count for phones, `num` is shown in bold. */
    countShort: (n: number) => arCount(n),
    /** "Showing 1 to 10 of 28 products": `range` is shown in bold. */
    showing: (from: number, to: number, total: number) => {
      const c = arCount(total, true);
      return { before: "يظهر ", range: `${from} إلى ${to}`, after: ` من أصل ${c.num ? `${c.num} ` : ""}${c.word}` };
    },
  },
  contactCta: {
    title: "لم تجد ما تبحث عنه؟",
    text: "راسلنا واسأل عن أي منتج صيني، نوفّره لك قدر الإمكان.",
    button: "تواصل عبر واتساب",
  },
  product: {
    bestSeller: "الأكثر طلباً",
    inStock: "متوفر في المتجر",
    flavor: "النكهة: ",
    flavorImages: "صور النكهات",
    askWhatsapp: "اسأل عن التوفّر عبر واتساب",
    askWhatsappShort: "اسأل عبر واتساب",
    relatedEyebrow: { accent: "推荐", text: "اقتراحات" },
    relatedTitle: "قد يعجبك أيضاً",
    allShort: "الكل",
    allProducts: "كل المنتجات",
    /** Subtitle under the title when the product has no group subtitle: "<category accent> · <this>". */
    originalPack: "بتغليفها الأصلي",
    groupSubtitles: {
      mochi: { accent: "流心麻糬", text: "موتشي بحشوة سائلة" },
    } as Record<string, { accent: string; text: string }>,
    specs: {
      origin: "بلد المنشأ",
      originValue: "الصين",
      weight: "الوزن",
      packaging: "التغليف",
      packagingSealed: "عبوة أصلية مختومة",
      packagingOriginal: "تغليف أصلي",
      storage: "الحفظ",
      storageDefault: "مكان بارد وجاف",
      storageByCategory: {
        "drinks-dairy": "يُقدَّم بارداً",
        decorations: "بعيداً عن الرطوبة",
      } as Record<string, string>,
    },
    whatsappMessage: (store: string, name: string, weight: string) =>
      `مرحباً ${store}، أود السؤال عن توفّر «${name}» (${weight}).`,
  },
};

type Messages = typeof ar;

const zh: Messages = {
  productsPage: {
    metaTitle: "全部商品",
    metaDescription: "精选中国零食、甜点、饮品和吉祥装饰，按分类挑选，发现更多好物。",
    title: "全部商品",
    accent: "منتجاتنا",
    crumb: "商品",
    intro: "精选中国零食、甜点、饮品和吉祥装饰，按分类挑选，发现更多好物。",
    introShort: "零食、甜点、饮品和吉祥装饰，一站购齐。",
  },
  categoriesPage: {
    metaTitle: "商品分类",
    metaDescription: "七大分类，汇集我们最爱的中国味道：香甜、麻辣、咸香，还有各式饮品和吉祥装饰。",
    title: "商品分类",
    accent: "الفئات",
    crumb: "分类",
    intro: "七大分类，汇集我们最爱的中国味道：香甜、麻辣、咸香，还有各式饮品和吉祥装饰。",
    introShort: "香甜、麻辣、咸香，饮品和吉祥装饰。",
    featured: "人气分类",
    restLabel: "更多分类",
    browse: "逛逛这个分类",
  },
  browser: {
    sectionLabel: "商品筛选与排序",
    filterLabel: "按分类筛选",
    all: "全部",
    allProducts: "全部商品",
    sortLabel: "排序",
    sortLabelMore: "方式",
    sorts: { default: "最新上架", asc: "价格从低到高", desc: "价格从高到低" },
    countShort: (n: number) => ({ num: String(n), word: "件商品" }),
    showing: (from: number, to: number, total: number) => ({
      before: "显示",
      range: `第 ${from} 至 ${to} 件`,
      after: `，共 ${total} 件商品`,
    }),
  },
  contactCta: {
    title: "没找到想要的？",
    text: "给我们发消息，想要什么中国商品尽管问，我们尽量帮您找到。",
    button: "WhatsApp 联系我们",
  },
  product: {
    bestSeller: "人气热卖",
    inStock: "门店有货",
    flavor: "口味：",
    flavorImages: "口味图片",
    askWhatsapp: "WhatsApp 咨询是否有货",
    askWhatsappShort: "WhatsApp 咨询",
    relatedEyebrow: { accent: "اقتراحات", text: "为你推荐" },
    relatedTitle: "猜你喜欢",
    allShort: "全部",
    allProducts: "全部商品",
    originalPack: "原装进口",
    groupSubtitles: {
      mochi: { accent: "موتشي بحشوة سائلة", text: "软糯流心麻糬" },
    },
    specs: {
      origin: "产地",
      originValue: "中国",
      weight: "规格",
      packaging: "包装",
      packagingSealed: "原厂密封包装",
      packagingOriginal: "原装包装",
      storage: "储存方式",
      storageDefault: "置于阴凉干燥处",
      storageByCategory: {
        "drinks-dairy": "冷藏后饮用更佳",
        decorations: "注意防潮",
      },
    },
    whatsappMessage: (store: string, name: string, weight: string) =>
      `您好，${store}！想咨询一下“${name}”（${weight}）现在有货吗？`,
  },
};

export const productTexts = { ar, zh };
export type ProductTexts = Messages;
