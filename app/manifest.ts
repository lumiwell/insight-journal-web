import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '觉察 - 你的认知之镜',
    short_name: '觉察',
    description: '用 AI 引导式对话记录每一天，看清情绪背后的思维模式，练习更自信的表达。',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {
        src: '/icon-192.jpg',
        sizes: '192x192',
        type: 'image/jpeg',
      },
      {
        src: '/icon-512.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
      {
        src: '/icon.jpg',
        sizes: '1024x1024',
        type: 'image/jpeg',
      },
    ],
  }
}
