import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sunbit HR',
  description: 'SUNBIT Inc. 人事管理プラットフォーム',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
