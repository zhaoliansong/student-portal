'use client'

import { useState, useRef } from 'react'

export default function UploadForm() {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // 限制文件大小 50MB
    const maxSize = 50 * 1024 * 1024
    if (file.size > maxSize) {
      alert('文件大小不能超过 50MB')
      return
    }

    setUploading(true)
    setProgress('上传中...')

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/files', {
        method: 'POST',
        body: formData
      })

      if (res.ok) {
        setProgress('上传成功！')
        setTimeout(() => {
          window.location.reload()
        }, 1000)
      } else {
        const data = await res.json()
        setProgress(`上传失败：${data.error}`)
      }
    } catch (err) {
      setProgress('上传失败，请稍后重试')
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '8px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      padding: '24px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '8px'
          }}>
            上传文件
          </label>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleUpload}
            disabled={uploading}
            style={{
              fontSize: '14px',
              color: '#6b7280'
            }}
          />
        </div>
        {progress && (
          <div style={{
            fontSize: '14px',
            color: progress.includes('成功') ? '#16a34a' : '#6b7280'
          }}>
            {progress}
          </div>
        )}
      </div>
      <p style={{
        marginTop: '8px',
        fontSize: '12px',
        color: '#9ca3af'
      }}>
        支持常见文件格式，单个文件最大 50MB
      </p>
    </div>
  )
}
