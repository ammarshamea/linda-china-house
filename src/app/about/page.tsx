import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/about/Breadcrumb";
import { img, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "من نحن",
  description: `حكاية ${site.name}، معنى حرف «福» في شعارنا، وما يميّز تجربتك في متجرنا للسناك والمنتجات الصينية الأصلية.`,
};

const values = [
  { glyph: "真", title: "أصالة", text: "منتجات صينية أصلية بتغليفها كما وصلت، بلا إعادة تعبئة." },
  { glyph: "选", title: "اختيار بعناية", text: "نختار التشكيلة صنفاً صنفاً، من الحلو إلى الحار." },
  { glyph: "新", title: "تشكيلة تتجدّد", text: "منتجات جديدة تصل باستمرار، فلكل زيارة مفاجأة." },
  { glyph: "笑", title: "خدمة ودودة", text: "نساعدك تختار النكهة المناسبة لذوقك أو لهديتك." },
];

// Product photos shown in the arched strip at the bottom of the page.
const gallery = [15, 7, 28, 5, 1];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`text-[13px] font-semibold md:text-[15px] ${light ? "text-[#F6D9A8]" : "text-red"}`}>{children}</span>;
}

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="overflow-hidden bg-sand">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 pb-11 pt-7 md:px-12 md:pb-[88px] md:pt-[72px] lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-[22px]">
          <Breadcrumb current="من نحن" className="lg:col-start-1 lg:row-start-2" />

          <div className="relative my-3 aspect-square w-[220px] max-w-full self-center md:w-[340px] lg:col-start-2 lg:row-[1/5] lg:my-0 lg:w-[440px] lg:justify-self-center">
            <div aria-hidden="true" className="absolute -inset-2.5 rounded-full border-2 border-gold opacity-55 md:-inset-4" />
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-white shadow-[0_30px_60px_-30px_rgba(110,30,20,0.4)]">
              <Image
                src="/brand/logo.svg"
                alt={`شعار ${site.name}، حرف فو 福`}
                width={340}
                height={340}
                priority
                className="size-[76%] object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 md:gap-[22px] lg:col-start-1 lg:row-start-3">
            <Eyebrow>
              <span lang="zh">关于我们</span> · من نحن
            </Eyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.3] md:text-5xl lg:text-[58px]">
              بيتٌ صغير
              <br />
              <span className="text-red">بنكهات الصين الكبيرة</span>
            </h1>
            <p className="text-base leading-[1.85] text-body md:hidden">
              متجر متخصص بالسناك والحلويات والمشروبات وزينة المناسبات الصينية، بمنتجات أصلية بتغليفها كما وصلت من الصين.
            </p>
            <p className="hidden max-w-[580px] text-[19px] leading-[1.9] text-body md:block">
              <span dir="ltr">{site.name}</span> متجر متخصص بالسناك والحلويات والمشروبات وزينة المناسبات الصينية. نجمع لكم منتجات أصلية
              بتغليفها كما وصلت من الصين، لتجرّبوا ما يأكله الناس هناك فعلاً.
            </p>
          </div>
        </div>
      </section>

      {/* Meaning of 福 */}
      <section className="overflow-hidden bg-red-deep text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-12 md:flex-row md:items-center md:gap-16 md:px-12 md:py-24">
          <div className="flex justify-center md:flex-[0_1_360px]">
            <Image
              src="/brand/logo-white.png"
              alt=""
              width={320}
              height={320}
              className="size-[150px] rotate-180 object-contain md:size-[320px] md:max-w-full"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-4 md:flex-1 md:gap-5">
            <Eyebrow light>
              <span lang="zh">福</span> · <span lang="zh-Latn">fú</span>
            </Eyebrow>
            <h2 className="font-display text-[28px] font-bold leading-[1.4] md:text-[44px] md:leading-[1.35]">لماذا «福» في شعارنا؟</h2>
            <p className="text-base leading-[1.85] text-[#FBE9E4] md:text-lg md:leading-[1.9]">
              «فو» حرف صيني يعني البركة والسعادة وحُسن الحظ. في رأس السنة الصينية يُعلَّق على الأبواب، وأحياناً مقلوباً كما ترونه هنا، لأن
              كلمة «مقلوب» بالصينية تُلفظ مثل «وصل»، فيصير المعنى: «الحظ وصل».
            </p>
            <p className="hidden text-lg leading-[1.9] text-[#FBE9E4] md:block">
              ولهذا اخترناه: نريد أن يخرج كل زائر من عندنا بشيء من هذا الحظ الطيب.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-[1280px] px-5 pb-4 pt-12 md:px-12 md:pb-10 md:pt-[104px]">
        <div className="mb-5 flex flex-col gap-1 md:mb-10 md:gap-2">
          <Eyebrow>
            <span lang="zh">我们的承诺</span> · ما نلتزم به
          </Eyebrow>
          <h2 className="font-display text-[28px] font-bold md:text-[42px]">ما يميّز تجربتك عندنا</h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {values.map((v) => (
            <li
              key={v.title}
              className="flex items-start gap-3.5 rounded-[20px] border border-line bg-white p-[18px] md:flex-col md:rounded-[28px] md:px-7 md:py-8"
            >
              <span
                aria-hidden="true"
                lang="zh"
                className="flex size-12 flex-none items-center justify-center rounded-full bg-red-soft font-display text-[22px] font-bold text-red md:size-16 md:text-[30px]"
              >
                {v.glyph}
              </span>
              <div className="flex flex-col gap-1 md:gap-3.5">
                <h3 className="font-display text-[19px] font-bold md:text-2xl">{v.title}</h3>
                <p className="text-sm leading-[1.75] text-body md:text-base md:leading-[1.8]">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-[1280px] px-5 pb-12 pt-10 md:px-12 md:pb-[104px] md:pt-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-14">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[140px_140px_20px_20px] bg-[#EFE2D1] md:rounded-[240px_240px_28px_28px] lg:flex-[1_1_520px]">
            <Image
              src="/brand/store.webp"
              alt="واجهة المتجر ولافتته 琳达的中国之家"
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-2 flex min-w-0 flex-col gap-4 md:gap-[18px] lg:mt-0 lg:flex-[1_1_440px]">
            <Eyebrow>
              <span lang="zh">我们的故事</span> · حكايتنا
            </Eyebrow>
            <h2 className="font-display text-[26px] font-bold leading-[1.4] md:text-[40px] md:leading-[1.35]">من رفّ صغير إلى بيتٍ للنكهات</h2>
            <p className="text-[15px] leading-[1.85] text-body md:text-[17px] md:leading-[1.9]">
              بدأت <span dir="ltr">{site.name}</span> عام {site.founded} بفكرة بسيطة: أن تكون السناكات الصينية التي نحبّها في متناول الجميع.
              <span className="md:hidden"> بدأنا برفّ واحد، واليوم تضم رفوفنا عشرات الأصناف.</span>
              <span className="hidden md:inline">
                {" "}
                بدأنا برفّ واحد من الموتشي والنودلز، واليوم تضم رفوفنا عشرات الأصناف بين الحلو والحار والمشروبات وزينة الحظ.
              </span>
            </p>
            <Link
              href="/visit"
              className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-red px-7 text-base font-semibold text-white hover:bg-red-deep md:self-start"
            >
              زورونا في المتجر
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden md:block">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* From the shelves */}
      <section aria-label="من رفوف المتجر" className="hidden bg-sand py-16 md:block">
        <div className="mx-auto grid max-w-[1280px] grid-cols-5 gap-5 px-12">
          {gallery.map((id) => (
            <span key={id} className="relative block aspect-[3/4] overflow-hidden rounded-[200px_200px_20px_20px] bg-tile">
              <Image src={img(id)} alt="" fill sizes="240px" className="object-cover" />
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
