import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';

// شاشة 1: Welcome
// شعار بسيط + نص تعريفي + زر "ابدأ المراسلة" يوديك على شاشة إدخال الرقم
export default function WelcomeScreen({ navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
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

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: Math.max(10, 26 + fontSize - 16),
    fontWeight: '700',
    color: theme.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: Math.max(10, 14 + fontSize - 16),
    color: theme.textSecondary,
    textAlign: 'center',
    lineHeight: Math.max(14, 22 + fontSize - 16),
    marginBottom: 48,
  },
  button: {
    backgroundColor: theme.primary,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 28,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: Math.max(10, 16 + fontSize - 16),
    fontWeight: '600',
  },
});
