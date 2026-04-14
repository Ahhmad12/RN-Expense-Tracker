import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
} from 'react-native';
import {useExpenseTracker} from '../../features/expenses/useExpenseTracker';
import {ExpenseForm} from '../components/ExpenseForm';
import {ExpenseList} from '../components/ExpenseList';
import {ExpenseSummary} from '../components/ExpenseSummary';

export const ExpenseTrackerScreen = () => {
  const {
    categories,
    isLoading,
    activeFilter,
    filteredExpenses,
    totalAmount,
    addExpense,
    deleteExpense,
    setFilter,
  } = useExpenseTracker();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Expense Tracker</Text>
          <Text style={styles.subtitle}>Advanced architecture + local persistence</Text>

          <ExpenseForm categories={categories} onAdd={addExpense} />
          <ExpenseSummary
            activeFilter={activeFilter}
            categories={categories}
            totalAmount={totalAmount}
            onFilterChange={setFilter}
          />
          <ExpenseList
            expenses={filteredExpenses}
            isLoading={isLoading}
            onDelete={deleteExpense}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#111827',
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 32,
    gap: 14,
  },
  title: {
    color: '#F9FAFB',
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: '#9CA3AF',
    marginTop: 4,
    marginBottom: 8,
  },
});
