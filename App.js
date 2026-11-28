import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { MockDataProvider } from './src/data/MockDataContext';
import AppNavigator from './src/navigation/AppNavigator';

// نقطة انطلاق التطبيق:
// 1) MockDataProvider يلف كل التطبيق عشان أي شاشة تقدر توصل للبيانات المشتركة
// 2) AppNavigator يتحكم بالتنقل بين الشاشات
export default function App() {
  return (
    <MockDataProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </MockDataProvider>
  );
}
