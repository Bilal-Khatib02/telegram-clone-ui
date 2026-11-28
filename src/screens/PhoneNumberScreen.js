import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';

// قائمة دول وهمية مبسطة (اسم الدولة + رمز الاتصال)
const COUNTRIES = [
  { code: '+970', name: 'فلسطين' },
  { code: '+962', name: 'الأردن' },
  { code: '+20', name: 'مصر' },
  { code: '+966', name: 'السعودية' },
  { code: '+971', name: 'الإمارات' },
  { code: '+32', name: 'بلجيكا' },
];

// شاشة 2: Phone Number
// اختيار الدولة (ورمز الاتصال بيتغير تلقائياً) + حقل الرقم + زر Continue
export default function PhoneNumberScreen({ navigation }) {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [phone, setPhone] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  const handleContinue = () => {
    // بما إنه تسجيل دخول وهمي، منقبل أي رقم (حتى لو فاضي منعبّي رقم افتراضي)
    const finalPhone = phone.trim() || '59 123 4567';
    navigation.navigate('Verification', {
      fullPhone: `${country.code} ${finalPhone}`,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>رقم هاتفك</Text>
      <Text style={styles.subtitle}>
        اختر دولتك وأدخل رقم هاتفك، رح نبعتلك كود تحقق (تجريبي)
      </Text>

      <TouchableOpacity
        style={styles.countrySelector}
        onPress={() => setShowPicker(true)}
      >
        <Text style={styles.countryText}>{country.name}</Text>
        <Ionicons name="chevron-down" size={18} color={lightTheme.textSecondary} />
      </TouchableOpacity>

      <View style={styles.phoneRow}>
        <Text style={styles.dialCode}>{country.code}</Text>
        <TextInput
          style={styles.phoneInput}
          placeholder="59 123 4567"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>متابعة</Text>
      </TouchableOpacity>

      <Modal visible={showPicker} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>اختر الدولة</Text>
          <FlatList
            data={COUNTRIES}
            keyExtractor={(item) => item.code + item.name}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.countryRow}
                onPress={() => {
                  setCountry(item);
                  setShowPicker(false);
                }}
              >
                <Text style={styles.countryRowText}>{item.name}</Text>
                <Text style={styles.countryRowCode}>{item.code}</Text>
              </TouchableOpacity>
            )}
          />
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowPicker(false)}
          >
            <Text style={styles.closeButtonText}>إغلاق</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightTheme.background, padding: 24, paddingTop: 80 },
  title: { fontSize: 24, fontWeight: '700', color: lightTheme.text, marginBottom: 8 },
  subtitle: { fontSize: 14, color: lightTheme.textSecondary, marginBottom: 32, lineHeight: 20 },
  countrySelector: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
    paddingVertical: 14,
    marginBottom: 20,
  },
  countryText: { fontSize: 16, color: lightTheme.text },
  phoneRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
    paddingVertical: 10,
    marginBottom: 40,
  },
  dialCode: { fontSize: 16, color: lightTheme.text, marginLeft: 10 },
  phoneInput: { flex: 1, fontSize: 16, color: lightTheme.text, textAlign: 'right' },
  button: {
    backgroundColor: lightTheme.primary,
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  modalContainer: { flex: 1, paddingTop: 60, paddingHorizontal: 20, backgroundColor: '#fff' },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 20, textAlign: 'right' },
  countryRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  countryRowText: { fontSize: 16 },
  countryRowCode: { fontSize: 16, color: lightTheme.textSecondary },
  closeButton: { marginTop: 20, alignItems: 'center', padding: 14 },
  closeButtonText: { color: lightTheme.primary, fontSize: 16, fontWeight: '600' },
});
