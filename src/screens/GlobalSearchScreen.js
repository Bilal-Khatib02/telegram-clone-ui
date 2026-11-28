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
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';

// شاشة 5: Global Search
// بتفلتر البيانات المحلية أثناء الكتابة، وبتقسم النتائج لقسمين:
// محادثات (مطابقة اسم جهة الاتصال) ورسائل (مطابقة نص الرسالة)
export default function GlobalSearchScreen({ navigation }) {
  const { privateChats, getContactById } = useMockData();
  const [query, setQuery] = useState('');

  const { chatMatches, messageMatches } = useMemo(() => {
    if (!query.trim()) return { chatMatches: [], messageMatches: [] };
    const q = query.trim().toLowerCase();

    const chatMatches = privateChats.filter((chat) => {
      const contact = getContactById(chat.contactId);
      return contact?.name.toLowerCase().includes(q);
    });

    const messageMatches = [];
    privateChats.forEach((chat) => {
      const contact = getContactById(chat.contactId);
      chat.messages.forEach((msg) => {
        if (msg.text.toLowerCase().includes(q)) {
          messageMatches.push({ chatId: chat.id, contact, message: msg });
        }
      });
    });

    return { chatMatches, messageMatches };
  }, [query, privateChats]);

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={lightTheme.textSecondary} />
        <TextInput
          style={styles.input}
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
        <Text style={styles.hint}>اكتب اسم جهة اتصال أو جزء من رسالة للبحث</Text>
      ) : (
        <FlatList
          data={[
            { type: 'header', title: 'محادثات', key: 'h1' },
            ...chatMatches.map((c) => ({ type: 'chat', data: c, key: 'c' + c.id })),
            { type: 'header', title: 'رسائل', key: 'h2' },
            ...messageMatches.map((m) => ({
              type: 'message',
              data: m,
              key: 'm' + m.message.id,
            })),
          ]}
          keyExtractor={(item) => item.key}
          renderItem={({ item }) => {
            if (item.type === 'header') {
              return <Text style={styles.sectionHeader}>{item.title}</Text>;
            }
            if (item.type === 'chat') {
              const contact = getContactById(item.data.contactId);
              return (
                <TouchableOpacity
                  style={styles.row}
                  onPress={() =>
                    navigation.replace('PrivateChat', { chatId: item.data.id })
                  }
                >
                  <Avatar name={contact.name} color={contact.avatarColor} size={36} />
                  <Text style={styles.rowText}>{contact.name}</Text>
                </TouchableOpacity>
              );
            }
            return (
              <TouchableOpacity
                style={styles.row}
                onPress={() =>
                  navigation.replace('PrivateChat', { chatId: item.data.chatId })
                }
              >
                <Avatar name={item.data.contact.name} color={item.data.contact.avatarColor} size={36} />
                <View>
                  <Text style={styles.rowText}>{item.data.contact.name}</Text>
                  <Text style={styles.rowSub} numberOfLines={1}>
                    {item.data.message.text}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightTheme.background },
  searchBar: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 54,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  input: { flex: 1, fontSize: 14, textAlign: 'right', color: lightTheme.text },
  cancelText: { color: lightTheme.primary, fontSize: 14 },
  hint: { textAlign: 'center', color: lightTheme.textSecondary, marginTop: 30, fontSize: 13 },
  sectionHeader: {
    fontSize: 12,
    color: lightTheme.primary,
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
  rowText: { fontSize: 14, color: lightTheme.text, textAlign: 'right' },
  rowSub: { fontSize: 12, color: lightTheme.textSecondary, textAlign: 'right' },
});
