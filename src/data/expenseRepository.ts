import AsyncStorage from '@react-native-async-storage/async-storage';
import {Expense} from '../domain/expense';

const EXPENSES_STORAGE_KEY = 'rn-expense-tracker-expenses';

export const expenseRepository = {
  async loadExpenses(): Promise<Expense[]> {
    const raw = await AsyncStorage.getItem(EXPENSES_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as Expense[];
    } catch {
      return [];
    }
  },

  async saveExpenses(expenses: Expense[]): Promise<void> {
    await AsyncStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
  },
};
