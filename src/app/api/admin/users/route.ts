import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import { createUser } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: '未授权' }, { status: 401 })
    }

    const { username, name, password } = await request.json()

    if (!username || !name || !password) {
      return NextResponse.json({ error: '缺少必填字段' }, { status: 400 })
    }

    // 验证用户名只包含字母和数字
    if (!/^[a-zA-Z0-9]+$/.test(username)) {
      return NextResponse.json({ error: '用户名只能包含字母和数字' }, { status: 400 })
    }

    const user = await createUser({
      username,
      name,
      password,
      role: 'student'
    })

    return NextResponse.json({ success: true, user: { id: user.id, username: user.username, name: user.name } })
  } catch (error: any) {
    console.error('Create user error:', error)
    return NextResponse.json({ error: error.message || '创建失败' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: '未授权' }, { status: 401 })
    }

    const { userId, password } = await request.json()

    if (!userId || !password) {
      return NextResponse.json({ error: '缺少必填字段' }, { status: 400 })
    }

    const { updateUserPassword } = await import('@/lib/db')
    await updateUserPassword(userId, password)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Update user error:', error)
    return NextResponse.json({ error: '更新失败' }, { status: 500 })
  }
}
