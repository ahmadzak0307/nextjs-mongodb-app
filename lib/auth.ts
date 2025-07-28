import bcrypt from 'bcryptjs'
import { prisma } from './prisma'
import { SessionUser } from '@/types'

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function createUser(userData: {
  email: string
  username: string
  password: string
  name?: string
}) {
  const hashedPassword = await hashPassword(userData.password)
  
  return prisma.user.create({
    data: {
      ...userData,
      password: hashedPassword,
    },
    select: {
      id: true,
      email: true,
      username: true,
      name: true,
      avatar: true,
      verified: true,
      createdAt: true,
    },
  })
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
  })
}

export async function getUserByUsername(username: string) {
  return prisma.user.findUnique({
    where: { username },
  })
}

export async function validateUser(email: string, password: string): Promise<SessionUser | null> {
  const user = await getUserByEmail(email)
  
  if (!user) {
    return null
  }
  
  const isValidPassword = await verifyPassword(password, user.password)
  
  if (!isValidPassword) {
    return null
  }
  
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    name: user.name,
    avatar: user.avatar,
    verified: user.verified,
  }
}

export async function updateUserProfile(userId: string, data: {
  name?: string
  bio?: string
  avatar?: string
}) {
  return prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      email: true,
      username: true,
      name: true,
      bio: true,
      avatar: true,
      verified: true,
    },
  })
}