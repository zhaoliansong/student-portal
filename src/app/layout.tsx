import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '学生文件管理系统',
  description: '教育机构学生文件存储平台',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
