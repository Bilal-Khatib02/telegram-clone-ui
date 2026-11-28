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
    const newGroup = {
      id: 'g' + Date.now(),
      name,
      description: '',
      memberIds,
      adminId: 'me',
      messages: [],
    };
    setGroups((prev) => [...prev, newGroup]);
    return newGroup.id;
  };

  const createChannel = (name, description) => {
    const newChannel = {
      id: 'ch' + Date.now(),
      name,
      description,
      publicLink: 't.me/' + name.replace(/\s+/g, '_').toLowerCase(),
      subscribers: 1,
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
