import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import { groupAvatarImage } from '../data/mockData';
import Avatar from '../components/Avatar';

// شاشة 13: Group Info
// صورة المجموعة، اسمها، وصفها، عدد الأعضاء، قائمتهم + تمييز المشرف
// + رابط للوسائط المشتركة الخاصة بنفس المجموعة + مفتاح الإشعارات
export default function GroupInfoScreen({ route, navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { groupId } = route.params;
  const { getGroupById, getContactById, user, toggleGroupMute } = useMockData();
  const group = getGroupById(groupId);

  // 'me' مش جهة اتصال عادية (هو المستخدم الحالي)، فبنتعامل معه
  // بشكل خاص لما نعرض قائمة الأعضاء
  const getMemberInfo = (id) =>
    id === 'me'
      ? { name: user.name, avatarColor: theme.primary, avatarImage: user.avatarImage }
      : getContactById(id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <Avatar name={group.name} color={theme.primary} image={groupAvatarImage} size={90} />
        <Text style={styles.name}>{group.name}</Text>
        <Text style={styles.desc}>
          {group.description || 'لا يوجد وصف لهاي المجموعة'}
        </Text>
        <Text style={styles.memberCount}>{group.memberIds.length} أعضاء</Text>
      </View>

      {/* مفتاح إشعارات خاص بهاي المجموعة بالذات، محفوظ بالـ group.muted
          مش سويتش محلي بينسى حاله لما ترجع عالشاشة */}
      <View style={styles.notifRow}>
        <Text style={styles.notifLabel}>الإشعارات</Text>
        <Switch trackColor={{ true: theme.primary, false: theme.border }} value={!group.muted} onValueChange={() => toggleGroupMute(group.id)} />
      </View>

      <TouchableOpacity
        style={styles.actionRow}
        onPress={() =>
          navigation.navigate('SharedMedia', { groupId: group.id, title: group.name })
        }
      >
        <Ionicons name="images-outline" size={20} color={theme.primary} />
        <Text style={styles.actionText}>الوسائط المشتركة</Text>
      </TouchableOpacity>

      <Text style={styles.sectionLabel}>الأعضاء</Text>

      <FlatList
        data={group.memberIds}
        keyExtractor={(id) => id}
        renderItem={({ item }) => {
          const contact = getMemberInfo(item);
          const isAdmin = item === group.adminId;
          return (
            <View style={styles.memberRow}>
              <Avatar name={contact?.name} color={contact?.avatarColor} image={contact?.avatarImage} size={38} />
              <Text style={styles.memberName}>{contact?.name}</Text>
              {isAdmin && <Text style={styles.adminTag}>مشرف</Text>}
            </View>
          );
        }}
      />
    </View>
  );
}

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: { paddingTop: 50, paddingHorizontal: 16, paddingBottom: 8 },
  profileSection: { alignItems: 'center', paddingVertical: 10 },
  name: { fontSize: Math.max(10, 19 + fontSize - 16), fontWeight: '700', color: theme.text, marginTop: 12 },
  desc: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, marginTop: 4, textAlign: 'center', paddingHorizontal: 30 },
  memberCount: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, marginTop: 6 },
  notifRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 14,
    borderTopWidth: 1,
    borderColor: theme.border,
  },
  notifLabel: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.textSecondary },
  actionRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.border,
    marginTop: 10,
  },
  actionText: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.primary, fontWeight: '600' },
  sectionLabel: {
    fontSize: Math.max(10, 12 + fontSize - 16),
    color: theme.textSecondary,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 6,
    textAlign: 'right',
  },
  memberRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  memberName: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.text, flex: 1, textAlign: 'right' },
  adminTag: { fontSize: 11, color: theme.primary, fontWeight: '600' },
});
