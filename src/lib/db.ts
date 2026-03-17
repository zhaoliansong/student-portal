import { prisma } from './prisma'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'

export async function findUserByUsername(username: string) {
  return await prisma.user.findUnique({
    where: { username }
  })
}

export async function findUserById(id: string) {
  return await prisma.user.findUnique({
    where: { id }
  })
}

export async function createUser(data: {
  username: string
  name: string
  password: string
  role?: 'student' | 'admin'
}) {
  const existing = await findUserByUsername(data.username)
  if (existing) {
    throw new Error('用户名已存在')
  }

  const hashedPassword = await bcrypt.hash(data.password, 10)

  return await prisma.user.create({
    data: {
      username: data.username,
      name: data.name,
      password: hashedPassword,
      role: data.role || 'student'
    }
  })
}

export async function updateUserPassword(userId: string, newPassword: string) {
  const hashedPassword = await bcrypt.hash(newPassword, 10)
  await prisma.user.update({
    where: { id: userId },
    data: { password: hashedPassword }
  })
}

export async function deleteUser(userId: string) {
  await prisma.user.delete({
    where: { id: userId }
  })
}

export async function getAllUsers() {
  return await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { files: true }
      }
    }
  })
}

export async function createFile(data: {
  name: string
  originalName: string
  path: string
  size: number
  mimetype: string
  userId: string
}) {
  return await prisma.file.create({
    data
  })
}

export async function getFilesByUserId(userId: string) {
  return await prisma.file.findMany({
    where: { userId },
    orderBy: { uploadedAt: 'desc' }
  })
}

export async function getFileById(id: string) {
  return await prisma.file.findUnique({
    where: { id }
  })
}

export async function deleteFile(fileId: string) {
  await prisma.file.delete({
    where: { id: fileId }
  })
}

export async function getFileCountByUserId(userId: string) {
  return await prisma.file.count({
    where: { userId }
  })
}
