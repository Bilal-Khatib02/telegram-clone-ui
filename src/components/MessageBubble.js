import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../theme/colors';

// مكوّن فقاعة الرسالة (Message Bubble) — قابل لإعادة الاستخدام
// بنستخدمه بالمحادثة الخاصة (Private Chat) وبالمجموعات (Group Chat)
//
// ** هاد هو المكوّن اللي اتبنى بمساعدة أداة AI (Claude) **
// البرومبت المستخدم: "اعملي مكوّن React Native اسمه MessageBubble قابل
// لإعادة الاستخدام، ياخد نص الرسالة والوقت وإذا كانت مرسلة مني أو لأ،
// واختياري اسم المرسل (لحالة المجموعات)، ويبين شكله متل فقاعات تلجرام"
//
// التعديل اللي سويته على ناتج الـ AI: ضفت خاصية senderName و senderColor
// عشان تنفع كمان بالمجموعات (الناتج الأصلي كان لمحادثة خاصة بس)،
// وضفت علامة القراءة (✓✓) للرسائل المرسلة.
export default function MessageBubble({
  text,
  time,
  fromMe,
  read,
  senderName,
  senderColor,
}) {
  return (
    <View
      style={[
        styles.container,
        fromMe ? styles.containerOut : styles.containerIn,
      ]}
    >
      <View
        style={[
          styles.bubble,
          fromMe ? styles.bubbleOut : styles.bubbleIn,
        ]}
      >
        {/* اسم المرسل يظهر بس بالمجموعات (لما يكون في senderName) */}
        {senderName ? (
          <Text style={[styles.senderName, { color: senderColor || lightTheme.primary }]}>
            {senderName}
          </Text>
        ) : null}

        <Text style={styles.text}>{text}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.time}>{time}</Text>
          {fromMe && (
            <Ionicons
              name="checkmark-done"
              size={14}
              color={read ? lightTheme.primary : lightTheme.textSecondary}
              style={{ marginRight: 4 }}
            />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginVertical: 3, paddingHorizontal: 10 },
  containerOut: { justifyContent: 'flex-start' },
  containerIn: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '75%', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8 },
  bubbleOut: { backgroundColor: lightTheme.bubbleOut, borderBottomLeftRadius: 2 },
  bubbleIn: { backgroundColor: lightTheme.bubbleIn, borderBottomRightRadius: 2 },
  senderName: { fontSize: 12, fontWeight: '700', marginBottom: 2, textAlign: 'right' },
  text: { fontSize: 15, color: lightTheme.text, textAlign: 'right' },
  metaRow: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginTop: 4 },
  time: { fontSize: 10, color: lightTheme.textSecondary },
});
