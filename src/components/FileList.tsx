'use client'

import { useState } from 'react'

interface File {
  id: string
  name: string
  originalName: string
  size: number
  uploadedAt: string
}

interface FileListProps {
  files: File[]
}

export default function FileList({ files }: FileListProps) {
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDelete = async (fileId: string) => {
    if (!confirm('确定要删除这个文件吗？')) return

    setDeleting(fileId)
    try {
      const res = await fetch(`/api/files/${fileId}`, { method: 'DELETE' })
      if (res.ok) {
        window.location.reload()
      } else {
        alert('删除失败')
      }
    } catch (err) {
      alert('删除失败')
    } finally {
      setDeleting(null)
    }
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('zh-CN')
  }

  if (files.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '48px',
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <p style={{ color: '#6b7280' }}>暂无文件，请上传</p>
      </div>
    )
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
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>文件名</th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>大小</th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>上传时间</th>
            <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '12px', fontWeight: '500', color: '#6b7280', textTransform: 'uppercase' }}>操作</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => (
            <tr key={file.id} style={{ borderTop: '1px solid #e5e7eb' }}>
              <td style={{ padding: '16px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500' }}>{file.originalName}</span>
              </td>
              <td style={{ padding: '16px', fontSize: '14px', color: '#6b7280' }}>{formatSize(file.size)}</td>
              <td style={{ padding: '16px', fontSize: '14px', color: '#6b7280' }}>{formatDate(file.uploadedAt)}</td>
              <td style={{ padding: '16px', textAlign: 'right', fontSize: '14px' }}>
                <a
                  href={`/api/files/${file.id}/download`}
                  style={{ color: '#2563eb', marginRight: '16px' }}
                >
                  下载
                </a>
                <button
                  onClick={() => handleDelete(file.id)}
                  disabled={deleting === file.id}
                  style={{
                    color: '#dc2626',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    opacity: deleting === file.id ? 0.5 : 1
                  }}
                >
                  {deleting === file.id ? '删除中...' : '删除'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
