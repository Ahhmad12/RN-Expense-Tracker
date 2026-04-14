import React from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import {Expense} from '../../domain/expense';

type Props = {
  expenses: Expense[];
  isLoading: boolean;
  onDelete: (id: string) => void;
};

export const ExpenseList = ({expenses, isLoading, onDelete}: Props) => (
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
      renderItem={({item}) => (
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
  emptyState: {
    color: '#9CA3AF',
    paddingVertical: 8,
  },
  expenseItem: {
    backgroundColor: '#111827',
    borderColor: '#374151',
    borderWidth: 1,
    borderRadius: 10,
    padding: 11,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  expenseInfo: {
    flex: 1,
  },
  expenseTitle: {
    color: '#F3F4F6',
    fontWeight: '600',
    fontSize: 14,
  },
  expenseMeta: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 2,
  },
  expenseAmount: {
    color: '#F9FAFB',
    fontWeight: '700',
  },
  deleteButton: {
    backgroundColor: '#DC2626',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  deleteButtonText: {
    color: '#FEE2E2',
    fontWeight: '700',
    fontSize: 12,
  },
});
