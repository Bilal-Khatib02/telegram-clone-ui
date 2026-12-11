import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image, Modal, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import { channelPostImage, channelAvatarImage } from '../data/mockData';
import Avatar from '../components/Avatar';

// شاشة 16: Channel Feed
// اسم القناة وعدد المشتركين + منشورات (نص أو صورة) مع الوقت وعدد المشاهدات وزر تفاعل
export default function ChannelFeedScreen({ route, navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { channelId } = route.params;
  const { getChannelById, toggleLikePost } = useMockData();
  const channel = getChannelById(channelId);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const selectedPost = channel.posts.find((post) => post.id === selectedPostId);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => navigation.navigate('ChannelInfo', { channelId })}
      >
        <Ionicons
          name="chevron-forward"
          size={22}
          color={theme.text}
          onPress={() => navigation.goBack()}
        />
        <Avatar name={channel.name} color={theme.primary} image={channelAvatarImage} size={34} />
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
                    color={item.likedByMe ? '#E24B4A' : theme.textSecondary}
                  />
                  <Text style={styles.metaText}>{item.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.likeButton} accessibilityRole="button" accessibilityLabel="عرض المنشور كاملاً" hitSlop={8} onPress={() => setSelectedPostId(item.id)}>
                  <Ionicons name="eye-outline" size={16} color={theme.textSecondary} />
                  <Text style={styles.metaText}>{item.views}</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.metaText}>{item.time}</Text>
            </View>
          </View>
        )}
      />
      <Modal visible={!!selectedPost} animationType="slide" onRequestClose={() => setSelectedPostId(null)}>
        <SafeAreaView style={styles.fullPost}>
          <View style={styles.fullPostHeader}>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="إغلاق المنشور" onPress={() => setSelectedPostId(null)} hitSlop={12}>
              <Ionicons name="close" size={26} color={theme.text} />
            </TouchableOpacity>
            <Text style={styles.headerName}>المنشور الكامل</Text>
          </View>
          {selectedPost && (
            <ScrollView contentContainerStyle={{ padding: 16 }}>
              <Text style={styles.headerName}>{channel.name}</Text>
              {selectedPost.type === 'image' && (
                <Image source={channelPostImage} style={styles.fullImage} resizeMode="contain" />
              )}
              {!!selectedPost.text && <Text style={styles.postText}>{selectedPost.text}</Text>}
              {!!selectedPost.caption && <Text style={styles.postText}>{selectedPost.caption}</Text>}
              <View style={styles.postMeta}>
                <Text style={styles.metaText}>{selectedPost.time}</Text>
                <Text style={styles.metaText}>المشاهدات: {selectedPost.views} · الإعجابات: {selectedPost.likes}</Text>
              </View>
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const createStyles = (theme, fontSize) => StyleSheet.create({
  fullPost: { flex: 1, backgroundColor: theme.background, paddingTop: 32 },
  fullPostHeader: { flexDirection: 'row-reverse', alignItems: 'center', gap: 16, padding: 16, borderBottomWidth: 1, borderBottomColor: theme.border },
  fullImage: { width: '100%', height: 340, marginVertical: 16, backgroundColor: theme.chatBackground },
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
  postCard: {
    backgroundColor: theme.background,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  postText: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.text, textAlign: 'right', lineHeight: Math.max(14, 20 + fontSize - 16) },
  postImage: { height: 150, backgroundColor: theme.placeholder, borderRadius: 8, marginBottom: 8 },
  postCaption: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, textAlign: 'right', marginTop: 6 },
  postMeta: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  reactionRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 10 },
  likeButton: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, color: theme.textSecondary },
});
