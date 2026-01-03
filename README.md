# VPS مصر - خوادم VPS مُدارة بالكامل

موقع حديث وتفاعلي لشركة بيع خوادم VPS مُدارة بالكامل في مصر.

## 🌟 المميزات

- **تصميم عصري مستقبلي** (Futuristic Design) مع تأثيرات النيون (Neon)
- **محاكاة تفاعلية للسيرفر** توضح كيفية عمل السيرفر
- **حاسبة أسعار تفاعلية** بالجنيه المصري
- **تصميم متجاوب** (Responsive) يعمل على جميع الأجهزة
- **دعم كامل للغة العربية** مع اتجاه RTL
- **تأثيرات حركية سلسة** (Smooth Animations)
- **Glassmorphism** (تأثير الزجاج)
- **Dark Mode** افتراضي

## 📁 هيكل المشروع

```
vps-egypt/
│
├── index.html              # الصفحة الرئيسية
│
├── css/
│   ├── base.css            # Reset + Variables + Fonts
│   ├── layout.css          # Grid / Containers / Pages
│   ├── components.css      # Buttons / Cards / Modals
│   ├── simulator.css       # Server simulator styles
│   └── animations.css     # Animation keyframes
│
├── js/
│   ├── app.js             # Entry point (init)
│   │
│   ├── core/
│   │   ├── state.js       # Global state management
│   │   ├── toast.js       # Toast notifications
│   │   └── utils.js      # Utility functions
│   │
│   ├── pages/
│   │   └── home.js       # Home page logic
│   │
│   └── services/
│       └── pricing.js     # Pricing calculations
│
├── assets/
│   ├── fonts/            # Fonts (optional)
│   ├── images/           # Images (optional)
│   └── icons/            # Icons (optional)
│
└── README.md             # This file
```

## 🚀 كيفية الاستخدام

### الطريقة 1: فتح الملف مباشرة
1. قم بفك ضغط الملف
2. افتح `index.html` في متصفحك
3. استمتع بالتصفح!

### الطريقة 2: استخدام خادم محلي (موصى به)
```bash
# استخدام Python
python -m http.server 8000

# أو استخدام Node.js
npx http-server

# أو استخدام PHP
php -S localhost:8000
```
ثم افتح http://localhost:8000 في متصفحك

## 🎨 التصميم

### نظام الألوان
- **الخلفية**: #1a1a2e (داكن)
- **الأزرق النيون (Primary)**: #00d4ff
- **البنفسجي النيون (Secondary)**: #a855f7
- **النص**: #f0f0f0

### المكونات
- Glassmorphism effects
- Neon glow effects
- Smooth transitions
- Interactive animations

## 🛠️ التكنولوجيا المستخدمة

- **HTML5** - هيكل الصفحات
- **CSS3** - التنسيق مع Custom Properties (CSS Variables)
- **JavaScript (ES6+)** - التفاعلية والمنطق
- **No external dependencies** - كل شيء مدمج

## 📱 التوافقية

- ✅ Chrome (آخر إصدارين)
- ✅ Firefox (آخر إصدارين)
- ✅ Safari (آخر إصدارين)
- ✅ Edge (آخر إصدارين)
- ✅ Mobile browsers

## 🌐 الأقسام

### 1. قسم البطل (Hero Section)
- عنوان جذاب مع تأثير تدرج
- أزرار CTA تفاعلية
- شارات الثقة

### 2. محاكاة السيرفر (Server Simulator)
- عرض تفاعلي لعمل السيرفر
- حزم بيانات متحركة
- شرح كل مكون عند التحويم أو النقر

### 3. حاسبة الأسعار (Pricing Calculator)
- شريط تمرير للمعالج (CPU)
- شريط تمرير للذاكرة (RAM)
- شريط تمرير للتخزين (Storage)
- اختيار فترة الفوترة
- حساب فوري للسعر

### 4. قسم المميزات (Features)
- بطاقات تفاعلية
- إحصائيات مع عداد متحرك

### 5. قسم CTA (Call to Action)
- زر واتساب
- معلومات التواصل

## 🔧 التخصيص

### تغيير الألوان
عدل المتغيرات في `css/base.css`:

```css
:root {
  --primary: #00d4ff;      /* اللون الأساسي */
  --secondary: #a855f7;    /* اللون الثانوي */
  --background: #1a1a2e;   /* لون الخلفية */
  /* ... */
}
```

### تعديل الأسعار
عدل الأسعار في `js/core/state.js`:

```javascript
pricing: {
  cpu: 150,    // EGP per vCPU per month
  ram: 100,    // EGP per GB RAM per month
  storage: 10   // EGP per GB storage per month
}
```

### إضافة أقسام جديدة
1. أضف HTML في `index.html`
2. أضف التنسيقات في ملف CSS مناسب
3. أضف المنطق في JS إذا لزم الأمر

## 📝 ملاحظات

- الموقع يعمل بدون خادم ولكن يُفضل استخدام خادم محلي
- أيقونات SVG مدمجة لعدم الحاجة لتنزيل ملفات خارجية
- الخطوط من نظام التشغيل (System Fonts)
- جميع الصور والرسوميات يتم إنشاؤها باستخدام CSS

## 🤝 المساهمة

المشروع مفتوح المصدر. يمكنك:
- الإبلاغ عن مشاكل
- اقتراح ميزات جديدة
- تحسين الكود
- ترجمة الموقع لغات أخرى

## 📄 الترخيص

هذا المشروع متاح للاستخدام الحر. يمكنك تعديله وتوزيعه حسب رغبتك.

## 📧 التواصل

- البريد الإلكتروني: info@vps-egypt.com
- واتساب: +20 123 456 7890

---

تم التطوير بـ ❤️ في مصر
