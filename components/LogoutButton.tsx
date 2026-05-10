'use client'

import { logout } from '@/lib/actions'
import { LogOut } from 'lucide-react'
import { useTransition } from 'react'

export default function LogoutButton() {
  const [isPending, startTransition] = useTransition()
  return (
    <button
      onClick={() => startTransition(() => logout())}
      disabled={isPending}
      className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
    >
      <LogOut className="w-4 h-4" />
      {isPending ? 'Keluar...' : 'Keluar'}
    </button>
  )
}
