import { getExpenseById } from '@/lib/storage'
import { editPengeluaran } from '@/lib/actions'
import ExpenseForm from '@/components/ExpenseForm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const expense = getExpenseById(id)

  if (!expense) notFound()

  async function action(formData: FormData) {
    'use server'
    await editPengeluaran(id, formData)
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <Link href="/riwayat" className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm mb-3 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Riwayat
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Edit Pengeluaran</h1>
        <p className="text-gray-500 text-sm mt-1">Ubah detail pengeluaran</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <ExpenseForm
          action={action}
          defaultValues={{
            date: expense.date,
            category: expense.category,
            description: expense.description,
            amount: expense.amount,
          }}
          submitLabel="Simpan Perubahan"
        />
      </div>
    </div>
  )
}
