import type { MetadataRoute } from "next";
import { basePath } from "@/i18n/config";

/** Makes the store installable as an app: red tile, white logo, opens full screen. */
export default function manifest(): MetadataRoute.Manifest {
  const icon = (file: string) => `${basePath}/icons/${file}`;
  return {
    id: `${basePath}/`,
    name: "بيت ليندا الصيني · Linda China House",
    short_name: "Linda China",
    description: "سناك وحلويات ومشروبات وزينة صينية أصلية في دمشق. 正宗中国零食与特产。",
    start_url: `${basePath}/`,
    scope: `${basePath}/`,
    display: "standalone",
    orientation: "portrait",
    dir: "auto",
    lang: "ar",
    background_color: "#C8070A",
    theme_color: "#C8070A",
    categories: ["shopping", "food"],
    icons: [
      { src: icon("icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
      { src: icon("icon-512.png"), sizes: "512x512", type: "image/png", purpose: "any" },
      { src: icon("maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "المنتجات", short_name: "المنتجات", url: `${basePath}/ar/products`, icons: [{ src: icon("icon-96.png"), sizes: "96x96" }] },
      { name: "产品", short_name: "产品", url: `${basePath}/zh/products`, icons: [{ src: icon("icon-96.png"), sizes: "96x96" }] },
    ],
  };
}
