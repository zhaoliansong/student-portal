import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth/options'
import { getAllUsers, getFileCountByUserId } from '@/lib/db'
import LogoutButton from '@/components/LogoutButton'
import AdminUserForm from '@/components/AdminUserForm'
import AdminUserList from '@/components/AdminUserList'

export default async function AdminPage() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'admin') {
    redirect('/')
  }

  const users = await getAllUsers()
  const usersWithFileCount = await Promise.all(
    users.map(async (user) => ({
      ...user,
      _count: { files: await getFileCountByUserId(user.id) }
    }))
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6' }}>
      <nav style={{
        background: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '16px 24px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold' }}>🔧 管理后台</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>
              {session.user.name} (管理员)
            </span>
            <LogoutButton />
          </div>
        </div>
      </nav>

      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '32px 24px'
      }}>
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>创建学生账号</h2>
          <AdminUserForm />
        </div>

        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>用户列表</h2>
          <AdminUserList users={usersWithFileCount} />
        </div>
      </main>
    </div>
  )
}
