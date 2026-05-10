import { getSession } from '@/lib/auth'
import { findUserById } from '@/lib/users'
import { getUserPendingPayment } from '@/lib/payments'
import { ajukanUpgrade } from '@/lib/actions'
import AppNav from '@/components/AppNav'
import { redirect } from 'next/navigation'
import { CheckCircle, Clock } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function UpgradePage() {
  const session = await getSession()
  if (!session) redirect('/login')
  const user = findUserById(session.userId)
  if (!user) redirect('/login')

  if (user.isPremium) redirect('/dashboard')

  const pending = getUserPendingPayment(session.userId)

  return (
    <div className="min-h-screen">
      <AppNav userName={user.name} isPremium={user.isPremium} />
      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Upgrade ke Premium</h1>
        <p className="text-gray-500 mb-6">Dapatkan akses kategori kustom tanpa batas</p>

        {pending ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 text-center">
            <Clock className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
            <h2 className="font-bold text-yellow-800 text-lg mb-2">Pembayaran Sedang Diproses</h2>
            <p className="text-yellow-700 text-sm">Pengajuan upgrade Anda sedang ditinjau admin. Akun Premium akan diaktifkan dalam 1x24 jam setelah pembayaran dikonfirmasi.</p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
              <h2 className="font-bold text-blue-800 mb-3">Cara Pembayaran (Transfer Bank)</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Bank</span><span className="font-semibold text-gray-800">BCA</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Nomor Rekening</span><span className="font-semibold text-gray-800 font-mono">1234567890</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Atas Nama</span><span className="font-semibold text-gray-800">KeuanganRT</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Jumlah</span><span className="font-bold text-blue-700 text-base">Rp 5.000</span></div>
              </div>
              <p className="text-xs text-blue-600 mt-3">Setelah transfer, isi form konfirmasi di bawah ini.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-semibold text-gray-800 mb-4">Konfirmasi Pembayaran</h2>
              <form action={ajukanUpgrade} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Bank Pengirim</label>
                  <input type="text" name="bankName" required placeholder="Contoh: BCA, Mandiri, BNI"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Rekening Pengirim</label>
                  <input type="text" name="accountName" required placeholder="Nama pemilik rekening"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Catatan (opsional)</label>
                  <input type="text" name="notes" placeholder="Contoh: Transfer jam 10.30 tgl 10 Mei"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Kirim Konfirmasi
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
