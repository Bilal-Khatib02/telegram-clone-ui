import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';

// دالة بسيطة توضح شاشة "جاية لاحقاً" للأزرار اللي ما بنينا شاشاتها بعد
// (البحث، جهات الاتصال، الإعدادات، رسالة جديدة) — رح نستبدلها بالتنقل
// الحقيقي أول ما نبني تلك الشاشات بالخطوة الجاية.
function comingSoon(navigation, screenName) {
  Alert.alert(
    'قريباً',
    `شاشة "${screenName}" رح نبنيها بالخطوة الجاية من المشروع`
  );
}

function Avatar({ name, color, size = 52 }) {
  const initial = name?.charAt(0) || '؟';
  return (
    <View
      style={[
        styles.avatar,
        { backgroundColor: color || lightTheme.primary, width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={styles.avatarText}>{initial}</Text>
    </View>
  );
}

// شاشة 4: Chat List
// كل محادثة فيها صورة، اسم، معاينة لآخر رسالة، وقت
// + أمثلة: محادثة مثبتة (pinned)، عداد غير مقروء (unreadCount)، محادثة مكتومة (muted)
export default function ChatListScreen({ navigation }) {
  const { privateChats, getContactById } = useMockData();

  // المحادثات المثبتة بالأول
  const sortedChats = [...privateChats].sort(
    (a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)
  );

  const renderItem = ({ item }) => {
    const contact = getContactById(item.contactId);
    const lastMessage = item.messages[item.messages.length - 1];

    return (
      <TouchableOpacity
        style={styles.chatRow}
        onPress={() => navigation.navigate('PrivateChat', { chatId: item.id })}
      >
        <Avatar name={contact?.name} color={contact?.avatarColor} />

        <View style={styles.chatInfo}>
          <View style={styles.chatTopRow}>
            <Text style={styles.chatName}>{contact?.name}</Text>
            <Text style={styles.chatTime}>{lastMessage?.time}</Text>
          </View>

          <View style={styles.chatBottomRow}>
            <Text style={styles.chatPreview} numberOfLines={1}>
              {lastMessage?.text}
            </Text>

            <View style={styles.badgesRow}>
              {item.muted && (
                <Ionicons
                  name="volume-mute"
                  size={16}
                  color={lightTheme.textSecondary}
                  style={{ marginLeft: 6 }}
                />
              )}
              {item.pinned && (
                <Ionicons
                  name="pin"
                  size={14}
                  color={lightTheme.textSecondary}
                  style={{ marginLeft: 6 }}
                />
              )}
              {item.unreadCount > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* الهيدر: العنوان + أيقونات البحث والإعدادات */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => comingSoon(navigation, 'الإعدادات (Settings)')}>
          <Ionicons name="settings-outline" size={24} color={lightTheme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>المحادثات</Text>
        <TouchableOpacity onPress={() => comingSoon(navigation, 'البحث (Global Search)')}>
          <Ionicons name="search" size={22} color={lightTheme.text} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={sortedChats}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {/* زر إنشاء رسالة جديدة */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => comingSoon(navigation, 'رسالة جديدة (New Message)')}
      >
        <Ionicons name="create" size={26} color="#fff" />
      </TouchableOpacity>

      {/* وصول سريع لجهات الاتصال (زر سفلي بسيط للديمو) */}
      <TouchableOpacity
        style={styles.contactsShortcut}
        onPress={() => comingSoon(navigation, 'جهات الاتصال (Contacts)')}
      >
        <Ionicons name="people" size={20} color={lightTheme.primary} />
        <Text style={styles.contactsShortcutText}>جهات الاتصال</Text>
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
    paddingHorizontal: 16,
    paddingTop: 54,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: lightTheme.text },
  chatRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatar: { alignItems: 'center', justifyContent: 'center', marginLeft: 12 },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  chatInfo: { flex: 1, borderBottomWidth: 1, borderBottomColor: lightTheme.border, paddingBottom: 10 },
  chatTopRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', marginBottom: 4 },
  chatName: { fontSize: 16, fontWeight: '600', color: lightTheme.text },
  chatTime: { fontSize: 12, color: lightTheme.textSecondary },
  chatBottomRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' },
  chatPreview: { flex: 1, color: lightTheme.textSecondary, fontSize: 14, textAlign: 'right' },
  badgesRow: { flexDirection: 'row-reverse', alignItems: 'center' },
  unreadBadge: {
    backgroundColor: lightTheme.unreadBadge,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  unreadBadgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  fab: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: lightTheme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  contactsShortcut: {
    position: 'absolute',
    bottom: 34,
    right: 20,
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },
  contactsShortcutText: { color: lightTheme.primary, marginRight: 6, fontWeight: '600' },
});
