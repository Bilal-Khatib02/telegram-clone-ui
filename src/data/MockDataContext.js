// هاد هو "المخزن المشترك" اللي حكينا عنه.
// أي شاشة بدها تقرأ بيانات (جهات اتصال، محادثات...) أو تغيّرها
// (ترسل رسالة، تنشئ مجموعة، تغيّر الثيم) بتستخدم useMockData() من هون.
// هيك لما تتغير البيانات بشاشة، كل الشاشات التانية بتشوف نفس التغيير فوراً.

import React, { createContext, useContext, useState } from 'react';
import {
  initialContacts,
  initialPrivateChats,
  initialGroups,
  initialChannels,
  currentUser,
} from './mockData';

const MockDataContext = createContext(null);

// رمز التحقق التجريبي الثابت — نفس الرمز المذكور بملف الـ README
export const DEMO_VERIFICATION_CODE = '12345';

export function MockDataProvider({ children }) {
  const [contacts] = useState(initialContacts);
  const [privateChats, setPrivateChats] = useState(initialPrivateChats);
  const [groups, setGroups] = useState(initialGroups);
  const [channels, setChannels] = useState(initialChannels);
  const [user, setUser] = useState(currentUser);

  // إعدادات المظهر (تستخدم بشاشة Chat Appearance ومحفوظة هون
  // عشان تنطبق على كل التطبيق فوراً)
  const [themeMode, setThemeMode] = useState('light'); // 'light' | 'dark'
  const [accentColor, setAccentColor] = useState('#2AABEE');
  const [fontSize, setFontSize] = useState(16);

  // --- دوال مساعدة للقراءة ---
  const getContactById = (id) => contacts.find((c) => c.id === id);

  const getPrivateChatById = (id) => privateChats.find((c) => c.id === id);

  const getGroupById = (id) => groups.find((g) => g.id === id);

  const getChannelById = (id) => channels.find((ch) => ch.id === id);

  // بتدور على محادثة موجودة مع جهة الاتصال، وإذا ما لقت بتنشئ وحدة جديدة فاضية
  // بنستخدمها من شاشة Contacts وNew Message لما تضغط على جهة اتصال
  // ما عندها محادثة سابقة أصلاً
  const getOrCreatePrivateChatByContact = (contactId) => {
    const existing = privateChats.find((c) => c.contactId === contactId);
    if (existing) return existing.id;

    const newChat = {
      id: 'chat' + Date.now(),
      contactId,
      pinned: false,
      muted: false,
      unreadCount: 0,
      media: [],
      messages: [],
    };
    setPrivateChats((prev) => [...prev, newChat]);
    return newChat.id;
  };

  // --- دوال التعديل ---
  const sendMessageToChat = (chatId, text) => {
    setPrivateChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                {
                  id: 'm' + Date.now(),
                  text,
                  fromMe: true,
                  time: 'الآن',
                  read: false,
                },
              ],
            }
          : chat
      )
    );
  };

  const sendMessageToGroup = (groupId, text) => {
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              messages: [
                ...g.messages,
                {
                  id: 'gm' + Date.now(),
                  text,
                  fromMe: true,
                  senderId: 'me',
                  time: 'الآن',
                },
              ],
            }
          : g
      )
    );
  };

  // تنشئ مجموعة جديدة وترجع الـ id متاعها
  // (الشاشة اللي بتنادي هاي الدالة بتستخدم الـ id عشان تنتقل لشاشة المجموعة مباشرة)
  const createGroup = (name, memberIds) => {
    // منضيف 'me' (المستخدم الحالي) لقائمة الأعضاء تلقائياً، لأنه هو
    // اللي عمل المجموعة ولازم يكون عضو فيها (وهو المشرف الافتراضي)
    const allMembers = memberIds.includes('me') ? memberIds : ['me', ...memberIds];
    const newGroup = {
      id: 'g' + Date.now(),
      name,
      description: '',
      memberIds: allMembers,
      adminId: 'me',
      muted: false,
      media: [],
      messages: [],
    };
    setGroups((prev) => [...prev, newGroup]);
    return newGroup.id;
  };

  // تبديل الإعجاب (❤️) على منشور بقناة معينة — بيزيد أو بينقص عدد
  // الإعجابات محلياً حسب حالة المستخدم الحالية
  const toggleLikePost = (channelId, postId) => {
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id !== channelId
          ? ch
          : {
              ...ch,
              posts: ch.posts.map((p) =>
                p.id !== postId
                  ? p
                  : {
                      ...p,
                      likedByMe: !p.likedByMe,
                      likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
                    }
              ),
            }
      )
    );
  };

  // تبديل حالة كتم الإشعارات لمحادثة/مجموعة/قناة معينة، وبتضل محفوظة
  // بالـ state طول ما التطبيق مفتوح (كل واحدة إلها حالة خاصة فيها،
  // مش سويتش عام واحد لكل التطبيق)
  const toggleChatMute = (chatId) => {
    setPrivateChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, muted: !c.muted } : c))
    );
  };

  const toggleGroupMute = (groupId) => {
    setGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, muted: !g.muted } : g))
    );
  };

  const toggleChannelMute = (channelId) => {
    setChannels((prev) =>
      prev.map((ch) => (ch.id === channelId ? { ...ch, muted: !ch.muted } : ch))
    );
  };

  const createChannel = (name, description) => {
    const newChannel = {
      id: 'ch' + Date.now(),
      name,
      description,
      publicLink: 't.me/' + name.replace(/\s+/g, '_').toLowerCase(),
      subscribers: 1,
      muted: false,
      posts: [],
    };
    setChannels((prev) => [...prev, newChannel]);
    return newChannel.id;
  };

  const value = {
    user,
    setUser,
    contacts,
    privateChats,
    groups,
    channels,
    getContactById,
    getPrivateChatById,
    getGroupById,
    getChannelById,
    getOrCreatePrivateChatByContact,
    sendMessageToChat,
    sendMessageToGroup,
    createGroup,
    createChannel,
    toggleLikePost,
    toggleChatMute,
    toggleGroupMute,
    toggleChannelMute,
    // المظهر
    themeMode,
    setThemeMode,
    accentColor,
    setAccentColor,
    fontSize,
    setFontSize,
  };

  return (
    <MockDataContext.Provider value={value}>{children}</MockDataContext.Provider>
  );
}

export function useMockData() {
  const ctx = useContext(MockDataContext);
  if (!ctx) {
    throw new Error('useMockData لازم يستخدم جوا MockDataProvider');
  }
  return ctx;
}
