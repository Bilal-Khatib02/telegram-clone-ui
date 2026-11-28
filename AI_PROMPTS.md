# توثيق استخدام الذكاء الاصطناعي أثناء التطوير

المطلوب بالمشروع: حفظ برومبت واحد على الأقل استُخدم فعلياً مع الناتج،
وشرح وين استُخدم وشو تم تعديله عليه بالفيديو.

---

## البرومبت المستخدم

> "اعملي مكوّن React Native اسمه MessageBubble قابل لإعادة الاستخدام،
> ياخد نص الرسالة والوقت وإذا كانت مرسلة مني أو لأ، ويبين شكله متل
> فقاعات تلجرام"

## الناتج الأصلي (قبل أي تعديل مني)

هاد بالضبط الكود اللي طلع من الـ AI أول مرة:

```jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MessageBubble({ text, time, fromMe }) {
  return (
    <View
      style={[
        styles.container,
        fromMe ? styles.containerOut : styles.containerIn,
      ]}
    >
      <View style={[styles.bubble, fromMe ? styles.bubbleOut : styles.bubbleIn]}>
        <Text style={styles.text}>{text}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginVertical: 3, paddingHorizontal: 10 },
  containerOut: { justifyContent: 'flex-start' },
  containerIn: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '75%', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8 },
  bubbleOut: { backgroundColor: '#EFFDDE', borderBottomLeftRadius: 2 },
  bubbleIn: { backgroundColor: '#FFFFFF', borderBottomRightRadius: 2 },
  text: { fontSize: 15, color: '#000' },
  time: { fontSize: 10, color: '#8E8E93', alignSelf: 'flex-end', marginTop: 4 },
});
```

## التعديلات اللي سويتها على الناتج الأصلي (الكود النهائي بالمشروع)

الناتج الأصلي كان شغال لمحادثة خاصة بس، وما كان فيه دعم للعربي أو
للمجموعات. سويت 3 تعديلات (نفسها مكتوبة كتعليق بأعلى
`src/components/MessageBubble.js`):

1. **ضفت علامة القراءة (✓✓):** باستخدام أيقونة `checkmark-done` من
   `@expo/vector-icons`، بلون مختلف حسب إذا الرسالة مقروءة (`read`) ولا لأ.
2. **ضفت دعم المجموعات:** خاصيتين جديدتين `senderName` و`senderColor`
   عشان نفس المكوّن يصير قابل للاستخدام بشاشة Group Chat (اسم المرسل
   بلون مختلف لكل عضو)، مش بس بالمحادثة الخاصة.
3. **عدّلت الاتجاه للعربي:** غيّرت كل `textAlign` جوا الفقاعة من
   الافتراضي (`left`) إلى `right` عشان يناسب المحتوى العربي (RTL).

## أين يُستخدم بالتطبيق فعلياً

- شاشة **Private Chat** (`PrivateChatScreen.js`)
- شاشة **Group Chat** (`GroupChatScreen.js`) — هون بالذات بنستفيد من
  تعديل رقم 2 (`senderName` و`senderColor`)

هاد المكوّن هو اللي لازم تفتحه بالفيديو بجزء "الكود والـAI" وتشرح
الفرق بين الناتج الأصلي وبين النسخة النهائية المستخدمة فعلياً بالتطبيق.
