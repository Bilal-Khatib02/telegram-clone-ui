import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';

// شاشة 19: Settings
// صورة المستخدم، اسمه، رقمه، اسم المستخدم + أقسام إعدادات بعناوين
// ومنها نفتح شاشة Chat Appearance (رقم 20)
export default function SettingsScreen({ navigation }) {
  const { user } = useMockData();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={lightTheme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>الإعدادات</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.profileRow}>
        <Avatar name={user.name} color={lightTheme.primary} image={user.avatarImage} size={60} />
        <View style={{ marginRight: 12 }}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.phone}>{user.phone}</Text>
          <Text style={styles.username}>{user.username}</Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>الإعدادات العامة</Text>

      <View style={styles.section}>
        <View style={styles.row}>
          <Ionicons name="notifications-outline" size={20} color={lightTheme.textSecondary} />
          <Text style={styles.rowText}>الإشعارات والأصوات</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="lock-closed-outline" size={20} color={lightTheme.textSecondary} />
          <Text style={styles.rowText}>الخصوصية والأمان</Text>
        </View>

        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('ChatAppearance')}
        >
          <Ionicons name="color-palette-outline" size={20} color={lightTheme.primary} />
          <Text style={[styles.rowText, { color: lightTheme.primary, fontWeight: '600' }]}>
            مظهر المحادثة
          </Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <Ionicons name="folder-outline" size={20} color={lightTheme.textSecondary} />
          <Text style={styles.rowText}>البيانات والتخزين</Text>
        </View>
      </View>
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
  headerTitle: { fontSize: 17, fontWeight: '700', color: lightTheme.text },
  profileRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  name: { fontSize: 16, fontWeight: '600', color: lightTheme.text, textAlign: 'right' },
  phone: { fontSize: 12, color: lightTheme.textSecondary, textAlign: 'right', marginTop: 2 },
  username: { fontSize: 12, color: lightTheme.textSecondary, textAlign: 'right' },
  sectionLabel: {
    fontSize: 12,
    color: lightTheme.primary,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
    textAlign: 'right',
  },
  section: { borderTopWidth: 1, borderColor: lightTheme.border },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  rowText: { fontSize: 14, color: lightTheme.text },
});
