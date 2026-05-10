import { getAllExpenses } from '@/lib/storage'
import { CATEGORY_COLORS, CATEGORIES } from '@/lib/types'
import { formatRupiah } from '@/lib/utils'
import Link from 'next/link'
import { PlusCircle, Pencil } from 'lucide-react'
import DeleteButton from '@/components/DeleteButton'

export const dynamic = 'force-dynamic'

interface RiwayatPageProps {
  searchParams: Promise<{ kategori?: string; bulan?: string }>
}

export default async function RiwayatPage({ searchParams }: RiwayatPageProps) {
  const params = await searchParams
  const filterKategori = params.kategori || ''
  const filterBulan = params.bulan || ''

  const allExpenses = getAllExpenses()

  const filtered = allExpenses.filter((e) => {
    if (filterKategori && e.category !== filterKategori) return false
    if (filterBulan && !e.date.startsWith(filterBulan)) return false
    return true
  })

  const total = filtered.reduce((sum, e) => sum + e.amount, 0)

  // Get available months
  const months = Array.from(new Set(allExpenses.map((e) => e.date.slice(0, 7)))).sort().reverse()

  // Group by date
  const byDate: Record<string, typeof filtered> = {}
  for (const e of filtered) {
    if (!byDate[e.date]) byDate[e.date] = []
    byDate[e.date].push(e)
  }
  const sortedDates = Object.keys(byDate).sort().reverse()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Riwayat Pengeluaran</h1>
        <Link
          href="/tambah"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          <PlusCircle className="w-4 h-4" />
          Tambah
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <form className="flex flex-wrap gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Bulan</label>
            <select
              name="bulan"
              defaultValue={filterBulan}
              className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Bulan</option>
              {months.map((m) => {
                const [y, mo] = m.split('-')
                const label = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(
                  new Date(Number(y), Number(mo) - 1, 1)
                )
                return (
                  <option key={m} value={m}>{label}</option>
                )
              })}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Kategori</label>
            <select
              name="kategori"
              defaultValue={filterKategori}
              className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Kategori</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium"
            >
              Filter
            </button>
          </div>

          {(filterKategori || filterBulan) && (
            <div className="flex items-end">
              <Link
                href="/riwayat"
                className="text-gray-500 hover:text-gray-700 text-sm px-3 py-1.5 border border-gray-200 rounded-lg transition-colors"
              >
                Reset
              </Link>
            </div>
          )}
        </form>
      </div>

      {/* Summary */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-4">
        <p className="text-sm text-blue-600 font-medium">
          Total {filtered.length} transaksi:{' '}
          <span className="text-blue-800 font-bold text-lg">{formatRupiah(total)}</span>
        </p>
      </div>

      {/* Expense List grouped by date */}
      {sortedDates.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center text-gray-400">
          <p className="text-lg mb-2">Tidak ada pengeluaran</p>
          <Link href="/tambah" className="text-blue-600 hover:underline text-sm">
            Tambah pengeluaran pertama Anda
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedDates.map((date) => {
            const expenses = byDate[date]
            const dayTotal = expenses.reduce((sum, e) => sum + e.amount, 0)
            const label = new Intl.DateTimeFormat('id-ID', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            }).format(new Date(date + 'T00:00:00'))

            return (
              <div key={date} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 bg-gray-50 border-b border-gray-100">
                  <span className="text-sm font-semibold text-gray-600">{label}</span>
                  <span className="text-sm font-bold text-red-600">{formatRupiah(dayTotal)}</span>
                </div>
                <div className="divide-y divide-gray-50">
                  {expenses.map((e) => (
                    <div key={e.id} className="flex items-center justify-between px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: CATEGORY_COLORS[e.category] || '#6b7280' }}
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-800">{e.description}</p>
                          <p className="text-xs text-gray-400">{e.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-red-600 text-sm">{formatRupiah(e.amount)}</span>
                        <div className="flex gap-1">
                          <Link
                            href={`/edit/${e.id}`}
                            className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 transition-colors flex items-center gap-1"
                          >
                            <Pencil className="w-3 h-3" />
                            Edit
                          </Link>
                          <DeleteButton id={e.id} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
