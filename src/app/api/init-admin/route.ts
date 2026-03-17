import { NextResponse } from 'next/server'
import { createUser, findUserByUsername } from '@/lib/db'

export async function GET() {
  try {
    const username = 'admin'
    const name = '系统管理员'
    const password = 'admin123'

    // 检查是否已存在
    const existing = await findUserByUsername(username)

    if (existing) {
      return NextResponse.json({
        success: true,
        message: '管理员账号已存在',
        data: {
          username: 'admin',
          password: 'admin123',
          note: '账号已存在，可直接登录'
        }
      })
    }

    // 创建管理员
    await createUser({
      username,
      name,
      password,
      role: 'admin'
    })

    return NextResponse.json({
      success: true,
      message: '✅ 管理员账号创建成功！',
      data: {
        username: 'admin',
        password: 'admin123',
        note: '现在可以用此账号登录'
      }
    })
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: '创建失败',
      error: error.message
    }, { status: 500 })
  }
}
