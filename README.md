# Linda China House

موقع متجر Linda China House للسناك والمنتجات الصينية، بلغتين: **العربية (الافتراضية)** على `/ar` و**الصينية** على `/zh`، مع لوحة إدارة بالعربي والصيني.

- **الموقع:** Next.js 16 وTailwind CSS، ويُستضاف على Vercel.
- **البيانات:** Supabase (المجاني). المنتجات والتصنيفات والإعدادات في Postgres، والصور في Storage، والدخول عبر Auth.
- **لوحة الإدارة:** `/admin`، والدخول بالبريد الإلكتروني وكلمة المرور (Supabase Auth). لا يدخل إلا الحسابات المضافة إلى جدول `admins`.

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
- **تغيير كلمة المرور:** من صفحة إعدادات المحل.
- **المشرفون (للمالك فقط):** المالك ينشئ حسابات دخول جديدة (بريد وكلمة مرور) ويحذف المشرفين من صفحة **المشرفون**. باقي المشرفين يديرون المتجر فقط، ولا تظهر لهم هذه الصفحة. المالك الحالي `admin@test.com`، وتنفّذ الإنشاء والحذف دالة Supabase `admins` (`supabase/functions/admins`) حتى يبقى المفتاح السري داخل Supabase.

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
node --env-file=.env.local scripts/create-admin.mjs you@example.com "كلمة-مرور-للتجربة"
npm run dev
```

`npx supabase db reset` يعيد قاعدة البيانات المحلية إلى البيانات الأولية (`supabase/seed.sql`)، وبعده أعد تشغيل `create-admin`.

`npm run build` و`npm start` يستخدمان `.env.production.local` إن وُجد (مشروع Supabase السحابي)، و`npm run dev` يستخدم `.env.local` (المحلي).

## النشر (Supabase المجاني + Vercel)

هذه الخطوات تتم من حسابك، لأنها تحتاج تسجيل دخولك ومفاتيحك.

### 1. مشروع Supabase

المشروع موجود وجاهز: **linda-china-house** (المعرّف `jogtzylklnobdiwykopq`، منطقة Frankfurt)، وفيه الجداول وصلاحيات الحماية والبيانات الأولية ومخزن الصور. بقيت خطوتان من حسابك:

1. **أنشئ حساب الدخول:** من **Authentication ← Users ← Add user ← Create new user**، اكتب بريدك وكلمة مرور قوية وفعّل **Auto Confirm User**.
2. **أعطه صلاحية اللوحة:** من **SQL Editor** شغّل (مع بريدك):

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com';
```

3. من **Authentication ← Sign In / Providers** أوقف **Allow new users to sign up**، حتى لا يستطيع أحد إنشاء حساب.

بديل الخطوتين 1 و2: ضع رابط المشروع والمفتاح السري (Project Settings ← API Keys) في `.env.production.local` على جهازك، ثم:

```bash
node --env-file=.env.production.local scripts/create-admin.mjs you@example.com "كلمة-المرور"
```

نفس الأمر يعيد تعيين كلمة المرور إذا نُسيت. وبدون كلمة مرور يعطي حساباً موجوداً صلاحية اللوحة فقط.

لمشروع جديد من الصفر: `npx supabase link --project-ref <المعرّف>` ثم `npx supabase db push --include-seed`.

### 2. مشروع Vercel

1. على [vercel.com](https://vercel.com) اختر **Add New ← Project** واستورد مستودع GitHub هذا. الإعدادات الافتراضية لـ Next.js تكفي.
2. لا حاجة لأي متغيرات: الموقع يتصل بمشروع Supabase الحالي تلقائياً (`src/lib/supabase/env.ts`). لمشروع Supabase آخر، أضف في **Environment Variables** متغيرين فقط:
   - `NEXT_PUBLIC_SUPABASE_URL`: رابط المشروع
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: المفتاح العام
3. اضغط Deploy. بعدها كل push إلى `main` ينشر تلقائياً.

المفتاح السري لا يوضع في Vercel. يُستخدم فقط مع سكربت `create-admin` على جهازك.

الرابط والمفتاح العام للمشروع الحالي:

- `NEXT_PUBLIC_SUPABASE_URL=https://jogtzylklnobdiwykopq.supabase.co`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_mQGiaEXdKN0W-lRsRKxBPA_D4OUZl2S`

هذان عامّان أصلاً (يصلان إلى متصفح كل زائر)، والحماية من صلاحيات قاعدة البيانات.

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
