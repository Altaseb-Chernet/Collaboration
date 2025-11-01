// app/opengraph-image.tsx (Next.js 13+ OG Image Generation)
import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Altaseb Chernet - Full-Stack Developer'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'public/image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #0066ff 0%, #00ffff 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontFamily: 'Inter',
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 'bold',
            marginBottom: 20,
          }}
        >
          Altaseb Chernet
        </div>
        <div
          style={{
            fontSize: 36,
            opacity: 0.8,
          }}
        >
          Full-Stack Developer
        </div>
        <div
          style={{
            fontSize: 24,
            opacity: 0.6,
            marginTop: 10,
          }}
        >
          Software Engineering Student
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}