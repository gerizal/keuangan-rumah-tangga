import Link from 'next/link'
import type { Metadata } from 'next'
import { CheckCircle, TrendingDown, TrendingUp, BarChart3, Shield, Smartphone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'KeuanganRT - Aplikasi Catat Keuangan Rumah Tangga Gratis',
  description: 'Catat pengeluaran dan pendapatan rumah tangga dengan mudah. Gratis selamanya. Data tersimpan aman di perangkat Anda. Daftar sekarang!',
  keywords: 'aplikasi keuangan rumah tangga, catat pengeluaran keluarga, catatan keuangan gratis, manajemen keuangan rumah tangga',
  openGraph: {
    title: 'KeuanganRT - Aplikasi Catat Keuangan Rumah Tangga Gratis',
    description: 'Catat pengeluaran dan pendapatan rumah tangga dengan mudah. Gratis selamanya.',
    type: 'website',
  },
}

const features = [
  { icon: TrendingDown, title: 'Catat Pengeluaran', desc: 'Rekam setiap pengeluaran dengan kategori lengkap: makanan, transportasi, listrik, dan lainnya.', color: 'text-red-500', bg: 'bg-red-50' },
  { icon: TrendingUp, title: 'Catat Pendapatan', desc: 'Pantau semua sumber pendapatan seperti gaji, bisnis, freelance, dan investasi dalam satu tempat.', color: 'text-green-500', bg: 'bg-green-50' },
  { icon: BarChart3, title: 'Laporan Visual', desc: 'Lihat ringkasan bulanan dan breakdown per kategori untuk memahami pola keuangan Anda.', color: 'text-blue-500', bg: 'bg-blue-50' },
  { icon: Shield, title: 'Data Aman', desc: 'Data disimpan secara lokal di server Anda sendiri. Tidak ada data yang dikirim ke pihak ketiga.', color: 'text-purple-500', bg: 'bg-purple-50' },
]

const testimonials = [
  { name: 'Siti Rahayu', role: 'Ibu Rumah Tangga, Jakarta', text: 'Akhirnya ada aplikasi keuangan yang simpel dan mudah dipakai. Sekarang saya tahu ke mana uang belanja tiap bulan!' },
  { name: 'Budi Santoso', role: 'Karyawan Swasta, Surabaya', text: 'Fitur catat pendapatan dan pengeluaran sekaligus sangat membantu. Dashboard-nya jelas dan informatif.' },
  { name: 'Dewi Lestari', role: 'Wiraswasta, Bandung', text: 'Saya suka karena bisa tambah kategori sendiri di versi premium. Worth it banget harganya!' },
]

const faqItems = [
  { q: 'Apakah aplikasi ini gratis?', a: 'Ya, fitur dasar sepenuhnya gratis. Upgrade ke Premium (Rp 5.000 sekali bayar) untuk mendapatkan fitur kategori kustom tanpa batas.' },
  { q: 'Apakah data saya aman?', a: 'Data disimpan langsung di server yang Anda kelola sendiri dalam format file JSON. Tidak ada data yang dikirim ke server eksternal.' },
  { q: 'Apa bedanya akun Free dan Premium?', a: 'Akun Free dapat menggunakan 10 kategori pengeluaran dan 6 kategori pendapatan default. Akun Premium dapat menambahkan kategori kustom tanpa batas.' },
  { q: 'Bagaimana cara upgrade ke Premium?', a: 'Setelah login, klik tombol "Premium" di navigasi, lalu ikuti instruksi transfer bank. Admin akan mengaktifkan akun Premium Anda dalam 1x24 jam.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-bold text-blue-700 text-lg">💰 KeuanganRT</span>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">Masuk</Link>
            <Link href="/register" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">Daftar Gratis</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            ✨ Gratis Selamanya untuk Fitur Dasar
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
            Kelola Keuangan<br />Rumah Tangga Anda
          </h1>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
            Catat pengeluaran dan pendapatan keluarga dengan mudah. Lihat laporan bulanan dan kendalikan keuangan Anda lebih baik.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register" className="bg-white text-blue-700 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors text-lg">
              Mulai Gratis Sekarang
            </Link>
            <Link href="/login" className="border-2 border-white/50 text-white font-medium px-8 py-3.5 rounded-xl hover:border-white transition-colors">
              Sudah punya akun? Masuk
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
          {[['100%', 'Gratis untuk fitur dasar'], ['Rp 5.000', 'Upgrade Premium sekali bayar'], ['Data Aman', 'Tersimpan di server Anda']].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-blue-700">{val}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">Fitur Lengkap untuk Keluarga Indonesia</h2>
          <p className="text-center text-gray-500 mb-10">Semua yang Anda butuhkan untuk mengelola keuangan rumah tangga</p>
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4">
                <div className={`${bg} p-3 rounded-xl h-fit`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">Harga yang Terjangkau</h2>
          <p className="text-center text-gray-500 mb-10">Mulai gratis, upgrade kapan saja</p>
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Free */}
            <div className="border-2 border-gray-200 rounded-2xl p-6">
              <div className="font-bold text-xl text-gray-800 mb-1">Gratis</div>
              <div className="text-3xl font-bold text-gray-800 mb-4">Rp 0</div>
              <ul className="space-y-2.5 mb-6">
                {['10 kategori pengeluaran', '6 kategori pendapatan', 'Riwayat transaksi lengkap', 'Dashboard & laporan bulanan', 'Unlimited transaksi'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/register" className="block text-center bg-gray-100 text-gray-700 py-2.5 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                Daftar Gratis
              </Link>
            </div>

            {/* Premium */}
            <div className="border-2 border-blue-500 rounded-2xl p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">POPULER</div>
              <div className="font-bold text-xl text-blue-700 mb-1">Premium</div>
              <div className="text-3xl font-bold text-gray-800 mb-4">Rp 5.000 <span className="text-base font-normal text-gray-500">/ sekali</span></div>
              <ul className="space-y-2.5 mb-6">
                {['Semua fitur Gratis', 'Tambah kategori pengeluaran kustom', 'Tambah kategori pendapatan kustom', 'Kategori tanpa batas', 'Prioritas dukungan'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-blue-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/register" className="block text-center bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors">
                Mulai & Upgrade
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Dipercaya Keluarga Indonesia</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {testimonials.map(({ name, role, text }) => (
              <div key={name} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{text}"</p>
                <div>
                  <div className="font-semibold text-gray-800 text-sm">{name}</div>
                  <div className="text-xs text-gray-400">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Pertanyaan Umum</h2>
          <div className="space-y-4">
            {faqItems.map(({ q, a }) => (
              <div key={q} className="border border-gray-200 rounded-xl p-5">
                <h3 className="font-semibold text-gray-800 mb-2">{q}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-3">Siap Mengelola Keuangan Lebih Baik?</h2>
        <p className="text-blue-200 mb-8">Daftar gratis sekarang, tidak perlu kartu kredit.</p>
        <Link href="/register" className="inline-block bg-white text-blue-700 font-bold px-10 py-4 rounded-xl hover:bg-blue-50 transition-colors text-lg">
          Daftar Gratis Sekarang
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center text-sm">
        <p className="font-semibold text-white mb-1">💰 KeuanganRT</p>
        <p>Aplikasi pencatatan keuangan rumah tangga &copy; {new Date().getFullYear()}</p>
        <div className="flex justify-center gap-4 mt-3">
          <Link href="/login" className="hover:text-white transition-colors">Masuk</Link>
          <Link href="/register" className="hover:text-white transition-colors">Daftar</Link>
        </div>
      </footer>
    </div>
  )
}
