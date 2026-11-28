import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';

// شاشة 1: Welcome
// شعار بسيط + نص تعريفي + زر "ابدأ المراسلة" يوديك على شاشة إدخال الرقم
export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.logoCircle}>
        <Ionicons name="paper-plane" size={64} color="#fff" />
      </View>

      <Text style={styles.title}>Telegram Clone</Text>
      <Text style={styles.subtitle}>
        هاد تطبيق تجريبي (Demo) لعرض واجهة شبيهة بتلجرام{'\n'}
        كل البيانات وهمية ومحلية بالكامل
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('PhoneNumber')}
      >
        <Text style={styles.buttonText}>ابدأ المراسلة</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: lightTheme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: lightTheme.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 48,
  },
  button: {
    backgroundColor: lightTheme.primary,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 28,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
