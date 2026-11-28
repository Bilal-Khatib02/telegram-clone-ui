import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';

// شاشة 9: Contact Profile
// بتعرض بيانات جهة الاتصال اللي فتحناها (بنفس الـ contactId اللي جاي من المحادثة)
// + زر رجوع للمحادثة + زر فتح الوسائط المشتركة (الخاصة بنفس المحادثة)
// مفتاح الإشعارات هون محفوظ فعلياً بـ chat.muted (مش حالة محلية
// بتنسى حالها لما ترجع عالشاشة)
export default function ContactProfileScreen({ route, navigation }) {
  const { contactId, chatId } = route.params;
  const { getContactById, getPrivateChatById, toggleChatMute } = useMockData();
  const contact = getContactById(contactId);
  const chat = getPrivateChatById(chatId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={lightTheme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <Avatar name={contact.name} color={contact.avatarColor} image={contact.avatarImage} size={100} />
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.status}>{contact.status}</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>اسم المستخدم</Text>
          <Text style={styles.infoValue}>{contact.username}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>الإشعارات</Text>
          <Switch value={!chat?.muted} onValueChange={() => toggleChatMute(chatId)} />
        </View>
      </View>

      {/* العودة لنفس المحادثة بالضبط اللي جينا منها */}
      <TouchableOpacity
        style={styles.actionRow}
        onPress={() => navigation.navigate('PrivateChat', { chatId })}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={20} color={lightTheme.primary} />
        <Text style={styles.actionText}>الرجوع للمحادثة</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionRow}
        onPress={() => navigation.navigate('SharedMedia', { chatId, title: contact.name })}
      >
        <Ionicons name="images-outline" size={20} color={lightTheme.primary} />
        <Text style={styles.actionText}>الوسائط المشتركة</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightTheme.background },
  header: { paddingTop: 50, paddingHorizontal: 16, paddingBottom: 8 },
  profileSection: { alignItems: 'center', paddingVertical: 10 },
  name: { fontSize: 20, fontWeight: '700', color: lightTheme.text, marginTop: 12 },
  status: { fontSize: 13, color: lightTheme.textSecondary, marginTop: 4 },
  infoSection: {
    marginTop: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: lightTheme.border,
  },
  infoRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  infoLabel: { fontSize: 14, color: lightTheme.textSecondary },
  infoValue: { fontSize: 14, color: lightTheme.text },
  actionRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  actionText: { fontSize: 14, color: lightTheme.primary, marginRight: 10, fontWeight: '600' },
});
