import React from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';
import { useMockData } from '../data/MockDataContext';
import { channelAvatarImage } from '../data/mockData';
import Avatar from '../components/Avatar';

// شاشة 17: Channel Info
// صورة القناة، اسمها، وصفها، رابطها العام، عدد المشتركين + مفتاح الإشعارات
// مفتاح الإشعارات هون محفوظ فعلياً بـ channel.muted (مش حالة محلية
// بتنسى حالها لما ترجع عالشاشة)
export default function ChannelInfoScreen({ route, navigation }) {
  const { channelId } = route.params;
  const { getChannelById, toggleChannelMute } = useMockData();
  const channel = getChannelById(channelId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={lightTheme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <Avatar name={channel.name} color={lightTheme.primary} image={channelAvatarImage} size={90} />
        <Text style={styles.name}>{channel.name}</Text>
        <Text style={styles.desc}>{channel.description}</Text>
        <Text style={styles.link}>{channel.publicLink}</Text>
        <Text style={styles.subscribers}>{channel.subscribers} مشترك</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>الإشعارات</Text>
          <Switch value={!channel.muted} onValueChange={() => toggleChannelMute(channel.id)} />
        </View>
      </View>

      <TouchableOpacity
        style={styles.actionRow}
        onPress={() => navigation.navigate('ChannelFeed', { channelId })}
      >
        <Ionicons name="arrow-undo-outline" size={20} color={lightTheme.primary} />
        <Text style={styles.actionText}>الرجوع لمنشورات القناة</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightTheme.background },
  header: { paddingTop: 50, paddingHorizontal: 16, paddingBottom: 8 },
  profileSection: { alignItems: 'center', paddingVertical: 10 },
  name: { fontSize: 19, fontWeight: '700', color: lightTheme.text, marginTop: 12 },
  desc: { fontSize: 12, color: lightTheme.textSecondary, marginTop: 6, textAlign: 'center', paddingHorizontal: 30 },
  link: { fontSize: 12, color: lightTheme.primary, marginTop: 6 },
  subscribers: { fontSize: 12, color: lightTheme.textSecondary, marginTop: 4 },
  infoSection: {
    marginTop: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: lightTheme.border,
  },
  infoRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  infoLabel: { fontSize: 14, color: lightTheme.textSecondary },
  actionRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  actionText: { fontSize: 14, color: lightTheme.primary, fontWeight: '600' },
});
