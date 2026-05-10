import Link from 'next/link'
import { LayoutDashboard, List, PlusCircle, Wallet, Tag } from 'lucide-react'
import LogoutButton from './LogoutButton'

interface AppNavProps {
  userName: string
  isPremium: boolean
}

export default function AppNav({ userName, isPremium }: AppNavProps) {
  return (
    <header className="bg-blue-700 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <Wallet className="w-5 h-5" />
          <span className="hidden sm:inline">KeuanganRT</span>
        </Link>

        <nav className="flex items-center gap-0.5 flex-1 justify-center">
          <Link href="/dashboard" className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-blue-600 text-sm font-medium transition-colors">
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <Link href="/riwayat" className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-blue-600 text-sm font-medium transition-colors">
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">Riwayat</span>
          </Link>
          {isPremium && (
            <Link href="/kategori" className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-blue-600 text-sm font-medium transition-colors">
              <Tag className="w-4 h-4" />
              <span className="hidden sm:inline">Kategori</span>
            </Link>
          )}
          <Link href="/tambah" className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-blue-700 hover:bg-blue-50 text-sm font-bold transition-colors">
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Tambah</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {!isPremium && (
            <Link href="/upgrade" className="text-xs bg-yellow-400 text-yellow-900 font-semibold px-2 py-1 rounded-full hover:bg-yellow-300 transition-colors hidden sm:block">
              ⭐ Premium
            </Link>
          )}
          <span className="text-xs text-blue-200 hidden md:block truncate max-w-[100px]">{userName}</span>
          <LogoutButton />
        </div>
      </div>
    </header>
  )
}
