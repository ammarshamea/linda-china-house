import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/about/Breadcrumb";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactForm from "@/components/contact/ContactForm";
import Faq, { type FaqItem } from "@/components/contact/Faq";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: `راسلوا ${site.name} على واتساب أو اتصلوا بنا أو تابعونا على إنستغرام، للسؤال عن منتج أو طلب صنف غير متوفر.`,
};

const faq: FaqItem[] = [
  { q: "هل المنتجات أصلية؟", a: "نعم، كل منتجاتنا صينية أصلية بتغليفها كما وصلت، دون إعادة تعبئة." },
  { q: "هل يمكن طلب منتج غير موجود؟", a: "راسلنا باسم المنتج أو صورته، وسنحاول توفيره لك قدر الإمكان." },
  { q: "هل الأسعار على الموقع نهائية؟", a: "الأسعار المعروضة للاطلاع وقد تتغيّر حسب التوفّر، السعر النهائي في المتجر." },
  { q: "هل يوجد توصيل؟", a: "نعم، نوصّل داخل المدينة خلال 24 ساعة، والاستلام من المتجر متاح دائماً." },
];

export default function ContactPage() {
  return (
    <>
      {/* Page title */}
      <section className="relative overflow-hidden bg-sand">
        <Image
          src="/brand/logo.svg"
          alt=""
          width={360}
          height={360}
          className="pointer-events-none absolute -top-[70px] left-[60px] hidden size-[360px] opacity-[0.08] md:block"
        />
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-2 px-5 pb-7 pt-6 md:gap-3.5 md:px-12 md:pb-14 md:pt-12">
          <Breadcrumb current="تواصل معنا" />
          <h1 className="font-display text-[34px] font-bold leading-[1.3] md:text-[52px]">
            تواصل معنا{" "}
            <span className="text-[22px] text-red md:text-[32px]">
              · <span lang="zh">联系我们</span>
            </span>
          </h1>
          <p className="max-w-[640px] text-[15px] leading-[1.7] text-body md:text-lg md:leading-[1.8]">
            سؤال عن منتج<span className="hidden md:inline">، طلب صنف غير موجود، أو ملاحظة</span>
            <span className="md:hidden"> أو طلب صنف</span>، نسعد بسماعك.
          </p>
        </div>
      </section>

      {/* Channels */}
      <section aria-label="طرق التواصل" className="mx-auto max-w-[1280px] px-5 pb-2 pt-5 md:px-12 md:pb-6 md:pt-14">
        <ContactChannels />
      </section>

      {/* Form + FAQ */}
      <section id="form" className="mx-auto max-w-[1280px] scroll-mt-28 px-5 pb-12 pt-7 md:px-12 md:pb-[104px] md:pt-12">
        <div className="flex flex-col gap-9 lg:flex-row lg:items-start lg:gap-12">
          <div className="min-w-0 rounded-3xl border border-line bg-white px-[18px] py-[22px] md:rounded-[32px] md:p-10 lg:flex-[1.2_1_560px]">
            <ContactForm />
          </div>

          <div className="flex min-w-0 flex-col gap-2.5 md:gap-3.5 lg:flex-[1_1_420px]">
            <span className="text-[13px] font-semibold text-red md:text-[15px]">
              <span lang="zh">常见问题</span> · أسئلة شائعة
            </span>
            <h2 className="mb-1.5 font-display text-[26px] font-bold md:mb-2 md:text-[34px]">قبل أن تسأل</h2>
            <Faq items={faq} />
          </div>
        </div>
      </section>
    </>
  );
}
