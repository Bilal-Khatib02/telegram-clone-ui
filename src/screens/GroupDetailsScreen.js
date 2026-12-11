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

// شاشة 15: New Group — Group Details
// صورة المجموعة (مكان فاضي)، حقل الاسم، ملخص الأعضاء
// زر "إنشاء" بيفتح شاشة المجموعة الجديدة بالاسم اللي انكتب بالضبط
export default function GroupDetailsScreen({ route, navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { memberIds } = route.params;
  const { contacts, createGroup, getContactById } = useMockData();
  const [name, setName] = useState('');

  const memberNames = memberIds
    .map((id) => getContactById(id)?.name)
    .filter(Boolean)
    .join('، ');

  const handleCreate = () => {
    const finalName = name.trim() || 'مجموعة بدون اسم';
    const groupId = createGroup(finalName, memberIds);
    // منرجع لقائمة المحادثات الأول وبعدين نفتح المجموعة فوقها
    // هيك زر الرجوع من المجموعة بيرجعك لقائمة المحادثات بدل ما يطلعك من التطبيق
    navigation.reset({
      index: 1,
      routes: [{ name: 'ChatList' }, { name: 'GroupChat', params: { groupId } }],
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>تفاصيل المجموعة</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.photoPlaceholder}>
          <Ionicons name="camera" size={28} color={theme.textSecondary} />
        </View>

        <TextInput
          style={styles.nameInput}
          placeholderTextColor={theme.textSecondary}
          placeholder="اسم المجموعة"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.membersLabel}>
          الأعضاء ({memberIds.length}): {memberNames}
        </Text>
      </View>

      <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
        <Text style={styles.createButtonText}>إنشاء</Text>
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
  nameInput: { color: theme.text,
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    fontSize: Math.max(10, 16 + fontSize - 16),
    paddingVertical: 8,
    textAlign: 'right',
    marginBottom: 20,
  },
  membersLabel: {
    fontSize: Math.max(10, 12 + fontSize - 16),
    color: theme.textSecondary,
    textAlign: 'right',
    alignSelf: 'flex-start',
    lineHeight: Math.max(14, 18 + fontSize - 16),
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
