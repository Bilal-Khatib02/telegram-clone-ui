import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import { Ionicons } from '@expo/vector-icons';

// شاشة 11: Media Viewer
// بتعرض الصورة المختارة بالحجم الكامل مع المرسل والتاريخ وتعليق اختياري
// وتقدر تتنقل يمين/يسار بين باقي الصور وترجع للمعرض (Shared Media)
export default function MediaViewerScreen({ route, navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { images, startIndex } = route.params;
  const [index, setIndex] = useState(startIndex);

  const { getContactById } = useMockData();
  const photo = images[index];
  const sender = getContactById(photo.senderId);

  const goNext = () => setIndex((i) => Math.min(i + 1, images.length - 1));
  const goPrev = () => setIndex((i) => Math.max(i - 1, 0));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerText}>
          {sender?.name} · {index + 1} / {images.length}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.imageArea}>
        <TouchableOpacity style={styles.navZone} onPress={goPrev} disabled={index === 0} />
        <Image source={photo.source} style={styles.image} resizeMode="contain" />
        <TouchableOpacity
          style={styles.navZone}
          onPress={goNext}
          disabled={index === images.length - 1}
        />
      </View>

      <View style={styles.footer}>
        {photo.caption && <Text style={styles.caption}>{photo.caption}</Text>}
        <Text style={styles.date}>تاريخ الإرسال: {photo.date}</Text>
      </View>
    </View>
  );
}

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  headerText: { color: theme.text, fontSize: Math.max(10, 13 + fontSize - 16) },
  imageArea: { flex: 1, flexDirection: 'row' },
  navZone: { width: 60 },
  image: { flex: 1, backgroundColor: theme.chatBackground, marginHorizontal: 4, borderRadius: 4 },
  footer: { padding: 16, alignItems: 'center' },
  caption: { color: theme.text, fontSize: Math.max(10, 13 + fontSize - 16), marginBottom: 4, textAlign: 'center' },
  date: { color: theme.textSecondary, fontSize: 11 },
});

