import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';
import { groupAvatarImage } from '../data/mockData';
import Avatar from '../components/Avatar';

// شاشة 13: Group Info
// صورة المجموعة، اسمها، وصفها، عدد الأعضاء، قائمتهم + تمييز المشرف
// + رابط للوسائط المشتركة الخاصة بنفس المجموعة + مفتاح الإشعارات
export default function GroupInfoScreen({ route, navigation }) {
  const { groupId } = route.params;
  const { getGroupById, getContactById, user, toggleGroupMute } = useMockData();
  const group = getGroupById(groupId);

  // 'me' مش جهة اتصال عادية (هو المستخدم الحالي)، فبنتعامل معه
  // بشكل خاص لما نعرض قائمة الأعضاء
  const getMemberInfo = (id) =>
    id === 'me'
      ? { name: user.name, avatarColor: lightTheme.primary, avatarImage: user.avatarImage }
      : getContactById(id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={lightTheme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <Avatar name={group.name} color={lightTheme.primary} image={groupAvatarImage} size={90} />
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
        <Switch value={!group.muted} onValueChange={() => toggleGroupMute(group.id)} />
      </View>

      <TouchableOpacity
        style={styles.actionRow}
        onPress={() =>
          navigation.navigate('SharedMedia', { groupId: group.id, title: group.name })
        }
      >
        <Ionicons name="images-outline" size={20} color={lightTheme.primary} />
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightTheme.background },
  header: { paddingTop: 50, paddingHorizontal: 16, paddingBottom: 8 },
  profileSection: { alignItems: 'center', paddingVertical: 10 },
  name: { fontSize: 19, fontWeight: '700', color: lightTheme.text, marginTop: 12 },
  desc: { fontSize: 12, color: lightTheme.textSecondary, marginTop: 4, textAlign: 'center', paddingHorizontal: 30 },
  memberCount: { fontSize: 12, color: lightTheme.textSecondary, marginTop: 6 },
  notifRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 14,
    borderTopWidth: 1,
    borderColor: lightTheme.border,
  },
  notifLabel: { fontSize: 14, color: lightTheme.textSecondary },
  actionRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: lightTheme.border,
    marginTop: 10,
  },
  actionText: { fontSize: 14, color: lightTheme.primary, fontWeight: '600' },
  sectionLabel: {
    fontSize: 12,
    color: lightTheme.textSecondary,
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
  memberName: { fontSize: 14, color: lightTheme.text, flex: 1, textAlign: 'right' },
  adminTag: { fontSize: 11, color: lightTheme.primary, fontWeight: '600' },
});
