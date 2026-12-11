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
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';
import MessageBubble from '../components/MessageBubble';
import { groupAvatarImage } from '../data/mockData';

// ألوان ثابتة لأسماء المرسلين بالمجموعة (كل عضو بلون مختلف)
const NAME_COLORS = ['#E85C9E', '#3DB86F', '#F2A93B', '#9D6FE0', '#2AABEE'];

// شاشة 12: Group Chat
// بتعرض محادثة فيها عدة مشاركين، كل وحد باسمه ولونه المميز، مع فاصل تاريخ
export default function GroupChatScreen({ route, navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { groupId } = route.params;
  const { getGroupById, getContactById, sendMessageToGroup } = useMockData();
  const [text, setText] = useState('');

  const group = getGroupById(groupId);

  const getSenderInfo = (senderId) => {
    if (senderId === 'me') return { name: 'أنا', color: theme.primary };
    const contact = getContactById(senderId);
    const colorIndex = group.memberIds.indexOf(senderId) % NAME_COLORS.length;
    return { name: contact?.name || 'مجهول', color: NAME_COLORS[colorIndex] };
  };

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessageToGroup(groupId, text.trim());
    setText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableOpacity
        style={styles.header}
        onPress={() => navigation.navigate('GroupInfo', { groupId })}
      >
        <Ionicons
          name="chevron-forward"
          size={22}
          color={theme.text}
          onPress={() => navigation.goBack()}
        />
        <Avatar name={group.name} color={theme.primary} image={groupAvatarImage} size={34} />
        <View style={{ marginRight: 8, flex: 1 }}>
          <Text style={styles.headerName}>{group.name}</Text>
          <Text style={styles.headerStatus}>{group.memberIds.length} أعضاء</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.dateSeparator}>
        <Text style={styles.dateText}>اليوم</Text>
      </View>

      <FlatList
        data={group.messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ paddingVertical: 6 }}
        renderItem={({ item }) => {
          const sender = getSenderInfo(item.fromMe ? 'me' : item.senderId);
          return (
            <MessageBubble
              text={item.text}
              time={item.time}
              fromMe={item.fromMe}
              senderName={sender.name}
              senderColor={sender.color}
            />
          );
        }}
      />

      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          placeholderTextColor={theme.textSecondary}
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

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.chatBackground },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: theme.background,
    paddingHorizontal: 12,
    paddingTop: 50,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  headerName: { fontSize: Math.max(10, 15 + fontSize - 16), fontWeight: '600', color: theme.text, textAlign: 'right' },
  headerStatus: { fontSize: 11, color: theme.textSecondary, textAlign: 'right' },
  dateSeparator: { alignItems: 'center', paddingVertical: 8 },
  dateText: {
    fontSize: 11,
    color: theme.textSecondary,
    backgroundColor: theme.background,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  composer: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-end',
    backgroundColor: theme.background,
    padding: 8,
  },
  input: { color: theme.text,
    flex: 1,
    backgroundColor: theme.chatBackground,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: Math.max(10, 14 + fontSize - 16),
    textAlign: 'right',
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: theme.primary,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
});
