# Shaxsiy portfolio

13 yoshli yosh dasturchi va ijodkor uchun qorong'i, gradientli, zamonaviy portfolio sayti. Butun sayt o'zbek tilida.

## Sahifalar

- **Bosh sahifa** (`/`) — yozuv mashinkasi effektli hero, men haqimda, qiziqishlar, ko'nikmalar, tanlangan loyihalar va so'nggi blog yozuvlari
- **Loyihalar** (`/projects`) — teglar bo'yicha filtrlanadigan loyihalar ro'yxati
- **Yo'lim** (`/yol`) — o'rganish yo'li (timeline) va ko'nikmalar
- **Blog** (`/blog`, `/blog/:slug`) — maqolalar
- **Aloqa** (`/contact`) — Netlify Forms orqali ishlaydigan xabar formasi

## Texnologiyalar

TanStack Start (React 19), Tailwind CSS 4, Content Collections (Markdown kontent), Netlify Forms, Netlify'da joylashtiriladi.

## Kontentni tahrirlash

- Ism, bio, ko'nikmalar, qiziqishlar: `src/lib/profile.ts`
- Loyihalar: `content/projects/*.md`
- Blog yozuvlari: `content/blog/*.md`
- Yo'lim (timeline): `content/education/*.md`

Xavfsizlik uchun saytga manzil, telefon raqami yoki maktab nomini yozmaslik tavsiya etiladi.

## Lokal ishga tushirish

```bash
pnpm install
netlify dev
```
