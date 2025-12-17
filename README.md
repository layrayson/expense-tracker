# Expense Tracker CLI

A command-line interface (CLI) application for tracking personal expenses. Built with TypeScript and Node.js, this tool allows you to manage your expenses directly from the terminal.

This project is an implementation of the [Expense Tracker project](https://roadmap.sh/projects/expense-tracker) from roadmap.sh, a beginner-friendly CLI project that helps practice logic building and filesystem interaction.

## Features

- ✅ **Add Expenses** - Record new expenses with description, amount, and optional category
- 📋 **List Expenses** - View all expenses in a formatted table
- 🔍 **Filter by Category** - Filter expenses by category
- 📊 **Summary Reports** - View total expenses or monthly summaries
- ✏️ **Update Expenses** - Modify existing expense records
- 🗑️ **Delete Expenses** - Remove expenses by ID
- 💾 **JSON Storage** - Simple file-based storage using `expenses.json`

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository or navigate to the project directory:
```bash
cd expense-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

4. (Optional) Link the CLI globally for easy access:
```bash
npm run link
```

After linking, you can use `expense-tracker` from anywhere in your terminal.

## Usage

### Basic Commands

#### Add an Expense
```bash
expense-tracker add --description "Lunch" --amount 20 --category "Food"
```

Required options:
- `--description`: Description of the expense
- `--amount`: Amount (must be a positive number)

Optional options:
- `--category`: Category for the expense

#### List All Expenses
```bash
expense-tracker list
```

#### Filter Expenses by Category
```bash
expense-tracker list --category "Food"
```

#### Show Summary
```bash
# Total expenses
expense-tracker summary

# Monthly summary (month 1-12)
expense-tracker summary --month 8
```

#### Update an Expense
```bash
expense-tracker update --id 1 --amount 25 --description "Dinner" --category "Food"
```

Required options:
- `--id`: ID of the expense to update

Optional options (at least one required):
- `--description`: New description
- `--amount`: New amount
- `--category`: New category

#### Delete an Expense
```bash
expense-tracker delete --id 1
```

Required options:
- `--id`: ID of the expense to delete

#### Show Help
```bash
expense-tracker help
```

### Running Without Global Link

If you haven't linked the CLI globally, you can run it directly:

```bash
# Using npm scripts
npm start

# Or directly with node
node dist/index.js <command> [options]

# Development mode (with ts-node)
npm run dev <command> [options]
```

## Project Structure

```
expense-tracker/
├── src/
│   ├── index.ts      # Entry point
│   ├── cli.ts        # CLI command handlers
│   ├── db.ts         # Database operations (JSON file management)
│   ├── expenses.ts   # Expense-related logic
│   └── types.ts      # TypeScript type definitions
├── dist/             # Compiled JavaScript files
├── expenses.json     # Data storage file (auto-created)
├── package.json      # Project configuration
├── tsconfig.json     # TypeScript configuration
└── README.md         # This file
```

## Development

### Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled application
- `npm run dev` - Run in development mode with ts-node
- `npm run link` - Build and link CLI globally

### Data Storage

Expenses are stored in `expenses.json` in the project root. The file structure is:

```json
{
  "expenses": [
    {
      "id": 1,
      "date": "2024-01-15",
      "description": "Lunch",
      "amount": 20,
      "category": "Food"
    }
  ],
  "nextId": 2
}
```

The file is automatically created on first use if it doesn't exist.

## Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Node.js** - Runtime environment
- **ts-node** - TypeScript execution for development

## Author

Abdulazeez Olalere

## License

MIT

# expense-tracker
