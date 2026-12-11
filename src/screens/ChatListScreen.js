import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';
import { groupAvatarImage, channelAvatarImage } from '../data/mockData';

// شاشة 4: Chat List
// كل محادثة فيها صورة، اسم، معاينة لآخر رسالة، وقت
// + أمثلة: محادثة مثبتة (pinned)، عداد غير مقروء (unreadCount)، محادثة مكتومة (muted)
// وتحتها المجموعات والقنوات الموجودة، عشان توصل لكل الشاشات من مكان واحد
export default function ChatListScreen({ navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { privateChats, groups, channels, getContactById } = useMockData();

  // المحادثات المثبتة بالأول
  const sortedChats = [...privateChats].sort(
    (a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)
  );

  // دمج المحادثات الخاصة والمجموعات والقنوات بقائمة واحدة لعرضها بنفس الشكل
  const combinedData = [
    ...sortedChats.map((c) => ({ kind: 'private', data: c })),
    ...groups.map((g) => ({ kind: 'group', data: g })),
    ...channels.map((ch) => ({ kind: 'channel', data: ch })),
  ];

  const openItem = (item) => {
    if (item.kind === 'private') {
      navigation.navigate('PrivateChat', { chatId: item.data.id });
    } else if (item.kind === 'group') {
      navigation.navigate('GroupChat', { groupId: item.data.id });
    } else {
      navigation.navigate('ChannelFeed', { channelId: item.data.id });
    }
  };

  const renderItem = ({ item }) => {
    if (item.kind === 'private') {
      const chat = item.data;
      const contact = getContactById(chat.contactId);
      const lastMessage = chat.messages[chat.messages.length - 1];

      return (
        <TouchableOpacity style={styles.chatRow} onPress={() => openItem(item)}>
          <Avatar name={contact?.name} color={contact?.avatarColor} image={contact?.avatarImage} />
          <View style={styles.chatInfo}>
            <View style={styles.chatTopRow}>
              <Text style={styles.chatName}>{contact?.name}</Text>
              <Text style={styles.chatTime}>{lastMessage?.time}</Text>
            </View>
            <View style={styles.chatBottomRow}>
              <Text style={styles.chatPreview} numberOfLines={1}>
                {lastMessage?.text || 'لا توجد رسائل بعد'}
              </Text>
              <View style={styles.badgesRow}>
                {chat.muted && (
                  <Ionicons name="volume-mute" size={16} color={theme.textSecondary} style={{ marginLeft: 6 }} />
                )}
                {chat.pinned && (
                  <Ionicons name="pin" size={14} color={theme.textSecondary} style={{ marginLeft: 6 }} />
                )}
                {chat.unreadCount > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadBadgeText}>{chat.unreadCount}</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      );
    }

    if (item.kind === 'group') {
      const group = item.data;
      const lastMessage = group.messages[group.messages.length - 1];
      return (
        <TouchableOpacity style={styles.chatRow} onPress={() => openItem(item)}>
          <Avatar name={group.name} color={theme.primary} image={groupAvatarImage} />
          <View style={styles.chatInfo}>
            <View style={styles.chatTopRow}>
              <Text style={styles.chatName}>{group.name}</Text>
              <Text style={styles.chatTime}>{lastMessage?.time || ''}</Text>
            </View>
            <Text style={styles.chatPreview} numberOfLines={1}>
              {lastMessage ? lastMessage.text : `${group.memberIds.length} أعضاء`}
            </Text>
          </View>
        </TouchableOpacity>
      );
    }

    const channel = item.data;
    const lastPost = channel.posts[channel.posts.length - 1];
    return (
      <TouchableOpacity style={styles.chatRow} onPress={() => openItem(item)}>
        <Avatar name={channel.name} color={theme.primary} image={channelAvatarImage} />
        <View style={styles.chatInfo}>
          <View style={styles.chatTopRow}>
            <Text style={styles.chatName}>{channel.name}</Text>
            <Text style={styles.chatTime}>{lastPost?.time || ''}</Text>
          </View>
          <Text style={styles.chatPreview} numberOfLines={1}>
            {lastPost?.text || lastPost?.caption || (lastPost?.type === 'image' ? 'صورة' : `${channel.subscribers} مشترك`)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* الهيدر: العنوان + أيقونات البحث والإعدادات */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Ionicons name="settings-outline" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>المحادثات</Text>
        <TouchableOpacity onPress={() => navigation.navigate('GlobalSearch')}>
          <Ionicons name="search" size={22} color={theme.text} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={combinedData}
        keyExtractor={(item) => item.kind + '-' + item.data.id}
        renderItem={renderItem}
      />

      {/* زر إنشاء رسالة جديدة */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('NewMessage')}
      >
        <Ionicons name="create" size={26} color="#fff" />
      </TouchableOpacity>

      {/* وصول سريع لجهات الاتصال */}
      <TouchableOpacity
        style={styles.contactsShortcut}
        onPress={() => navigation.navigate('Contacts')}
      >
        <Ionicons name="people" size={20} color={theme.primary} />
        <Text style={styles.contactsShortcutText}>جهات الاتصال</Text>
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
    paddingHorizontal: 16,
    paddingTop: 54,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  headerTitle: { fontSize: Math.max(10, 20 + fontSize - 16), fontWeight: '700', color: theme.text },
  chatRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  chatInfo: {
    flex: 1,
    marginRight: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    paddingBottom: 10,
  },
  chatTopRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', marginBottom: 4 },
  chatName: { fontSize: Math.max(10, 16 + fontSize - 16), fontWeight: '600', color: theme.text },
  chatTime: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary },
  chatBottomRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' },
  chatPreview: { flex: 1, color: theme.textSecondary, fontSize: Math.max(10, 14 + fontSize - 16), textAlign: 'right' },
  badgesRow: { flexDirection: 'row-reverse', alignItems: 'center' },
  unreadBadge: {
    backgroundColor: theme.unreadBadge,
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
    backgroundColor: theme.primary,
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
  contactsShortcutText: { fontSize, color: theme.primary, marginRight: 6, fontWeight: '600' },
});
