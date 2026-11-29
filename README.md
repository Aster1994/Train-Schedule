# جست‌وجوی بلیط قطار

یک صفحه برای جست‌وجوی قطار (تسک فرانت‌اند مستربلیط). کاربر مبدأ، مقصد و تاریخ را انتخاب می‌کند، نتایج را از سرور تست
می‌گیرد و می‌تواند آن‌ها را فیلتر و مرتب کند.

## Requirements

- Node.js `24.22.3`
- Corepack-enabled pnpm `12.21.0`

## Stack

- Nuxt 4.6.4 / Vue 3
- TypeScript (strict mode)
- Tailwind CSS 4 through `@tailwindcss/vite`
- `@nuxt/icon` (`Lucide` icon collection)
- `@nuxt/image`
- `@nuxtjs/color-mode`
- `@nuxtjs/sitemap` + `@nuxtjs/robots`
- `jalali-js/vue` + `jalali-js`
- ESLint + Prettier

## Getting started

```bash
corepack enable
pnpm install
pnpm dev          # http://localhost:3000
```

The API accepts requests only from `http://localhost:3000`, so use this port.

```bash
pnpm lint         # check code
pnpm format       # format code with prettier  .
pnpm typecheck
pnpm build && pnpm preview
```

## Environment

Copy `.env.example` to `.env` to change a value. They are checked in `env.ts`.

| Variable                   | Default                                 |
|----------------------------|-----------------------------------------|
| `NUXT_PUBLIC_API_BASE_URL` | `https://train.staging.mrbilit.com/api` |
| `NUXT_PUBLIC_SITE_URL`     | `http://localhost:3000`                 |
| `NUXT_PUBLIC_APP_ENV`      | `production`                            |

## تصمیم فنی

فقط یک صفحه و یک feature داریم. نتایج، وضعیت بارگذاری، خطا و فیلترها همین‌جا هستند و `visibleOptions` یک `computed` است؛
پس فیلتر و مرتب‌سازی فقط روی داده‌ی دریافت‌شده کار می‌کنند و درخواست جدید نمی‌فرستند. اگر صفحه‌ی دومی به همین داده نیاز
داشت، انتقالش به store کار کوچکی است. جست‌وجوی تازه می‌تواند وسط جست‌وجوی قبلی شروع شود و فقط پاسخ آخرین درخواست روی
state اثر می‌گذارد.

آدرس پایه، timeout و تبدیل خطا یک‌جا هستند. هر خطا بر اساس کد HTTP به `ApiError` با پیام فارسی تبدیل می‌شود  
و یک toast خطا نشان داده می‌شود. صفحه علاوه بر آن، خطا
را در خود صفحه با دکمه‌ی «تلاش دوباره» نشان می‌دهد، چون toast بعد از چند ثانیه می‌رود.

## توضیحات بیشتر

بلیط های قطار فقط درصورتی که قابل رزرو باشند نمایش داده میشوند.
مدت تست در متن سه ساعت و در ایمیل یک هفته اعلام شده بود و به همین دلیل سعی کردم موارد بیشتری را در تسک اضافه کنم. برای
رعایت کردن معماری و تمیزی کد.
تشکر از فرصتی که در اختیارم قرار دادید امیدوارم خروجی نهایی مورد قبول واقع بشه.