<style>
  body { direction: rtl; text-align: right; font-family: "Segoe UI", Tahoma, Arial, sans-serif; line-height: 1.7; color: #111; }
  h1, h2, h3, h4 { line-height: 1.35; }
  code, pre, .ltr { direction: ltr; text-align: left; unicode-bidi: isolate; }
  pre { background: #f6f6f6; padding: 12px; border-radius: 8px; overflow: auto; }
  table { border-collapse: collapse; width: 100%; margin: 12px 0 20px; }
  th, td { border: 1px solid #ddd; padding: 8px 10px; vertical-align: top; }
  th { background: #111; color: #fff; }
  blockquote { border-right: 4px solid #111; margin: 12px 0; padding: 4px 12px; background: #fafafa; }
</style>

# تقرير المراجعة والاختبار لمشروع ShopCo

**تاريخ التنفيذ:** 2 ديسمبر 2026  
**نوع المهمة:** مراجعة واختبار فقط. لم يتم تعديل كود التطبيق ولم يتم إصلاح أي خلل.  
**بيئة الاختبار:** Vite 8 على `http://127.0.0.1:5173`، المتصفح المدمج، عرض حوالي 762px، ثم التحقق من اتجاه RTL.  
**الخادم الخلفي:** `http://localhost:5000` غير متاح. المنفذ 5000 مغلق.

---

## 1. نظرة عامة على المشروع

ShopCo متجر إلكتروني بواجهة React. التطبيق صفحة واحدة (SPA) تقرأ المنتجات والتصنيفات والتقييمات والشهادات من Cloud Firestore، وتستخدم Firebase Authentication لتسجيل الدخول. السلة والمفضلة تُحفظان في Firestore للمستخدم المسجل، وفي `localStorage` للزائر. إنشاء الطلبات والدفع عبر Stripe ليسا داخل هذا المستودع؛ الواجهة تستدعي خادمًا محليًا على المنفذ 5000.

### التقنيات المستخدمة

| الطبقة | التقنية |
| --- | --- |
| الواجهة | React 19، TypeScript، Vite 8، Tailwind CSS 4 |
| التوجيه | React Router (`createBrowserRouter`) |
| الحالة | Redux Toolkit للجلسة والسلة والمفضلة والطلبات والتصنيفات |
| جلب البيانات | TanStack Query للمنتجات والتقييمات والشهادات |
| النماذج | React Hook Form و Zod |
| الإشعارات | Sonner |
| الترجمة | i18next، ملفات `public/locales/en` و `public/locales/ar` |
| البيانات والمصادقة | Firebase Auth و Cloud Firestore و Firebase Analytics |
| الدفع | `@stripe/stripe-js` و Embedded Checkout |
| الطلبات | `fetch` و Axios إلى `http://localhost:5000` |

لا توجد ملفات اختبار، ولا سكربت `test` في `package.json`، ولا ملف `firestore.rules` أو `firebase.json` داخل المستودع. مكتبة `firebase-admin` موجودة في الاعتماديات لكنها غير مستخدمة في `src`.

### الصفحات

`/`، `/shop`، `/newArrials`، `/productdetails/:slug/:id`، `/cart`، `/favorites`، `/checkout`، `/checkout/success`، `/return`، `/orders`، `/account`، `/login`، `/register`، وصفحات ثابتة: `/about`، `/contact`، `/faq`، `/terms`، وصفحة 404.

المسارات المحمية بمكوّن `ProtectedRoute` هي الحساب والطلبات وإتمام الشراء.

### ما تم تنفيذه فعليًا

| الأداة أو السيناريو | النتيجة |
| --- | --- |
| `npx tsc -b --pretty false` | فشل: 11 خطأ TypeScript |
| `npm run build` | فشل عند `tsc -b` قبل أن يبدأ `vite build` |
| `npx eslint .` | فشل: 10 أخطاء و 2 تحذيرات |
| اختبارات آلية | غير موجودة، لذلك لم تُنفذ |
| فحص المنفذ 5000 | مغلق |
| تشغيل التطبيق وتصفح الصفحات | تم |
| تسجيل حساب جديد ناجح | لم يُنفذ، حتى لا يُنشأ مستخدم دائم في Firebase |
| تسجيل الدخول بكلمة مرور صحيحة | لم يُنفذ، لنفس السبب |
| الدفع و COD و webhook والطلبات الحقيقية | محجوب لأن الخادم الخلفي غير شغّال |

### أرقام الملخص

هذه أرقام سيناريوهات المراجعة، وليست نتيجة test runner، لأن المشروع لا يحتوي اختبارات آلية.

| البند | العدد |
| --- | ---: |
| سيناريوهات نُفذت في المتصفح أو عبر الأوامر | 32 |
| نجحت | 14 |
| فشلت | 16 |
| تحذيرات | 12 |
| لم تُختبر أو محجوبة | 11 |
| أخطاء TypeScript التي أوقفت البناء | 11 |
| أخطاء ESLint | 10 |

---

## 2. النتائج التي تعمل

هذه النتائج مبنية على تشغيل فعلي، لا على قراءة الكود فقط:

- الصفحة الرئيسية تعرض المنتجات الجديدة، والأسعار المخفضة مثل `$19.80` بدل `$22`، وقسم الشهادات بعشرة نصوص.
- صفحة المتجر تعرض 12 منتجًا وزر `Load More`.
- فلتر التصنيف `category=Dresses` أعاد فساتين حقيقية، منها `Floral Summer Dress`.
- البحث بالبادئة `Atelier` أعاد منتجات تبدأ بهذا الاسم.
- رابط أسلوب `Gym` من الصفحة الرئيسية أعاد منتجات رياضية، لأن الكود يحوّل `Gym` إلى القيمة المخزنة `Sport`.
- صفحة منتج موجود تعرض الاسم والسعر والوصف وحالة "لا توجد مراجعات".
- صفحة منتج غير موجود تعرض `Product not found`.
- إضافة منتج للسلة كزائر حفظت السطر في `localStorage`، وأظهر العداد `2`، وبقيت السلة بعد إعادة تحميل `/cart`.
- حساب السلة كان صحيحًا: `850 × 2 = 1700`، ورسوم التوصيل `15`، والإجمالي `1715`.
- `/checkout` و `/orders` بدون جلسة ينقلان إلى `/login`.
- نموذج الدخول والتسجيل الفارغ يعرض أخطاء Zod.
- Firebase رفض تسجيل الدخول لحساب غير موجود: طلب `signInWithPassword` أعاد HTTP 400، وبقي المستخدم في صفحة الدخول.
- المسار غير المعروف يعرض صفحة 404.
- تبديل اللغة إلى العربية غيّر الاتجاه إلى `rtl` والنص إلى "أنشئ حسابك"، وصفحة المفضلة الفارغة ظهرت بالعربية.
- المفضلة الفارغة للزائر تعرض حالة فارغة واضحة.

---

## 3. النتائج التفصيلية

### F01. بناء الإنتاج لا يكتمل

**1. Category:** Build / TypeScript

**2. Status:** Failed

**3. Priority:** Critical

**4. Location:** `package.json` سكربت `build`، ونتيجة `tsc -b` في الملفات المذكورة أدناه.

**5. What is the issue?**

أمر `npm run build` ينفذ `tsc -b && vite build`. فحص TypeScript توقف بـ 11 أخطاء، لذلك لم يبدأ بناء Vite أصلًا. المشروع لا يمكن نشره بالأمر المعرّف في المشروع.

الأخطاء:

- `src/components/product/Productcard.tsx`: استيراد `React` غير مستخدم.
- `src/components/ui/Heading.tsx` و `src/components/ui/Label.tsx`: نفس المشكلة.
- `src/components/shop/filters/FilterSidebar.tsx`: المتغير `priceRangeFilter` مستورد وغير مستخدم.
- `src/features/review/ReviewModal.tsx` السطر 75: تفكيك `uid` و `displayName` من قيمة قد تكون `null`.
- `src/lib/firebase.ts`: المتغير `analytics` غير مستخدم.
- `src/main.tsx`: استيراد `BrowserRouter` غير مستخدم.
- `src/pages/ReturnPage.tsx`: `setSearchParams` غير مستخدم.
- `src/store/cart/hooks/debaunce.ts`: استيراد `getAuth` و `onAuthStateChanged` غير مستخدم بالكامل.
- `src/store/cart/service/getCart.ts`: المعامل `user` نوعه `any` ضمنيًا.

**6. Why is this a problem?**

`noUnusedLocals` و `noImplicitAny` مفعّلان. أي خطأ من هذا النوع يوقف سلسلة البناء. التطبيق قد يعمل في `npm run dev` لأن Vite لا يوقف التشغيل بسبب أخطاء النوع، وهذا يخلق فرقًا خطيرًا: التطوير يبدو سليمًا بينما النشر مكسور.

خطأ `ReviewModal` ليس تجميليًا. السطر التالي يفترض أن المستخدم موجود دائمًا:

```ts
const { uid, displayName } = useAppSelector(state => state.auth.user)
```

إذا كانت `state.auth.user` تساوي `null`، فالتفكيك يرمي `TypeError` في المتصفح، وTypeScript يرفض الملف لأن النوع هو `AuthUser | null`.

**7. Reproduction Scenario:**

1. من جذر المشروع شغّل `npm run build`.
2. راقب توقف الأمر عند `tsc -b`.
3. لاحظ أن مجلد البناء لا يُنتج من هذا الأمر.

**8. Expected Behavior:**

`npm run build` ينتج ملفات الإنتاج بعد فحص أنواع ناجح.

**9. Actual Behavior:**

الأمر خرج بالكود 1 بعد 11 أخطاء. تم تنفيذ الأمر فعليًا في هذه المراجعة.

**10. Suggested Solution:**

أصلح أخطاء النوع أولًا، ثم أعد البناء. مثال آمن لتفكيك المستخدم:

```ts
const user = useAppSelector((state) => state.auth.user);
if (!user) return null;
const { uid, displayName } = user;
```

احذف الاستيرادات غير المستخدمة، وأضف نوعًا لـ `getCartdata`:

```ts
export async function getCartdata(user: { uid: string }) { /* ... */ }
```

**11. What should I learn from this issue?**

TypeScript لا يفحص الكود أثناء `vite dev` إلا إذا شغّلت `tsc` بنفسك. الإعداد `noEmit: true` يعني أن `tsc` يفحص فقط ولا يخرج ملفات، لكن فشل الفحص ما زال يوقف `&&`. المتغير غير المستخدم قد يخفي استيرادًا ثقيلًا، وتجاهل `null` هو أحد أكثر أسباب انهيار React في وقت التشغيل.

---

### F02. لا توجد اختبارات آلية

**1. Category:** Testing

**2. Status:** Failed

**3. Priority:** High

**4. Location:** `package.json`، ولا توجد ملفات `*.test.ts` أو `*.spec.tsx`.

**5. What is the issue?**

لا يوجد Vitest أو Jest أو Testing Library أو Playwright، ولا سكربت `test`. البحث في المشروع أعاد صفر ملفات اختبار.

**6. Why is this a problem?**

أخطاء السلة والفلاتر والبناء التي ظهرت في هذه المراجعة كانت ستُمسك قبل الوصول للمتصفح لو وُجدت اختبارات للدوال النقية: حساب السعر، مفتاح السطر، ومطابقة لون المقاس مع بيانات Firestore.

**7. Reproduction Scenario:**

1. افتح `package.json`.
2. لاحظ غياب سكربت `test`.
3. ابحث عن `*.test.*` و `*.spec.*`.

**8. Expected Behavior:**

تغطية على الأقل لحساب الأسعار، ومسارات الحماية، وتحويل الفلاتر إلى استعلام Firestore.

**9. Actual Behavior:**

لا يمكن تشغيل اختبارات لأن الإعداد غير موجود. هذا فحص فعلي لبنية المشروع، وليس افتراضًا.

**10. Suggested Solution:**

أضف Vitest واختبر الدوال الخالصة قبل مكونات الصفحة. مثال لحالة السلة: إضافة نفس المنتج مرتين يجب أن تجمع الكمية ولا تستبدلها.

**11. What should I learn from this issue?**

الاختبار لا يبدأ من الصفحة كلها. الدالة التي تحوّل بيانات الفلتر إلى معاملات Firestore سهلة الاختبار وبدون متصفح، وهي التي كسرت البحث والسعر هنا.

---

### F03. الدفع والطلبات محجوبان لأن الخادم الخلفي غير موجود

**1. Category:** Checkout / Orders

**2. Status:** Blocked

**3. Priority:** Critical

**4. Location:** `src/pages/Checkout.tsx`، `src/components/checkout/Stripe.tsx`، `src/components/orders/ordersApi.ts`، `src/pages/ReturnPage.tsx`.

**5. What is the issue?**

كل عمليات الطلب مربوطة بعنوان ثابت:

- `POST http://localhost:5000/create-cod-order`
- `POST http://localhost:5000/create-checkout-session`
- `GET http://localhost:5000/orders?userId=`
- `GET http://localhost:5000/order-status/:sessionId`

فحص الاتصال إلى `127.0.0.1:5000` أعاد `TcpTestSucceeded: False`. لا يوجد خادم طلبات داخل هذا المستودع، ولا معالجة Stripe webhook.

**6. Why is this a problem?**

حتى لو نُشرت الواجهة، ستظل الطلبات تذهب إلى جهاز المطوّر. المستخدم لن يستطيع إتمام COD أو البطاقة أو رؤية طلباته. كما أن `localhost` على HTTP غير مقبول لنسخة Stripe الحية؛ ظهر تحذير Stripe.js في الكونسول حتى وأنا في صفحة المتجر، لأن `route.tsx` يستورد صفحة الدفع بشكل ثابت فيحمّل Stripe مع كل الصفحات.

**7. Reproduction Scenario:**

1. تأكد أن لا شيء يستمع على المنفذ 5000.
2. سجّل الدخول وأضف منتجًا.
3. افتح `/checkout` وأرسل نموذج العنوان.
4. الطلب إلى `create-cod-order` سيفشل.

في هذه المراجعة توقفت قبل إنشاء حساب، لأن المنفذ مغلق أصلًا وأي محاولة ستفشل قبل إنشاء الطلب.

**8. Expected Behavior:**

عنوان الخادم يأتي من متغير بيئة مثل `VITE_API_URL`، والخادم يتحقق من Firebase ID token، ويحسب الأسعار من قاعدة البيانات، ويؤكد الدفع عبر webhook موقّع.

**9. Actual Behavior:**

المنفذ مغلق. لم يُختبر إنشاء طلب ناجح ولا فشل بطاقة ولا إلغاء دفع ولا webhook ولا منع التكرار على الخادم. الواجهة نفسها تعرض رسالة خطأ عامة عند فشل `fetch`، وهذا سلوك دفاعي جيد، لكنه لا يجعل الميزة تعمل.

**10. Suggested Solution:**

انقل عنوان الخادم إلى بيئة الإعداد، وأرسل رمز Firebase:

```ts
const token = await auth.currentUser?.getIdToken();
await fetch(`${import.meta.env.VITE_API_URL}/create-cod-order`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({ items, shippingAddress }),
});
```

على الخادم، استخرج `uid` من الرمز ولا تثق بـ `userId` القادم من المتصفح. أضف مفتاح idempotency حتى لا ينشئ النقر المزدوج طلبين.

**11. What should I learn from this issue?**

المتصفح ليس مكانًا سريًا. أي حقل يرسله، بما فيه السعر و `userId`، يمكن تغييره. الخادم هو مكان التحقق. webhook هو الطريقة التي يؤكد بها Stripe أن المال وصل، وليس صفحة العودة في المتصفح.

---

### F04. الواجهة لا تثبت هوية المستخدم أمام خادم الطلبات

**1. Category:** Security

**2. Status:** Warning

**3. Priority:** High

**4. Location:** `Checkout.tsx` دالة `placeOrder`، `Stripe.tsx` دالة `fetchClientSecret`، `ordersApi.ts` دالة `fetchOrdersRequest`.

**5. What is the issue?**

طلبات الطلبات ترسل `userId` داخل JSON أو query string، ولا ترسل ترويسة `Authorization`. لا يوجد في هذا المستودع كود خادم يثبت العكس.

**6. Why is this a problem?**

إذا كان الخادم يفلتر الطلبات بـ `userId` القادم من العميل، فأي شخص يعرف معرف مستخدم آخر يمكنه قراءة طلباته أو إنشاء طلب باسمه. هذا يسمى IDOR. لم أستطع إثبات سلوك الخادم لأنه غير موجود هنا، لذلك الحالة تحذير مدعوم بكود الواجهة وليس باختراق.

**7. Reproduction Scenario:**

1. راجع جسم `fetch` في `placeOrder`.
2. لاحظ `userId: user?.uid` بدون رمز.
3. راجع `fetchOrdersRequest` وكيف يضع `userId` في عنوان URL.

**8. Expected Behavior:**

الخادم يتحقق من رمز Firebase ويربط الطلب بالمستخدم الموجود داخل الرمز.

**9. Actual Behavior:**

الواجهة لا ترفق الرمز. سلوك الخادم: Not Tested.

**10. Suggested Solution:**

استخدم `getIdToken()` كما في المثال السابق، وارفض على الخادم أي طلب بلا رمز صالح. لا تضع `userId` في query string لأنه يظهر في السجلات والـ Referer.

**11. What should I learn from this issue?**

`uid` ليس سرًا. السر هو إثبات أن المتصل هو صاحب هذا `uid`. Firebase ID token هو هذا الإثبات، وصلاحيته قصيرة ويمكن التحقق منها على الخادم.

---

### F05. قواعد Firestore غير موجودة في المشروع

**1. Category:** Firebase / Security

**2. Status:** Warning

**3. Priority:** High

**4. Location:** لا يوجد `firestore.rules`. القراءة والكتابة من `src/lib/firebase.ts` والخدمات تحت `src/store` و `src/features/review`.

**5. What is the issue?**

التطبيق يقرأ مجموعات `products` و `categories` و `reviews` و `testimonials` ويكتب `carts` و `favorites` و `reviews` مباشرة من المتصفح. سكربت `scripts/seed-catalog.mjs` يكتب الكتالوج بمفتاح العميل وبدون تسجيل دخول.

قواعد الأمان تعيش عادة في Firebase وليس في Git. لذلك لا أستطيع أن أقول إن القواعد مفتوحة، ولا أن أقول إنها سليمة. لم أنفذ كتابة تجريبية على قاعدة البيانات حتى لا أغيّر بيانات المشروع.

**6. Why is this a problem?**

مفتاح `VITE_FIREBASE...` يصل إلى المتصفح بالضرورة. الحماية ليست في إخفاء المفتاح، بل في القواعد. بدون قواعد تمنع كتابة `products` و `orders` من الزائر، يمكن لأي شخص يعدّل الأسعار أو يضيف تقييمات.

كذلك كتابة السلة تتم بـ `setDoc` على `carts/{uid}` بعد قراءة المستند. لا توجد معاملة `runTransaction`. طلبان متوازيان يمكن أن يكتب الثاني فوق الأول ويفقد سطرًا.

**7. Reproduction Scenario:**

1. ابحث في المستودع عن `firestore.rules`.
2. افتح `scripts/seed-catalog.mjs` ولاحظ `writeBatch` بعد تهيئة Firebase بمفتاح الواجهة وبدون `signIn`.
3. هذا لا يثبت أن القواعد مفتوحة اليوم، لكنه يثبت أن البذرة لن تنجح إلا إذا سمحت القواعد بالكتابة لهذا العميل.

**8. Expected Behavior:**

قواعد محفوظة في Git، والقراءة عامة للمنتجات فقط، والكتابة على `carts/{uid}` و `favorites/{uid}` لصاحب الحساب، والتقييمات عبر الخادم أو بقواعد تمنع التكرار والتلاعب بالاسم.

**9. Actual Behavior:**

القواعد غير مراجعة وغير مختبرة. التطبيق نجح في قراءة المنتجات، وهذا يعني أن القراءة العامة للمنتجات مسموحة حاليًا على الأقل.

**10. Suggested Solution:**

مثال مبدئي، ويحتاج تعديلًا حسب تصميمك:

```
match /products/{id} { allow read: if true; allow write: if false; }
match /carts/{userId} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}
match /reviews/{id} {
  allow read: if true;
  allow create: if request.auth != null
    && request.resource.data.uid == request.auth.uid
    && request.resource.data.rating >= 1
    && request.resource.data.rating <= 5;
}
```

واستخدم `runTransaction` عند تعديل مصفوفة السلة.

**11. What should I learn from this issue?**

Firebase API key في الواجهة ليس كلمة سر الخادم. القواعد هي الجدار. `setDoc` بعد `getDoc` ليس عملية ذرية؛ مستخدم آخر، أو حتى نقران سريعان، يمكن أن يكتبا نسختين قديمتين.

---

### F06. أي رابط نجاح يمسح السلة ويعرض نجاح الدفع

**1. Category:** Checkout

**2. Status:** Failed

**3. Priority:** Critical

**4. Location:** `src/pages/CheckoutSuccess.tsx` داخل `useEffect`، و `src/pages/ReturnPage.tsx` داخل `fetchStatus`.

**5. What is the issue?**

صفحة النجاح تعتبر وجود `order_id` أو `session_id` في العنوان دليلًا كافيًا. ثم تنفذ `removeCart()` و `clearSavedCart(uid)` وتحذف `localStorage` ومستند Firestore.

**6. Why is this a problem?**

فتحت هذا العنوان أثناء وجود سلة حقيقية:

`/checkout/success?order_id=audit-not-a-real-order`

الصفحة عرضت `Payment Successful!`، وأصبحت قيمة `localStorage` للمفتاح `Cart` تساوي `null`. لم يُنشأ طلب، ولم يُتحقق من الدفع. النص يقول إن مرجع الطلب سيظهر بالأسفل، لكن الكود يعرض المرجع فقط عند وجود `session_id`. في الاختبار لم يظهر أي مرجع.

`ReturnPage` كذلك تعامل `order_id` بدون `session_id` كدفع ناجح وتمسح السلة. هذا يعني أن زيارة رابط قديم، أو رابط ألصقه شخص، تفرغ سلة المستخدم الحالي.

**7. Reproduction Scenario:**

1. أضف منتجًا كزائر وتأكد أن `/cart` تعرضه.
2. افتح `/checkout/success?order_id=audit-not-a-real-order`.
3. ارجع إلى `/cart`.

**8. Expected Behavior:**

الصفحة تسأل الخادم: هل هذا الطلب مدفوع ويخص هذا المستخدم؟ ثم تمسح السلة مرة واحدة فقط بعد تأكيد الخادم.

**9. Actual Behavior:**

تم الاختبار. السلة حُذفت وظهرت رسالة نجاح لطلب غير موجود. النص وعد بمرجع لم يُعرض.

**10. Suggested Solution:**

لا تمسح السلة في الصفحة إلا بعد استجابة موثوقة:

```ts
const response = await fetch(`/api/orders/${orderId}`, {
  headers: { Authorization: `Bearer ${token}` },
});
const order = await response.json();
if (order.paymentStatus === "paid" || order.paymentMethod === "cod") {
  dispatch(removeCart());
  await clearSavedCart(uid);
}
```

والأفضل أن يمسح الخادم السلة داخل نفس العملية التي تؤكد الطلب، حتى لا تعتمد على بقاء المتصفح مفتوحًا.

**11. What should I learn from this issue?**

Query string يتحكم فيه المستخدم. وجود مفتاح في العنوان ليس حدثًا تجاريًا. الأثر الجانبي داخل `useEffect` سيعيد التنفيذ أيضًا إذا تغيّرت الاعتماديات، لذلك المسح يجب أن يكون idempotent وبعد تحقق.

---

### F07. إضافة المنتج نفسه تستبدل الكمية ولا تجمعها

**1. Category:** Cart

**2. Status:** Failed

**3. Priority:** High

**4. Location:** `src/store/cart/cartSlice.ts` دالة `addToCart`، و `src/components/productDetails/ProductSummary.tsx` دالة `addtoCart`، و `src/store/cart/hooks/debaunce.ts` دالة `getUserCart`.

**5. What is the issue?**

المخفض لا يزيد الكمية. يبحث عن نفس المنتج والمقاس واللون ثم يضع `quantity` الجديدة مكان القديمة:

```ts
if (ExistingItem) {
  ExistingItem.quantity = action.payload.quantity;
} else {
  state.push(action.payload);
}
```

نفس المنطق في `localStorage` وFirestore: عند التطابق تُستبدل الكمية.

**6. Why is this a problem?**

المستخدم الذي يضغط "أضف" مرتين يتوقع أن يصبح لديه قطعتان إضافيتان، لا أن تبقى الكمية كما في آخر نموذج. صفحة المفضلة تحسب الكمية التالية بشكل صحيح عبر `nextQuantity`، بينما صفحة المنتج لا تفعل ذلك. السلوك غير موحّد.

**7. Reproduction Scenario:**

1. فتحت `Floral Summer Dress` بمعرف `product-016`.
2. رفعت الكمية إلى 2 ثم ضغطت Add to Cart.
3. `localStorage` أصبح `quantity: 2`.
4. ضغطت Add to Cart مرة أخرى والكمية في النموذج ما زالت 2.
5. القيمة بقيت `2` ولم تصبح `4`.

هذا الاختبار تم على سلة الزائر.

**8. Expected Behavior:**

الضغط مرة أخرى يضيف الكمية المختارة إلى الكمية الموجودة لنفس المنتج ونفس المقاس ونفس اللون.

**9. Actual Behavior:**

الكمية استُبدلت. العداد في الهيدر بقي 2.

**10. Suggested Solution:**

اجمع بدل الاستبدال، مع حد أقصى إذا أضفت مخزونًا لاحقًا:

```ts
if (existing) {
  existing.quantity += action.payload.quantity;
} else {
  state.push(action.payload);
}
```

طبّق نفس القاعدة في `localStorage` و `getUserCart`. صفحة المفضلة فيها مثال أقرب للصواب: تقرأ الكمية الحالية وتضيف 1.

**11. What should I learn from this issue?**

في Redux Toolkit يمكنك تعديل العنصر داخل `createSlice` لأن Immer ينسخ الحالة. هذا لا يقرر قاعدة التجارة. القرار هو: هل الحمولة "الكمية الجديدة" أم "الكمية المضافة"؟ النموذج يوحي بالإضافة، والكود ينفذ تعيينًا.

---

### F08. فلتر السعر لا يصل إلى استعلام Firestore

**1. Category:** Products

**2. Status:** Failed

**3. Priority:** High

**4. Location:** `src/pages/Shop.tsx` الكائن `queryFilters`، و `src/components/products/hooks/useInfiniteProducts.ts`، و `src/components/shop/filters/PriceRangeFilter.tsx`.

**5. What is the issue?**

صفحة المتجر تضع السعر في العنوان باسم `price`، ثم تمرر إلى الاستعلام الحقلين `minPrice` و `maxPrice`. دالة `getProducts` لا تقرأ هذين الحقلين. هي تبحث عن `params.price` بطول 2. لأن الكائن يُخزَّن في متغير قبل التمرير، TypeScript لا يرفض الحقول الزائدة.

المنزلق أيضًا يحتفظ بحالة داخلية تبدأ من `[3000, 7000]` ولا يقرأ `filters.price`، ولا يعرض الأرقام للمستخدم.

**6. Why is this a problem?**

المستخدم يظن أنه ضيّق النتائج، بينما الاستعلام يعود بكل المنتجات. هذا خطأ وظيفي مباشر في التصفية.

**7. Reproduction Scenario:**

1. فتحت `/shop?price=0,50`.
2. النتائج ما زالت تضم `Atelier Rue Cocoon Coat` بسعر `$356`.

**8. Expected Behavior:**

لا تظهر إلا المنتجات التي يقع سعرها الفعلي، بعد الخصم، داخل المجال المختار، ويظهر المجال بالأرقام.

**9. Actual Behavior:**

تم الاختبار. السعر في العنوان لم يغيّر النتائج.

**10. Suggested Solution:**

مرّر المصفوفة التي يتوقعها الاستعلام:

```ts
const queryFilters = {
  category: category ? category.split(",") : [],
  price: price.length === 2 ? price : undefined,
  // بقية الفلاتر
};
```

واستخدم `discountPrice` عند وجود عرض، لأن الفلترة على `price` الأصلي تُبقي منتجًا مخفضًا خارج نطاق المستخدم. اربط حالة المنزلق بـ `filters.price` واعرض القيم كنص.

**11. What should I learn from this issue?**

فحص الحقول الزائدة في TypeScript يحدث للكائن المكتوب مباشرة عند المعامل، لا للكائن الذي خزنته أولًا في متغير. لذلك `minPrice` مرّ بهدوء واختفى داخل الدالة. هذه ليست حماية وقت التشغيل.

---

### F09. فلتر اللون يرسل كودًا لونيًا بينما المنتجات تخزن أسماء

**1. Category:** Products

**2. Status:** Failed

**3. Priority:** High

**4. Location:** `src/components/shop/filters/ColorsFilter.tsx` و `src/components/shop/filters/data.ts`.

**5. What is the issue?**

الفلتر يخزن `color.value` مثل `#000000`. مستندات المنتجات، حسب نتيجة المتصفح وبيانات `scripts/catalog.mjs`، تخزن أسماء مثل `Black`.

**6. Why is this a problem?**

`array-contains-any` يطابق النص حرفيًا. `#000000` لا تساوي `Black`، فتظهر حالة فارغة رغم وجود منتجات سوداء.

**7. Reproduction Scenario:**

1. فتحت `/shop?color=Black` وظهرت معاطف وفساتين.
2. فتحت `/shop?color=%23000000`، وهي القيمة التي يكتبها زر اللون الأسود.
3. ظهرت الرسالة: `No products in this dress style yet.`

**8. Expected Behavior:**

اختيار الأسود يعيد المنتجات التي لونها `Black`، والرسالة الفارغة تتحدث عن اللون لا عن أسلوب اللبس.

**9. Actual Behavior:**

الاسم يطابق، والكود اللوني لا يطابق. الزر يستخدم الكود. تم الاختبار عبر العنوان الذي ينتجه الفلتر.

**10. Suggested Solution:**

اجعل قيمة الفلتر هي نفس سلسلة Firestore:

```ts
{ id: "black", label: "Black", value: "Black", swatch: "#000000" }
```

استخدم `swatch` للخلفية و `value` للاستعلام. وغيّر مفتاح الترجمة `shop.empty` ليكون محايدًا: "لا توجد منتجات مطابقة".

**11. What should I learn from this issue?**

قيمة العرض وقيمة البيانات ليستا نفس الحقل. اللون على الشاشة تمثيل بصري، بينما Firestore يقارن نصًا. إذا اختلفت الكتابة، حتى بحرف واحد أو حالة حرف، فالمطابقة تفشل.

---

### F10. فلتر المقاس يرسل Medium بينما البيانات تخزن M

**1. Category:** Products

**2. Status:** Failed

**3. Priority:** High

**4. Location:** `src/components/shop/filters/SizesFilter.tsx` و `scripts/catalog.mjs` الكائن `sizes`.

**5. What is the issue?**

أزرار المقاس ترسل `size.label` مثل `Medium` و `Small`. الكتالوج يخزن `XS` و `S` و `M` و `L` و `XL`، وأحيانًا أرقامًا أو `One Size`.

**6. Why is this a problem?**

اختيار Medium من الواجهة ينتج عنوانًا لا يطابق أي مصفوفة مقاسات، فيظهر المتجر فارغًا.

**7. Reproduction Scenario:**

1. `/shop?size=M` أعاد منتجات مثل `Arlo Supima V-Neck Tee`.
2. `/shop?size=Medium` أعاد الحالة الفارغة.

**8. Expected Behavior:**

الزر المكتوب عليه Medium يرسل القيمة المخزنة `M`، أو تُوحَّد البيانات كلها إلى نفس التسمية.

**9. Actual Behavior:**

تم الاختبار. التسمية الظاهرة لا تساوي قيمة قاعدة البيانات.

**10. Suggested Solution:**

```ts
{ id: "m", label: "Medium", value: "M" }
```

واستدعِ `handleSizeClick(size.value)`. في صفحة المنتج، اعرض `label` للمستخدم واحفظ `value` في السلة.

**11. What should I learn from this issue?**

الترجمة والنص الظاهر طبقة عرض. مفتاح قاعدة البيانات يجب أن يبقى ثابتًا حتى لو تغيّرت اللغة من English إلى العربية. لو أرسلت "وسط" غدًا، سينكسر الاستعلام مرة أخرى.

---

### F11. الجمع بين اللون والمقاس يكسر استعلام Firestore

**1. Category:** Firebase / Products

**2. Status:** Failed

**3. Priority:** High

**4. Location:** `src/components/products/hooks/useInfiniteProducts.ts` دالة `getProducts`.

**5. What is the issue?**

الدالة قد تجمع في استعلام واحد:

- `where("category", "in", ...)`
- `where("dressStyle", "in", ...)`
- `where("color", "array-contains-any", ...)`
- `where("size", "array-contains-any", ...)`
- نطاق `price`
- `orderBy("name")` عند البحث

Firestore يسمح بفلتر `array-contains-any` واحد فقط في نفس الاستعلام.

**6. Why is this a problem?**

المستخدم الذي يختار لونًا ومقاسًا لا يرى نتائج ضيقة؛ يرى خطأ تحميل. الكونسول سجّل:

`FirebaseError: A maximum of 1 ARRAY_CONTAINS filter is allowed per disjunction.`

**7. Reproduction Scenario:**

1. افتح `/shop?color=Black&size=Medium`.
2. انتظر انتهاء التحميل.
3. الصفحة تعرض `Products could not be loaded.`

تم تنفيذ هذا المسار، وتكرر الخطأ في كونسول Vite أربع مرات بسبب إعادة المحاولة.

**8. Expected Behavior:**

الفلاتر المتعددة تعمل معًا، أو تُعطّل الواجهة الاختيارات غير المدعومة مع شرح واضح.

**9. Actual Behavior:**

الاستعلام يُرفض. الواجهة تحول أي خطأ إلى رسالة عامة، وهذا جيد، لكن الميزة لا تعمل.

**10. Suggested Solution:**

للكتالوج الحالي، اجلب الصفحة بفلتر واحد مدعوم ثم صفِّ الباقي في الذاكرة، أو غيّر شكل البيانات إلى حقول مثل `colorSize: ["Black_M"]` يمكن مطابقتها بـ `array-contains-any` واحد. لا تبنِ استعلامًا ديناميكيًا يجمع كل أنواع `where` دون الرجوع لحدود Firestore.

**11. What should I learn from this issue?**

Firestore ليس SQL. الفهارس وحدود المعاملات جزء من التصميم. `array-contains-any` قوي لفلتر واحد، ويجبرك على إعادة تشكيل البيانات إذا أردت لونًا ومقاسًا معًا.

---

### F12. البحث بالبادئة فقط، ويتأثر بحالة الأحرف، ويمسح الفلاتر

**1. Category:** Products

**2. Status:** Failed

**3. Priority:** High

**4. Location:** `src/components/layout/SearchBar.tsx` و `useInfiniteProducts.ts` فرع `ProductName`.

**5. What is the issue?**

البحث ينتقل إلى `/shop?q=` بعد 700ms ويستبدل كل معاملات العنوان. الاستعلام يستخدم `orderBy("name")` مع `startAt` و `endAt`، أي مطابقة بداية الاسم فقط وبحساسية لحالة الأحرف. لا يوجد `encodeURIComponent`.

**6. Why is this a problem?**

منتج `Copper Lane Bandana` موجود، لكن البحث عن `bandana` لا يجده لأنه لا يبدأ بهذه الكلمة، والحرف الصغير لا يطابق `Bandana`. الرسالة الناتجة تتحدث عن dress style. كما أن البحث أثناء وجود فلتر تصنيف يحذف التصنيف من العنوان.

**7. Reproduction Scenario:**

1. من صفحة المتجر كتبت `bandana` في صندوق البحث.
2. العنوان أصبح `/shop?q=bandana`.
3. النص الظاهر: `No products in this dress style yet.`
4. البحث عن `Atelier` أعاد المنتجات التي تبدأ بهذا الاسم. هذا الجزء نجح.

**8. Expected Behavior:**

البحث يجد الكلمة داخل الاسم بدون حساسية لحالة الأحرف، ويحافظ على الفلاتر الأخرى، ويرمّز القيمة.

**9. Actual Behavior:**

تم الاختبار للحالتين: البادئة الصحيحة تعمل، والكلمة الداخلية بحروف صغيرة تفشل.

**10. Suggested Solution:**

احفظ حقلًا `nameLower` عند إدخال المنتج، وصفِّ في الواجهة إذا كان الكتالوج صغيرًا، أو استخدم خدمة بحث. عند التنقل:

```ts
const next = new URLSearchParams(window.location.search);
next.set("q", query);
navigate(`/shop?${next.toString()}`);
```

**11. What should I learn from this issue?**

`startAt` و `endAt` ليسا بحثًا نصيًا عامًا. هما نطاق مرتب على بداية الحقل. Firestore يفرز الحروف الكبيرة قبل الصغيرة في الترتيب الأساسي، لذلك `bandana` و `Bandana` نطاقان مختلفان.

---

### F13. روابط On Sale و Brands وأجزاء من التذييل لا تذهب إلى أي صفحة

**1. Category:** UI / Navigation

**2. Status:** Failed

**3. Priority:** Medium

**4. Location:** `src/components/layout/NavLinks.tsx`، `src/components/layout/Footer.tsx`، `src/components/layout/SocialLinks.tsx`، وزر الإغلاق في `Header.tsx`.

**5. What is the issue?**

`On Sale` و `Brands` زرّان بدون `to` وبدون تنقل داخل `onClick`. كثير من روابط التذييل بلا خاصية `to`، وأيقونات التواصل `href="#"`. زر إغلاق شريط الإعلان بلا `onClick`. نموذج النشرة `action="#"` والزر `type="button"` بلا معالج. `ProductDetailsTabs` مكتوب بالكامل وغير مستخدم؛ صفحة المنتج تعرض المراجعات فقط، وفقرة الأسئلة الشائعة لا تظهر.

**6. Why is this a problem?**

العناصر تبدو قابلة للاستخدام. المستخدم يضغط ولا يحدث شيء، أو يقفز إلى أعلى الصفحة بسبب `#`.

**7. Reproduction Scenario:**

1. على عرض 762px فتحت قائمة الموبايل.
2. ضغطت `On Sale`.
3. العنوان بقي `http://127.0.0.1:5173/`.

بقية الروابط مؤكدة من الكود ولم أضغط كل رابط تذييل على حدة.

**8. Expected Behavior:**

`On Sale` يفتح `/shop?onSale=true`، و `Brands` يفتح قائمة علامات، والنشرة إما تعمل أو لا تُعرض، وزر الإغلاق يخفي الشريط.

**9. Actual Behavior:**

`On Sale` لا يغير الصفحة. الاستعلام الجاهز في `useInfiniteProducts` يدعم `isOnSale`، بينما `src/components/products/hooks/Product.ts` يبحث عن حقل اسمه `onSale` وهذا اسم مختلف عن `isOnSale`. لا أحد يمرر `onSale` حاليًا، فالمسار ميت وغير صحيح.

**10. Suggested Solution:**

حوّل الزر إلى رابط:

```tsx
<Link to="/shop?onSale=true">{t("nav.onSale")}</Link>
```

وفي `getProducts` أضف `where("isOnSale", "==", true)` عندما تكون القيمة في العنوان. احذف الأزرار التي بلا وجهة أو صلها بصفحات حقيقية.

**11. What should I learn from this issue?**

الزر بلا فعل أسوأ من إخفاء العنصر، لأنه يعد المستخدم بسلوك. قبل بناء الواجهة، اكتب جدولًا: كل عنصر قابل للضغط، وإلى أين يذهب، وماذا يحدث عند الفشل.

---

### F14. السلة لا تُحمّل عند بدء التطبيق، وسلة الزائر لا تندمج بعد الدخول

**1. Category:** Cart

**2. Status:** Warning

**3. Priority:** High

**4. Location:** `src/App.tsx`، `src/components/layout/CartIcon.tsx`، `src/pages/Cart.tsx`، `src/store/cart/service/cartservice.ts`.

**5. What is the issue?**

`CartIcon` يقرأ `state.cart`، وهذه المصفوفة تبدأ فارغة. لا أحد يحمّلها إلا عند زيارة السلة أو الدفع أو عند إضافة منتج. إضافة منتج تكتب في Firebase بالقراءة ثم التعديل، لكنها تضيف إلى Redux فقط السطر الجديد إذا كانت الحالة السابقة فارغة. بعد تسجيل الدخول لا يوجد كود ينقل `localStorage` إلى `carts/{uid}`.

**6. Why is this a problem?**

بعد تحديث الصفحة على الرئيسية، العداد قد يظهر صفرًا رغم وجود سلة محفوظة، إلى أن تُفتح صفحة السلة. الزائر الذي جمع سلة ثم سجّل الدخول سيرى سلة الحساب فقط، وتختفي سلة الزائر من الواجهة رغم بقائها في `localStorage` إلى أن تُمسح.

لم أنفذ تسجيل دخول ناجح، لذلك الاندماج نفسه Not Tested كسيناريو متصفح. غياب كود الاندماج مؤكد بالقراءة. تحديث عداد السلة بعد الإضافة، وبقائها بعد إعادة تحميل `/cart`، تم اختبارهما للزائر.

**7. Reproduction Scenario:**

1. أضف منتجًا ولاحظ العداد.
2. حدّث الصفحة وأنت على `/` قبل فتح `/cart`.
3. العداد يعتمد على Redux الفارغ.
4. للاندماج: أضف كزائر، سجّل الدخول، وافتح السلة. الكود سيقرأ Firestore فقط.

**8. Expected Behavior:**

عند جاهزية المصادقة تُحمّل السلة مرة واحدة في مكان مركزي. عند التحول من زائر إلى مستخدم تُدمج الأسطر المتشابهة ثم تُحذف نسخة `localStorage`.

**9. Actual Behavior:**

التحميل المركزي غير موجود. اختبار الزائر على `/cart` نجح. اختبار الاندماج لم يُنفذ في المتصفح.

**10. Suggested Solution:**

انقل تأثير تحميل السلة إلى مكوّن داخل `Provider`، وشغّله عندما تتغير `uid`. عند أول دخول:

```ts
const guest = asCartLines(JSON.parse(localStorage.getItem("Cart") ?? "[]"));
const remote = asCartLines(await getCartdata(user));
const merged = mergeByLineKey(remote, guest);
await saveCart(user.uid, merged);
localStorage.removeItem("Cart");
dispatch(setCart(merged));
```

**11. What should I learn from this issue?**

Redux ذاكرة مؤقتة للجلسة. تحديث الصفحة يمسحها. `localStorage` وFirestore مصدران دائمان، ويحتاجان نقطة مزامنة واحدة حتى لا تختلف الأيقونة عن الصفحة.

---

### F15. دالة التأخير في السلة تسقط الكتابات وقد لا تُكمل الوعود

**1. Category:** Cart / Performance

**2. Status:** Warning

**3. Priority:** High

**4. Location:** `src/store/cart/hooks/debaunce.ts`، والاستخدام في `cartservice.ts`. نفس النمط في مفضلة `src/store/favorites/hooks/debaunce.ts`.

**5. What is the issue?**

`debaunce` تلغي المؤقت السابق ثم ترجع Promise جديدًا. الوعد القديم لا يُرفض ولا يُحل إذا جاء طلب ثان خلال 100ms. الكتابة تحتفظ بآخر منتج فقط، لا بمجموعة تعديلات.

**6. Why is this a problem?**

في صفحة السلة، أزرار سطر واحد تُعطّل أثناء الطلب، لكن سطرًا آخر يمكن تغييره خلال 100ms. عندها قد يعلق `await` الأول، ولا تُكتب كمية السطر الأول، لأن `getUserCart` تستقبل منتجًا واحدًا وتعيد بناء المصفوفة من قراءة قديمة.

**7. Reproduction Scenario:**

1. ضع منتجين في السلة.
2. اضغط زيادة على الأول ثم فورًا زيادة على الثاني.
3. راقب أن الكتابة الأخيرة فقط هي المضمونة.

لم أنفذ هذا التتابع في المتصفح لأن إعادة الإنتاج تعتمد على توقيت أقل من 100ms. الحكم هنا من قراءة الكود.

**8. Expected Behavior:**

كل عملية تنتهي بوعد محسوم، والكتابة الأخيرة ترسل الحالة الكاملة للسلة لا منتجًا واحدًا.

**9. Actual Behavior:**

الكود يسقط النداء السابق. لم يُشاهد التعليق فعليًا في هذا الاختبار.

**10. Suggested Solution:**

احتفظ بالحالة التالية كاملة، وأرجِع نفس الوعد المعلق لكل المنادين ثم حلّه مرة واحدة:

```ts
let pending: Promise<void> | null = null;
let latest: CartItem[] = [];
function saveSoon(items: CartItem[]) {
  latest = items;
  pending ??= new Promise((resolve, reject) => {
    setTimeout(() => {
      const job = pending;
      pending = null;
      writeCart(latest).then(() => resolve()).catch(reject);
    }, 300);
  });
  return pending;
}
```

واستخدم `runTransaction` داخل الكتابة.

**11. What should I learn from this issue?**

`debounce` يؤخر التنفيذ، لكنه لا يلغي مسؤولية الوعد السابق. `clearTimeout` بدون `reject` يترك `await` معلقًا، فيبقى الزر في حالة تحميل أو تُفقد `finally` التي تحرره.

---

### F16. التقييمات بلا منع تكرار وبلا تحديث للعرض

**1. Category:** Reviews

**2. Status:** Warning

**3. Priority:** Medium

**4. Location:** `src/features/review/service/addReview.ts`، `ReviewModal.tsx`، `OrderItems.tsx`، `useProductReviews.ts`.

**5. What is the issue?**

زر التقييم يظهر فقط إذا كانت حالة الطلب `completed`. هذا قيد واجهة جيد، لكنه ليس قاعدة أمان. `addDoc` ينشئ مستندًا جديدًا كل مرة بلا فحص `uid + productId`. بعد النجاح لا تُبطل استعلام `["reviews", productId]`، لذلك المنتج المفتوح لا يُظهر التقييم الجديد حتى تنتهي صلاحية الكاش أو تُحدَّث الصفحة. النص يُفحص بعد `trim` لكن القيمة الأصلية، ومعها المسافات، هي التي تُحفظ. التقييم لا يحدّث حقل `rating` على المنتج.

**6. Why is this a problem?**

مستخدم يعرف كيف يستدعي Firestore يمكنه إضافة تقييمات بلا طلب مكتمل إذا سمحت القواعد. وحتى المستخدم الصادق يرى تقييمه "لم يُحفظ" لأنه لا يظهر فورًا. متوسط النجوم على البطاقة يبقى الرقم القديم القادم من مستند المنتج.

**7. Reproduction Scenario:**

لم أرسل تقييمًا حتى لا أكتب في مجموعة `reviews`. الخطوات من الكود:

1. افتح طلبًا حالته `completed`.
2. أرسل تقييمًا.
3. ابقَ في صفحة المنتج السابقة.
4. أرسل نفس التقييم مرة ثانية.

**8. Expected Behavior:**

تقييم واحد لكل مستخدم ولكل منتج، بعد طلب مؤكد، ثم تحديث القائمة والمتوسط.

**9. Actual Behavior:**

لم يُختبر الإرسال. الكود لا يمنع التكرار ولا يحدّث الكاش. صفحة منتج بلا تقييمات أظهرت الحالة الفارغة بنجاح.

**10. Suggested Solution:**

استخدم معرفًا ثابتًا:

```ts
const id = `${uid}_${productId}`;
await setDoc(doc(db, "reviews", id), { ...data, createdAt: serverTimestamp() });
```

ثم:

```ts
queryClient.invalidateQueries({ queryKey: ["reviews", productId] });
```

واحفظ `review.trim()`. امنع الكتابة من العميل إذا أمكن، أو قيّدها بالقواعد.

**11. What should I learn from this issue?**

إخفاء الزر ليس صلاحية. TanStack Query يعرض آخر نتيجة ناجحة إلى أن تخبره أن المفتاح لم يعد صالحًا. `addDoc` يولد معرفًا عشوائيًا، لذلك لا يستطيع منع التكرار وحده.

---

### F17. نموذج Stripe يغلق على قيم قديمة ويُحمّل في كل الصفحات

**1. Category:** Checkout

**2. Status:** Warning

**3. Priority:** Medium

**4. Location:** `src/components/checkout/Stripe.tsx` و `src/route.tsx`.

**5. What is the issue?**

`fetchClientSecret` يعتمد في `useCallback` على `cartLines` فقط، بينما يستخدم `shippingAddress` و `userId` من الإغلاق. ESLint سجّل هذا التحذير. `loadStripe` يعمل عند استيراد الملف، والاستيراد ثابت من الموجّه، لذلك ظهر تحذير Stripe.js وأنا أتصفح المتجر وليس الدفع.

**6. Why is this a problem?**

إذا تغيّر العنوان أو المستخدم بدون تغيّر مصفوفة السلة، قد يُرسل Embedded Checkout العنوان القديم. تحميل Stripe في كل صفحة يزيد الوزن ويظهر تحذيرات في صفحات لا تدفع.

**7. Reproduction Scenario:**

1. افتح أي صفحة وراقب الكونسول.
2. التحذير المسجّل: يمكن اختبار Stripe.js على HTTP، لكن النسخة الحية تحتاج HTTPS.
3. راجع مصفوفة الاعتماد في `useCallback`.

لم أفتح نموذج البطاقة لأن الخادم الذي يعيد `clientSecret` متوقف.

**8. Expected Behavior:**

مكتبة Stripe تُحمّل داخل صفحة الدفع فقط، ودالة السر تستخدم أحدث عنوان ومستخدِم وسلة.

**9. Actual Behavior:**

التحذير ظهر فعليًا في كونسول Vite أثناء تصفح الصفحات العامة. مسار البطاقة نفسه Blocked.

**10. Suggested Solution:**

أضف الاعتماديات الناقصة، واستورد صفحة الدفع بـ `React.lazy` حتى لا تُحمّل المكتبة مع الرئيسية. أعد إنشاء `fetchClientSecret` عندما يتغير العنوان.

**11. What should I learn from this issue?**

`useCallback` لا يلتقط المتغيرات الجديدة إلا إذا ذكرتها في الاعتماديات. الاستيراد الثابت في الموجّه يعني أن الملف يُنفذ مع التطبيق كله، بما فيه نداءات أعلى الملف مثل `loadStripe(...)`.

---

### F18. سطر الخصم دائمًا صفر رغم أن الخصم داخل سعر الوحدة

**1. Category:** Cart / Checkout

**2. Status:** Warning

**3. Priority:** Low

**4. Location:** `src/pages/Cart.tsx` و `src/pages/Checkout.tsx`: `const discount = 0`.

**5. What is the issue?**

سعر الوحدة يستخدم `discountPrice` عندما يكون المنتج في عرض. ثم يعرض الملخص سطر `Discount` بقيمة صفر دائمًا. في الاختبار ظهر `-$0` بجانب إجمالي صحيح `1715`.

**6. Why is this a problem?**

السطر يوحي بوجود قسيمة أو خصم إضافي لا وجود له. المستخدم قد يظن أن خصم المنتج لم يُطبق، أو أن هناك خصمًا قيمته صفر. الحساب نفسه لم يضاعف الخصم، وهذه نقطة سليمة.

**7. Reproduction Scenario:**

1. أضفت الفستان بكمية 2.
2. صفحة السلة أظهرت Subtotal `$1700` و Discount `-$0` و Delivery `$15` و Total `$1715`.

**8. Expected Behavior:**

إما إخفاء السطر عندما لا توجد قسيمة، أو عرض مجموع الفرق بين `price` و `discountPrice` كخصم منتجات.

**9. Actual Behavior:**

السطر ظاهر وقيمته صفر. تم رؤيته في المتصفح.

**10. Suggested Solution:**

احسب الخصم من فرق السعر الأصلي:

```ts
const discount = items.reduce((sum, item) => {
  if (!item.onSale) return sum;
  return sum + (item.originalPrice - item.unitPrice) * item.quantity;
}, 0);
```

وإذا كانت النتيجة صفرًا، لا تعرض السطر.

**11. What should I learn from this issue?**

الخصم يمكن أن يعيش في سعر الوحدة أو في سطر مستقل، لكن عرضه في المكانين بدون حساب يربك المستخدم. واجهة الملخص يجب أن تشرح من أين جاء كل رقم.

---

### F19. شريط اللغة يحاول تحميل `en-US` ويفشل، ووضع التصحيح مفتوح

**1. Category:** i18n

**2. Status:** Warning

**3. Priority:** Medium

**4. Location:** `src/i18n.ts`.

**5. What is the issue?**

`LanguageDetector` يأخذ لغة المتصفح الكاملة مثل `en-US`. الملفات الموجودة هي `en` و `ar` فقط. الكونسول كرر:

`loading namespace translation for language en-US failed failed parsing /locales/en-US/translation.json`

الطلب يعيد صفحة HTML بدل JSON، لذلك يفشل التحليل. `fallbackLng: "en"` ينقذ الواجهة لاحقًا. كذلك `debug: true` يطبع تفاصيل i18next في الإنتاج.

**6. Why is this a problem?**

كل تحميل صفحة يعمل طلبًا فاشلًا ويعلق `useSuspense` لحظات، والكونسول يمتلئ. في شبكة بطيئة قد يومض محتوى فارغ لأن `Suspense` في `main.tsx` يستخدم `fallback={null}`.

**7. Reproduction Scenario:**

1. افتح الموقع بلغة متصفح `en-US`.
2. راقب كونسول Vite عند كل انتقال.
3. التحذير تكرر في هذه الجلسة مع كل تنقل تقريبًا.

**8. Expected Behavior:**

`en-US` يستخدم ملف `en` مباشرة، بلا طلب إلى مسار غير موجود، وبلا سجل تصحيح في الإنتاج.

**9. Actual Behavior:**

الواجهة ظهرت بالإنجليزية بعد الرجوع للبديل، لكن الخطأ تكرر. العربية عملت عندما ضغطت AR.

**10. Suggested Solution:**

```ts
.init({
  fallbackLng: "en",
  supportedLngs: ["en", "ar"],
  load: "languageOnly",
  debug: import.meta.env.DEV,
});
```

**11. What should I learn from this issue?**

`en-US` و `en` ليسا نفس مفتاح الملف إلا إذا طلبت `languageOnly`. كاشف اللغة يصدق المتصفح. و `debug: true` أداة تطوير، لا إعداد إنتاج.

---

### F20. ESLint يفشل، وبعض التحذيرات تشير إلى أخطاء حقيقية

**1. Category:** Code quality

**2. Status:** Failed

**3. Priority:** Medium

**4. Location:** ناتج `npx eslint .`، خصوصًا `FilterSidebar.tsx` و `firebase.ts` و `main.tsx` و `ReturnPage.tsx` و `debaunce.ts` و `Stripe.tsx`.

**5. What is the issue?**

الفحص أعاد 10 أخطاء و 2 تحذيرات. معظم الأخطاء متغيرات غير مستخدمة تطابق أخطاء `tsc`. التحذير المهم هو اعتماديات `useCallback` الناقصة في Stripe. تحذير React Compiler في `useAccountForm` بسبب `watch()` من React Hook Form. و `react-hooks/set-state-in-effect` يشير إلى `setCartReady(false)` داخل التأثير.

**6. Why is this a problem?**

بعض نتائج الإضافة الجديدة صارمة أكثر من اللازم: ضبط حالة التحميل داخل تأثير قبل طلب غير متزامن نمط شائع. لكن فشل الأمر يمنع استخدام lint كبوابة، فيضيع التحذير الحقيقي وسط الأخطاء الشكلية.

**7. Reproduction Scenario:**

شغّل `npx eslint .` من جذر المشروع. تم تنفيذ ذلك.

**8. Expected Behavior:**

`npm run lint` يخرج بدون أخطاء، والتحذيرات المتبقية مفهومة ومقصودة.

**9. Actual Behavior:**

الأمر خرج بالكود 1.

**10. Suggested Solution:**

احذف الاستيرادات الميتة أولًا. ثم عالج اعتماديات Stripe. أما `setState` داخل التأثير قبل `fetch`، فيمكن إبقاؤه إذا كان مقصودًا، أو ضبط قاعدة ESLint لهذا النمط بعد فهمه، لا تعطيل القاعدة بالكامل.

**11. What should I learn from this issue?**

لا تساوِ بين كل تحذيرات lint. تحذير الاعتماديات الناقصة قد يرسل طلب دفع بعنوان قديم. تحذير "لا تضع setState في التأثير" أحيانًا stylistic. اقرأ سبب القاعدة قبل أن تطيعها أو تعطلها.

---

### F21. أدوات التطوير ومكتبة الخادم داخل تطبيق الواجهة

**1. Category:** Performance / Security

**2. Status:** Warning

**3. Priority:** Medium

**4. Location:** `src/main.tsx` استيراد `ReactQueryDevtools`، و `package.json` اعتماد `firebase-admin`.

**5. What is the issue?**

`ReactQueryDevtools` مستورد بدون شرط `import.meta.env.DEV`. الزر `Open Tanstack query devtools` ظهر في المتصفح أثناء الاختبار. `firebase-admin` مكتبة خادم بصلاحيات إدارية، وغير مستخدمة في `src`، لكنها مثبتة مع تطبيق الواجهة. `getAnalytics(app)` يُستدعى دائمًا ونتيجته غير مستخدمة، وهذا أحد أسباب فشل البناء.

**6. Why is this a problem?**

أدوات الكاش في الإنتاج تكشف مفاتيح الاستعلام وبيانات المنتجات للمستخدم وتزيد حجم الحزمة. وجود `firebase-admin` في مشروع الواجهة يغري باستيرادها لاحقًا داخل كود يصل إلى المتصفح، وهذا مكان ممنوع لأسرار الخدمة.

**7. Reproduction Scenario:**

1. افتح أي صفحة.
2. ستجد زر أدوات TanStack في أسفل الشاشة.
3. ابحث عن `firebase-admin` في `package.json` وعن أي استيراد له في `src`. الاستيراد غير موجود.

**8. Expected Behavior:**

أدوات التطوير تظهر في `vite dev` فقط. أسرار الإدارة تبقى في سكربت خادم منفصل.

**9. Actual Behavior:**

الزر ظاهر في جلسة الاختبار. لم أفحص حجم الحزمة النهائية لأن البناء فشل قبل `vite build`.

**10. Suggested Solution:**

```tsx
{import.meta.env.DEV ? <ReactQueryDevtools initialIsOpen={false} /> : null}
```

وانقل `firebase-admin` إلى أداة بذر تعمل خارج الواجهة، أو احذفها إذا بقيت البذرة على SDK العميل.

**11. What should I learn from this issue?**

الاستيراد العادي يدخل الكود في الحزمة حتى لو كان "أداة تطوير". الشرط `import.meta.env.DEV` يتيح لـ Vite حذف الفرع من بناء الإنتاج. مكتبة admin تعني صلاحية تجاوز القواعد، ومكانها الخادم فقط.

---

### F22. صفحة العودة من الدفع تمسح السلة قبل التأكد في أحد الفروع

**1. Category:** Checkout

**2. Status:** Warning

**3. Priority:** High

**4. Location:** `src/pages/ReturnPage.tsx` الدالة `fetchStatus`.

**5. What is the issue?**

إذا غاب `session_id` ووُجد `order_id`، تعتبر الدالة الدفع ناجحًا وتمسح السلة. إذا وُجد `session_id` فهي تطلب `/order-status/:sessionId`، وهذا مسار محجوب حاليًا. يوجد أيضًا `console.log(session_id)` يعمل عند كل زيارة.

**6. Why is this a problem?**

فرع `order_id` يكرر ثغرة صفحة النجاح. بالإضافة إلى ذلك، `uid` داخل اعتماديات `useCallback`، فعندما تنتهي تهيئة المصادقة قد يُعاد الطلب ويمسح السلة مرتين.

**7. Reproduction Scenario:**

لم أفتح `/return?order_id=` بعد أن مسحت صفحة النجاح السلة أصلًا. السلوك مؤكد من الكود، والتنفيذ الحي لهذا الفرع Not Tested بشكل مستقل.

**8. Expected Behavior:**

الحالة `success` تأتي فقط من استجابة الخادم `paymentStatus === "paid"` أو من تأكيد COD على الخادم.

**9. Actual Behavior:**

الكود يعامل أي `order_id` كنجاح. اختبار الخادم نفسه Blocked.

**10. Suggested Solution:**

احذف الفرع الذي يضع `paid = Boolean(orderId)`. اعرض حالة خطأ إذا غاب `session_id` ولم يؤكد الخادم الطلب. احذف `console.log`.

**11. What should I learn from this issue?**

صفحة الرجوع من بوابة الدفع مكان يزوره المستخدم حتى عند الإلغاء. لا تربط الأثر الجانبي، مثل حذف السلة، بوجود معامل في العنوان.

---

### F23. حماية المسارات تعمل، لكن الانتظار شاشة فارغة

**1. Category:** Authentication

**2. Status:** Warning

**3. Priority:** Low

**4. Location:** `src/ProtectedRoute.tsx` و `src/features/auth/hooks/useAuthListener.ts`.

**5. What is the issue?**

`onAuthStateChanged` هو الطريقة الصحيحة لمعرفة الجلسة بعد التحديث، وهذا جيد. قبل أن تصبح `authInitialized` صحيحة، `ProtectedRoute` يرجع `null`. أثناء الاختبار، لقطات `/checkout` و `/orders` كانت شبه فارغة ثم استقرت على صفحة الدخول.

**6. Why is this a problem?**

المستخدم يرى وميضًا أبيض وقد يظن أن الموقع انكسر. الرجوع `null` أيضًا لا يعلن لقارئ الشاشة أن التحقق جارٍ.

**7. Reproduction Scenario:**

1. بدون جلسة، افتح `/checkout`.
2. راقب لحظة فراغ.
3. تصل إلى `/login` بعنوان `Welcome back`.

تم اختبار `/checkout` و `/orders`. `/account` يستخدم نفس المكوّن ولم أفتحه في جولة منفصلة.

**8. Expected Behavior:**

هيكل بسيط أو عبارة "جاري التحقق" أثناء انتظار Firebase، ثم تحويل غير المسجل إلى الدخول.

**9. Actual Behavior:**

التحويل نجح بعد الفراغ. لم أختبر بقاء الجلسة بعد التحديث لأنني لم أنشئ جلسة ناجحة.

**10. Suggested Solution:**

```tsx
if (!authInitialized) return <p>{t("auth.checking")}</p>;
```

ولا تعتبر هذا بديلًا عن حماية الخادم.

**11. What should I learn from this issue?**

Firebase يسترجع الجلسة بشكل غير متزامن. لو حوّلت فورًا، فستنقل مستخدمًا مسجّلًا إلى الدخول قبل أن يصل حدث `onAuthStateChanged`. الانتظار صحيح، والواجهة أثناء الانتظار يجب ألا تكون فراغًا.

---

### F24. تسجيل الخروج لا ينظف الحالة، ورسالة الخروج ثابتة بالإنجليزية

**1. Category:** Authentication

**2. Status:** Warning

**3. Priority:** Medium

**4. Location:** `src/components/layout/UserDropdown.tsx` فرع `logout`.

**5. What is the issue?**

`signOut(auth)` لا يفرغ `state.cart` ولا `state.favorites` ولا `state.orders`. الرسالة `toast.info("logout")` نص إنجليزي ثابت، وليست مفتاح ترجمة. لم أنفذ خروجًا حيًا لأنني لم أدخل بحساب.

**6. Why is this a problem?**

بعد الخروج، وقبل أن تعيد صفحة السلة التحميل، تبقى عدادات المستخدم السابق. إذا أضاف المستخدم التالي منتجًا قبل إعادة التحميل، قد تُدمج سلة الشخص السابق داخل Redux بينما تُكتب سلة الحساب الجديد في Firestore.

**7. Reproduction Scenario:**

1. سجّل الدخول بحساب فيه سلة.
2. سجّل الخروج على الصفحة الرئيسية بدون فتح `/cart`.
3. راقب العداد.

هذا السيناريو Not Tested في المتصفح. تسلسل الكود واضح.

**8. Expected Behavior:**

الخروج يمسح الحالة الخاصة بالمستخدم ويعرض رسالة مترجمة، ثم تحمّل النسخة التالية من `localStorage` أو من الحساب الجديد.

**9. Actual Behavior:**

`setuser(null)` يحدث عبر المستمع، لكن المخفضات الأخرى لا تُصفّر. لم يُشاهد ذلك مع جلسة حقيقية.

**10. Suggested Solution:**

بعد نجاح `signOut`، أرسل `setCart([])` و `setFavorites([])` وامسح الطلبات من الذاكرة. واستخدم `t("nav.loggedOut")`.

**11. What should I learn from this issue?**

تسجيل الخروج من Firebase لا يعرف شيئًا عن Redux. كل مخزن وضعته بنفسك يحتاج تنظيفًا صريحًا، وإلا بقيت بيانات المستخدم السابق في الذاكرة حتى التحديث.

---

### F25. صفحة الوصولات الجديدة بلا حالة خطأ أو فراغ

**1. Category:** Products

**2. Status:** Warning

**3. Priority:** Low

**4. Location:** `src/pages/NewArrials.tsx`.

**5. What is the issue?**

الصفحة تستخدم `useInfiniteProducts({ sort: "newest", limit: 10 })`. أثناء `isPending` تعرض هياكل التحميل. إذا فشل الطلب، الشرط `data && (...)` لا يعرض شيئًا: لا رسالة خطأ ولا حالة فارغة. الصفحة الرئيسية تستخدم خطافًا آخر وتعرض الخطأ، وقد نجح قسمها في الاختبار.

**6. Why is this a problem?**

فشل الفهرس أو الشبكة على `/newArrials` يبدو كصفحة بيضاء تحت الهيدر، بينما المتجر نفسه يعرض رسالة حمراء.

**7. Reproduction Scenario:**

لم أفتح `/newArrials` في المتصفح. قسم الرئيسية نجح. الحكم على صفحة "عرض الكل" من الكود: Not Tested كصفحة، وWarning بسبب الفرع المفقود.

**8. Expected Behavior:**

نفس حالات المتجر: تحميل، خطأ مع إعادة محاولة، فراغ، ثم الشبكة.

**9. Actual Behavior:**

الكود لا يحتوي فرع `error`.

**10. Suggested Solution:**

مرّر `isError` من `useInfiniteQuery` واعرض `t("shop.error")`، وعند نجاح الطلب مع مصفوفة فارغة اعرض `t("shop.empty")`.

**11. What should I learn from this issue?**

كل استعلام غير متزامن له ثلاث نهايات على الأقل: انتظار، نجاح، فشل. رسم النجاح فقط يترك الفشل بلا واجهة.

---

## 4. ما لم يُختبر أو كان محجوبًا

| السيناريو | السبب |
| --- | --- |
| إنشاء حساب ناجح وتحديث الاسم والبريد وكلمة المرور | لم أُنشئ مستخدمًا دائمًا في مشروع Firebase |
| بقاء الجلسة بعد التحديث والخروج الحي | يحتاج جلسة ناجحة |
| دمج سلة الزائر بعد الدخول | الكود لا يدمجهما، والتنفيذ الحي لم يتم |
| COD و Stripe ونجاح البطاقة وفشلها وإلغاؤها | المنفذ 5000 مغلق ولا webhook في المستودع |
| منع طلب مكرر من الخادم | الخادم غير موجود |
| مسح السلة بعد طلب حقيقي | لم يُنشأ طلب. المسح عبر رابط مزيف تم واختُبر كخطأ |
| إرسال تقييم وتكرار التقييم | كان سيكتب في Firestore |
| قواعد الأمان بتجربة قراءة أو كتابة غير مصرح بها | لم أكتب في قاعدة البيانات حتى لا أغيّر البيانات |
| فقدان الشبكة أثناء الطلب | لم أقطع الشبكة عمدًا |
| النقر المزدوج السريع على سطرين في السلة | يعتمد على نافذة 100ms، وراجعته من الكود |
| صفحة `/account` بشكل منفصل | نفس `ProtectedRoute` الذي اختُبر في مسارين آخرين |
| بناء ملفات الإنتاج النهائية وحجم الحزمة | توقف البناء قبل Vite |

---

## 5. المشكلات الحرجة والعالية أولًا

### Critical

1. `npm run build` يفشل، فلا يوجد مسار نشر سليم.
2. الدفع والطلبات مربوطة بـ `localhost:5000` والخادم متوقف، ولا webhook في هذا المشروع.
3. صفحة النجاح تمسح السلة وتعرض نجاحًا لأي `order_id` في العنوان. هذا تم في المتصفح.

### High

1. الواجهة ترسل `userId` بلا Firebase ID token.
2. قواعد Firestore غير موجودة في المستودع وغير مختبرة.
3. إضافة المنتج نفسه تستبدل الكمية.
4. فلتر السعر لا يدخل الاستعلام.
5. فلتر اللون يرسل HEX والبيانات أسماء.
6. فلتر المقاس يرسل `Medium` والبيانات `M`.
7. اللون مع المقاس يكسر Firestore.
8. البحث لا يجد الكلمة داخل الاسم ولا يتجاهل حالة الأحرف.
9. تأخير حفظ السلة يمكن أن يسقط كتابة أو يعلق وعدًا.
10. سلة الزائر لا تندمج عند الدخول، والعداد لا يُحمّل مركزيًا.
11. صفحة `/return` تمسح السلة لوجود `order_id` فقط.

---

## 6. ترتيب الإصلاح المقترح

1. أصلح أخطاء `tsc` حتى ينجح `npm run build`.
2. أوقف مسح السلة في صفحتي النجاح والعودة إلى أن يؤكد الخادم الطلب.
3. أخرج عناوين API من الكود، وأرفق ID token، وتوقف عن ثقة الخادم بـ `userId` القادم من المتصفح.
4. أضف `firestore.rules` إلى Git وضيّق الكتابة.
5. وحّد قيم اللون والمقاس مع Firestore، وصل حقل السعر الحقيقي بالاستعلام، وامنع جمع فلترين `array-contains-any`.
6. اجعل إضافة السلة تجمع الكمية، وحمّل السلة مرة واحدة بعد جاهزية المصادقة، وادمج سلة الزائر.
7. أصلح البحث ليكون على حقل مطبّع، وأبقِ معاملات العنوان الأخرى.
8. صل أزرار `On Sale` و `Brands` أو أزلها، وأصلح حالات الخطأ في `/newArrials`.
9. امنع تكرار التقييم بمعرف ثابت، ثم حدّث كاش React Query.
10. أضف اختبارات للدوال الخالصة قبل أي إعادة تصميم كبيرة.

---

## 7. التقييم العام

الواجهة قطعت شوطًا واضحًا: الكتالوج يُقرأ من Firestore، والصور التي فحصتها تحمّلت، والخصم على بطاقة المنتج يظهر، والترجمة العربية تقلب الاتجاه، ونماذج الدخول والتسجيل تمنع الإرسال الفارغ، وصفحات السلة والمفضلة والخطأ فيها حالات تحميل وفراغ. حماية المسارات على الواجهة تعمل بعد انتظار Firebase.

المشروع ليس جاهزًا للإنتاج. البناء مكسور، والدفع غير قابل للتشغيل من هذا المستودع، ويمكن مسح السلة برابط، والفلاتر الأساسية لا تطابق البيانات، والبحث أضيق مما يوحي به الصندوق. أمان Firestore والطلبات لا يمكن اعتباره سليمًا ما دام التحقق يعيش في الواجهة أو في خادم غير مرفق.

أقرب وصف صادق: نموذج متقدم جيد للتعلم والعرض المحلي، ويحتاج جولة إصلاح مركزة على البناء والفلاتر والسلة وثقة الخادم قبل أي مستخدم حقيقي.

---

## 8. ملاحظة عن حدود هذه المراجعة

كل بند حالته `Failed` وله خطوات إعادة إنتاج في المتصفح تم تنفيذه، إلا إذا قال البند صراحة إن الحكم من الكود. البنود `Warning` المبنية على الكود مذكور فيها ما لم يُنفذ. لم أضع مفاتيح Firebase ولا أسرار Stripe في هذا التقرير. لم أعدّل ملفات `src`.
