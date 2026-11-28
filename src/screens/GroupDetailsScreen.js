import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';

// شاشة 15: New Group — Group Details
// صورة المجموعة (مكان فاضي)، حقل الاسم، ملخص الأعضاء
// زر "إنشاء" بيفتح شاشة المجموعة الجديدة بالاسم اللي انكتب بالضبط
export default function GroupDetailsScreen({ route, navigation }) {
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
          <Ionicons name="chevron-forward" size={24} color={lightTheme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>تفاصيل المجموعة</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.photoPlaceholder}>
          <Ionicons name="camera" size={28} color={lightTheme.textSecondary} />
        </View>

        <TextInput
          style={styles.nameInput}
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightTheme.background },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: 15, fontWeight: '700', color: lightTheme.text },
  content: { padding: 24, alignItems: 'center' },
  photoPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  nameInput: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
    fontSize: 16,
    paddingVertical: 8,
    textAlign: 'right',
    marginBottom: 20,
  },
  membersLabel: {
    fontSize: 12,
    color: lightTheme.textSecondary,
    textAlign: 'right',
    alignSelf: 'flex-start',
    lineHeight: 18,
  },
  createButton: {
    backgroundColor: lightTheme.primary,
    margin: 16,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
  },
  createButtonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
