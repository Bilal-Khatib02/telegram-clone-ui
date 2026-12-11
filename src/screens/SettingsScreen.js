import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';

// شاشة 19: Settings
// صورة المستخدم، اسمه، رقمه، اسم المستخدم + أقسام إعدادات بعناوين
// ومنها نفتح شاشة Chat Appearance (رقم 20)
export default function SettingsScreen({ navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { user } = useMockData();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>الإعدادات</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.profileRow}>
        <Avatar name={user.name} color={theme.primary} image={user.avatarImage} size={60} />
        <View style={{ marginRight: 12 }}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.phone}>{user.phone}</Text>
          <Text style={styles.username}>{user.username}</Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>الإعدادات العامة</Text>

      <View style={styles.section}>
        <View style={styles.row}>
          <Ionicons name="notifications-outline" size={20} color={theme.textSecondary} />
          <Text style={styles.rowText}>الإشعارات والأصوات</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="lock-closed-outline" size={20} color={theme.textSecondary} />
          <Text style={styles.rowText}>الخصوصية والأمان</Text>
        </View>

        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('ChatAppearance')}
        >
          <Ionicons name="color-palette-outline" size={20} color={theme.primary} />
          <Text style={[styles.rowText, { color: theme.primary, fontWeight: '600' }]}>
            مظهر المحادثة
          </Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <Ionicons name="folder-outline" size={20} color={theme.textSecondary} />
          <Text style={styles.rowText}>البيانات والتخزين</Text>
        </View>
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
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: Math.max(10, 17 + fontSize - 16), fontWeight: '700', color: theme.text },
  profileRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  name: { fontSize: Math.max(10, 16 + fontSize - 16), fontWeight: '600', color: theme.text, textAlign: 'right' },
  phone: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, textAlign: 'right', marginTop: 2 },
  username: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, textAlign: 'right' },
  sectionLabel: {
    fontSize: Math.max(10, 12 + fontSize - 16),
    color: theme.primary,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
    textAlign: 'right',
  },
  section: { borderTopWidth: 1, borderColor: theme.border },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  rowText: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.text },
});
