import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ExpenseCategory } from '../../domain/expense';
import { ExpenseFilter } from '../../features/expenses/expenseReducer';
import { FONT_SIZE, HEIGHT_BASE_RATIO, WIDTH_BASE_RATIO } from '../../helpers/formulas';
import { CategoryChip } from './CategoryChip';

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
  totalLabel: {
    color: '#D1D5DB',
    marginBottom: HEIGHT_BASE_RATIO(10),
    fontSize: FONT_SIZE(14),
  },
  totalAmount: {
    color: '#34D399',
    fontWeight: '700',
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: WIDTH_BASE_RATIO(8),
  },
});
