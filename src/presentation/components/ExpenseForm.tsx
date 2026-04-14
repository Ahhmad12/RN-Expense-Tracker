import React, {useState} from 'react';
import {Alert, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {ExpenseCategory} from '../../domain/expense';
import {CategoryChip} from './CategoryChip';

type Props = {
  categories: readonly ExpenseCategory[];
  onAdd: (title: string, amount: string, category: ExpenseCategory) => {
    ok: boolean;
    error?: string;
  };
};

export const ExpenseForm = ({categories, onAdd}: Props) => {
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
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#374151',
  },
  sectionTitle: {
    color: '#F9FAFB',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#111827',
    borderColor: '#374151',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#F9FAFB',
    marginBottom: 10,
  },
  label: {
    color: '#D1D5DB',
    fontSize: 13,
    marginBottom: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  addButton: {
    marginTop: 12,
    backgroundColor: '#10B981',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 11,
  },
  addButtonText: {
    color: '#062E1F',
    fontWeight: '700',
    fontSize: 14,
  },
});
