# لیان نانو زیست — وب‌سایت رسمی

<p align="center">
  <img src="public/logo.final-1.png" alt="لیان نانو زیست" width="120" />
</p>

<p align="center">
  <b>زیست‌فناوری باکتریوفاژ · کیت‌های تشخیص سریع · زیست‌کنترل بدون آنتی‌بیوتیک</b>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-003333?logo=next.js" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-009999?logo=typescript&logoColor=fff" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-4-17e3d4?logo=tailwindcss&logoColor=003333" />
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-ffcc66?logo=supabase&logoColor=003333" />
</p>

وب‌سایت دوزبانه (فارسی / انگلیسی) شرکت دانش‌بنیان **لیان نانو زیست**؛ شامل سایت عمومی با شبیه‌سازهای تعاملی حوزهٔ فاژ، وبلاگ با لایهٔ کش و استریمینگ، و پنل مدیریت کامل برای پیام‌ها و مقالات.

---

## فهرست

- [ویژگی‌ها](#ویژگیها)
- [پشتهٔ فنی](#پشتهٔ-فنی)
- [شروع سریع](#شروع-سریع)
- [متغیرهای محیطی](#متغیرهای-محیطی)
- [اسکیمای دیتابیس](#اسکیمای-دیتابیس)
- [ساختار پروژه](#ساختار-پروژه)
- [سیستم طراحی](#سیستم-طراحی)
- [چندزبانه (i18n)](#چندزبانه-i18n)
- [لایهٔ داده و کش](#لایهٔ-داده-و-کش)
- [مرجع API](#مرجع-api)
- [پنل مدیریت](#پنل-مدیریت)
- [برند و لوگو](#برند-و-لوگو)
- [کارایی](#کارایی)
- [دسترس‌پذیری](#دسترسپذیری)
- [سئو](#سئو)
- [اسکریپت‌ها](#اسکریپتها)
- [استقرار](#استقرار)
- [رفع خطاهای رایج](#رفع-خطاهای-رایج)
- [نقشهٔ راه](#نقشهٔ-راه)

---

## ویژگی‌ها

### سایت عمومی
| صفحه | مسیر | قابلیت‌های کلیدی |
|---|---|---|
| خانه | `/` | هیرو ذرات + فاژ سه‌بعدی‌نما، **دموی زندهٔ کیت**، بنتو مزایا، شمارنده‌های بانک فاژ، **شبیه‌ساز چرخهٔ لیتیک**، مقایسهٔ تعاملی میکروبیوم، کاربردهای صنعتی (ستون چسبان)، فرم مشاوره، FAQ |
| درباره | `/about` | داستان، مأموریت/چشم‌انداز، توانمندی‌ها، ارزش‌ها |
| خدمات | `/services` | چهار خط خدمت، مسیر همکاری، چرا لیان |
| محصولات | `/products` | PhageParvar™، خانوادهٔ محصولات، مقایسه، **برگهٔ فنی قابل دانلود** |
| بلاگ | `/blog` | جستجوی زنده، مرتب‌سازی، نمای شبکه/فهرست، مقالهٔ ویژه، صفحه‌بندی |
| مقاله | `/blog/[slug]` | زمان مطالعه، کاور LCP، ادامهٔ مطالعه |
| تماس | `/contact` | فرم با اعتبارسنجی inline، چیپ موضوع، نقشهٔ تعبیه‌شده |
| استودیو لوگو | `/brand` | پیش‌نمایش زنده + خروجی **SVG / PNG** از وضعیت جاری |

### تعاملات اختصاصی حوزهٔ برند
- **`AssayDemo`** — انتخاب نمونه/پاتوژن/تیتر فاژ/آستانه، منحنی سیگنال زنده، نتیجهٔ مثبت/منفی، دانلود گزارش HTML.
- **`LyticSimulator`** — پنج مرحلهٔ اتصال → تزریق → تکثیر → لیز → رهاسازی با پخش/توقف/سرعت/گام‌به‌گام.
- **`MicrobiomeCompare`** — اثر فاژ در برابر آنتی‌بیوتیک روی ۱۲ گونهٔ نمونه.
- **`Applications`** — کاربرد در لبنی، دام و طیور، آبزیان، دارویی با لینک پیش‌انتخاب محصول در فرم مشاوره.

### پنل مدیریت (`/admin`)
صندوق پیام‌ها و مدیریت مقالات با: جستجو/فیلتر/مرتب‌سازی زنده، انتخاب گروهی، Drawer جزئیات و ویرایش، **نماهای ذخیره‌شده با درگ‌ری‌اوردر**، آپدیت خوش‌بینانه، **Undo پس از حذف**، دیالوگ تأیید سفارشی (بدون `confirm`/`alert` بومی).

---

## پشتهٔ فنی

| لایه | فناوری |
|---|---|
| فریم‌ورک | Next.js 16 (App Router, RSC, Suspense Streaming) |
| زبان | TypeScript 5 (strict) |
| استایل | Tailwind CSS 4 (`@theme` tokens) + CSS سفارشی |
| فونت | Vazirmatn via `next/font` (۳۰۰–۹۰۰) |
| بک‌اند | Supabase — Postgres, Auth, Storage |
| کش | `unstable_cache` + tag revalidation |
| رندر | Canvas 2D + SVG (بدون کتابخانهٔ انیمیشن خارجی) |

**پیش‌نیاز:** Node.js ≥ 20.9، npm ≥ 10، یک پروژهٔ Supabase.

---

## شروع سریع

```bash
# 1) نصب وابستگی‌ها
npm install

# 2) متغیرهای محیطی
cp .env.example .env.local
# مقادیر Supabase و REVALIDATE_SECRET را پر کنید

# 3) ساخت جداول (SQL زیر را در Supabase SQL Editor اجرا کنید)

# 4) اجرا
npm run dev
# → http://localhost:3000
```

> بدون تنظیم Supabase، فرم مشاوره در **حالت توسعه** درخواست را می‌پذیرد و در لاگ سرور ثبت می‌کند؛ پنل ادمین و بلاگ به دیتابیس نیاز دارند.

---

## متغیرهای محیطی

`.env.local`:

```env
# Supabase — عمومی
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# Supabase — فقط سرور (هرگز در کلاینت استفاده نشود)
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# پاک‌سازی کش بلاگ پس از انتشار
REVALIDATE_SECRET=یک-رشته-تصادفی-طولانی
```

| متغیر | سمت | الزامی | کاربرد |
|---|---|:--:|---|
| `NEXT_PUBLIC_SUPABASE_URL` | client + server | ✅ | اتصال به پروژه |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client + server | ✅ | Auth و کوئری‌های عمومی |
| `SUPABASE_SERVICE_ROLE_KEY` | server | ⬜ | نوشتن ادمین و دور زدن RLS |
| `REVALIDATE_SECRET` | server | ⬜ | محافظت از `/api/revalidate` |

---

## اسکیمای دیتابیس

```sql
-- مقالات
create table if not exists posts (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  title       text not null,
  slug        text not null unique,
  excerpt     text,
  content     text not null,
  cover_image text,
  published   boolean not null default false
);
create index if not exists posts_published_created_idx
  on posts (published, created_at desc);

-- پیام‌های فرم تماس
create table if not exists messages (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text not null,
  email      text not null,
  subject    text,
  message    text not null,
  status     text not null default 'unread' check (status in ('unread','read'))
);

-- درخواست‌های مشاوره
create table if not exists consultations (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text not null,
  org        text,
  email      text,
  phone      text,
  field      text,
  product    text,
  message    text,
  code       text unique
);

-- RLS
alter table posts         enable row level security;
alter table messages      enable row level security;
alter table consultations enable row level security;

create policy "public read published posts"
  on posts for select using (published = true);

create policy "public insert messages"
  on messages for insert with check (true);

create policy "public insert consultations"
  on consultations for insert with check (true);
```

**Storage:** یک باکت عمومی به نام `covers` برای تصاویر کاور مقالات بسازید و دامنهٔ آن را در `next.config.ts` → `images.remotePatterns` اضافه کنید.

---

## ساختار پروژه

```
app/
├─ layout.tsx                  # html/body + فونت + I18nProvider + Header/Footer + grain
├─ globals.css                 # توکن‌های @theme، کی‌فریم‌ها، یوتیلیتی‌ها
├─ page.tsx                    # صفحهٔ اصلی
├─ about/{page,layout}.tsx
├─ services/{page,layout}.tsx
├─ products/{page,layout}.tsx
├─ contact/{page,layout}.tsx
├─ brand/page.tsx              # استودیو لوگو (SVG/PNG export)
├─ blog/
│  ├─ page.tsx                 # هیرو ایستا + Suspense(PostList)
│  ├─ BlogHero.tsx             # هیرو کلاینت با ذرات تعویقی
│  ├─ BlogClient.tsx           # نوار ابزار + فهرست + صفحه‌بندی
│  ├─ loading.tsx / error.tsx
│  └─ [slug]/{page,loading}.tsx
├─ admin/
│  ├─ page.tsx                 # صندوق پیام‌ها
│  ├─ posts/page.tsx           # مدیریت مقالات
│  ├─ AdminShell.tsx           # سایدبار + ناوبری موبایل
│  ├─ ui.tsx                   # Drawer, ToastStack, ConfirmDialog, Pill, EmptyState
│  └─ useSavedViews.ts         # نماهای ذخیره‌شده + reorder
├─ login/page.tsx
├─ components/
│  ├─ I18nProvider.tsx  LanguageSwitcher.tsx
│  ├─ Header.tsx  Footer.tsx  PageHero.tsx
│  ├─ LogoMark.tsx  Logo.tsx  SafeImage.tsx  Reveal.tsx  Select.tsx
│  ├─ ParticleField.tsx  DeferredParticles.tsx  PhageVisual.tsx
│  ├─ LyticSimulator.tsx  AssayDemo.tsx  MicrobiomeCompare.tsx
│  ├─ Applications.tsx  CountUp.tsx  FaqAccordion.tsx
│  └─ ConsultationForm.tsx
└─ api/
   ├─ contact/route.ts
   ├─ consultation/route.ts
   ├─ revalidate/route.ts
   └─ admin/{messages,posts}/route.ts

lib/
├─ i18n/dictionaries.ts        # دیکشنری اصلی پروژه
├─ i18n/defaults.ts            # پیش‌فرض‌های بخش‌های جدید + deepMerge
├─ logo.ts                     # سازندهٔ وکتور لوگو (منبع واحد)
├─ posts.ts                    # کوئری‌های پایهٔ Supabase
├─ blogData.ts                 # لایهٔ کش (unstable_cache)
├─ adminAuth.ts                # احراز هویت سمت سرور (Bearer + Cookie)
├─ auth-fetch.ts               # fetch با توکن نشست
├─ security.ts                 # sanitize / validate / rate-limit
├─ types.ts
└─ supabase/client.ts

public/
├─ sitemap.xml  robots.txt  logo.final-1.png
```

---

## سیستم طراحی

### پالت (`@theme` در `globals.css`)

| توکن | مقدار | نقش |
|---|---|---|
| `brand-deep` | `#012a2a` | پس‌زمینهٔ تیرهٔ اصلی |
| `brand-dark` | `#003333` | سطح تیرهٔ ثانویه |
| `brand-cyan` | `#009999` | اکشن/لینک روی روشن |
| `brand-glow` | `#17e3d4` | لهجهٔ درخشان روی تیره |
| `brand-gold` | `#ffcc66` | CTA و تأکید |
| `brand-cream` / `brand-paper` / `brand-soft` | `#f7e8cb` / `#fbf4e6` / `#e8f5f5` | سطوح روشن |
| `brand-muted` | `#4a6b6b` | متن ثانویه |
| `brand-ok` / `warn` / `danger` / `info` | `#2fbf71` / `#ffb020` / `#d64545` / `#3aa7ff` | معنایی |

### یوتیلیتی‌های کلیدی

| کلاس | کاربرد |
|---|---|
| `bg-dark-scientific` / `bg-scientific` | پس‌زمینهٔ لایه‌ای آزمایشگاهی |
| `grain-overlay` | نویز فیلم سراسری (ثابت، غیرتعاملی) |
| `aurora-blob` + `animate-drift` | لکه‌های نور متحرک |
| `btn-shimmer` | دکمهٔ طلایی با درخشش |
| `card-lift` | بالاآمدن کارت هنگام hover |
| `reveal` / `reveal-child` + `--rd` | ورود پلکانی با IntersectionObserver |
| `marquee-track` | نوار صنایع بی‌نهایت |
| `pop-scroll` | اسکرول‌بار برند برای پاپ‌اور |
| `select-pop-down` / `-up` | انیمیشن لیست بازشونده |
| `ok-circle` / `ok-check` | تیک موفقیت فرم |

**هدر ثابت:** ارتفاع `72px`؛ همهٔ هیروها `pt-32` و سکشن‌های لنگری `scroll-mt-24` دارند.

---

## چندزبانه (i18n)

- `I18nProvider` زبان را در `localStorage` نگه می‌دارد و `lang` / `dir` سند را تنظیم می‌کند.
- `useI18n()` → `{ t, locale, setLocale }`؛ `locale` فقط `'fa' | 'en'`.
- **ادغام پیش‌فرض‌ها:** provider خروجی `getDictionary(locale)` را روی `defaults[locale]` با `deepMerge` می‌نشاند؛ مقادیر دیکشنری اصلی اولویت دارند و کلیدهای جاافتاده از پیش‌فرض پر می‌شوند.

### افزودن متن جدید — دو الگوی مجاز

```tsx
// 1) کلید مشترک → به lib/i18n/defaults.ts اضافه کنید (fa و en)
const { t } = useI18n();
t.home.myNewKey

// 2) متن مخصوص یک صفحه → ثابت محلی (الگوی BlogClient)
const UI = { fa: { ... }, en: { ... } };
const L = UI[locale === 'fa' ? 'fa' : 'en'];
```

> ⚠️ هرگز کلیدی را که در هیچ‌کدام از این دو منبع نیست در JSX صدا نزنید؛ باعث کرش زمان اجرا می‌شود.

---

## لایهٔ داده و کش

`lib/blogData.ts` توابع پایهٔ `lib/posts.ts` را با `unstable_cache` می‌پوشاند:

| تابع | کلید | revalidate | تگ |
|---|---|---|---|
| `getBlogPage(page)` | `blog-page-v1` | ۳۰۰ ثانیه | `posts` |
| `getBlogPost(slug)` | `blog-post-v1` | ۳۰۰ ثانیه | `posts` |

پس از انتشار/ویرایش مقاله، کش را فوراً پاک کنید:

```bash
curl -X POST https://lyannanozist.com/api/revalidate \
  -H "x-revalidate-secret: $REVALIDATE_SECRET"
```

---

## مرجع API

| متد | مسیر | بدنه / پارامتر | پاسخ |
|---|---|---|---|
| `POST` | `/api/contact` | `{name, email, subject, message}` | `{ok}` |
| `POST` | `/api/consultation` | `{name, org, email, phone, field, product, message}` | `{ok, code}` |
| `GET` | `/api/admin/messages` | — | `{ok, data[]}` |
| `PATCH` | `/api/admin/messages` | `{id \| ids[], status}` | `{ok}` |
| `POST` | `/api/admin/messages` | بازگردانی پیام حذف‌شده | `{ok, data}` |
| `DELETE` | `/api/admin/messages?id=` | — | `{ok}` |
| `GET` | `/api/admin/posts` | — | `{ok, data[]}` |
| `POST` | `/api/admin/posts` | `{title, slug, excerpt, content, cover_image, published}` | `{ok, data}` |
| `PATCH` | `/api/admin/posts` | `{id, ...fields}` | `{ok}` |
| `DELETE` | `/api/admin/posts?id=` | — | `{ok}` |
| `POST` | `/api/revalidate` | هدر `x-revalidate-secret` | `{ok, revalidated}` |

**امنیت:** ورودی‌ها با `sanitizeText` پاک‌سازی و طول‌محدود می‌شوند؛ ایمیل/تلفن اعتبارسنجی می‌شوند؛ `canSubmitForm` یک cooldown سمت کلاینت اعمال می‌کند؛ مسیرهای ادمین با `requireAdmin` (Bearer **یا** Cookie نشست Supabase) محافظت می‌شوند و `SERVICE_ROLE_KEY` هرگز به کلاینت نمی‌رود.

---

## پنل مدیریت

- ورود از `/login` با Supabase Auth؛ نبود نشست → ریدایرکت خودکار.
- **صندوق پیام‌ها:** آمار، جستجو، فیلتر خوانده/نخوانده، مرتب‌سازی، انتخاب گروهی، Drawer با پاسخ ایمیلی و کپی آدرس، حذف با Undo.
- **مقالات:** ساخت/ویرایش در Drawer، تولید خودکار slug، پیش‌نمایش کاور، شمارش واژه، انتشار/پیش‌نویس تکی و گروهی، حذف با Undo.
- **نماهای ذخیره‌شده:** ترکیب جستجو+فیلتر+مرتب‌سازی در `localStorage` ذخیره و با درگ جابه‌جا می‌شود.

---

## برند و لوگو

`lib/logo.ts` تنها منبع وکتور لوگو است و توسط `LogoMark`، `Logo` و صفحهٔ `/brand` مصرف می‌شود.

- چیدمان‌ها: `mark` · `fa` · `faFull` · `en` · `horizontal`
- تون‌ها: `dark` · `light` · `gold` · `cyan`
- پارامترهای زنده: گردی گوشه، ضخامت قاب، ضخامت موج

در `/brand` می‌توانید نشان را در مقیاس بزرگ ببینید، پارامترها را تنظیم کنید و **SVG / PNG دقیقاً از وضعیت جاری** خروجی بگیرید.

---

## کارایی

- **استریمینگ:** پوستهٔ بلاگ فوراً ارسال می‌شود؛ فهرست داخل `Suspense` استریم می‌شود.
- **کش داده:** هر درخواست بلاگ به دیتابیس نمی‌رود (پنجرهٔ ۵ دقیقه‌ای + تگ).
- **ذرات تعویقی:** `DeferredParticles` بوم را در `requestIdleCallback` سوار می‌کند تا هیدریشن سبک بماند.
- **یک حلقهٔ rAF** به ازای هر کامپوننت تعاملی؛ بوم خارج از viewport متوقف می‌شود.
- **تصاویر:** `priority` روی کاور مقاله و مقالهٔ ویژه، `sizes` درست، بقیه lazy.
- **جستجوی روان:** `useDeferredValue` روی ورودی جستجو.

---

## دسترس‌پذیری

- `focus-visible` سراسری، لینک «پرش به محتوا»، `aria-current` در ناوبری.
- `Select` سفارشی: `combobox/listbox` + کیبورد کامل (Arrow/Home/End/Enter/Esc/type-ahead) + فلیپ هوشمند.
- `Drawer` و `ConfirmDialog`: focus trap، بستن با Esc، قفل اسکرول بدنه، بازگردانی فوکوس.
- توست‌ها `role="status"`، خطاهای فرم `role="alert"` و `aria-invalid`.
- `prefers-reduced-motion`: تمام انیمیشن‌ها غیرفعال، شمارنده‌ها آنی، شبیه‌سازها با گام دستی کار می‌کنند.

---

## سئو

- `metadata` پایه در `app/layout.tsx` + `layout.tsx` اختصاصی برای about/products/contact.
- `generateMetadata` پویا برای مقالات (title/description/OG image).
- `public/sitemap.xml` شامل همهٔ مسیرهای عمومی؛ `robots` باز برای ایندکس.
- ساختار سمانتیک `header/main/section/article/footer` و سلسله‌مراتب درست هدینگ‌ها.

---

## اسکریپت‌ها

```jsonc
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit"
  }
}
```

پیش از هر merge:

```bash
npm run lint && npm run typecheck && npm run build
```

---

## استقرار

1. پروژه را به Vercel متصل کنید.
2. همهٔ متغیرهای محیطی بالا را در **Production / Preview** ست کنید.
3. دامنهٔ باکت Supabase را در `images.remotePatterns` قرار دهید.
4. پس از استقرار، `REVALIDATE_SECRET` را در هوک انتشار ادمین صدا بزنید.
5. برای کاربران داخل ایران، نزدیک‌ترین ریجن Supabase را انتخاب کنید؛ کش ۵ دقیقه‌ای اثر تأخیر شبکه را عملاً حذف می‌کند.

---

## رفع خطاهای رایج

| نشانه | علت | راه‌حل |
|---|---|---|
| `Cannot read properties of undefined (reading 'map')` | کلید جدید در دیکشنری نیست | به `lib/i18n/defaults.ts` اضافه کنید یا از `UI` محلی استفاده کنید |
| `TS2367: '"en"' and '"nl"' have no overlap` | مقایسهٔ `locale` با زبانی خارج از `'fa' \| 'en'` | شاخهٔ اضافی را حذف کنید |
| `react-hooks/static-components` | تعریف کامپوننت داخل بدنهٔ رندر | کامپوننت را به سطح ماژول ببرید |
| `react-hooks/refs` | نوشتن روی `ref.current` هنگام رندر | همگام‌سازی را داخل `useEffect` انجام دهید |
| `prefer-const` | `let` بدون انتساب مجدد (`list.sort()`) | `const` کنید |
| بلاگ کند باز می‌شود | نبود کش/استریمینگ | `lib/blogData.ts` + `Suspense` + `loading.tsx` |
| صفحه سفید / خطای layout | نبود `<html>`/`<body>` در Root Layout | ساختار `app/layout.tsx` را کامل نگه دارید |
| فرم مشاوره همیشه خطا می‌دهد | نبود جدول `consultations` | SQL بالا را اجرا کنید |

---

## نقشهٔ راه

- [ ] جستجوی سمت سرور در بلاگ (full-text روی `title/excerpt`)
- [ ] صفحهٔ «بانک فاژ» با فیلتر سویه و ماتریس نمونه
- [ ] RSS و خبرنامه
- [ ] یکسان‌سازی کامل محتوای انگلیسی
- [ ] تست E2E با Playwright برای فرم‌ها و پنل ادمین
- [ ] CI: lint + typecheck + build روی هر PR

---

## تماس

**لیان نانو زیست** — اصفهان، شهرک علمی و تحقیقاتی، ساختمان فناوری، واحد ۱۲
📞 `+98 31 3393 4567` · ✉️ `info@lyannanozist.com` · 🌐 `lyannanozist.com`

© ۱۴۰۵ / 2026 — تمامی حقوق محفوظ است.