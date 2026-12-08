# 22 — الـ data attributes

**الفيديو:** الثاني والعشرين
**الملفات:** `index.html`

## الفكرة
سمة بتبدأ بـ `data-` بتحمل معلومة على العنصر، وبتتقري من CSS بـ `attr()` ومن الجافاسكريبت بـ `dataset`.

## اللي في الكود
- `data-price` و `data-currency` على بنود القائمة.
- `data-status` على الشارات، وبيظهر في الشكل عن طريق `content: attr(data-status)`.
- `data-action` و `data-id` على الزرار.

## جرّب بنفسك
1. غيّر `data-price` واعمل Refresh.
2. غيّر `data-status` لكلمة تانية وشوف الشارة بتتغير.
3. جرّب تحط حرف كبير في اسم السمة (`data-Price`) وشوف الـ validator بيقول إيه.
