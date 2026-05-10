import { getSession } from '@/lib/auth'
import { findUserById } from '@/lib/users'
import { tambahTransaksi } from '@/lib/actions'
import TransactionForm from '@/components/TransactionForm'
import AppNav from '@/components/AppNav'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

export default async function TambahPage() {
  const session = await getSession()
  if (!session) redirect('/login')
  const user = findUserById(session.userId)
  if (!user) redirect('/login')

  return (
    <div className="min-h-screen">
      <AppNav userName={user.name} isPremium={user.isPremium} />
      <main className="max-w-lg mx-auto px-4 py-6">
        <div className="mb-6">
          <Link href="/dashboard" className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm mb-3 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Tambah Transaksi</h1>
          <p className="text-gray-500 text-sm mt-1">Catat pengeluaran atau pendapatan baru</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <TransactionForm
            action={tambahTransaksi}
            customExpenseCategories={user.customExpenseCategories}
            customIncomeCategories={user.customIncomeCategories}
            submitLabel="Simpan Transaksi"
          />
        </div>
      </main>
    </div>
  )
}
