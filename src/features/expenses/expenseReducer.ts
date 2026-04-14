import {Expense, ExpenseCategory} from '../../domain/expense';

export type ExpenseFilter = ExpenseCategory | 'All';

export type ExpenseState = {
  expenses: Expense[];
  activeFilter: ExpenseFilter;
  isLoading: boolean;
};

export type ExpenseAction =
  | {type: 'load_start'}
  | {type: 'load_success'; payload: Expense[]}
  | {type: 'add_expense'; payload: Expense}
  | {type: 'delete_expense'; payload: string}
  | {type: 'set_filter'; payload: ExpenseFilter};

export const initialExpenseState: ExpenseState = {
  expenses: [],
  activeFilter: 'All',
  isLoading: true,
};

export const expenseReducer = (
  state: ExpenseState,
  action: ExpenseAction,
): ExpenseState => {
  switch (action.type) {
    case 'load_start':
      return {...state, isLoading: true};
    case 'load_success':
      return {expenses: action.payload, activeFilter: state.activeFilter, isLoading: false};
    case 'add_expense':
      return {...state, expenses: [action.payload, ...state.expenses]};
    case 'delete_expense':
      return {
        ...state,
        expenses: state.expenses.filter(item => item.id !== action.payload),
      };
    case 'set_filter':
      return {...state, activeFilter: action.payload};
    default:
      return state;
  }
};
