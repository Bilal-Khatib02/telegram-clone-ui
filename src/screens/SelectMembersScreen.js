import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAppearance from '../theme/useAppearance';
import { useMockData } from '../data/MockDataContext';
import Avatar from '../components/Avatar';

// شاشة 14: New Group — Select Members
// قائمة جهات اتصال فيها بحث وتحديد متعدد
// زر "التالي" ما يتفعّل إلا لما تختار شخص واحد على الأقل
export default function SelectMembersScreen({ navigation }) {
  const { theme, fontSize } = useAppearance();
  const styles = createStyles(theme, fontSize);
  const { contacts } = useMockData();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const canProceed = selected.length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-forward" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          أعضاء جدد {selected.length > 0 ? `· تم اختيار ${selected.length}` : ''}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={15} color={theme.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholderTextColor={theme.textSecondary}
          placeholder="بحث..."
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isSelected = selected.includes(item.id);
          return (
            <TouchableOpacity style={styles.row} onPress={() => toggle(item.id)}>
              <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
                {isSelected && <Ionicons name="checkmark" size={14} color="#fff" />}
              </View>
              <Avatar name={item.name} color={item.avatarColor} image={item.avatarImage} size={38} />
              <Text style={styles.rowName}>{item.name}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        style={[styles.nextButton, !canProceed && styles.nextButtonDisabled]}
        disabled={!canProceed}
        onPress={() =>
          navigation.navigate('GroupDetails', { memberIds: selected })
        }
      >
        <Text style={styles.nextButtonText}>التالي</Text>
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (theme, fontSize) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: Math.max(10, 15 + fontSize - 16), fontWeight: '700', color: theme.text },
  searchBar: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.surface,
    borderRadius: 8,
    marginHorizontal: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
  },
  searchInput: { color: theme.text, flex: 1, fontSize: Math.max(10, 13 + fontSize - 16), textAlign: 'right' },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: theme.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: { backgroundColor: theme.primary, borderColor: theme.primary },
  rowName: { fontSize: Math.max(10, 14 + fontSize - 16), color: theme.text, textAlign: 'right' },
  nextButton: {
    backgroundColor: theme.primary,
    margin: 16,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
  },
  nextButtonDisabled: { backgroundColor: theme.surface },
  nextButtonText: { color: '#fff', fontSize: Math.max(10, 15 + fontSize - 16), fontWeight: '600' },
});
