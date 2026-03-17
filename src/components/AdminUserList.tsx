'use client'

import { useState } from 'react'

interface User {
  id: string
  username: string
  name: string
  email?: string
  role: string
  createdAt: string
  _count: { files: number }
}

interface AdminUserListProps {
  users: User[]
}

export default function AdminUserList({ users }: AdminUserListProps) {
  const [resetting, setResetting] = useState<string | null>(null)

  const handleResetPassword = async (userId: string, username: string) => {
    const newPassword = prompt('输入新密码：')
    if (!newPassword) return

    setResetting(userId)
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, password: newPassword })
      })

      if (res.ok) {
        alert('密码已重置')
      } else {
        alert('重置失败')
      }
    } catch (err) {
      alert('重置失败')
    } finally {
      setResetting(null)
    }
  }

  const handleDelete = async (userId: string, username: string) => {
    if (!confirm(`确定要删除用户 ${username} 的账号吗？此操作不可恢复。`)) return

    try {
      const res = await fetch(`/api/admin/users/${userId}`, { method: 'DELETE' })
      if (res.ok) {
        window.location.reload()
      } else {
        alert('删除失败')
      }
    } catch (err) {
      alert('删除失败')
    }
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '8px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      overflow: 'hidden'
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#f9fafb' }}>
          <tr>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>用户名</th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>姓名</th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>角色</th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>文件数</th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>创建时间</th>
            <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>操作</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} style={{ borderTop: '1px solid #e5e7eb' }}>
              <td style={{ padding: '16px', fontSize: '14px' }}>{user.username}</td>
              <td style={{ padding: '16px', fontSize: '14px' }}>{user.name}</td>
              <td style={{ padding: '16px', fontSize: '14px' }}>
                <span style={{
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  background: user.role === 'admin' ? '#f3e8ff' : '#dbeafe',
                  color: user.role === 'admin' ? '#7e22ce' : '#1d4ed8'
                }}>
                  {user.role === 'admin' ? '管理员' : '学生'}
                </span>
              </td>
              <td style={{ padding: '16px', fontSize: '14px', color: '#6b7280' }}>{user._count?.files || 0}</td>
              <td style={{ padding: '16px', fontSize: '14px', color: '#6b7280' }}>
                {new Date(user.createdAt).toLocaleDateString('zh-CN')}
              </td>
              <td style={{ padding: '16px', textAlign: 'right', fontSize: '14px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => handleResetPassword(user.id, user.username)}
                  disabled={resetting === user.id}
                  style={{
                    color: '#ca8a04',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    opacity: resetting === user.id ? 0.5 : 1
                  }}
                >
                  {resetting === user.id ? '...' : '重置密码'}
                </button>
                {user.role !== 'admin' && (
                  <button
                    onClick={() => handleDelete(user.id, user.username)}
                    style={{
                      color: '#dc2626',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    删除
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
