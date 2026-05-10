import { getSession } from '@/lib/auth'
import { findUserById } from '@/lib/users'
import { getTransactionById } from '@/lib/storage'
import { editTransaksi } from '@/lib/actions'
import TransactionForm from '@/components/TransactionForm'
import AppNav from '@/components/AppNav'
import Link from 'next/link'
import { redirect, notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) redirect('/login')
  const user = findUserById(session.userId)
  if (!user) redirect('/login')

  const { id } = await params
  const transaction = getTransactionById(id, session.userId)
  if (!transaction) notFound()

  async function action(formData: FormData) {
    'use server'
    await editTransaksi(id, formData)
  }

  return (
    <div className="min-h-screen">
      <AppNav userName={user.name} isPremium={user.isPremium} />
      <main className="max-w-lg mx-auto px-4 py-6">
        <div className="mb-6">
          <Link href="/riwayat" className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm mb-3 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Riwayat
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Edit Transaksi</h1>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <TransactionForm
            action={action}
            defaultValues={{
              type: transaction.type,
              date: transaction.date,
              category: transaction.category,
              description: transaction.description,
              amount: transaction.amount,
            }}
            customExpenseCategories={user.customExpenseCategories}
            customIncomeCategories={user.customIncomeCategories}
            lockType
            submitLabel="Simpan Perubahan"
          />
        </div>
      </main>
    </div>
  )
}
