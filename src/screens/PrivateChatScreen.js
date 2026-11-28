import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';
import MessageBubble from '../components/MessageBubble';

// شاشة 8: Private Chat
// بتاخد chatId من الشاشة اللي قبلها (ChatList) وبتعرض رسائل هاي المحادثة بالذات
// تمام زي ما طلب المشروع: "ظهور نفس جهة الاتصال بشكل صحيح بين الشاشات المرتبطة"
export default function PrivateChatScreen({ route, navigation }) {
  const { chatId } = route.params;
  const { getPrivateChatById, getContactById, sendMessageToChat } = useMockData();
  const [text, setText] = useState('');

  const chat = getPrivateChatById(chatId);
  const contact = getContactById(chat.contactId);

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessageToChat(chatId, text.trim());
    setText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* الهيدر: الضغط عليه يفتح بروفايل نفس جهة الاتصال */}
      <TouchableOpacity
        style={styles.header}
        onPress={() =>
          navigation.navigate('ContactProfile', { contactId: contact.id, chatId })
        }
      >
        <Ionicons name="chevron-forward" size={22} color={lightTheme.text} onPress={() => navigation.goBack()} />
        <Avatar name={contact.name} color={contact.avatarColor} image={contact.avatarImage} size={34} />
        <View style={{ marginRight: 8, flex: 1 }}>
          <Text style={styles.headerName}>{contact.name}</Text>
          <Text style={styles.headerStatus}>{contact.status}</Text>
        </View>
      </TouchableOpacity>

      <FlatList
        data={chat.messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => (
          <MessageBubble
            text={item.text}
            time={item.time}
            fromMe={item.fromMe}
            read={item.read}
          />
        )}
      />

      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          placeholder="اكتب رسالة..."
          value={text}
          onChangeText={setText}
          multiline
        />
        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightTheme.chatBackground },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingTop: 50,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  headerName: { fontSize: 15, fontWeight: '600', color: lightTheme.text, textAlign: 'right' },
  headerStatus: { fontSize: 11, color: lightTheme.textSecondary, textAlign: 'right' },
  composer: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-end',
    backgroundColor: '#fff',
    padding: 8,
  },
  input: {
    flex: 1,
    backgroundColor: lightTheme.chatBackground,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    textAlign: 'right',
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: lightTheme.primary,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
});
