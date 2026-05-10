import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'KeuanganRT - Catat Pengeluaran & Pendapatan Rumah Tangga',
  description: 'Aplikasi gratis untuk mencatat pengeluaran dan pendapatan rumah tangga. Mudah, cepat, data tersimpan aman.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${geist.className} bg-gray-50 min-h-screen`}>{children}</body>
    </html>
  )
}
