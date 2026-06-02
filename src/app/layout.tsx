import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Leap Dash - 极简像素跳跃游戏',
  description: '一款简单有趣的跳跃游戏',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
