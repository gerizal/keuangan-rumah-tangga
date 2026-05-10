'use client'

import { hapusPengeluaran } from '@/lib/actions'
import { Trash2 } from 'lucide-react'
import { useTransition } from 'react'

export default function DeleteButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()

  function handleDelete() {
    if (!confirm('Yakin ingin menghapus pengeluaran ini?')) return
    startTransition(async () => {
      await hapusPengeluaran(id)
    })
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-xs px-2 py-1 bg-red-50 hover:bg-red-100 rounded text-red-600 transition-colors disabled:opacity-50 flex items-center gap-1"
    >
      <Trash2 className="w-3 h-3" />
      {isPending ? '...' : 'Hapus'}
    </button>
  )
}
