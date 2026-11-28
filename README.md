# Telegram Clone — نسخة واجهة تجريبية (UI Demo)

تطبيق React Native (باستخدام Expo) يقلّد شكل تلجرام فقط — بدون أي اتصال
حقيقي بالإنترنت أو بسيرفرات تلجرام. كل البيانات (جهات اتصال، رسائل،
مجموعات، قنوات) وهمية ومحفوظة محلياً داخل التطبيق.

## المرجع التصميمي
المرجع التصميمي المعتمد هو **تطبيق Telegram for iOS** (شكل الهيدر،
الألوان، فقاعات الرسائل، وترتيب القوائم والإعدادات). وتم تشغيل
واختبار هذا التطبيق فعلياً عبر Expo Go على جهاز iPhone.

## رمز التحقق التجريبي
عند تسجيل الدخول، أدخل أي رقم هاتف، وبعدها استخدم الكود التالي:

```
12345
```

## الحالة الحالية للمشروع
تم بناء الـ20 شاشة كاملة:

**التسجيل:** 1. Welcome — 2. Phone Number — 3. Verification Code

**الأساسيات:** 4. Chat List — 5. Global Search — 6. Contacts — 7. New Message

**المحادثة الخاصة:** 8. Private Chat — 9. Contact Profile — 10. Shared Media — 11. Media Viewer

**المجموعات:** 12. Group Chat — 13. Group Info — 14. Select Members — 15. Group Details

**القنوات:** 16. Channel Feed — 17. Channel Info — 18. New Channel

**الإعدادات:** 19. Settings — 20. Chat Appearance

كل الشاشات مربوطة ببعض عن طريق `AppNavigator.js`، وكل البيانات (جهات
اتصال، محادثات، مجموعات، قنوات) محفوظة بمخزن مشترك واحد
(`MockDataContext.js`) عشان يبقى في ترابط صحيح بين الشاشات — مثلاً
فتح محادثة "أحمد" من أي مكان بالتطبيق بيوديك لنفس محادثته ونفس
بروفايله، مش لحدا ثاني.

---

## كيف تشغّل المشروع (خطوة خطوة، لأول مرة)

### 1. تحميل الأدوات الأساسية على جهازك (الكمبيوتر)
- حمّل **Node.js** (النسخة LTS) من الموقع الرسمي: https://nodejs.org
- بعد التثبيت، افتح Terminal (أو CMD على ويندوز) وتأكد إنه اشتغل:
  ```
  node -v
  npm -v
  ```

### 2. تحميل تطبيق Expo Go على جوالك
- لو عندك **آيفون**: حمّل تطبيق **Expo Go** من App Store
- لو عندك **أندرويد**: حمّل تطبيق **Expo Go** من Google Play

هاد التطبيق هو اللي رح يشغّل مشروعك على جوالك مباشرة بدون ما تحتاج تبني
APK أو أي شي معقّد.

### 3. تثبيت مكتبات المشروع
افتح Terminal جوا مجلد المشروع (المجلد اللي فيه هاد الملف) واكتب:

```
npm install
```

انتظر لحتى يخلص التحميل (ممكن ياخد كم دقيقة أول مرة).

### 4. تشغيل المشروع
بعد ما يخلص التثبيت، اكتب:

```
npx expo start
```

رح يفتحلك صفحة فيها **QR Code** (كود مربع).

### 5. فتح التطبيق على جوالك
- افتح تطبيق **Expo Go** على جوالك
- اعمل مسح (Scan) للـ QR Code اللي طلع على شاشة الكمبيوتر
- انتظر شوي لحتى يحمّل المشروع، وبعدها رح تشوف شاشة الترحيب (Welcome)

> ملاحظة: جوالك والكمبيوتر لازم يكونوا على نفس شبكة الواي فاي عشان يشتغل.

### بديل: تشغيله على المتصفح (أسرع للتجربة بس أقل دقة بالشكل)
```
npx expo start --web
```

---

## هيكلية المشروع

```
telegram-clone/
├── App.js                        # نقطة انطلاق التطبيق
├── AI_PROMPTS.md                 # توثيق البرومبت المستخدم مع الـ AI
├── src/
│   ├── components/
│   │   ├── Avatar.js             # دائرة الصورة (قابلة لإعادة الاستخدام بكل الشاشات)
│   │   └── MessageBubble.js      # فقاعة الرسالة (بُنيت بمساعدة AI، انظر AI_PROMPTS.md)
│   ├── data/
│   │   ├── mockData.js           # البيانات الوهمية الثابتة (جهات اتصال، محادثات...)
│   │   └── MockDataContext.js    # المخزن المشترك اللي كل الشاشات تقرأ/تكتب منه
│   ├── navigation/
│   │   └── AppNavigator.js       # كل الـ20 شاشة مربوطة ببعض هون
│   ├── screens/
│   │   ├── WelcomeScreen.js              (1)
│   │   ├── PhoneNumberScreen.js          (2)
│   │   ├── VerificationScreen.js         (3)
│   │   ├── ChatListScreen.js             (4)
│   │   ├── GlobalSearchScreen.js         (5)
│   │   ├── ContactsScreen.js             (6)
│   │   ├── NewMessageScreen.js           (7)
│   │   ├── PrivateChatScreen.js          (8)
│   │   ├── ContactProfileScreen.js       (9)
│   │   ├── SharedMediaScreen.js          (10)
│   │   ├── MediaViewerScreen.js          (11)
│   │   ├── GroupChatScreen.js            (12)
│   │   ├── GroupInfoScreen.js            (13)
│   │   ├── SelectMembersScreen.js        (14)
│   │   ├── GroupDetailsScreen.js         (15)
│   │   ├── ChannelFeedScreen.js          (16)
│   │   ├── ChannelInfoScreen.js          (17)
│   │   ├── NewChannelScreen.js           (18)
│   │   ├── SettingsScreen.js             (19)
│   │   └── ChatAppearanceScreen.js       (20)
│   └── theme/
│       └── colors.js             # ألوان التطبيق (فاتح/داكن)
```

## ملاحظة عن استخدام الذكاء الاصطناعي
هاد المشروع تم بناء هيكله بمساعدة أداة ذكاء اصطناعي (Claude). راجع ملف
`AI_PROMPTS.md` فيه البرومبت الفعلي المستخدم والتعديلات اللي صارت على
ناتجه — هاد لازم تعرضه بالفيديو بجزء "الكود والـAI".
