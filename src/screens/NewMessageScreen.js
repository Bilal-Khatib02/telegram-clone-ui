import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';

// شاشة 7: New Message
// فيها خيارين (مجموعة جديدة / قناة جديدة) + قائمة جهات الاتصال
// كل خيار بيوديك على شاشته الصح
export default function NewMessageScreen({ navigation }) {
  const { contacts, getOrCreatePrivateChatByContact } = useMockData();

  const openChatWith = (contactId) => {
    const chatId = getOrCreatePrivateChatByContact(contactId);
    navigation.navigate('PrivateChat', { chatId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={lightTheme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>رسالة جديدة</Text>
        <View style={{ width: 24 }} />
      </View>

      <TouchableOpacity
        style={styles.optionRow}
        onPress={() => navigation.navigate('SelectMembers')}
      >
        <View style={[styles.optionIcon, { backgroundColor: lightTheme.primary }]}>
          <Ionicons name="people" size={20} color="#fff" />
        </View>
        <Text style={styles.optionText}>مجموعة جديدة</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.optionRow}
        onPress={() => navigation.navigate('NewChannel')}
      >
        <View style={[styles.optionIcon, { backgroundColor: lightTheme.primary }]}>
          <Ionicons name="megaphone" size={20} color="#fff" />
        </View>
        <Text style={styles.optionText}>قناة جديدة</Text>
      </TouchableOpacity>

      <Text style={styles.sectionLabel}>جهات الاتصال</Text>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.contactRow} onPress={() => openChatWith(item.id)}>
            <Avatar name={item.name} color={item.avatarColor} image={item.avatarImage} size={38} />
            <Text style={styles.contactName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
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
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: lightTheme.text },
  optionRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  optionIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  optionText: { fontSize: 15, color: lightTheme.primary, fontWeight: '600' },
  sectionLabel: {
    fontSize: 12,
    color: lightTheme.textSecondary,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 6,
    textAlign: 'right',
  },
  contactRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  contactName: { fontSize: 14, color: lightTheme.text, textAlign: 'right' },
});
