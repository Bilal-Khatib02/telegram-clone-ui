import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { lightTheme } from '../theme/colors';
import { DEMO_VERIFICATION_CODE } from '../data/MockDataContext';

const CODE_LENGTH = DEMO_VERIFICATION_CODE.length;

// شاشة 3: Verification Code
// بتعرض الرقم اللي انكتب بالشاشة السابقة + خانات إدخال الكود
// وخيار "تعديل الرقم" يرجعك للشاشة اللي قبلها
export default function VerificationScreen({ route, navigation }) {
  const { fullPhone } = route.params;
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(''));
  const [error, setError] = useState('');
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    const newDigits = [...digits];
    newDigits[index] = text.slice(-1);
    setDigits(newDigits);
    setError('');

    if (text && index < CODE_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }

    const code = newDigits.join('');
    if (code.length === CODE_LENGTH) {
      if (code === DEMO_VERIFICATION_CODE) {
        navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });
      } else {
        setError('الكود غير صحيح، جرب مرة ثانية');
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>أدخل الكود</Text>
      <Text style={styles.subtitle}>تم إرسال كود تحقق إلى {fullPhone}</Text>

      <View style={styles.codeRow}>
        {digits.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputs.current[index] = ref)}
            style={styles.codeBox}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
          />
        ))}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Text style={styles.hint}>
        هاد ديمو تجريبي — الكود الثابت للتجربة هو {DEMO_VERIFICATION_CODE}
      </Text>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.editLink}>تعديل رقم الهاتف</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightTheme.background, padding: 24, paddingTop: 80 },
  title: { fontSize: 24, fontWeight: '700', color: lightTheme.text, marginBottom: 8 },
  subtitle: { fontSize: 14, color: lightTheme.textSecondary, marginBottom: 32 },
  codeRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', marginBottom: 20 },
  codeBox: {
    width: 50,
    height: 56,
    borderWidth: 1,
    borderColor: lightTheme.border,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 22,
  },
  error: { color: '#E53935', textAlign: 'center', marginBottom: 10 },
  hint: {
    textAlign: 'center',
    color: lightTheme.textSecondary,
    fontSize: 12,
    marginTop: 10,
    marginBottom: 30,
  },
  editLink: { color: lightTheme.primary, textAlign: 'center', fontSize: 15, fontWeight: '600' },
});
