import { getSession } from '@/lib/auth'
import { findUserById } from '@/lib/users'
import { getAllTransactions } from '@/lib/storage'
import { EXPENSE_COLORS, INCOME_COLORS, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/lib/types'
import { formatRupiah } from '@/lib/utils'
import AppNav from '@/components/AppNav'
import DeleteButton from '@/components/DeleteButton'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { PlusCircle, Pencil } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface Props { searchParams: Promise<{ type?: string; bulan?: string }> }

export default async function RiwayatPage({ searchParams }: Props) {
  const session = await getSession()
  if (!session) redirect('/login')
  const user = findUserById(session.userId)
  if (!user) redirect('/login')

  const params = await searchParams
  const filterType = params.type || ''
  const filterBulan = params.bulan || ''

  const all = getAllTransactions(session.userId)

  const filtered = all.filter(t => {
    if (filterType && t.type !== filterType) return false
    if (filterBulan && !t.date.startsWith(filterBulan)) return false
    return true
  })

  const totalPendapatan = filtered.filter(t => t.type === 'pendapatan').reduce((s, t) => s + t.amount, 0)
  const totalPengeluaran = filtered.filter(t => t.type === 'pengeluaran').reduce((s, t) => s + t.amount, 0)

  const months = Array.from(new Set(all.map(t => t.date.slice(0, 7)))).sort().reverse()

  const byDate: Record<string, typeof filtered> = {}
  for (const t of filtered) {
    if (!byDate[t.date]) byDate[t.date] = []
    byDate[t.date].push(t)
  }
  const sortedDates = Object.keys(byDate).sort().reverse()

  return (
    <div className="min-h-screen">
      <AppNav userName={user.name} isPremium={user.isPremium} />
      <main className="max-w-5xl mx-auto px-4 py-6 space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Riwayat Transaksi</h1>
          <Link href="/tambah" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            <PlusCircle className="w-4 h-4" />
            Tambah
          </Link>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <form className="flex flex-wrap gap-3" method="get">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Jenis</label>
              <select name="type" defaultValue={filterType} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Semua</option>
                <option value="pengeluaran">Pengeluaran</option>
                <option value="pendapatan">Pendapatan</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Bulan</label>
              <select name="bulan" defaultValue={filterBulan} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Semua Bulan</option>
                {months.map(m => {
                  const [y, mo] = m.split('-')
                  return <option key={m} value={m}>{new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date(Number(y), Number(mo) - 1, 1))}</option>
                })}
              </select>
            </div>
            <div className="flex items-end gap-2">
              <button type="submit" className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium">Filter</button>
              {(filterType || filterBulan) && <Link href="/riwayat" className="text-gray-500 hover:text-gray-700 text-sm px-3 py-1.5 border border-gray-200 rounded-lg transition-colors">Reset</Link>}
            </div>
          </form>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3">
            <p className="text-xs text-green-600 font-medium mb-0.5">Total Pendapatan</p>
            <p className="text-lg font-bold text-green-700">{formatRupiah(totalPendapatan)}</p>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
            <p className="text-xs text-red-600 font-medium mb-0.5">Total Pengeluaran</p>
            <p className="text-lg font-bold text-red-700">{formatRupiah(totalPengeluaran)}</p>
          </div>
        </div>

        {/* List */}
        {sortedDates.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center text-gray-400">
            <p className="text-lg mb-2">Tidak ada transaksi</p>
            <Link href="/tambah" className="text-blue-600 hover:underline text-sm">Tambah transaksi pertama</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedDates.map(date => {
              const items = byDate[date]
              const dayIncome = items.filter(t => t.type === 'pendapatan').reduce((s, t) => s + t.amount, 0)
              const dayExpense = items.filter(t => t.type === 'pengeluaran').reduce((s, t) => s + t.amount, 0)
              const label = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date + 'T00:00:00'))
              return (
                <div key={date} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-3 bg-gray-50 border-b border-gray-100">
                    <span className="text-sm font-semibold text-gray-600">{label}</span>
                    <div className="flex gap-3 text-xs font-semibold">
                      {dayIncome > 0 && <span className="text-green-600">+{formatRupiah(dayIncome)}</span>}
                      {dayExpense > 0 && <span className="text-red-600">-{formatRupiah(dayExpense)}</span>}
                    </div>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {items.map(t => {
                      const color = t.type === 'pengeluaran' ? (EXPENSE_COLORS[t.category] || '#6b7280') : (INCOME_COLORS[t.category] || '#16a34a')
                      return (
                        <div key={t.id} className="flex items-center justify-between px-5 py-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-800 truncate">{t.description}</p>
                              <p className="text-xs text-gray-400">{t.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className={`font-semibold text-sm ${t.type === 'pendapatan' ? 'text-green-600' : 'text-red-600'}`}>
                              {t.type === 'pendapatan' ? '+' : '-'}{formatRupiah(t.amount)}
                            </span>
                            <div className="flex gap-1">
                              <Link href={`/edit/${t.id}`} className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 transition-colors flex items-center gap-1">
                                <Pencil className="w-3 h-3" />
                              </Link>
                              <DeleteButton id={t.id} />
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
