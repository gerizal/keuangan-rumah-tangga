import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import { Home, PlusCircle, List, Wallet } from 'lucide-react'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Keuangan Rumah Tangga',
  description: 'Aplikasi pencatatan pengeluaran rumah tangga',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${geist.className} bg-gray-50 min-h-screen`}>
        <header className="bg-blue-700 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wallet className="w-6 h-6" />
              <span className="font-bold text-lg">Keuangan Rumah Tangga</span>
            </div>
            <nav className="flex gap-1">
              <Link href="/" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-blue-600 text-sm font-medium transition-colors">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <Link href="/riwayat" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-blue-600 text-sm font-medium transition-colors">
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">Riwayat</span>
              </Link>
              <Link href="/tambah" className="flex items-center gap-1 px-3 py-2 rounded-lg bg-white text-blue-700 hover:bg-blue-50 text-sm font-bold transition-colors">
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Tambah</span>
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
        <footer className="border-t border-gray-200 mt-10 py-4 text-center text-xs text-gray-400">
          Keuangan Rumah Tangga &copy; {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  )
}
