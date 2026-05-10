import fs from 'fs'
import path from 'path'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'crypto'
import type { User } from './types'

interface UsersData {
  users: User[]
}

const USERS_FILE = path.join(process.cwd(), 'data', 'users.json')

function readUsers(): UsersData {
  if (!fs.existsSync(USERS_FILE)) {
    const initial: UsersData = { users: [] }
    fs.writeFileSync(USERS_FILE, JSON.stringify(initial, null, 2))
    return initial
  }
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'))
}

function writeUsers(data: UsersData) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2))
}

export function findUserByEmail(email: string): User | undefined {
  return readUsers().users.find(u => u.email.toLowerCase() === email.toLowerCase())
}

export function findUserById(id: string): User | undefined {
  return readUsers().users.find(u => u.id === id)
}

export function getAllUsers(): User[] {
  return readUsers().users.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function createUser(name: string, email: string, password: string): Promise<User> {
  const data = readUsers()
  if (data.users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email sudah terdaftar')
  }
  const user: User = {
    id: randomUUID(),
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
    isPremium: false,
    customExpenseCategories: [],
    customIncomeCategories: [],
    createdAt: new Date().toISOString(),
  }
  data.users.push(user)
  writeUsers(data)
  return user
}

export async function verifyPassword(user: User, password: string): Promise<boolean> {
  return bcrypt.compare(password, user.passwordHash)
}

export function setUserPremium(userId: string): void {
  const data = readUsers()
  const user = data.users.find(u => u.id === userId)
  if (user) { user.isPremium = true; writeUsers(data) }
}

export function toggleUserPremium(userId: string, currentStatus: boolean): void {
  const data = readUsers()
  const user = data.users.find(u => u.id === userId)
  if (user) { user.isPremium = !currentStatus; writeUsers(data) }
}

export function deleteUser(userId: string): void {
  const data = readUsers()
  data.users = data.users.filter(u => u.id !== userId)
  writeUsers(data)
}

export function addCustomCategory(userId: string, type: 'expense' | 'income', category: string): void {
  const data = readUsers()
  const user = data.users.find(u => u.id === userId)
  if (!user) return
  const key = type === 'expense' ? 'customExpenseCategories' : 'customIncomeCategories'
  if (!user[key].includes(category)) { user[key].push(category); writeUsers(data) }
}

export function removeCustomCategory(userId: string, type: 'expense' | 'income', category: string): void {
  const data = readUsers()
  const user = data.users.find(u => u.id === userId)
  if (!user) return
  const key = type === 'expense' ? 'customExpenseCategories' : 'customIncomeCategories'
  user[key] = user[key].filter((c: string) => c !== category)
  writeUsers(data)
}
