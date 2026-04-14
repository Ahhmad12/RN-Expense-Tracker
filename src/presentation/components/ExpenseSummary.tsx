import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ExpenseCategory} from '../../domain/expense';
import {ExpenseFilter} from '../../features/expenses/expenseReducer';
import {CategoryChip} from './CategoryChip';

type Props = {
  activeFilter: ExpenseFilter;
  categories: readonly ExpenseCategory[];
  totalAmount: number;
  onFilterChange: (filter: ExpenseFilter) => void;
};

export const ExpenseSummary = ({
  activeFilter,
  categories,
  totalAmount,
  onFilterChange,
}: Props) => (
  <View style={styles.card}>
    <Text style={styles.sectionTitle}>Overview</Text>
    <Text style={styles.totalLabel}>
      Total ({activeFilter}): <Text style={styles.totalAmount}>${totalAmount.toFixed(2)}</Text>
    </Text>

    <View style={styles.categoryRow}>
      <CategoryChip
        label="All"
        active={activeFilter === 'All'}
        onPress={() => onFilterChange('All')}
      />
      {categories.map(item => (
        <CategoryChip
          key={item}
          label={item}
          active={activeFilter === item}
          onPress={() => onFilterChange(item)}
        />
      ))}
    </View>
  </View>
);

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
  totalLabel: {
    color: '#D1D5DB',
    marginBottom: 10,
  },
  totalAmount: {
    color: '#34D399',
    fontWeight: '700',
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
