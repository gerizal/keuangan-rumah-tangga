export interface Transaction {
  id: string
  userId: string
  type: 'pendapatan' | 'pengeluaran'
  date: string
  category: string
  description: string
  amount: number
  createdAt: string
  updatedAt: string
}

export interface TransactionData {
  transactions: Transaction[]
}

export interface User {
  id: string
  name: string
  email: string
  passwordHash: string
  isPremium: boolean
  customExpenseCategories: string[]
  customIncomeCategories: string[]
  createdAt: string
}

export interface Payment {
  id: string
  userId: string
  userName: string
  userEmail: string
  amount: number
  bankName: string
  accountName: string
  notes: string
  submittedAt: string
  status: 'pending' | 'approved' | 'rejected'
  approvedAt?: string
}

export const EXPENSE_CATEGORIES = [
  'Makanan & Minuman',
  'Transportasi',
  'Listrik & Air',
  'Kesehatan',
  'Pendidikan',
  'Hiburan',
  'Pakaian',
  'Kebersihan',
  'Tabungan',
  'Lainnya',
] as const

export const INCOME_CATEGORIES = [
  'Gaji / Upah',
  'Bisnis / Usaha',
  'Freelance',
  'Investasi',
  'Bonus',
  'Lainnya',
] as const

export const EXPENSE_COLORS: Record<string, string> = {
  'Makanan & Minuman': '#ef4444',
  Transportasi: '#f97316',
  'Listrik & Air': '#eab308',
  Kesehatan: '#22c55e',
  Pendidikan: '#3b82f6',
  Hiburan: '#a855f7',
  Pakaian: '#ec4899',
  Kebersihan: '#06b6d4',
  Tabungan: '#14b8a6',
  Lainnya: '#6b7280',
}

export const INCOME_COLORS: Record<string, string> = {
  'Gaji / Upah': '#16a34a',
  'Bisnis / Usaha': '#2563eb',
  Freelance: '#7c3aed',
  Investasi: '#0891b2',
  Bonus: '#d97706',
  Lainnya: '#6b7280',
}
