import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import PhoneNumberScreen from '../screens/PhoneNumberScreen';
import VerificationScreen from '../screens/VerificationScreen';
import ChatListScreen from '../screens/ChatListScreen';
import PrivateChatScreen from '../screens/PrivateChatScreen';
import ContactProfileScreen from '../screens/ContactProfileScreen';
import SharedMediaScreen from '../screens/SharedMediaScreen';
import MediaViewerScreen from '../screens/MediaViewerScreen';
import GlobalSearchScreen from '../screens/GlobalSearchScreen';
import ContactsScreen from '../screens/ContactsScreen';
import NewMessageScreen from '../screens/NewMessageScreen';
import GroupChatScreen from '../screens/GroupChatScreen';
import GroupInfoScreen from '../screens/GroupInfoScreen';
import SelectMembersScreen from '../screens/SelectMembersScreen';
import GroupDetailsScreen from '../screens/GroupDetailsScreen';
import ChannelFeedScreen from '../screens/ChannelFeedScreen';
import ChannelInfoScreen from '../screens/ChannelInfoScreen';
import NewChannelScreen from '../screens/NewChannelScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ChatAppearanceScreen from '../screens/ChatAppearanceScreen';

import useAppearance from '../theme/useAppearance';

const Stack = createNativeStackNavigator();

// كل الـ20 شاشة مربوطة ببعض هون. كل شاشة بتفتح اللي بعدها بـ
// navigation.navigate('اسم الشاشة', { params }).
export default function AppNavigator() {
  const { theme, dark } = useAppearance();
  const base = dark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    colors: { ...base.colors, primary: theme.primary, background: theme.background,
      card: theme.background, text: theme.text, border: theme.border, notification: theme.primary },
  };
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{ headerShown: false }}
      >
        {/* التسجيل */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
        <Stack.Screen name="Verification" component={VerificationScreen} />

        {/* الأساسيات */}
        <Stack.Screen name="ChatList" component={ChatListScreen} />
        <Stack.Screen name="GlobalSearch" component={GlobalSearchScreen} />
        <Stack.Screen name="Contacts" component={ContactsScreen} />
        <Stack.Screen name="NewMessage" component={NewMessageScreen} />

        {/* المحادثة الخاصة */}
        <Stack.Screen name="PrivateChat" component={PrivateChatScreen} />
        <Stack.Screen name="ContactProfile" component={ContactProfileScreen} />
        <Stack.Screen name="SharedMedia" component={SharedMediaScreen} />
        <Stack.Screen name="MediaViewer" component={MediaViewerScreen} />

        {/* المجموعات */}
        <Stack.Screen name="GroupChat" component={GroupChatScreen} />
        <Stack.Screen name="GroupInfo" component={GroupInfoScreen} />
        <Stack.Screen name="SelectMembers" component={SelectMembersScreen} />
        <Stack.Screen name="GroupDetails" component={GroupDetailsScreen} />

        {/* القنوات */}
        <Stack.Screen name="ChannelFeed" component={ChannelFeedScreen} />
        <Stack.Screen name="ChannelInfo" component={ChannelInfoScreen} />
        <Stack.Screen name="NewChannel" component={NewChannelScreen} />

        {/* الإعدادات والمظهر */}
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="ChatAppearance" component={ChatAppearanceScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
