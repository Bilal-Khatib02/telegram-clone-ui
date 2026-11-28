import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { lightTheme } from '../theme/colors';

// مكوّن Avatar قابل لإعادة الاستخدام (دائرة فيها أول حرف من الاسم)
// بنستخدمه بكل مكان بدنا نعرض فيه صورة جهة اتصال أو مجموعة أو قناة
// بدل ما نكرر نفس الكود بكل شاشة.
export default function Avatar({ name, color, size = 48 }) {
  const initial = name?.charAt(0) || '؟';
  return (
    <View
      style={[
        styles.avatar,
        {
          backgroundColor: color || lightTheme.primary,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      <Text style={[styles.text, { fontSize: size * 0.4 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', fontWeight: '700' },
});
