import fs from 'fs'
import path from 'path'
import { TransactionData, Transaction } from './types'
import { randomUUID } from 'crypto'

const DATA_FILE = path.join(process.cwd(), 'data', 'transactions.json')

function readData(): TransactionData {
  if (!fs.existsSync(DATA_FILE)) {
    const initial: TransactionData = { transactions: [] }
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf-8')
    return initial
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')) as TransactionData
}

function writeData(data: TransactionData): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8')
}

export function getAllTransactions(userId: string): Transaction[] {
  return readData().transactions
    .filter(t => t.userId === userId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getTransactionById(id: string, userId: string): Transaction | undefined {
  return readData().transactions.find(t => t.id === id && t.userId === userId)
}

export function createTransaction(input: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Transaction {
  const data = readData()
  const now = new Date().toISOString()
  const transaction: Transaction = { ...input, id: randomUUID(), createdAt: now, updatedAt: now }
  data.transactions.push(transaction)
  writeData(data)
  return transaction
}

export function updateTransaction(
  id: string,
  userId: string,
  input: Partial<Omit<Transaction, 'id' | 'createdAt' | 'userId'>>
): Transaction | null {
  const data = readData()
  const idx = data.transactions.findIndex(t => t.id === id && t.userId === userId)
  if (idx === -1) return null
  data.transactions[idx] = { ...data.transactions[idx], ...input, updatedAt: new Date().toISOString() }
  writeData(data)
  return data.transactions[idx]
}

export function deleteTransaction(id: string, userId: string): boolean {
  const data = readData()
  const before = data.transactions.length
  data.transactions = data.transactions.filter(t => !(t.id === id && t.userId === userId))
  if (data.transactions.length === before) return false
  writeData(data)
  return true
}
