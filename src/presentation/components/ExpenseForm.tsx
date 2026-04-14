import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ExpenseCategory } from '../../domain/expense';
import { FONT_SIZE, HEIGHT_BASE_RATIO, WIDTH_BASE_RATIO } from '../../helpers/formulas';
import { CategoryChip } from './CategoryChip';

type Props = {
  categories: readonly ExpenseCategory[];
  onAdd: (title: string, amount: string, category: ExpenseCategory) => {
    ok: boolean;
    error?: string;
  };
};

export const ExpenseForm = ({ categories, onAdd }: Props) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>(categories[0]);

  const onSubmit = () => {
    const result = onAdd(title, amount, category);
    if (!result.ok) {
      Alert.alert('Validation', result.error ?? 'Unable to add expense.');
      return;
    }

    setTitle('');
    setAmount('');
    setCategory(categories[0]);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Add Expense</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Expense title"
        placeholderTextColor="#8A8FA3"
        style={styles.input}
      />
      <TextInput
        value={amount}
        onChangeText={setAmount}
        placeholder="Amount (e.g. 12.99)"
        keyboardType="decimal-pad"
        placeholderTextColor="#8A8FA3"
        style={styles.input}
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.categoryRow}>
        {categories.map(item => (
          <CategoryChip
            key={item}
            label={item}
            active={item === category}
            onPress={() => setCategory(item)}
          />
        ))}
      </View>

      <Pressable onPress={onSubmit} style={styles.addButton}>
        <Text style={styles.addButtonText}>Add Expense</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1F2937',
    borderRadius: WIDTH_BASE_RATIO(12),
    padding: WIDTH_BASE_RATIO(14),
    borderWidth: 1,
    borderColor: '#374151',
  },
  sectionTitle: {
    color: '#F9FAFB',
    fontSize: FONT_SIZE(18),
    fontWeight: '600',
    marginBottom: HEIGHT_BASE_RATIO(10),
  },
  input: {
    backgroundColor: '#111827',
    borderColor: '#374151',
    borderWidth: 1,
    borderRadius: WIDTH_BASE_RATIO(10),
    paddingHorizontal: WIDTH_BASE_RATIO(12),
    paddingVertical: HEIGHT_BASE_RATIO(10),
    color: '#F9FAFB',
    marginBottom: HEIGHT_BASE_RATIO(10),
    fontSize: FONT_SIZE(14),
  },
  label: {
    color: '#D1D5DB',
    fontSize: FONT_SIZE(13),
    marginBottom: HEIGHT_BASE_RATIO(8),
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: WIDTH_BASE_RATIO(8),
  },
  addButton: {
    marginTop: HEIGHT_BASE_RATIO(12),
    backgroundColor: '#10B981',
    borderRadius: WIDTH_BASE_RATIO(10),
    alignItems: 'center',
    paddingVertical: HEIGHT_BASE_RATIO(11),
  },
  addButtonText: {
    color: '#062E1F',
    fontWeight: '700',
    fontSize: FONT_SIZE(14),
  },
});
