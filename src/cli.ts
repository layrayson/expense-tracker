import { DataBase } from "./db";
import { Expense } from "./types";

export class CLI {
  static parseArguments(args: string[]): {
    command: string;
    options: Record<string, string>;
  } {
    const command = args[0] || "help";
    const options: Record<string, string> = {};

    for (let i = 1; i < args.length; i++) {
      if (args[i].startsWith("--")) {
        const key = args[i].substring(2);
        const value =
          args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : "";
        options[key] = value;
        if (value) i++;
      }
    }

    return { command, options };
  }

  static formatDate(date: Date): string {
    return date.toISOString().split("T")[0];
  }

  static displayExpense(expense: Expense): void {
    console.log(`ID: ${expense.id}`);
    console.log(`Date: ${expense.date}`);
    console.log(`Description: ${expense.description}`);
    console.log(`Amount: $${expense.amount.toFixed(2)}`);
    if (expense.category) {
      console.log(`Category: ${expense.category}`);
    }
    console.log("---");
  }

  static displayExpenses(expenses: Expense[]): void {
    if (expenses.length === 0) {
      console.log("No expenses found.");
      return;
    }

    console.log(
      `\n${"ID".padEnd(5)} ${"Date".padEnd(12)} ${"Description".padEnd(
        25
      )} ${"Amount".padEnd(10)} ${"Category".padEnd(15)}`
    );
    console.log("-".repeat(80));

    expenses.forEach((expense) => {
      console.log(
        `${expense.id.toString().padEnd(5)} ` +
          `${expense.date.padEnd(12)} ` +
          `${expense.description.substring(0, 25).padEnd(25)} ` +
          `$${expense.amount.toFixed(2).padStart(8)} ` +
          `${(expense.category || "").padEnd(15)}`
      );
    });
  }

  static handleAdd(options: Record<string, string>): void {
    const { description, amount, category } = options;

    if (!description || !amount) {
      console.error("Error: --description and --amount are required");
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      console.error("Error: Amount must be a positive number");
      return;
    }

    const expense = DataBase.addExpense({
      date: this.formatDate(new Date()),
      description,
      amount: amountNum,
      category: category || undefined,
    });

    console.log(`Expense added successfully (ID: ${expense.id})`);
  }

  static handleList(options: Record<string, string>): void {
    let expenses = DataBase.fetchAllExpenses();

    if (options.category) {
      expenses = expenses.filter((e) => e.category === options.category);
    }

    this.displayExpenses(expenses);

    if (expenses.length > 0) {
      const total = expenses.reduce((sum, e) => sum + e.amount, 0);
      console.log(`\nTotal expenses: $${total.toFixed(2)}`);
    }
  }

  static handleSummary(options: Record<string, string>): void {
    let expenses = DataBase.fetchAllExpenses();
    const { month } = options;

    if (month) {
      const monthNum = parseInt(month);
      if (isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
        console.error("Error: Month must be between 1 and 12");
        return;
      }

      const currentYear = new Date().getFullYear();
      expenses = expenses.filter((e) => {
        const expenseDate = new Date(e.date);
        return (
          expenseDate.getMonth() + 1 === monthNum &&
          expenseDate.getFullYear() === currentYear
        );
      });

      const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
      console.log(
        `\nTotal expenses for ${monthNames[monthNum - 1]}: $${expenses
          .reduce((sum, e) => sum + e.amount, 0)
          .toFixed(2)}`
      );
    } else {
      const total = expenses.reduce((sum, e) => sum + e.amount, 0);
      console.log(`\nTotal expenses: $${total.toFixed(2)}`);
    }
  }

  static handleDelete(options: Record<string, string>): void {
    const { id } = options;

    if (!id) {
      console.error("Error: --id is required");
      return;
    }

    const idNum = parseInt(id);
    if (isNaN(idNum)) {
      console.error("Error: ID must be a number");
      return;
    }

    if (DataBase.deleteExpense({ id: idNum })) {
      console.log("Expense deleted successfully");
    } else {
      console.error(`Error: Expense with ID ${idNum} not found`);
    }
  }

  static handleUpdate(options: Record<string, string>): void {
    const { id, description, amount, category } = options;

    if (!id) {
      console.error("Error: --id is required");
      return;
    }

    const idNum = parseInt(id);
    if (isNaN(idNum)) {
      console.error("Error: ID must be a number");
      return;
    }

    const updates: Partial<Omit<Expense, "id">> = {};

    if (description) updates.description = description;
    if (amount) {
      const amountNum = parseFloat(amount);
      if (isNaN(amountNum) || amountNum <= 0) {
        console.error("Error: Amount must be a positive number");
        return;
      }
      updates.amount = amountNum;
    }
    if (category) updates.category = category;

    if (Object.keys(updates).length === 0) {
      console.error("Error: No updates provided");
      return;
    }

    if (DataBase.updateExpense({ id: idNum, updates })) {
      console.log("Expense updated successfully");
    } else {
      console.error(`Error: Expense with ID ${idNum} not found`);
    }
  }

  static showHelp(): void {
    console.log(`
Expense Tracker CLI

Usage: expense-tracker <command> [options]

Commands:
  add       Add a new expense
  list      List all expenses
  summary   Show expenses summary
  delete    Delete an expense
  update    Update an expense
  help      Show this help message

Add expense:
  expense-tracker add --description "Lunch" --amount 20 --category "Food"

List expenses:
  expense-tracker list
  expense-tracker list --category "Food"

Show summary:
  expense-tracker summary
  expense-tracker summary --month 8

Delete expense:
  expense-tracker delete --id 1

Update expense:
  expense-tracker update --id 1 --amount 25 --description "Dinner"
    `);
  }

  static run(args: string[]): void {
    const { command, options } = this.parseArguments(args);

    switch (command) {
      case "add":
        this.handleAdd(options);
        break;
      case "list":
        this.handleList(options);
        break;
      case "summary":
        this.handleSummary(options);
        break;
      case "delete":
        this.handleDelete(options);
        break;
      case "update":
        this.handleUpdate(options);
        break;
      case "help":
        this.showHelp();
        break;
      default:
        console.error(`Unknown command: ${command}`);
        console.log('Run "expense-tracker help" for usage information');
    }
  }
}
