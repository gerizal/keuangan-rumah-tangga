import { getAllUsers } from '@/lib/users'
import { getAllPayments } from '@/lib/payments'
import { getAllTransactions } from '@/lib/storage'
import { formatRupiah } from '@/lib/utils'
import { TogglePremiumButton, DeleteUserButton, ApprovePaymentButton, RejectPaymentButton } from '@/components/AdminActionButtons'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

const ADMIN_KEY = process.env.ADMIN_KEY || 'krtadmin2026'

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ key?: string; tab?: string }> }) {
  const params = await searchParams
  if (params.key !== ADMIN_KEY) {
    redirect('/')
  }

  const key = params.key
  const tab = params.tab || 'users'
  const users = getAllUsers()
  const payments = getAllPayments()

  const totalUsers = users.length
  const premiumUsers = users.filter(u => u.isPremium).length
  const pendingPayments = payments.filter(p => p.status === 'pending').length

  const allTransactions = getAllTransactions
  const userTransactionCounts: Record<string, number> = {}
  for (const u of users) {
    userTransactionCounts[u.id] = getAllTransactions(u.id).length
  }

  function tabHref(t: string) {
    return `/admin?key=${key}&tab=${t}`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-lg">🛠 Admin Dashboard</h1>
          <p className="text-gray-400 text-xs mt-0.5">KeuanganRT Management Panel</p>
        </div>
        <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">← Ke Landing Page</Link>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total User', value: totalUsers, color: 'text-blue-600' },
            { label: 'User Premium', value: premiumUsers, color: 'text-yellow-600' },
            { label: 'Pembayaran Pending', value: pendingPayments, color: 'text-red-600' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
              <div className={`text-3xl font-bold ${color}`}>{value}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {[['users', 'Manajemen User'], ['payments', 'Pembayaran']].map(([t, label]) => (
            <Link key={t} href={tabHref(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === t ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
              {label}{t === 'payments' && pendingPayments > 0 && <span className="ml-1.5 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">{pendingPayments}</span>}
            </Link>
          ))}
        </div>

        {/* Users Tab */}
        {tab === 'users' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-800">Daftar User ({totalUsers})</h2>
            </div>
            {users.length === 0 ? (
              <div className="p-10 text-center text-gray-400">Belum ada user yang mendaftar</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50">
                      <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">NAMA / EMAIL</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">STATUS</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">TRANSAKSI</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">DAFTAR</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">AKSI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-gray-800 text-sm">{u.name}</div>
                          <div className="text-xs text-gray-400">{u.email}</div>
                        </td>
                        <td className="px-4 py-3.5">
                          <TogglePremiumButton userId={u.id} isPremium={u.isPremium} />
                        </td>
                        <td className="px-4 py-3.5 text-sm text-gray-600">{userTransactionCounts[u.id] || 0}</td>
                        <td className="px-4 py-3.5 text-xs text-gray-400">
                          {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(u.createdAt))}
                        </td>
                        <td className="px-4 py-3.5">
                          <DeleteUserButton userId={u.id} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Payments Tab */}
        {tab === 'payments' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-800">Riwayat Pembayaran ({payments.length})</h2>
            </div>
            {payments.length === 0 ? (
              <div className="p-10 text-center text-gray-400">Belum ada pengajuan pembayaran</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50">
                      <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">USER</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">BANK / NAMA</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">JUMLAH</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">STATUS</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">TANGGAL</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">AKSI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {payments.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-gray-800 text-sm">{p.userName}</div>
                          <div className="text-xs text-gray-400">{p.userEmail}</div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="text-sm text-gray-700">{p.bankName}</div>
                          <div className="text-xs text-gray-400">{p.accountName}</div>
                          {p.notes && <div className="text-xs text-gray-400 italic mt-0.5">{p.notes}</div>}
                        </td>
                        <td className="px-4 py-3.5 text-sm font-semibold text-gray-800">{formatRupiah(p.amount)}</td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            p.status === 'approved' ? 'bg-green-100 text-green-700' :
                            p.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {p.status === 'approved' ? 'Disetujui' : p.status === 'rejected' ? 'Ditolak' : 'Pending'}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-400">
                          {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(p.submittedAt))}
                        </td>
                        <td className="px-4 py-3.5">
                          {p.status === 'pending' && (
                            <div className="flex gap-1.5">
                              <ApprovePaymentButton paymentId={p.id} />
                              <RejectPaymentButton paymentId={p.id} />
                            </div>
                          )}
                          {p.status !== 'pending' && <span className="text-xs text-gray-400">—</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
