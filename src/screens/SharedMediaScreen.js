import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';

const TABS = ['media', 'files', 'links'];
const TAB_LABELS = { media: 'الوسائط', files: 'الملفات', links: 'الروابط' };

// شاشة 10: Shared Media
// ثلاث تبويبات: Media (شبكة صور)، Files (قائمة ملفات)، Links (معاينات روابط)
//
// الوسائط (media) هون مأخوذة من نفس المحادثة/المجموعة اللي فتحنا
// منها الشاشة (chat.media أو group.media)، مش نفس الصور الموحّدة لكل
// محادثة — هيك كل محادثة أو مجموعة إلها صورها الخاصة فعلاً
export default function SharedMediaScreen({ route, navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { title, chatId, groupId } = route.params;
  const { getPrivateChatById, getGroupById } = useMockData();
  const [activeTab, setActiveTab] = useState('media');

  const chat = chatId ? getPrivateChatById(chatId) : null;
  const group = groupId ? getGroupById(groupId) : null;
  const { media = [], files = [], links = [] } = chat ?? group ?? {};

  const renderContent = () => {
    if (activeTab === 'media') {
      if (media.length === 0) {
        return <Text style={styles.emptyText}>ما في وسائط مشتركة بهاي المحادثة لسا</Text>;
      }
      return (
        <FlatList
          key="media"
          data={media}
          numColumns={3}
          keyExtractor={(item, index) => 'media-' + index}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.mediaThumb}
              onPress={() =>
                navigation.navigate('MediaViewer', {
                  images: media,
                  startIndex: index,
                  
                })
              }
            >
              <Image source={item.source} style={styles.mediaThumbImage} />
            </TouchableOpacity>
          )}
        />
      );
    }

    if (activeTab === 'files') {
      return (
        <FlatList
          key="files"
          data={files}
          ListEmptyComponent={<Text style={styles.emptyText}>ما في ملفات مشتركة</Text>}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.fileRow}>
              <Ionicons name="document-text-outline" size={24} color={theme.primary} />
              <View style={{ marginRight: 10 }}>
                <Text style={styles.fileName}>{item.name}</Text>
                <Text style={styles.fileSize}>{item.size}</Text>
              </View>
            </View>
          )}
        />
      );
    }

    return (
      <FlatList
        key="links"
        data={links}
        ListEmptyComponent={<Text style={styles.emptyText}>ما في روابط مشتركة</Text>}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.fileRow}>
            <Ionicons name="link-outline" size={24} color={theme.primary} />
            <View style={{ marginRight: 10 }}>
              <Text style={styles.fileName}>{item.title}</Text>
              <Text style={styles.fileSize}>{item.url}</Text>
            </View>
          </View>
        )}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {TAB_LABELS[tab]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {renderContent()}
    </View>
  );
}

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: Math.max(10, 16 + fontSize - 16), fontWeight: '600', color: theme.text },
  tabs: { flexDirection: 'row-reverse', borderBottomWidth: 1, borderBottomColor: theme.border },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabActive: { borderBottomWidth: 2, borderBottomColor: theme.primary },
  tabText: { fontSize: Math.max(10, 13 + fontSize - 16), color: theme.textSecondary },
  tabTextActive: { color: theme.primary, fontWeight: '600' },
  mediaThumb: {
    flex: 1 / 3,
    aspectRatio: 1,
    margin: 1.5,
    backgroundColor: theme.placeholder,
  },
  mediaThumbImage: { width: '100%', height: '100%' },
  fileRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  fileName: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.text, textAlign: 'right' },
  fileSize: { fontSize: 11, color: theme.textSecondary, textAlign: 'right' },
  emptyText: { textAlign: 'center', color: theme.textSecondary, marginTop: 30, fontSize: Math.max(10, 13 + fontSize - 16) },
});


