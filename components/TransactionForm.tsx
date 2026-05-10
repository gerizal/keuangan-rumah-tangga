'use client'

import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/lib/types'
import { getTodayString } from '@/lib/utils'
import { useState } from 'react'

interface TransactionFormProps {
  action: (formData: FormData) => Promise<void>
  defaultValues?: {
    type?: 'pendapatan' | 'pengeluaran'
    date?: string
    category?: string
    description?: string
    amount?: number
  }
  customExpenseCategories?: string[]
  customIncomeCategories?: string[]
  submitLabel?: string
  lockType?: boolean
}

export default function TransactionForm({
  action,
  defaultValues,
  customExpenseCategories = [],
  customIncomeCategories = [],
  submitLabel = 'Simpan',
  lockType = false,
}: TransactionFormProps) {
  const [type, setType] = useState<'pendapatan' | 'pengeluaran'>(defaultValues?.type || 'pengeluaran')
  const [amount, setAmount] = useState(defaultValues?.amount ? String(defaultValues.amount) : '')
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState('')

  const expenseCategories = [...EXPENSE_CATEGORIES, ...customExpenseCategories]
  const incomeCategories = [...INCOME_CATEGORIES, ...customIncomeCategories]
  const categories = type === 'pengeluaran' ? expenseCategories : incomeCategories

  function formatDisplay(val: string) {
    const digits = val.replace(/\D/g, '')
    return digits ? Number(digits).toLocaleString('id-ID') : ''
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsPending(true)
    setError('')
    try {
      const fd = new FormData(e.currentTarget)
      fd.set('amount', amount.replace(/\D/g, ''))
      fd.set('type', type)
      await action(fd)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>
      )}

      {/* Type selector */}
      {!lockType && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Transaksi</label>
          <div className="grid grid-cols-2 gap-2">
            {(['pengeluaran', 'pendapatan'] as const).map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`py-2.5 rounded-lg text-sm font-semibold border-2 transition-colors ${
                  type === t
                    ? t === 'pengeluaran'
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                {t === 'pengeluaran' ? '🔴 Pengeluaran' : '🟢 Pendapatan'}
              </button>
            ))}
          </div>
          <input type="hidden" name="type" value={type} />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
        <input
          type="date"
          name="date"
          defaultValue={defaultValues?.date || getTodayString()}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
        <select
          name="category"
          defaultValue={defaultValues?.category || ''}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="" disabled>Pilih kategori...</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
        <input
          type="text"
          name="description"
          defaultValue={defaultValues?.description || ''}
          required
          placeholder="Contoh: Belanja sayur di pasar"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah (Rp)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">Rp</span>
          <input
            type="text"
            value={formatDisplay(amount)}
            onChange={e => setAmount(e.target.value.replace(/\D/g, ''))}
            required
            placeholder="0"
            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className={`w-full py-3 rounded-lg font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed text-white ${
          type === 'pengeluaran' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
        }`}
      >
        {isPending ? 'Menyimpan...' : submitLabel}
      </button>
    </form>
  )
}
