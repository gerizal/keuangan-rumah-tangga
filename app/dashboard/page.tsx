import { getSession } from '@/lib/auth'
import { findUserById } from '@/lib/users'
import { getAllTransactions } from '@/lib/storage'
import { EXPENSE_COLORS, INCOME_COLORS } from '@/lib/types'
import { formatRupiah, getCurrentMonthYear, getBulanLabel } from '@/lib/utils'
import AppNav from '@/components/AppNav'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { PlusCircle, TrendingDown, TrendingUp, Wallet, Pencil } from 'lucide-react'
import DeleteButton from '@/components/DeleteButton'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) redirect('/login')

  const user = findUserById(session.userId)
  if (!user) redirect('/login')

  const { month, year } = getCurrentMonthYear()
  const all = getAllTransactions(session.userId)

  const thisMonth = all.filter(t => {
    const d = new Date(t.date + 'T00:00:00')
    return d.getMonth() + 1 === month && d.getFullYear() === year
  })

  const totalPendapatan = thisMonth.filter(t => t.type === 'pendapatan').reduce((s, t) => s + t.amount, 0)
  const totalPengeluaran = thisMonth.filter(t => t.type === 'pengeluaran').reduce((s, t) => s + t.amount, 0)
  const saldo = totalPendapatan - totalPengeluaran

  const byCategory: Record<string, number> = {}
  for (const t of thisMonth.filter(t => t.type === 'pengeluaran')) {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount
  }
  const sortedCategories = Object.entries(byCategory).sort((a, b) => b[1] - a[1])

  const recent = all.slice(0, 7)
  const bulanIni = getBulanLabel(year, month)

  return (
    <div className="min-h-screen">
      <AppNav userName={user.name} isPremium={user.isPremium} />
      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Halo, {user.name.split(' ')[0]}! 👋</h1>
            <p className="text-gray-500 text-sm mt-0.5">Ringkasan keuangan {bulanIni}</p>
          </div>
          <Link href="/tambah" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            <PlusCircle className="w-4 h-4" />
            Tambah
          </Link>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded-lg"><TrendingUp className="w-5 h-5 text-green-600" /></div>
              <span className="text-sm text-gray-500 font-medium">Pendapatan</span>
            </div>
            <p className="text-2xl font-bold text-green-700">{formatRupiah(totalPendapatan)}</p>
            <p className="text-xs text-gray-400 mt-1">{thisMonth.filter(t => t.type === 'pendapatan').length} transaksi</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-100 rounded-lg"><TrendingDown className="w-5 h-5 text-red-500" /></div>
              <span className="text-sm text-gray-500 font-medium">Pengeluaran</span>
            </div>
            <p className="text-2xl font-bold text-red-600">{formatRupiah(totalPengeluaran)}</p>
            <p className="text-xs text-gray-400 mt-1">{thisMonth.filter(t => t.type === 'pengeluaran').length} transaksi</p>
          </div>
          <div className={`rounded-2xl shadow-sm p-5 border ${saldo >= 0 ? 'bg-blue-50 border-blue-100' : 'bg-orange-50 border-orange-100'}`}>
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${saldo >= 0 ? 'bg-blue-100' : 'bg-orange-100'}`}>
                <Wallet className={`w-5 h-5 ${saldo >= 0 ? 'text-blue-600' : 'text-orange-600'}`} />
              </div>
              <span className="text-sm text-gray-500 font-medium">Saldo Bulan Ini</span>
            </div>
            <p className={`text-2xl font-bold ${saldo >= 0 ? 'text-blue-700' : 'text-orange-600'}`}>{formatRupiah(saldo)}</p>
            <p className="text-xs text-gray-400 mt-1">{saldo >= 0 ? 'Surplus 🎉' : 'Defisit ⚠️'}</p>
          </div>
        </div>

        {/* Category breakdown */}
        {sortedCategories.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
            <h2 className="font-semibold text-gray-700 mb-4">Pengeluaran per Kategori</h2>
            <div className="space-y-3">
              {sortedCategories.map(([cat, total]) => {
                const pct = totalPengeluaran > 0 ? (total / totalPengeluaran) * 100 : 0
                const color = EXPENSE_COLORS[cat] || '#6b7280'
                return (
                  <div key={cat}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{cat}</span>
                      <span className="text-gray-500">{formatRupiah(total)} ({pct.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className="h-2 rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Recent transactions */}
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-700">Transaksi Terbaru</h2>
            <Link href="/riwayat" className="text-sm text-blue-600 hover:underline">Lihat Semua</Link>
          </div>
          {recent.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <p className="mb-2">Belum ada transaksi</p>
              <Link href="/tambah" className="text-blue-600 hover:underline text-sm">Tambah transaksi pertama</Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {recent.map(t => {
                const color = t.type === 'pengeluaran' ? (EXPENSE_COLORS[t.category] || '#6b7280') : (INCOME_COLORS[t.category] || '#16a34a')
                return (
                  <div key={t.id} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                      <div className="min-w-0">
                        <p className="font-medium text-gray-800 text-sm truncate">{t.description}</p>
                        <p className="text-xs text-gray-400">{t.category} · {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(new Date(t.date + 'T00:00:00'))}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`font-semibold text-sm ${t.type === 'pendapatan' ? 'text-green-600' : 'text-red-600'}`}>
                        {t.type === 'pendapatan' ? '+' : '-'}{formatRupiah(t.amount)}
                      </span>
                      <div className="flex gap-1">
                        <Link href={`/edit/${t.id}`} className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 transition-colors">
                          <Pencil className="w-3 h-3" />
                        </Link>
                        <DeleteButton id={t.id} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
