import { useEffect, useRef, useState } from 'react'

const stats = [
  { icon: 'ri-global-line', label: 'Equipos', value: 32, accent: false },
  { icon: 'ri-football-line', label: 'Partidos', value: 64, accent: true },
  { icon: 'ri-team-line', label: 'Salas Activas', value: 89, accent: false },
  { icon: 'ri-crosshair-line', label: 'Exactos Hoy', value: 156, accent: true },
]

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect() } }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const start = performance.now()
    const animate = (now: number) => {
      const p = Math.min((now - start) / 2000, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.floor(eased * target))
      if (p < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [started, target])

  return <span ref={ref} className="font-display">{count}</span>
}

export default function StatsCounterSection() {
  return (
    <section className="relative py-20 bg-black">
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-12">
          <p className="font-mono text-primary-400 text-xs tracking-[0.3em] uppercase mb-3">Mundial 2026</p>
          <h2 className="font-display text-5xl text-white">EL TORNEO EN <span className="text-primary-500">NÚMEROS</span></h2>
          <p className="mt-3 text-white/40 text-sm">32 selecciones. 64 batallas. Un solo campeón.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map(stat => (
            <div key={stat.label} className="text-center p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-500 group">
              <div className={`w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center transition-all group-hover:scale-110 ${stat.accent ? 'bg-primary-500/10 border border-primary-500/20' : 'bg-white/5 border border-white/10'}`}>
                <i className={`${stat.icon} text-2xl ${stat.accent ? 'text-primary-400' : 'text-white/50'}`}></i>
              </div>
              <div className={`text-5xl font-bold mb-2 ${stat.accent ? 'text-primary-500' : 'text-white'}`}>
                <AnimatedCounter target={stat.value} />
              </div>
              <p className="font-mono text-[10px] text-white/30 tracking-[0.2em] uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}