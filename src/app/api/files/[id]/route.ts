import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import { getFileById, deleteFile } from '@/lib/db'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: '未授权' }, { status: 401 })
    }

    const file = await getFileById(params.id)

    if (!file || file.userId !== session.user.id) {
      return NextResponse.json({ error: '文件不存在' }, { status: 404 })
    }

    await deleteFile(params.id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete error:', error)
    return NextResponse.json({ error: '删除失败' }, { status: 500 })
  }
}
