export const EXPENSE_CATEGORIES = [
  'Food',
  'Travel',
  'Shopping',
  'Bills',
  'Health',
  'Other',
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  createdAt: string;
};

export type CreateExpenseInput = {
  title: string;
  amount: number;
  category: ExpenseCategory;
};

export const createExpense = (input: CreateExpenseInput): Expense => ({
  id: `${Date.now()}-${Math.floor(Math.random() * 10000)}`,
  title: input.title.trim(),
  amount: Number(input.amount.toFixed(2)),
  category: input.category,
  createdAt: new Date().toISOString(),
});

export const isValidExpenseInput = (title: string, amount: number): boolean =>
  title.trim().length > 0 && Number.isFinite(amount) && amount > 0;
