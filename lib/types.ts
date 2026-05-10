export interface Expense {
  id: string
  date: string
  category: string
  description: string
  amount: number
  createdAt: string
  updatedAt: string
}

export interface ExpenseData {
  expenses: Expense[]
}

export const CATEGORIES = [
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

export type Category = (typeof CATEGORIES)[number]

export const CATEGORY_COLORS: Record<string, string> = {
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
