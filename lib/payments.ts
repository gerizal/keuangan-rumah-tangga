import fs from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'
import type { Payment } from './types'

interface PaymentsData {
  payments: Payment[]
}

const PAYMENTS_FILE = path.join(process.cwd(), 'data', 'payments.json')

function readPayments(): PaymentsData {
  if (!fs.existsSync(PAYMENTS_FILE)) {
    const initial: PaymentsData = { payments: [] }
    fs.writeFileSync(PAYMENTS_FILE, JSON.stringify(initial, null, 2))
    return initial
  }
  return JSON.parse(fs.readFileSync(PAYMENTS_FILE, 'utf-8'))
}

function writePayments(data: PaymentsData): void {
  fs.writeFileSync(PAYMENTS_FILE, JSON.stringify(data, null, 2))
}

export function createPayment(input: Omit<Payment, 'id' | 'submittedAt' | 'status'>): Payment {
  const data = readPayments()
  const payment: Payment = {
    ...input,
    id: randomUUID(),
    submittedAt: new Date().toISOString(),
    status: 'pending',
  }
  data.payments.push(payment)
  writePayments(data)
  return payment
}

export function getAllPayments(): Payment[] {
  return readPayments().payments.sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  )
}

export function approvePayment(paymentId: string): Payment | null {
  const data = readPayments()
  const p = data.payments.find(p => p.id === paymentId)
  if (!p) return null
  p.status = 'approved'
  p.approvedAt = new Date().toISOString()
  writePayments(data)
  return p
}

export function rejectPayment(paymentId: string): Payment | null {
  const data = readPayments()
  const p = data.payments.find(p => p.id === paymentId)
  if (!p) return null
  p.status = 'rejected'
  writePayments(data)
  return p
}

export function getUserPendingPayment(userId: string): Payment | undefined {
  return readPayments().payments.find(p => p.userId === userId && p.status === 'pending')
}
