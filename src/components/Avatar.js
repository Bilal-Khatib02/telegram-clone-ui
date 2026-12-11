import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import useAppearance from '../theme/useAppearance';

// مكوّن Avatar قابل لإعادة الاستخدام
// بنستخدمه بكل مكان بدنا نعرض فيه صورة جهة اتصال أو مجموعة أو قناة
// بدل ما نكرر نفس الكود بكل شاشة.
//
// إذا انمرر prop اسمه `image` (صورة محلية من require())، بيعرض الصورة
// الحقيقية جوا دائرة. إذا ما انمرر، بيرجع لنفس السلوك القديم: دائرة
// ملوّنة فيها أول حرف من الاسم (fallback متل تلجرام الحقيقي بالضبط).
export default function Avatar({ name, color, size = 48, image }) {
  const { theme } = useAppearance();
  const initial = name?.charAt(0) || '؟';
  const circleStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  if (image) {
    return <Image source={image} style={[styles.avatar, circleStyle]} />;
  }

  return (
    <View
      style={[
        styles.avatar,
        styles.initialsAvatar,
        { backgroundColor: color || theme.primary },
        circleStyle,
      ]}
    >
      <Text style={[styles.text, { fontSize: size * 0.4 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { overflow: 'hidden' },
  initialsAvatar: { alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', fontWeight: '700' },
});
