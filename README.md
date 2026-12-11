# Telegram Clone — نسخة واجهة تجريبية (UI Demo)

تطبيق React Native باستخدام Expo يحاكي واجهات تطبيق Telegram. المشروع عبارة عن نموذج واجهة مستخدم تفاعلي، دون الاتصال بسيرفرات Telegram أو استخدام خدمات Backend حقيقية.

جميع البيانات، بما فيها جهات الاتصال والرسائل والمجموعات والقنوات، تجريبية ومحفوظة محلياً داخل التطبيق.

## المرجع التصميمي

المرجع التصميمي المعتمد هو **Telegram for iOS**، من حيث الألوان والأيقونات وتنسيق الشاشات وفقاعات الرسائل والقوائم والإعدادات.

تم تشغيل التطبيق باستخدام Expo Go المتوافق مع SDK 58 على جهاز Android.

## التقنيات المستخدمة

| التقنية | الإصدار |
|---|---|
| Expo SDK | 58 |
| Expo | ~58.1.2 |
| React Native | 0.88.2 |
| React | 19.3.0 |
| React Navigation | 6.x |
| Node.js | 24.22.0 |
| npm | 11.19.1 |
| JavaScript | ES6+ |

## رمز التحقق التجريبي

عند تسجيل الدخول، أدخل رقم هاتف تجريبياً، ثم استخدم رمز التحقق التالي:

```text
12345
```

لا يتم إرسال رسائل SMS حقيقية.

## الشاشات المنفذة

يتضمن المشروع 20 شاشة:

| الرقم | الشاشة |
|---|---|
| 1 | Welcome |
| 2 | Phone Number |
| 3 | Verification Code |
| 4 | Chat List |
| 5 | Global Search |
| 6 | Contacts |
| 7 | New Message |
| 8 | Private Chat |
| 9 | Contact Profile |
| 10 | Shared Media |
| 11 | Media Viewer |
| 12 | Group Chat |
| 13 | Group Information |
| 14 | New Group — Select Members |
| 15 | New Group — Group Details |
| 16 | Channel Feed |
| 17 | Channel Information |
| 18 | New Channel |
| 19 | Settings |
| 20 | Chat Appearance |

جميع الشاشات مرتبطة ببعضها باستخدام `AppNavigator.js`، وتتم إدارة البيانات المشتركة باستخدام `MockDataContext.js` للمحافظة على ترابط المحادثات وجهات الاتصال والمجموعات والقنوات.

## الوظائف الرئيسية

- تسجيل الدخول التجريبي باستخدام رمز تحقق ثابت.
- عرض المحادثات والبحث في البيانات المحلية.
- عرض جهات الاتصال وإرسال الرسائل المحلية.
- عرض الملفات والصور والروابط المشتركة لكل محادثة.
- عرض الصور بالحجم الكامل والتنقل بينها.
- إنشاء مجموعات وقنوات تجريبية.
- عرض معلومات جهات الاتصال والمجموعات والقنوات.
- التحكم بإعدادات الإشعارات التجريبية.
- تغيير الوضع الفاتح والداكن واللون المميز وحجم الخط ضمن معاينة المحادثة.

---

## كيفية تشغيل المشروع

### 1. متطلبات التشغيل

- Node.js v24، وهو الإصدار المستخدم أثناء تطوير المشروع.
- npm.
- Expo Go المتوافق مع SDK 58.
- اتصال الهاتف والكمبيوتر بالشبكة المحلية نفسها.

يمكن تحميل Node.js من الموقع الرسمي:

https://nodejs.org

بعد التثبيت، تأكد من توفر Node.js وnpm باستخدام:

```bash
node -v
npm -v
```

### 2. تحميل المشروع

```bash
git clone https://github.com/Bilal-Khatib02/telegram-clone-ui.git
```

ثم الدخول إلى مجلد المشروع:

```bash
cd telegram-clone-ui
```

### 3. تثبيت مكتبات المشروع

```bash
npm ci
```

يتم تثبيت المكتبات وفق الإصدارات المحددة في ملف `package-lock.json`.

### 4. تحميل Expo Go

- Android: تحميل Expo Go من Google Play أو الموقع الرسمي.
- iOS: تحميل Expo Go من App Store.

يجب استخدام إصدار Expo Go المتوافق مع SDK 58.

الموقع الرسمي:

https://expo.dev/go

### 5. تشغيل المشروع

نفّذ الأمر التالي داخل مجلد المشروع:

```bash
npx expo start --clear --lan
```

سيظهر رمز QR في نافذة Terminal.

### 6. فتح التطبيق على الهاتف

- تأكد من اتصال الهاتف والكمبيوتر بالشبكة المحلية نفسها.
- افتح تطبيق Expo Go.
- امسح رمز QR الظاهر على الكمبيوتر.
- ستظهر شاشة الترحيب بعد اكتمال تحميل التطبيق.

---

## هيكلية المشروع

```text
telegram-clone/
├── App.js
├── app.json
├── package.json
├── package-lock.json
├── babel.config.js
├── README.md
├── AI_PROMPTS.md
├── .gitignore
├── assets/
└── src/
    ├── components/
    │   ├── Avatar.js
    │   └── MessageBubble.js
    ├── data/
    │   ├── mockData.js
    │   └── MockDataContext.js
    ├── navigation/
    │   └── AppNavigator.js
    ├── screens/
    │   ├── WelcomeScreen.js
    │   ├── PhoneNumberScreen.js
    │   ├── VerificationScreen.js
    │   ├── ChatListScreen.js
    │   ├── GlobalSearchScreen.js
    │   ├── ContactsScreen.js
    │   ├── NewMessageScreen.js
    │   ├── PrivateChatScreen.js
    │   ├── ContactProfileScreen.js
    │   ├── SharedMediaScreen.js
    │   ├── MediaViewerScreen.js
    │   ├── GroupChatScreen.js
    │   ├── GroupInfoScreen.js
    │   ├── SelectMembersScreen.js
    │   ├── GroupDetailsScreen.js
    │   ├── ChannelFeedScreen.js
    │   ├── ChannelInfoScreen.js
    │   ├── NewChannelScreen.js
    │   ├── SettingsScreen.js
    │   └── ChatAppearanceScreen.js
    └── theme/
        └── colors.js
```

## المكونات القابلة لإعادة الاستخدام

### Avatar

مكون مشترك لعرض الصور الشخصية والصور الرمزية داخل مختلف شاشات التطبيق.

### MessageBubble

مكون قابل لإعادة الاستخدام لعرض الرسائل الواردة والصادرة، ويستخدم في المحادثات الخاصة والمجموعات.

يدعم المكون:

- نص الرسالة.
- وقت الإرسال.
- اتجاه الرسالة ولونها.
- علامات القراءة.
- أسماء المرسلين وألوانهم في المجموعات.
- محاذاة النصوص العربية.

## استخدام الذكاء الاصطناعي

تم استخدام أداة الذكاء الاصطناعي **Claude** للمساعدة في تطوير المشروع، بما في ذلك بناء المكون القابل لإعادة الاستخدام `MessageBubble.js`.

تم توثيق البرومبت المستخدم والناتج الأصلي والتعديلات التي أُجريت عليه داخل الملف:

`AI_PROMPTS.md`

## التحقق من التوافق

تم تحديث المشروع من Expo SDK 51 إلى Expo SDK 58، وتحديث المكتبات وإعدادات التشغيل المرتبطة به.

تم تنفيذ فحص التوافق باستخدام:

```bash
npx expo-doctor
```

وكانت النتيجة:

```text
20/20 checks passed. No issues detected!
```

تم أيضاً إجراء فحص للمكتبات باستخدام `npm audit` وإصلاح الثغرة الحرجة التي أبلغ عنها الفحص.

لا تزال هناك 9 تحذيرات أمنية متعلقة بالمكتبات التابعة، ولم تُفرض ترقيات قد تؤثر على توافق المشروع واستقراره.

## نطاق المشروع

هذا المشروع تعليمي، ويهدف إلى محاكاة واجهات Telegram باستخدام React Native وExpo.

لا يتضمن:

- خدمات Backend حقيقية.
- الاتصال بسيرفرات Telegram.
- إرسال رسائل SMS حقيقية.
- إرسال الرسائل إلى مستخدمين حقيقيين.

## المطور

**بلال الخطيب — Bilal Al-Khatib**

مشروع جامعي لتطوير تطبيقات الهواتف المحمولة باستخدام React Native والذكاء الاصطناعي.

## مستودع المشروع

https://github.com/Bilal-Khatib02/telegram-clone-ui