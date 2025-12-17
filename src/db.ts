import * as path from "path";
import * as fs from "fs";
import { Expense, ExpenseData } from "./types";

const DATA_FILE = path.join(process.cwd(), "expenses.json");

export class DataBase {
  private static initializeDB() {
    if (!fs.existsSync(DATA_FILE)) {
      const data: ExpenseData = {
        expenses: [],
        nextId: 1,
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    }
  }

  static readData() {
    this.initializeDB();
    const dataBuffer = fs.readFileSync(DATA_FILE, "utf-8");
    const data: ExpenseData = JSON.parse(dataBuffer);

    return data;
  }

  static writeData(data: ExpenseData) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  }
  static fetchAllExpenses() {
    return this.readData().expenses;
  }

  static addExpense(payload: Omit<Expense, "id">): Expense {
    let currentData = this.readData();
    const newItem: Expense = {
      ...payload,
      id: currentData.nextId,
    };

    currentData.expenses.push(newItem);
    currentData.nextId++;

    this.writeData(currentData);

    return newItem;
  }

  static updateExpense({
    id,
    updates,
  }: {
    id: number;
    updates: Partial<Omit<Expense, "id">>;
  }) {
    const data = this.readData();
    const expense = data.expenses.find((e) => e.id === id);

    if (expense) {
      Object.assign(expense, updates);
      this.writeData(data);
      return true;
    }
    return false;
  }

  static deleteExpense({ id }: { id: number }) {
    const data = this.readData();
    const initialLength = data.expenses.length;
    data.expenses = data.expenses.filter((e) => e.id !== id);

    if (data.expenses.length < initialLength) {
      this.writeData(data);
      return true;
    }
    return false;
  }
}
