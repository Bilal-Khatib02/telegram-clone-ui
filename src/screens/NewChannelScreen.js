import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';

// شاشة 18: New Channel
// صورة (مكان فاضي)، اسم، وصف، زر Create Channel
// الاسم اللي بتكتبه هون لازم يظهر بالـ Feed، والوصف بشاشة الـ Info
export default function NewChannelScreen({ navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { createChannel } = useMockData();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    const finalName = name.trim() || 'قناة بدون اسم';
    const channelId = createChannel(finalName, description.trim());
    // نفس مبدأ المجموعة: نرجع لقائمة المحادثات الأول وبعدين نفتح القناة
    // فوقها، عشان زر الرجوع يشتغل صح
    navigation.reset({
      index: 1,
      routes: [{ name: 'ChatList' }, { name: 'ChannelFeed', params: { channelId } }],
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>قناة جديدة</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.photoPlaceholder}>
          <Ionicons name="camera" size={28} color={theme.textSecondary} />
        </View>

        <TextInput
          style={styles.input}
          placeholderTextColor={theme.textSecondary}
          placeholder="اسم القناة"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholderTextColor={theme.textSecondary}
          placeholder="وصف اختياري..."
          value={description}
          onChangeText={setDescription}
          multiline
        />
      </View>

      <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
        <Text style={styles.createButtonText}>إنشاء القناة</Text>
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: Math.max(10, 15 + fontSize - 16), fontWeight: '700', color: theme.text },
  content: { padding: 24, alignItems: 'center' },
  photoPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  input: { color: theme.text,
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    fontSize: Math.max(10, 15 + fontSize - 16),
    paddingVertical: 8,
    textAlign: 'right',
    marginBottom: 16,
  },
  createButton: {
    backgroundColor: theme.primary,
    margin: 16,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
  },
  createButtonText: { color: '#fff', fontSize: Math.max(10, 15 + fontSize - 16), fontWeight: '600' },
});
