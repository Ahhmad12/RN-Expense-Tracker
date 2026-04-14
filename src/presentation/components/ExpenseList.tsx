import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Expense } from '../../domain/expense';
import { FONT_SIZE, HEIGHT_BASE_RATIO, WIDTH_BASE_RATIO } from '../../helpers/formulas';

type Props = {
  expenses: Expense[];
  isLoading: boolean;
  onDelete: (id: string) => void;
};

export const ExpenseList = ({ expenses, isLoading, onDelete }: Props) => (
  <View style={styles.card}>
    <Text style={styles.sectionTitle}>Recent Expenses</Text>

    <FlatList
      data={expenses}
      keyExtractor={item => item.id}
      scrollEnabled={false}
      ListEmptyComponent={
        <Text style={styles.emptyState}>
          {isLoading ? 'Loading expenses...' : 'No expenses yet. Add your first one above.'}
        </Text>
      }
      renderItem={({ item }) => (
        <View style={styles.expenseItem}>
          <View style={styles.expenseInfo}>
            <Text style={styles.expenseTitle}>{item.title}</Text>
            <Text style={styles.expenseMeta}>
              {item.category} • {new Date(item.createdAt).toLocaleDateString()}
            </Text>
          </View>
          <Text style={styles.expenseAmount}>${item.amount.toFixed(2)}</Text>
          <Pressable onPress={() => onDelete(item.id)} style={styles.deleteButton}>
            <Text style={styles.deleteButtonText}>Delete</Text>
          </Pressable>
        </View>
      )}
    />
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
  emptyState: {
    color: '#9CA3AF',
    paddingVertical: HEIGHT_BASE_RATIO(8),
    fontSize: FONT_SIZE(14),
  },
  expenseItem: {
    backgroundColor: '#111827',
    borderColor: '#374151',
    borderWidth: 1,
    borderRadius: WIDTH_BASE_RATIO(10),
    padding: WIDTH_BASE_RATIO(11),
    marginBottom: HEIGHT_BASE_RATIO(8),
    flexDirection: 'row',
    alignItems: 'center',
    gap: WIDTH_BASE_RATIO(8),
  },
  expenseInfo: {
    flex: 1,
  },
  expenseTitle: {
    color: '#F3F4F6',
    fontWeight: '600',
    fontSize: FONT_SIZE(14),
  },
  expenseMeta: {
    color: '#9CA3AF',
    fontSize: FONT_SIZE(12),
    marginTop: HEIGHT_BASE_RATIO(2),
  },
  expenseAmount: {
    color: '#F9FAFB',
    fontWeight: '700',
    fontSize: FONT_SIZE(13),
  },
  deleteButton: {
    backgroundColor: '#DC2626',
    borderRadius: WIDTH_BASE_RATIO(8),
    paddingHorizontal: WIDTH_BASE_RATIO(10),
    paddingVertical: HEIGHT_BASE_RATIO(6),
  },
  deleteButtonText: {
    color: '#FEE2E2',
    fontWeight: '700',
    fontSize: FONT_SIZE(12),
  },
});
