export interface Expense {
  id: number;
  date: string;
  description: string;
  amount: number;
  category?: string;
}

export interface ExpenseData {
  expenses: Expense[];
  nextId: number;
}
