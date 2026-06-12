import { useState, useEffect } from 'react'

interface ConfettiProps { active: boolean }
interface Piece { id: number; left: number; color: string; delay: number; duration: number; size: number; rotation: number }

const COLORS = ['#E8002D', '#FFD700', '#003DA5', '#FFFFFF', '#FF5C7B']

export default function ConfettiEffect({ active }: ConfettiProps) {
  const [pieces, setPieces] = useState<Piece[]>([])

  useEffect(() => {
    if (!active) return
    const t = setTimeout(() => {
      setPieces(Array.from({ length: 80 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        delay: Math.random() * 2,
        duration: 2 + Math.random() * 3,
        size: 6 + Math.random() * 10,
        rotation: 360 + Math.random() * 720,
      })))
    }, 0)
    const tClear = setTimeout(() => setPieces([]), 5000)
    return () => { clearTimeout(t); clearTimeout(tClear) }
  }, [active])

  if (!active || !pieces.length) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.6}px`,
            backgroundColor: p.color,
            '--fall-duration': `${p.duration}s`,
            '--fall-delay': `${p.delay}s`,
            '--rotation': `${p.rotation}deg`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}