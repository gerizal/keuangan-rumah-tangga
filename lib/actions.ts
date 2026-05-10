'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createTransaction, updateTransaction, deleteTransaction } from './storage'
import {
  createUser, findUserByEmail, verifyPassword, setUserPremium,
  addCustomCategory, removeCustomCategory, toggleUserPremium, deleteUser,
} from './users'
import { createPayment, approvePayment, rejectPayment } from './payments'
import { signJWT, setSessionCookie, clearSessionCookie, getSession } from './auth'

// ── Auth ──────────────────────────────────────────────────────────

export async function register(formData: FormData) {
  const name = (formData.get('name') as string)?.trim()
  const email = (formData.get('email') as string)?.trim()
  const password = formData.get('password') as string
  const confirm = formData.get('confirm') as string
  if (!name || !email || !password) throw new Error('Semua field harus diisi')
  if (password !== confirm) throw new Error('Password tidak cocok')
  if (password.length < 6) throw new Error('Password minimal 6 karakter')
  const user = await createUser(name, email, password)
  const token = await signJWT({ sub: user.id, email: user.email, name: user.name })
  await setSessionCookie(token)
  redirect('/dashboard')
}

export async function login(formData: FormData) {
  const email = (formData.get('email') as string)?.trim()
  const password = formData.get('password') as string
  if (!email || !password) throw new Error('Email dan password harus diisi')
  const user = findUserByEmail(email)
  if (!user || !(await verifyPassword(user, password))) throw new Error('Email atau password salah')
  const token = await signJWT({ sub: user.id, email: user.email, name: user.name })
  await setSessionCookie(token)
  redirect('/dashboard')
}

export async function logout() {
  await clearSessionCookie()
  redirect('/login')
}

// ── Transactions ──────────────────────────────────────────────────

export async function tambahTransaksi(formData: FormData) {
  const session = await getSession()
  if (!session) redirect('/login')
  const type = formData.get('type') as 'pendapatan' | 'pengeluaran'
  const date = formData.get('date') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const amountStr = formData.get('amount') as string
  if (!type || !date || !category || !description || !amountStr) throw new Error('Semua field harus diisi')
  const amount = parseFloat(amountStr.replace(/\D/g, ''))
  if (isNaN(amount) || amount <= 0) throw new Error('Jumlah tidak valid')
  createTransaction({ userId: session.userId, type, date, category, description, amount })
  revalidatePath('/dashboard')
  revalidatePath('/riwayat')
  redirect('/dashboard')
}

export async function editTransaksi(id: string, formData: FormData) {
  const session = await getSession()
  if (!session) redirect('/login')
  const date = formData.get('date') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const amountStr = formData.get('amount') as string
  if (!date || !category || !description || !amountStr) throw new Error('Semua field harus diisi')
  const amount = parseFloat(amountStr.replace(/\D/g, ''))
  if (isNaN(amount) || amount <= 0) throw new Error('Jumlah tidak valid')
  updateTransaction(id, session.userId, { date, category, description, amount })
  revalidatePath('/dashboard')
  revalidatePath('/riwayat')
  redirect('/riwayat')
}

export async function hapusTransaksi(id: string) {
  const session = await getSession()
  if (!session) redirect('/login')
  deleteTransaction(id, session.userId)
  revalidatePath('/dashboard')
  revalidatePath('/riwayat')
}

// ── Categories ────────────────────────────────────────────────────

export async function tambahKategori(formData: FormData) {
  const session = await getSession()
  if (!session) redirect('/login')
  const type = formData.get('type') as 'expense' | 'income'
  const name = (formData.get('name') as string)?.trim()
  if (!name) throw new Error('Nama kategori harus diisi')
  addCustomCategory(session.userId, type, name)
  revalidatePath('/kategori')
}

export async function hapusKategori(type: 'expense' | 'income', name: string) {
  const session = await getSession()
  if (!session) redirect('/login')
  removeCustomCategory(session.userId, type, name)
  revalidatePath('/kategori')
}

// ── Payments ──────────────────────────────────────────────────────

export async function ajukanUpgrade(formData: FormData) {
  const session = await getSession()
  if (!session) redirect('/login')
  const bankName = (formData.get('bankName') as string)?.trim()
  const accountName = (formData.get('accountName') as string)?.trim()
  const notes = (formData.get('notes') as string)?.trim() || ''
  if (!bankName || !accountName) throw new Error('Data transfer harus diisi')
  createPayment({ userId: session.userId, userName: session.name, userEmail: session.email, amount: 5000, bankName, accountName, notes })
  revalidatePath('/upgrade')
}

export async function adminApprovePayment(paymentId: string) {
  const payment = approvePayment(paymentId)
  if (payment) setUserPremium(payment.userId)
  revalidatePath('/admin')
}

export async function adminRejectPayment(paymentId: string) {
  rejectPayment(paymentId)
  revalidatePath('/admin')
}

// ── Admin User Management ─────────────────────────────────────────

export async function adminTogglePremium(userId: string, currentStatus: boolean) {
  toggleUserPremium(userId, currentStatus)
  revalidatePath('/admin')
}

export async function adminDeleteUser(userId: string) {
  deleteUser(userId)
  revalidatePath('/admin')
}
