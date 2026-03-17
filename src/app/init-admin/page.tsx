'use client'

import { useState, useEffect } from 'react'

export default function InitAdminPage() {
  const [status, setStatus] = useState('pending')
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/init-admin')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStatus('success')
          setMessage(data.message)
        } else {
          setStatus('error')
          setMessage(data.error || '创建失败')
        }
      })
      .catch(err => {
        setStatus('error')
        setMessage('请求失败：' + err.message)
      })
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f3f4f6'
    }}>
      <div style={{
        maxWidth: '500px',
        width: '100%',
        background: 'white',
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
          📚 学生文件管理系统
        </h1>

        {status === 'pending' && (
          <div>
            <p style={{ fontSize: '16px', color: '#6b7280' }}>正在创建管理员账号...</p>
          </div>
        )}

        {status === 'success' && (
          <div>
            <p style={{ fontSize: '18px', color: '#16a34a', marginBottom: '20px' }}>
              ✅ {message}
            </p>
            <div style={{
              background: '#f0fdf4',
              padding: '20px',
              borderRadius: '6px',
              textAlign: 'left'
            }}>
              <p style={{ fontSize: '14px', color: '#166534' }}>
                <strong>用户名：</strong>admin
              </p>
              <p style={{ fontSize: '14px', color: '#166534' }}>
                <strong>密码：</strong>admin123
              </p>
              <p style={{ fontSize: '14px', color: '#166534', marginTop: '15px' }}>
                <a href="/login" style={{ color: '#2563eb' }}>
                  前往登录 →
                </a>
              </p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div>
            <p style={{ fontSize: '16px', color: '#dc2626', marginBottom: '20px' }}>
              ❌ {message}
            </p>
            <p style={{ fontSize: '14px', color: '#6b7280' }}>
              请检查数据库连接或联系管理员
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
