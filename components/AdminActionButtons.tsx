'use client'

import { adminTogglePremium, adminDeleteUser, adminApprovePayment, adminRejectPayment } from '@/lib/actions'
import { useTransition } from 'react'

export function TogglePremiumButton({ userId, isPremium }: { userId: string; isPremium: boolean }) {
  const [isPending, startTransition] = useTransition()
  return (
    <button
      onClick={() => startTransition(() => adminTogglePremium(userId, isPremium))}
      disabled={isPending}
      className={`text-xs px-2.5 py-1 rounded-full font-semibold transition-colors disabled:opacity-50 ${
        isPremium ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {isPending ? '...' : isPremium ? '⭐ Premium' : 'Free'}
    </button>
  )
}

export function DeleteUserButton({ userId }: { userId: string }) {
  const [isPending, startTransition] = useTransition()
  function handle() {
    if (!confirm('Yakin hapus user ini beserta semua datanya?')) return
    startTransition(() => adminDeleteUser(userId))
  }
  return (
    <button
      onClick={handle}
      disabled={isPending}
      className="text-xs px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors disabled:opacity-50"
    >
      {isPending ? '...' : 'Hapus'}
    </button>
  )
}

export function ApprovePaymentButton({ paymentId }: { paymentId: string }) {
  const [isPending, startTransition] = useTransition()
  return (
    <button
      onClick={() => startTransition(() => adminApprovePayment(paymentId))}
      disabled={isPending}
      className="text-xs px-2.5 py-1 bg-green-600 hover:bg-green-700 text-white rounded transition-colors disabled:opacity-50"
    >
      {isPending ? '...' : 'Setujui'}
    </button>
  )
}

export function RejectPaymentButton({ paymentId }: { paymentId: string }) {
  const [isPending, startTransition] = useTransition()
  return (
    <button
      onClick={() => startTransition(() => adminRejectPayment(paymentId))}
      disabled={isPending}
      className="text-xs px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded border border-red-200 transition-colors disabled:opacity-50"
    >
      {isPending ? '...' : 'Tolak'}
    </button>
  )
}
