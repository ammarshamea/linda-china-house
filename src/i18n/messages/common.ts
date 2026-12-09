// Texts shared by every page (header, footer, cards, pagination, 404, metadata).
// Each area of the site has its own file in this folder with the same { ar, zh } shape.

const ar = {
  meta: {
    title: "سناك ومنتجات صينية أصلية",
  },
  announcement: "أهلاً بكم في Linda China House · 欢迎光临 · سناك ومنتجات صينية أصلية",
  nav: {
    label: "القائمة الرئيسية",
    mobileLabel: "قائمة الجوال",
    home: "الرئيسية",
    products: "المنتجات",
    categories: "الفئات",
    about: "من نحن",
    visit: "زورونا",
    contact: "تواصل معنا",
    storeLocation: "موقع المتجر",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    switchLanguage: "تغيير اللغة",
  },
  logoAlt: "شعار Linda China House",
  footer: {
    store: "المتجر",
    contact: "تواصل",
    instagram: "إنستغرام",
    linksLabel: "روابط التذييل",
    rights: "جميع الحقوق محفوظة.",
    welcome: "福 · 欢迎光临",
  },
  pagination: {
    label: "ترقيم الصفحات",
    prev: "السابق",
    next: "التالي",
    page: (n: number) => `الصفحة ${n}`,
    pageOf: (page: number, count: number) => `صفحة ${page} من ${count}`,
  },
  notFound: {
    title: "الصفحة غير موجودة",
    text: "ربما نُقلت الصفحة أو لم تعد متوفرة. تصفّح منتجاتنا أو ارجع إلى الرئيسية.",
    browse: "تصفّح المنتجات",
    home: "الرئيسية",
  },
  breadcrumb: "مسار التصفح",
};

type Messages = typeof ar;

const zh: Messages = {
  meta: {
    title: "正宗中国零食与特产",
  },
  announcement: "欢迎光临 Linda China House · أهلاً بكم · 正宗中国零食与特产",
  nav: {
    label: "主导航",
    mobileLabel: "手机菜单",
    home: "首页",
    products: "商品",
    categories: "分类",
    about: "关于我们",
    visit: "到店指南",
    contact: "联系我们",
    storeLocation: "门店位置",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    switchLanguage: "切换语言",
  },
  logoAlt: "Linda China House 标志",
  footer: {
    store: "商店",
    contact: "联系",
    instagram: "Instagram",
    linksLabel: "页脚链接",
    rights: "版权所有。",
    welcome: "福 · أهلاً وسهلاً",
  },
  pagination: {
    label: "分页",
    prev: "上一页",
    next: "下一页",
    page: (n: number) => `第 ${n} 页`,
    pageOf: (page: number, count: number) => `第 ${page} 页，共 ${count} 页`,
  },
  notFound: {
    title: "页面不存在",
    text: "该页面可能已移动或不再提供。去看看我们的商品，或返回首页。",
    browse: "浏览商品",
    home: "首页",
  },
  breadcrumb: "面包屑导航",
};

export const common = { ar, zh };
export type CommonMessages = Messages;
