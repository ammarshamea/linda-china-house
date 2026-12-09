// Texts of the home page and of the logo intro.
// `accent` values are small decorative words in the OTHER language: Chinese on the Arabic
// page, Arabic on the Chinese page. Never use long dashes in visible text.

const ar = {
  intro: {
    blessing: "福",
    welcome: "欢迎光临",
    tagline: "سناك ومنتجات صينية أصلية",
  },
  hero: {
    badge: { text: "سناك صيني مستورد", accent: "中国零食" },
    title: "نكهات الصين،",
    titleHighlight: "على بُعد خطوة منك",
    leadShort: "موتشي طري، نودلز الكوب، رقائق بنكهات جديدة، ومشروبات وزينة الحظ، بتغليفها الأصلي.",
    leadLong: "موتشي طري، نودلز الكوب، رقائق بنكهات لم تجرّبها من قبل، ومشروبات وزينة الحظ، كلها بتغليفها الأصلي في متجر واحد.",
    browse: "تصفّح المنتجات",
    visit: "زورونا في المتجر",
    stats: {
      products: "منتجاً في التشكيلة",
      categories: "فئات مختارة",
      original: "تغليف أصلي",
    },
    bestSeller: "الأكثر طلباً",
    bestSellerName: "موتشي الفراولة",
  },
  features: {
    label: "مزايا المتجر",
    authentic: { title: "منتجات أصلية", text: "مستوردة بتغليفها الأصلي" },
    fresh: { title: "تشكيلة تتجدّد", text: "وصول منتجات جديدة باستمرار" },
    flavors: { title: "حلو، حار، ومالح", text: "نكهات لكل الأذواق" },
    luck: { title: "زينة الحظ", text: "للأعياد والمناسبات" },
  },
  categories: {
    eyebrow: { text: "الفئات", accent: "分类" },
    title: "تسوّق حسب الذوق",
    all: "كل المنتجات",
  },
  featured: {
    eyebrow: { text: "مختارات", accent: "精选" },
    title: "الأكثر حباً",
    titleMore: " عند زبائننا",
    viewAll: "عرض الكل",
  },
  about: {
    eyebrow: { text: "من نحن", accent: "关于我们" },
    title: "«福» تعني البركة وحُسن الحظ، ",
    titleMore: "نتمنّاها لكل من يزورنا",
    leadBefore: "في ",
    leadAfter: " نجمع لكم أشهى السناكات والحلويات والمشروبات الصينية الأصلية، مختارة بعناية وبتغليفها الأصلي",
    leadMore: "، من موتشي الفراولة الطري إلى نودلز الكوب الحارة وزينة الحظ للعام الجديد",
    leadEnd: ".",
    cta: "تعرّف على المتجر",
  },
  newArrivals: {
    eyebrow: { text: "وصل حديثاً", accent: "新品" },
    title: "تشكيلة نودلز الكوب الحارّة",
    text: "نودلز فورية بنكهات اللحم البقري والتوابل الحارة، جاهزة خلال دقائق.",
    cta: "اكتشف النودلز",
  },
  visit: {
    eyebrow: { text: "زورونا", accent: "欢迎光临" },
    title: "نحن بانتظارك في المتجر",
    address: "العنوان",
    hours: "ساعات العمل",
    phone: "الهاتف / واتساب",
    instagram: "إنستغرام",
    storeAlt: (name: string, landmark: string) => `واجهة متجر ${name}، ${landmark}`,
    directions: "كيف تصل إلينا",
  },
};

type Messages = typeof ar;

const zh: Messages = {
  intro: {
    blessing: "福",
    welcome: "أهلاً وسهلاً",
    tagline: "正宗中国零食与特产",
  },
  hero: {
    badge: { text: "原装进口中国零食", accent: "سناك صيني" },
    title: "地道中国味，",
    titleHighlight: "就在你家门口",
    leadShort: "软糯麻糬、经典杯面、新口味薯片，还有饮料和吉祥挂饰，全部原装正品。",
    leadLong: "软糯麻糬、经典杯面、没尝过的新奇口味薯片，再加上饮料和新年吉祥挂饰，全部原装进口，一店购齐。",
    browse: "逛逛全部商品",
    visit: "到店逛逛",
    stats: {
      products: "款在售好物",
      categories: "大精选品类",
      original: "原装正品",
    },
    bestSeller: "人气爆款",
    bestSellerName: "草莓流心麻糬",
  },
  features: {
    label: "本店特色",
    authentic: { title: "正品保证", text: "原装进口，原厂包装" },
    fresh: { title: "持续上新", text: "新品不断，常来常新" },
    flavors: { title: "甜辣咸香", text: "各种口味，总有你爱的" },
    luck: { title: "吉祥好物", text: "过节送礼，喜气洋洋" },
  },
  categories: {
    eyebrow: { text: "分类", accent: "الفئات" },
    title: "按口味选购",
    all: "全部商品",
  },
  featured: {
    eyebrow: { text: "精选", accent: "مختارات" },
    title: "顾客最爱",
    titleMore: "的明星单品",
    viewAll: "查看全部",
  },
  about: {
    eyebrow: { text: "关于我们", accent: "من نحن" },
    title: "「福」寓意福气与好运，",
    titleMore: "愿每位来客都福气满满",
    leadBefore: "在 ",
    leadAfter: "，我们用心挑选正宗的中国零食、甜点和饮料，全部原装进口、原厂包装",
    leadMore: "，从软糯的草莓麻糬、香辣杯面到新年吉祥挂饰，应有尽有",
    leadEnd: "。",
    cta: "了解我们的小店",
  },
  newArrivals: {
    eyebrow: { text: "新品", accent: "وصل حديثاً" },
    title: "香辣杯面系列",
    text: "红烧牛肉、香辣等多种口味，热水一冲，几分钟就能开吃。",
    cta: "逛逛方便面",
  },
  visit: {
    eyebrow: { text: "欢迎光临", accent: "زورونا" },
    title: "我们在店里等你",
    address: "地址",
    hours: "营业时间",
    phone: "电话 / WhatsApp",
    instagram: "Instagram",
    storeAlt: (name: string, landmark: string) => `${name} 门店外观，${landmark}`,
    directions: "到店路线",
  },
};

export const home = { ar, zh };
export type HomeMessages = Messages;
