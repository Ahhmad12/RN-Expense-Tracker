import {useEffect, useMemo, useReducer} from 'react';
import {expenseRepository} from '../../data/expenseRepository';
import {
  createExpense,
  EXPENSE_CATEGORIES,
  ExpenseCategory,
  isValidExpenseInput,
} from '../../domain/expense';
import {expenseReducer, initialExpenseState} from './expenseReducer';

export const useExpenseTracker = () => {
  const [state, dispatch] = useReducer(expenseReducer, initialExpenseState);

  useEffect(() => {
    let isMounted = true;

    const hydrate = async () => {
      dispatch({type: 'load_start'});
      const savedExpenses = await expenseRepository.loadExpenses();
      if (isMounted) {
        dispatch({type: 'load_success', payload: savedExpenses});
      }
    };

    hydrate().catch(() => {
      // Ignore hydration errors and continue with empty state.
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!state.isLoading) {
      expenseRepository.saveExpenses(state.expenses).catch(() => {
        // Ignore persistence errors to avoid blocking UI updates.
      });
    }
  }, [state.expenses, state.isLoading]);

  const filteredExpenses = useMemo(() => {
    if (state.activeFilter === 'All') {
      return state.expenses;
    }
    return state.expenses.filter(item => item.category === state.activeFilter);
  }, [state.activeFilter, state.expenses]);

  const totalAmount = useMemo(
    () => filteredExpenses.reduce((sum, item) => sum + item.amount, 0),
    [filteredExpenses],
  );

  const addExpense = (title: string, amountText: string, category: ExpenseCategory) => {
    const amount = Number(amountText);

    if (!isValidExpenseInput(title, amount)) {
      return {ok: false as const, error: 'Enter a valid title and amount (> 0).'};
    }

    dispatch({
      type: 'add_expense',
      payload: createExpense({title, amount, category}),
    });
    return {ok: true as const};
  };

  const deleteExpense = (id: string) => {
    dispatch({type: 'delete_expense', payload: id});
  };

  const setFilter = (filter: ExpenseCategory | 'All') => {
    dispatch({type: 'set_filter', payload: filter});
  };

  return {
    categories: EXPENSE_CATEGORIES,
    isLoading: state.isLoading,
    activeFilter: state.activeFilter,
    filteredExpenses,
    totalAmount,
    addExpense,
    deleteExpense,
    setFilter,
  };
};
