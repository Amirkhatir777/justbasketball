# جاست بسکتبال (Just Basketball)

اسکلت اولیه پروژه Next.js برای وب‌سایت تخصصی بسکتبال ایران، بانوان و NBA.

## راه‌اندازی

پیش‌نیاز: [Node.js](https://nodejs.org) نسخه ۱۸ به بالا نصب باشد.

```bash
# نصب پکیج‌ها
npm install

# اجرای سرور توسعه
npm run dev
```

بعد از اجرا، آدرس زیر رو تو مرورگر باز کنید:
http://localhost:3000

## ساختار پروژه

```
app/
  layout.tsx        ← چارچوب کلی صفحات (هدر، فوتر، فونت‌ها، متادیتای سئو)
  page.tsx           ← صفحه اصلی
  globals.css         ← تمام استایل‌های سایت
  sitemap.ts           ← نقشه سایت برای گوگل
  robots.ts             ← فایل robots.txt
  teams/ players/ transfers/ women/ fantasy/ quiz/
                          ← صفحات جانبی (فعلاً placeholder، به‌مرور تکمیل می‌شن)
components/
  Header.tsx, Footer.tsx, CourtBackground.tsx, NewsSection.tsx, ComingSoon.tsx
lib/
  sample-data.ts       ← داده‌های نمونه صفحه اصلی (باید با API واقعی جایگزین بشه)
```

## قدم بعدی: داده‌های واقعی

فعلاً همه‌ی داده‌ها (نتایج، جدول، اخبار) نمونه و فرضی هستن و در `lib/sample-data.ts` قرار دارن.
وقتی API رسمی‌تون آماده شد، باید:
1. یه فایل `lib/api.ts` بسازیم که به API وصل بشه
2. در `app/page.tsx` به‌جای import از sample-data، از تابع‌های api.ts استفاده کنیم (با `fetch` و کش‌گذاری Next.js)

## دیپلوی (انتشار سایت)

راحت‌ترین روش استفاده از [Vercel](https://vercel.com) هست (سازنده‌ی خود Next.js):
1. پروژه رو در یه ریپازیتوری گیت‌هاب آپلود کنید
2. در Vercel با گیت‌هاب وارد بشید و ریپازیتوری رو import کنید
3. Vercel به‌صورت خودکار build و دیپلوی می‌کنه و یه لینک عمومی می‌ده

## سئو

- متادیتای صفحات (title, description) در `app/layout.tsx` تنظیم شده
- sitemap.xml و robots.txt به‌صورت خودکار تولید می‌شن
- برای ثبت در گوگل، بعد از دیپلوی، سایت رو به [Google Search Console](https://search.google.com/search-console) اضافه کنید
