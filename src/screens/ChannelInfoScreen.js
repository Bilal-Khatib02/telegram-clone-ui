import React from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import { channelAvatarImage } from '../data/mockData';
import Avatar from '../components/Avatar';

// شاشة 17: Channel Info
// صورة القناة، اسمها، وصفها، رابطها العام، عدد المشتركين + مفتاح الإشعارات
// مفتاح الإشعارات هون محفوظ فعلياً بـ channel.muted (مش حالة محلية
// بتنسى حالها لما ترجع عالشاشة)
export default function ChannelInfoScreen({ route, navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { channelId } = route.params;
  const { getChannelById, toggleChannelMute } = useMockData();
  const channel = getChannelById(channelId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <Avatar name={channel.name} color={theme.primary} image={channelAvatarImage} size={90} />
        <Text style={styles.name}>{channel.name}</Text>
        <Text style={styles.desc}>{channel.description}</Text>
        <Text style={styles.link}>{channel.publicLink}</Text>
        <Text style={styles.subscribers}>{channel.subscribers} مشترك</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>الإشعارات</Text>
          <Switch trackColor={{ true: theme.primary, false: theme.border }} value={!channel.muted} onValueChange={() => toggleChannelMute(channel.id)} />
        </View>
      </View>

      <TouchableOpacity
        style={styles.actionRow}
        onPress={() => navigation.navigate('ChannelFeed', { channelId })}
      >
        <Ionicons name="arrow-undo-outline" size={20} color={theme.primary} />
        <Text style={styles.actionText}>الرجوع لمنشورات القناة</Text>
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: { paddingTop: 50, paddingHorizontal: 16, paddingBottom: 8 },
  profileSection: { alignItems: 'center', paddingVertical: 10 },
  name: { fontSize: Math.max(10, 19 + fontSize - 16), fontWeight: '700', color: theme.text, marginTop: 12 },
  desc: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, marginTop: 6, textAlign: 'center', paddingHorizontal: 30 },
  link: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.primary, marginTop: 6 },
  subscribers: { fontSize: Math.max(10, 12 + fontSize - 16), color: theme.textSecondary, marginTop: 4 },
  infoSection: {
    marginTop: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.border,
  },
  infoRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  infoLabel: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.textSecondary },
  actionRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  actionText: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.primary, fontWeight: '600' },
});
