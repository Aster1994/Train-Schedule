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
| -------------------------- | --------------------------------------- |
| `NUXT_PUBLIC_API_BASE_URL` | `https://train.staging.mrbilit.com/api` |
| `NUXT_PUBLIC_SITE_URL`     | `http://localhost:3000`                 |
| `NUXT_PUBLIC_APP_ENV`      | `production`                            |
