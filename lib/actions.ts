'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createExpense, updateExpense, deleteExpense } from './storage'

export async function tambahPengeluaran(formData: FormData) {
  const date = formData.get('date') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const amountStr = formData.get('amount') as string

  if (!date || !category || !description || !amountStr) {
    throw new Error('Semua field harus diisi')
  }

  const amount = parseFloat(amountStr.replace(/[^0-9.]/g, ''))
  if (isNaN(amount) || amount <= 0) {
    throw new Error('Jumlah tidak valid')
  }

  createExpense({ date, category, description, amount })
  revalidatePath('/')
  revalidatePath('/riwayat')
  redirect('/')
}

export async function editPengeluaran(id: string, formData: FormData) {
  const date = formData.get('date') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const amountStr = formData.get('amount') as string

  if (!date || !category || !description || !amountStr) {
    throw new Error('Semua field harus diisi')
  }

  const amount = parseFloat(amountStr.replace(/[^0-9.]/g, ''))
  if (isNaN(amount) || amount <= 0) {
    throw new Error('Jumlah tidak valid')
  }

  updateExpense(id, { date, category, description, amount })
  revalidatePath('/')
  revalidatePath('/riwayat')
  redirect('/riwayat')
}

export async function hapusPengeluaran(id: string) {
  deleteExpense(id)
  revalidatePath('/')
  revalidatePath('/riwayat')
}
