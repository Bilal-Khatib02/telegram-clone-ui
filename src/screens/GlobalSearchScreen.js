import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import { groupAvatarImage, channelAvatarImage } from '../data/mockData';
import Avatar from '../components/Avatar';

// شاشة 5: Global Search
// بتفلتر البيانات المحلية أثناء الكتابة، وبتقسم النتائج لقسمين:
// محادثات (مطابقة اسم جهة اتصال/مجموعة/قناة) ورسائل (مطابقة نص الرسالة
// بالمحادثات الخاصة وبرسائل المجموعات مع بعض)
export default function GlobalSearchScreen({ navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { privateChats, groups, channels, getContactById } = useMockData();
  const [query, setQuery] = useState('');

  const { chatMatches, messageMatches } = useMemo(() => {
    if (!query.trim()) return { chatMatches: [], messageMatches: [] };
    const q = query.trim().toLowerCase();

    // محادثات خاصة مطابقة بالاسم
    const privateMatches = privateChats
      .filter((chat) => getContactById(chat.contactId)?.name.toLowerCase().includes(q))
      .map((chat) => ({
        navTarget: { screen: 'PrivateChat', params: { chatId: chat.id } },
        name: getContactById(chat.contactId).name,
        color: getContactById(chat.contactId).avatarColor,
        image: getContactById(chat.contactId).avatarImage,
        key: 'pc' + chat.id,
      }));

    // مجموعات مطابقة بالاسم
    const groupMatches = groups
      .filter((g) => g.name.toLowerCase().includes(q))
      .map((g) => ({
        navTarget: { screen: 'GroupChat', params: { groupId: g.id } },
        name: g.name,
        color: theme.primary,
        image: groupAvatarImage,
        key: 'g' + g.id,
      }));

    // قنوات مطابقة بالاسم
    const channelMatches = channels
      .filter((ch) => ch.name.toLowerCase().includes(q))
      .map((ch) => ({
        navTarget: { screen: 'ChannelFeed', params: { channelId: ch.id } },
        name: ch.name,
        color: theme.primary,
        image: channelAvatarImage,
        key: 'ch' + ch.id,
      }));

    const chatMatches = [...privateMatches, ...groupMatches, ...channelMatches];

    // رسائل مطابقة بالنص: بالمحادثات الخاصة وبرسائل المجموعات كمان
    const messageMatches = [];
    privateChats.forEach((chat) => {
      const contact = getContactById(chat.contactId);
      chat.messages.forEach((msg) => {
        if (msg.text.toLowerCase().includes(q)) {
          messageMatches.push({
            navTarget: { screen: 'PrivateChat', params: { chatId: chat.id } },
            name: contact.name,
            color: contact.avatarColor,
            image: contact.avatarImage,
            text: msg.text,
            key: ["private", chat.id, msg.id].join(":"),
          });
        }
      });
    });
    groups.forEach((group) => {
      group.messages.forEach((msg) => {
        if (msg.text.toLowerCase().includes(q)) {
          messageMatches.push({
            navTarget: { screen: 'GroupChat', params: { groupId: group.id } },
            name: group.name,
            color: theme.primary,
            image: groupAvatarImage,
            text: msg.text,
            key: ["group", group.id, msg.id].join(":"),
          });
        }
      });
    });

    return { chatMatches, messageMatches };
  }, [query, privateChats, groups, channels]);

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={theme.textSecondary} />
        <TextInput
          style={styles.input}
          placeholderTextColor={theme.textSecondary}
          placeholder="بحث..."
          value={query}
          onChangeText={setQuery}
          autoFocus
        />
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>إلغاء</Text>
        </TouchableOpacity>
      </View>

      {query.trim() === '' ? (
        <Text style={styles.hint}>اكتب اسم جهة اتصال/مجموعة/قناة أو جزء من رسالة للبحث</Text>
      ) : (
        <FlatList
          data={[
            { type: 'header', title: 'محادثات', key: 'h1' },
            ...chatMatches.map((c) => ({ type: 'chat', data: c, key: c.key })),
            { type: 'header', title: 'رسائل', key: 'h2' },
            ...messageMatches.map((m) => ({ type: 'message', data: m, key: m.key })),
          ]}
          keyExtractor={(item) => item.key}
          renderItem={({ item }) => {
            if (item.type === 'header') {
              return <Text style={styles.sectionHeader}>{item.title}</Text>;
            }

            const { navTarget, name, color, image } = item.data;
            return (
              <TouchableOpacity
                style={styles.row}
                onPress={() => navigation.replace(navTarget.screen, navTarget.params)}
              >
                <Avatar name={name} color={color} image={image} size={36} />
                <View>
                  <Text style={styles.rowText}>{name}</Text>
                  {item.type === 'message' && (
                    <Text style={styles.rowSub} numberOfLines={1}>
                      {item.data.text}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  searchBar: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 54,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  input: { flex: 1, fontSize: Math.max(10, 14 + fontSize - 16), textAlign: 'right', color: theme.text },
  cancelText: { color: theme.primary, fontSize: Math.max(10, 14 + fontSize - 16) },
  hint: { textAlign: 'center', color: theme.textSecondary, marginTop: 30, fontSize: Math.max(10, 13 + fontSize - 16) },
  sectionHeader: {
    fontSize: Math.max(10, 12 + fontSize - 16),
    color: theme.primary,
    fontWeight: '700',
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 4,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  rowText: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.text, textAlign: 'right' },
  rowSub: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, textAlign: 'right' },
});
