import fs from 'fs'
import path from 'path'
import { ExpenseData, Expense } from './types'
import { randomUUID } from 'crypto'

const DATA_FILE = path.join(process.cwd(), 'data', 'expenses.json')

function readData(): ExpenseData {
  if (!fs.existsSync(DATA_FILE)) {
    const initial: ExpenseData = { expenses: [] }
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf-8')
    return initial
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8')
  return JSON.parse(raw) as ExpenseData
}

function writeData(data: ExpenseData): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8')
}

export function getAllExpenses(): Expense[] {
  const data = readData()
  return data.expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getExpenseById(id: string): Expense | undefined {
  const data = readData()
  return data.expenses.find((e) => e.id === id)
}

export function createExpense(input: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>): Expense {
  const data = readData()
  const now = new Date().toISOString()
  const expense: Expense = {
    ...input,
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  }
  data.expenses.push(expense)
  writeData(data)
  return expense
}

export function updateExpense(id: string, input: Partial<Omit<Expense, 'id' | 'createdAt'>>): Expense | null {
  const data = readData()
  const idx = data.expenses.findIndex((e) => e.id === id)
  if (idx === -1) return null
  data.expenses[idx] = { ...data.expenses[idx], ...input, updatedAt: new Date().toISOString() }
  writeData(data)
  return data.expenses[idx]
}

export function deleteExpense(id: string): boolean {
  const data = readData()
  const before = data.expenses.length
  data.expenses = data.expenses.filter((e) => e.id !== id)
  if (data.expenses.length === before) return false
  writeData(data)
  return true
}
