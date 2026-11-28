import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import PhoneNumberScreen from '../screens/PhoneNumberScreen';
import VerificationScreen from '../screens/VerificationScreen';
import ChatListScreen from '../screens/ChatListScreen';
import PrivateChatScreen from '../screens/PrivateChatScreen';
import ContactProfileScreen from '../screens/ContactProfileScreen';
import SharedMediaScreen from '../screens/SharedMediaScreen';
import MediaViewerScreen from '../screens/MediaViewerScreen';

const Stack = createNativeStackNavigator();

// هون بنربط الشاشات ببعض. كل ما بنينا شاشة جديدة (زي Private Chat أو
// Contacts)، منضيفها هون كـ <Stack.Screen /> ومنربطها بالتنقل من الشاشة
// اللي قبلها (navigation.navigate('اسم الشاشة')).
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
        <Stack.Screen name="Verification" component={VerificationScreen} />
        <Stack.Screen name="ChatList" component={ChatListScreen} />
        <Stack.Screen name="PrivateChat" component={PrivateChatScreen} />
        <Stack.Screen name="ContactProfile" component={ContactProfileScreen} />
        <Stack.Screen name="SharedMedia" component={SharedMediaScreen} />
        <Stack.Screen name="MediaViewer" component={MediaViewerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
