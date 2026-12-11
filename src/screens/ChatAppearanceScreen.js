import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { accentColors } from '../theme/colors';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';

// شاشة 20: Chat Appearance
// وضع فاتح/داكن + ألوان مميزة + حجم الخط
// معاينة المحادثة بالأسفل بتتحدث فوراً مع أي تغيير (كل القيم محفوظة
// بالـ Context المشترك، فنفس الإعدادات ممكن تنعكس على باقي التطبيق لاحقاً)
export default function ChatAppearanceScreen({ navigation }) {
  const {
    themeMode,
    setThemeMode,
    accentColor,
    setAccentColor,
    fontSize,
    setFontSize,
  } = useMockData();

  const { theme } = useAppearance();

  const increaseFont = () => setFontSize((s) => Math.min(s + 2, 22));
  const decreaseFont = () => setFontSize((s) => Math.max(s - 2, 12));

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>مظهر المحادثة</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* اختيار الوضع فاتح/داكن */}
      <View style={styles.modeRow}>
        <TouchableOpacity
          style={[
            styles.modeButton,
            { borderColor: theme.border },
            themeMode === 'light' && { borderColor: accentColor, borderWidth: 2 },
          ]}
          onPress={() => setThemeMode('light')}
        >
          <Text style={{ color: theme.text }}>فاتح</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.modeButton,
            { borderColor: theme.border },
            themeMode === 'dark' && { borderColor: accentColor, borderWidth: 2 },
          ]}
          onPress={() => setThemeMode('dark')}
        >
          <Text style={{ color: theme.text }}>داكن</Text>
        </TouchableOpacity>
      </View>

      {/* اختيار اللون المميز */}
      <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>اللون المميز</Text>
      <View style={styles.colorsRow}>
        {Object.values(accentColors).map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorDot,
              { backgroundColor: color },
              accentColor === color && styles.colorDotSelected,
            ]}
            onPress={() => setAccentColor(color)}
          />
        ))}
      </View>

      {/* حجم الخط */}
      <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>حجم الخط</Text>
      <View style={styles.fontRow}>
        <TouchableOpacity style={styles.fontButton} onPress={decreaseFont}>
          <Ionicons name="remove" size={18} color={theme.text} />
        </TouchableOpacity>
        <Text style={{ color: theme.text, fontSize: 14 }}>{fontSize}</Text>
        <TouchableOpacity style={styles.fontButton} onPress={increaseFont}>
          <Ionicons name="add" size={18} color={theme.text} />
        </TouchableOpacity>
      </View>

      {/* معاينة فورية للمحادثة بنفس الإعدادات الحالية */}
      <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>معاينة</Text>
      <View style={[styles.previewBox, { backgroundColor: theme.chatBackground }]}>
        <View style={[styles.previewBubbleIn, { backgroundColor: theme.bubbleIn }]}>
          <Text style={{ color: theme.text, fontSize, textAlign: 'right' }}>
            هيك بيبين شكل الرسالة الواردة
          </Text>
        </View>
        {/*
          فقاعة رسالتك دايماً بتاخد اللون المميز المختار (accentColor)
          بغض النظر عن الوضع فاتح/داكن — هيك التغيير بيبين فوراً
          مهما كان الوضع الحالي
        */}
        <View style={[styles.previewBubbleOut, { backgroundColor: accentColor }]}>
          <Text style={{ color: '#14212B', fontSize, textAlign: 'right' }}>
            وهيك رسالتك انت
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: 16, fontWeight: '700' },
  modeRow: { flexDirection: 'row-reverse', gap: 10, paddingHorizontal: 16, marginBottom: 10 },
  modeButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  sectionLabel: { fontSize: 12, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6, textAlign: 'right' },
  colorsRow: { flexDirection: 'row-reverse', gap: 10, paddingHorizontal: 16 },
  colorDot: { width: 28, height: 28, borderRadius: 14 },
  colorDotSelected: { borderWidth: 3, borderColor: '#fff', elevation: 3 },
  fontRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
  },
  fontButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(128,128,128,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewBox: { margin: 16, borderRadius: 10, padding: 12 },
  previewBubbleIn: {
    alignSelf: 'flex-end',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    maxWidth: '75%',
  },
  previewBubbleOut: {
    alignSelf: 'flex-start',
    borderRadius: 10,
    padding: 10,
    maxWidth: '75%',
  },
});
