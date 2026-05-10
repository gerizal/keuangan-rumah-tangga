'use client'

import { CATEGORIES } from '@/lib/types'
import { getTodayString } from '@/lib/utils'
import { useState } from 'react'

interface ExpenseFormProps {
  action: (formData: FormData) => Promise<void>
  defaultValues?: {
    date?: string
    category?: string
    description?: string
    amount?: number
  }
  submitLabel?: string
}

export default function ExpenseForm({ action, defaultValues, submitLabel = 'Simpan' }: ExpenseFormProps) {
  const [amount, setAmount] = useState(
    defaultValues?.amount ? defaultValues.amount.toString() : ''
  )
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState('')

  function formatDisplayAmount(val: string) {
    const digits = val.replace(/\D/g, '')
    if (!digits) return ''
    return Number(digits).toLocaleString('id-ID')
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsPending(true)
    setError('')
    try {
      const fd = new FormData(e.currentTarget)
      fd.set('amount', amount.replace(/\D/g, ''))
      await action(fd)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
        <input
          type="date"
          name="date"
          defaultValue={defaultValues?.date || getTodayString()}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
        <select
          name="category"
          defaultValue={defaultValues?.category || ''}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="" disabled>Pilih kategori...</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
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
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah (Rp)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">Rp</span>
          <input
            type="text"
            name="amount"
            value={formatDisplayAmount(amount)}
            onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
            required
            placeholder="0"
            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending ? 'Menyimpan...' : submitLabel}
      </button>
    </form>
  )
}
