import { tambahPengeluaran } from '@/lib/actions'
import ExpenseForm from '@/components/ExpenseForm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function TambahPage() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <Link href="/" className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm mb-3 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Tambah Pengeluaran</h1>
        <p className="text-gray-500 text-sm mt-1">Catat pengeluaran baru rumah tangga Anda</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <ExpenseForm action={tambahPengeluaran} submitLabel="Simpan Pengeluaran" />
      </div>
    </div>
  )
}
