import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';
import { channelPostImage, channelAvatarImage } from '../data/mockData';
import Avatar from '../components/Avatar';

// شاشة 16: Channel Feed
// اسم القناة وعدد المشتركين + منشورات (نص أو صورة) مع الوقت وعدد المشاهدات وزر تفاعل
export default function ChannelFeedScreen({ route, navigation }) {
  const { channelId } = route.params;
  const { getChannelById, toggleLikePost } = useMockData();
  const channel = getChannelById(channelId);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => navigation.navigate('ChannelInfo', { channelId })}
      >
        <Ionicons
          name="chevron-forward"
          size={22}
          color={lightTheme.text}
          onPress={() => navigation.goBack()}
        />
        <Avatar name={channel.name} color={lightTheme.primary} image={channelAvatarImage} size={34} />
        <View style={{ marginRight: 8, flex: 1 }}>
          <Text style={styles.headerName}>{channel.name}</Text>
          <Text style={styles.headerStatus}>{channel.subscribers} مشترك</Text>
        </View>
      </TouchableOpacity>

      <FlatList
        data={channel.posts}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            {item.type === 'image' && (
              <Image source={channelPostImage} style={styles.postImage} resizeMode="cover" />
            )}
            {item.type === 'text' && <Text style={styles.postText}>{item.text}</Text>}
            {item.caption && <Text style={styles.postCaption}>{item.caption}</Text>}

            <View style={styles.postMeta}>
              <View style={styles.reactionRow}>
                {/* زر التفاعل شغال فعلياً: بيزيد/بينقص العداد وبيغيّر لون القلب */}
                <TouchableOpacity
                  style={styles.likeButton}
                  onPress={() => toggleLikePost(channel.id, item.id)}
                >
                  <Ionicons
                    name={item.likedByMe ? 'heart' : 'heart-outline'}
                    size={16}
                    color={item.likedByMe ? '#E24B4A' : lightTheme.textSecondary}
                  />
                  <Text style={styles.metaText}>{item.likes}</Text>
                </TouchableOpacity>
                <View style={styles.likeButton}>
                  <Ionicons name="eye-outline" size={16} color={lightTheme.textSecondary} />
                  <Text style={styles.metaText}>{item.views}</Text>
                </View>
              </View>
              <Text style={styles.metaText}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </View>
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
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  postText: { fontSize: 14, color: lightTheme.text, textAlign: 'right', lineHeight: 20 },
  postImage: { height: 150, backgroundColor: '#D9D9D9', borderRadius: 8, marginBottom: 8 },
  postCaption: { fontSize: 12, color: lightTheme.textSecondary, textAlign: 'right', marginTop: 6 },
  postMeta: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  reactionRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 10 },
  likeButton: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, color: lightTheme.textSecondary },
});
