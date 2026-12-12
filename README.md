# Linda China House

موقع متجر Linda China House للسناك والمنتجات الصينية، بلغتين: **العربية (الافتراضية)** على `/ar` و**الصينية** على `/zh`، مع لوحة إدارة بالعربي والصيني.

- **الموقع:** Next.js 16 وTailwind CSS، ويُستضاف على Vercel.
- **البيانات:** Supabase (المجاني). المنتجات والتصنيفات والإعدادات في Postgres، والصور في Storage، والدخول عبر Auth.
- **لوحة الإدارة:** `/admin`، والدخول برقم سري من أرقام فقط.

## الصفحات

| المسار | الصفحة |
|---|---|
| `/` | يحوّل إلى `/ar`، أو إلى آخر لغة اختارها الزائر |
| `/ar`، `/zh` | الرئيسية |
| `/ar/products` | المنتجات مع الفلترة والترتيب |
| `/ar/products/[slug]` | صفحة المنتج |
| `/ar/categories` | التصنيفات |
| `/ar/about`، `/ar/visit`، `/ar/contact` | من نحن، زورونا، تواصل معنا |
| `/admin` | لوحة الإدارة (تفتح بالصيني، وفيها زر للعربي) |

## لوحة الإدارة

- **المنتجات:** إضافة وتعديل وحذف، الاسم والوصف باللغتين، السعر بالليرة السورية الجديدة، التصنيف، الوزن، بلد المنشأ، عدة صور تُرفع مباشرة. وفيها: متوفر/نفذت الكمية، مميز في الرئيسية، وصل حديثاً، الأكثر مبيعاً، وترتيب العرض.
- **التصنيفات:** إضافة وتعديل وحذف مع صورة وترتيب. عند حذف تصنيف فيه منتجات تسأل اللوحة أولاً إلى أي تصنيف تُنقل.
- **إعدادات المحل:** واتساب والهاتف وإنستغرام والعنوان وساعات الدوام لكل يوم (بتوقيت دمشق). تظهر في كل الموقع من مكان واحد.
- **الثيمات:** عادي، عيد الميلاد، رأس السنة الصينية. تشغيل يدوي، أو حسب التاريخ فيتفعّل الثيم ويطفأ وحده.
- **تغيير الرقم السري:** من صفحة إعدادات المحل.

كل حفظ يظهر في الموقع فوراً.

## التشغيل على جهازك

يحتاج Docker Desktop مشغّلاً.

```bash
npm install
npx supabase start -x vector,logflare,edge-runtime,imgproxy,supavisor,mailpit,studio,postgres-meta
npx supabase status -o env      # منه تأخذ API_URL و PUBLISHABLE_KEY و SECRET_KEY
```

انسخ `.env.example` إلى `.env.local` واملأه من ناتج الأمر السابق، ثم:

```bash
node --env-file=.env.local scripts/create-admin.mjs 12345678   # الرقم السري، من 6 إلى 12 رقماً
npm run dev
```

`npx supabase db reset` يعيد قاعدة البيانات المحلية إلى البيانات الأولية (`supabase/seed.sql`)، وبعده أعد تشغيل `create-admin`.

## النشر (Supabase المجاني + Vercel)

هذه الخطوات تتم من حسابك، لأنها تحتاج تسجيل دخولك ومفاتيحك.

### 1. مشروع Supabase

1. أنشئ مشروعاً جديداً على [supabase.com](https://supabase.com) (الخطة المجانية). اختر منطقة قريبة، مثل Frankfurt.
2. من **Project Settings ← API Keys** خذ: رابط المشروع (Project URL)، والمفتاح العام (Publishable key)، والمفتاح السري (Secret key).
3. من **Authentication ← Sign In / Providers** أوقف خيار **Allow new users to sign up**، حتى لا يستطيع أحد إنشاء حساب.
4. ارفع الجداول والبيانات الأولية من جهازك:

```bash
npx supabase login
npx supabase link --project-ref <معرّف-المشروع>
npx supabase db push --include-seed
```

5. أنشئ حساب لوحة الإدارة. ضع رابط المشروع والمفتاحين في ملف `.env.production.local` (لا يُرفع إلى GitHub)، ثم:

```bash
node --env-file=.env.production.local scripts/create-admin.mjs <الرقم-السري>
```

نفس الأمر يعيد تعيين الرقم السري إذا نُسي.

### 2. مشروع Vercel

1. على [vercel.com](https://vercel.com) اختر **Add New ← Project** واستورد مستودع GitHub هذا. الإعدادات الافتراضية لـ Next.js تكفي.
2. في **Environment Variables** أضف متغيرين فقط:
   - `NEXT_PUBLIC_SUPABASE_URL`: رابط المشروع
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: المفتاح العام
3. اضغط Deploy. بعدها كل push إلى `main` ينشر تلقائياً.

المفتاح السري لا يوضع في Vercel. يُستخدم فقط مع سكربت `create-admin` على جهازك.

### ملاحظات

- مشاريع Supabase المجانية تتوقف مؤقتاً بعد أسبوع بلا أي نشاط. عندها لا يعمل الحفظ من اللوحة حتى تعيد تشغيل المشروع (Restore) من لوحة Supabase.
- البيانات الأولية فيها أرقام وعنوان للتجربة: عدّلها من **إعدادات المحل** بعد أول دخول.

## أين يوجد ماذا

- **نصوص الواجهة باللغتين:** `src/i18n/messages/` (نصوص لوحة الإدارة في `admin.ts`)
- **قراءة البيانات للموقع:** `src/lib/db.ts` و`src/lib/catalog.ts`
- **حفظ البيانات من اللوحة:** `src/app/[lang]/admin/actions.ts`
- **الجداول وصلاحيات الحماية:** `supabase/migrations/`
- **الثيمات:** `src/themes/` (طريقة إضافة ثيم جديد في `src/themes/README.md`)
- **الصور الأولية:** `public/products/p{رقم}.webp`. الصور الجديدة تُرفع من اللوحة إلى Supabase Storage.
