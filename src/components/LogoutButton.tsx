'use client'

import { signOut } from 'next-auth/react'

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/login' })}
      style={{
        fontSize: '14px',
        color: '#4b5563',
        background: 'none',
        border: 'none',
        cursor: 'pointer'
      }}
    >
      退出登录
    </button>
  )
}
