import { getSession } from '@/lib/auth'
import { findUserById } from '@/lib/users'
import { tambahKategori, hapusKategori } from '@/lib/actions'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/lib/types'
import AppNav from '@/components/AppNav'
import { redirect } from 'next/navigation'
import { X } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function KategoriPage() {
  const session = await getSession()
  if (!session) redirect('/login')
  const user = findUserById(session.userId)
  if (!user) redirect('/login')
  if (!user.isPremium) redirect('/upgrade')

  return (
    <div className="min-h-screen">
      <AppNav userName={user.name} isPremium={user.isPremium} />
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">Kelola Kategori</h1>

        {/* Expense categories */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-semibold text-gray-700 mb-4">Kategori Pengeluaran</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {[...EXPENSE_CATEGORIES].map(cat => (
              <span key={cat} className="bg-red-50 text-red-700 text-sm px-3 py-1 rounded-full border border-red-100">{cat}</span>
            ))}
            {user.customExpenseCategories.map(cat => (
              <div key={cat} className="flex items-center gap-1 bg-red-100 text-red-800 text-sm px-3 py-1 rounded-full border border-red-200">
                <span>{cat}</span>
                <form action={hapusKategori.bind(null, 'expense', cat)}>
                  <button type="submit" className="ml-1 hover:text-red-900 transition-colors"><X className="w-3 h-3" /></button>
                </form>
              </div>
            ))}
          </div>
          <form action={tambahKategori} className="flex gap-2">
            <input type="hidden" name="type" value="expense" />
            <input type="text" name="name" required placeholder="Nama kategori baru..." className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">Tambah</button>
          </form>
        </div>

        {/* Income categories */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-semibold text-gray-700 mb-4">Kategori Pendapatan</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {[...INCOME_CATEGORIES].map(cat => (
              <span key={cat} className="bg-green-50 text-green-700 text-sm px-3 py-1 rounded-full border border-green-100">{cat}</span>
            ))}
            {user.customIncomeCategories.map(cat => (
              <div key={cat} className="flex items-center gap-1 bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full border border-green-200">
                <span>{cat}</span>
                <form action={hapusKategori.bind(null, 'income', cat)}>
                  <button type="submit" className="ml-1 hover:text-green-900 transition-colors"><X className="w-3 h-3" /></button>
                </form>
              </div>
            ))}
          </div>
          <form action={tambahKategori} className="flex gap-2">
            <input type="hidden" name="type" value="income" />
            <input type="text" name="name" required placeholder="Nama kategori baru..." className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">Tambah</button>
          </form>
        </div>
      </main>
    </div>
  )
}
