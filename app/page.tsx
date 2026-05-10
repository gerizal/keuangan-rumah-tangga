import { getAllExpenses } from '@/lib/storage'
import { CATEGORY_COLORS } from '@/lib/types'
import { formatRupiah, getCurrentMonthYear } from '@/lib/utils'
import Link from 'next/link'
import { PlusCircle, TrendingDown, Calendar, Tag } from 'lucide-react'
import DeleteButton from '@/components/DeleteButton'

export const dynamic = 'force-dynamic'

export default function DashboardPage() {
  const allExpenses = getAllExpenses()
  const { month, year } = getCurrentMonthYear()

  const thisMonthExpenses = allExpenses.filter((e) => {
    const d = new Date(e.date + 'T00:00:00')
    return d.getMonth() + 1 === month && d.getFullYear() === year
  })

  const totalBulanIni = thisMonthExpenses.reduce((sum, e) => sum + e.amount, 0)
  const totalAll = allExpenses.reduce((sum, e) => sum + e.amount, 0)

  // Per category this month
  const byCategory: Record<string, number> = {}
  for (const e of thisMonthExpenses) {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount
  }
  const sortedCategories = Object.entries(byCategory).sort((a, b) => b[1] - a[1])

  const recentExpenses = allExpenses.slice(0, 5)

  const bulanIni = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(
    new Date(year, month - 1, 1)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <Link
          href="/tambah"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          <PlusCircle className="w-4 h-4" />
          Tambah Pengeluaran
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Bulan Ini ({bulanIni})</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{formatRupiah(totalBulanIni)}</p>
          <p className="text-xs text-gray-400 mt-1">{thisMonthExpenses.length} transaksi</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-100 rounded-lg">
              <TrendingDown className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Total Keseluruhan</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{formatRupiah(totalAll)}</p>
          <p className="text-xs text-gray-400 mt-1">{allExpenses.length} transaksi</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <Tag className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Kategori Terbesar</span>
          </div>
          {sortedCategories.length > 0 ? (
            <>
              <p className="text-lg font-bold text-gray-800">{sortedCategories[0][0]}</p>
              <p className="text-xs text-gray-400 mt-1">{formatRupiah(sortedCategories[0][1])}</p>
            </>
          ) : (
            <p className="text-gray-400 text-sm">Belum ada data</p>
          )}
        </div>
      </div>

      {/* Category Breakdown */}
      {sortedCategories.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">Pengeluaran per Kategori Bulan Ini</h2>
          <div className="space-y-3">
            {sortedCategories.map(([cat, total]) => {
              const pct = totalBulanIni > 0 ? (total / totalBulanIni) * 100 : 0
              const color = CATEGORY_COLORS[cat] || '#6b7280'
              return (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{cat}</span>
                    <span className="text-gray-500">{formatRupiah(total)} ({pct.toFixed(1)}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Recent Expenses */}
      <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-700">Pengeluaran Terbaru</h2>
          <Link href="/riwayat" className="text-sm text-blue-600 hover:underline">
            Lihat Semua
          </Link>
        </div>
        {recentExpenses.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <p className="text-lg mb-2">Belum ada pengeluaran</p>
            <Link href="/tambah" className="text-blue-600 hover:underline text-sm">
              Tambah pengeluaran pertama Anda
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {recentExpenses.map((e) => (
              <div key={e.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: CATEGORY_COLORS[e.category] || '#6b7280' }}
                  />
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{e.description}</p>
                    <p className="text-xs text-gray-400">
                      {e.category} &bull;{' '}
                      {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(
                        new Date(e.date + 'T00:00:00')
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-red-600 text-sm">{formatRupiah(e.amount)}</span>
                  <div className="flex gap-1">
                    <Link
                      href={`/edit/${e.id}`}
                      className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                    >
                      Edit
                    </Link>
                    <DeleteButton id={e.id} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
