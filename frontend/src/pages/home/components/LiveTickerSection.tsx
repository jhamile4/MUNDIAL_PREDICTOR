import { useRef, useState, useEffect } from 'react'

const TICKER_ITEMS = [
  { icon: 'ri-fire-line', text: '@carlitos_futbol predice ARG 2-1 BRA — racha de 7 aciertos', highlight: true },
  { icon: 'ri-team-line', text: 'Sala MessiKings suma 3 nuevos miembros — 12 activos', highlight: false },
  { icon: 'ri-trophy-line', text: '@lalaroja_predic se lleva +15 pts por exacto en España vs Portugal', highlight: true },
  { icon: 'ri-flashlight-line', text: 'Sala ElClásico llega a 48 predicciones en 2 horas', highlight: false },
  { icon: 'ri-fire-line', text: '@futbol_total clava 5 exactos consecutivos — imparable', highlight: true },
  { icon: 'ri-team-line', text: 'Nueva sala Octavos creada — código MUNDIAL-8VOS', highlight: false },
  { icon: 'ri-trophy-line', text: '@rey_del_futbol lidera el ranking global con 2,480 pts', highlight: true },
  { icon: 'ri-fire-line', text: '@goleador_2026 acierta marcador exacto México 2-0 Canadá', highlight: true },
]

export default function LiveTickerSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const el = scrollRef.current
    if (!el) return
    let animId: number
    let pos = 0
    const animate = () => {
      pos += 0.8
      if (pos >= el.scrollWidth / 2) pos = 0
      el.scrollLeft = pos
      animId = requestAnimationFrame(animate)
    }
    animId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animId)
  }, [isPaused])

  return (
    <section className="relative bg-black py-8 overflow-hidden border-y border-white/5">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span className="font-mono text-[10px] text-white/50 tracking-[0.25em] uppercase">EN VIVO</span>
          </div>
          <span className="font-mono text-[10px] text-white/20">|</span>
          <span className="font-mono text-[10px] text-white/30 tracking-[0.25em] uppercase">Ticker de Predicciones</span>
        </div>
      </div>
      <div ref={scrollRef}
        className="flex gap-10 overflow-hidden whitespace-nowrap select-none"
        style={{ scrollbarWidth: 'none' }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}>
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <div key={i} className="flex items-center gap-2 flex-shrink-0">
            <i className={`${item.icon} text-sm ${item.highlight ? 'text-primary-500' : 'text-white/30'}`}></i>
            <span className={`font-body text-sm ${item.highlight ? 'text-primary-500 font-semibold' : 'text-white/45'}`}>{item.text}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/10 flex-shrink-0 ml-4"></span>
          </div>
        ))}
      </div>
    </section>
  )
}