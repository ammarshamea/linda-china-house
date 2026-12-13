import Image from "next/image";
import { info } from "@/i18n/messages/info";
import { getCatalog } from "@/i18n/server";
import { fullAddress, mapsEmbedUrl, mapsSearchUrl } from "./location";

// The real map, centred on the shop's exact spot (lib/store-settings STORE_LOCATION).
// It loads when it nears the screen; the card in the corner opens the same spot in Google Maps.
export default async function StoreMap({ className = "" }: { className?: string }) {
  const { lang, site } = await getCatalog();
  const t = info[lang];
  return (
    <div id="map" className={`relative scroll-mt-28 overflow-hidden rounded-[22px] bg-[#EFE2D1] md:rounded-[28px] ${className}`}>
      <iframe
        src={mapsEmbedUrl(lang)}
        title={t.visit.map.label(site.address, site.landmark)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 size-full border-0"
      />

      {/* Info card + Google Maps link */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex md:inset-x-6 md:bottom-6">
        <div className="pointer-events-auto flex items-center gap-4 md:max-w-[440px] md:rounded-[20px] md:bg-white md:p-4 md:shadow-[0_16px_40px_-16px_rgba(40,10,5,0.45)]">
          <div className="hidden min-w-0 flex-1 items-center gap-3 md:flex">
            <Image src="/brand/logo.svg" alt="" width={44} height={44} className="size-11 flex-none object-contain" />
            <div className="flex min-w-0 flex-col">
              <strong dir="ltr" className="text-start font-display text-lg font-bold leading-tight rtl:text-right">
                {site.name}
              </strong>
              <span className="text-sm leading-6 text-body">{fullAddress(site, lang)}</span>
            </div>
          </div>
          <a
            href={mapsSearchUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-none items-center gap-2 rounded-full bg-red px-4 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(110,30,20,0.6)] hover:bg-red-deep md:px-5"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
            {t.visit.map.open}
            <span className="sr-only">{t.newWindow}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
