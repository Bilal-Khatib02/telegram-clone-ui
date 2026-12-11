import React, { useMemo } from 'react';
import { View, Text, SectionList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';

// شاشة 6: Contacts
// قائمة جهات الاتصال مرتبة أبجدياً (بأحرف عربية)، والضغط على أي وحدة
// يفتح محادثة خاصة معها (أو ينشئ وحدة جديدة إذا ما كانت موجودة أصلاً)
export default function ContactsScreen({ navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { contacts, getOrCreatePrivateChatByContact } = useMockData();

  const sections = useMemo(() => {
    const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    const groups = {};
    sorted.forEach((c) => {
      const letter = c.name.charAt(0);
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(c);
    });
    return Object.keys(groups)
      .sort((a, b) => a.localeCompare(b, 'ar'))
      .map((letter) => ({ title: letter, data: groups[letter] }));
  }, [contacts]);

  const openChatWith = (contactId) => {
    const chatId = getOrCreatePrivateChatByContact(contactId);
    navigation.navigate('PrivateChat', { chatId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>جهات الاتصال</Text>
        <View style={{ width: 24 }} />
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => openChatWith(item.id)}>
            <Avatar name={item.name} color={item.avatarColor} image={item.avatarImage} size={40} />
            <View>
              <Text style={styles.rowName}>{item.name}</Text>
              <Text style={styles.rowStatus}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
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
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  headerTitle: { fontSize: Math.max(10, 17 + fontSize - 16), fontWeight: '700', color: theme.text },
  sectionHeader: {
    fontSize: Math.max(10, 13 + fontSize - 16),
    fontWeight: '700',
    color: theme.primary,
    backgroundColor: theme.surface,
    paddingHorizontal: 16,
    paddingVertical: 4,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  rowName: { fontSize: Math.max(10, 15 + fontSize - 16), color: theme.text, textAlign: 'right' },
  rowStatus: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, textAlign: 'right' },
});
