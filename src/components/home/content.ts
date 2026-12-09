// Home page curation: which products appear where. Product details come from @/lib/data.

export const heroProductId = 15;
export const featuredIds = [15, 10, 7, 28, 18, 4, 25, 1]; // first 6 on phones, all 8 on desktop
export const aboutImageIds = [1, 3];
export const newArrivalIds = [28, 26, 29];
export const newArrivalCategory = "noodles";

export const features = [
  { glyph: "真", title: "منتجات أصلية", text: "مستوردة بتغليفها الأصلي" },
  { glyph: "新", title: "تشكيلة تتجدّد", text: "وصول منتجات جديدة باستمرار" },
  { glyph: "甜", title: "حلو، حار، ومالح", text: "نكهات لكل الأذواق" },
  { glyph: "福", title: "زينة الحظ", text: "للأعياد والمناسبات" },
];

export const icons = {
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01",
};
