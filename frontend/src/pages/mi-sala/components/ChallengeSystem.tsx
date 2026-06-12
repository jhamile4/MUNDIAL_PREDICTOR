import { useState } from 'react'
import type { SalaMember } from '../../../mocks/sala-members'
import type { Challenge, ActiveChallenge } from '../../../mocks/challenges'
import { challenges, difficultyConfig } from '../../../mocks/challenges'

interface Props {
  members: SalaMember[]
}

export default function ChallengeSystem({ members }: Props) {
  const sorted = [...members].sort((a, b) => b.points - a.points)
  const winner = sorted[0]
  const loser = sorted[sorted.length - 1]

  const [active, setActive] = useState<ActiveChallenge | null>(null)
  const [showPicker, setShowPicker] = useState(false)
  const [history, setHistory] = useState<(ActiveChallenge & { completedAt: string })[]>([])
  const [confirmed, setConfirmed] = useState(false)

  const handlePick = (challenge: Challenge) => {
    const now = new Date()
    setActive({
      id: `ch-${now.getTime()}`,
      text: challenge.text,
      difficulty: challenge.difficulty,
      icon: challenge.icon,
      winnerName: winner.name,
      loserName: loser.name,
      matchday: history.length + 1,
      date: now.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }),
    })
    setShowPicker(false)
  }

  const handleConfirm = () => {
    if (!active) return
    setHistory(prev => [...prev, { ...active, completedAt: new Date().toISOString() }])
    setActive(null)
    setConfirmed(true)
    setTimeout(() => setConfirmed(false), 3000)
  }

  return (
    <div className="glass-card p-6 space-y-4">
      <h2 className="font-display text-2xl text-white">SISTEMA DE <span className="text-primary-500">RETOS 💀</span></h2>

      {!active && !showPicker && (
        <div className="border border-dashed border-white/10 rounded-xl p-8 text-center">
          <div className="text-4xl mb-4 animate-skull-pulse">💀</div>
          <p className="font-body text-white/60 text-sm mb-2">
            <span className="text-accent-500 font-semibold">{winner.name}</span> es el ganador actual.
          </p>
          <p className="font-body text-white/40 text-sm mb-6">
            <span className="text-primary-400 font-semibold">{loser.name}</span> está en último lugar y debe cumplir un reto.
          </p>
          {confirmed && (
            <div className="mb-4 py-2 px-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 font-mono text-sm">
              ✓ Reto completado y registrado
            </div>
          )}
          <button onClick={() => setShowPicker(true)}
            className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-full transition font-body">
            ⚔️ Elegir Reto
          </button>
        </div>
      )}

      {showPicker && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="font-body text-sm text-white/60">
              <span className="text-accent-500 font-semibold">{winner.name.split(' ')[0]}</span>, elige el reto para{' '}
              <span className="text-primary-400 font-semibold">{loser.name.split(' ')[0]}</span>:
            </p>
            <button onClick={() => setShowPicker(false)} className="text-white/30 hover:text-white transition">
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto">
            {challenges.map(ch => {
              const dc = difficultyConfig[ch.difficulty]
              return (
                <button key={ch.id} onClick={() => handlePick(ch)}
                  className={`text-left p-4 rounded-xl border ${dc.border} ${dc.bg} hover:scale-[1.02] transition-all`}>
                  <div className="flex items-start gap-3">
                    <i className={`${ch.icon} text-white/40 text-lg mt-0.5`}></i>
                    <div>
                      <p className="font-body text-sm text-white leading-relaxed mb-2">{ch.text}</p>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase"
                        style={{ color: dc.color, backgroundColor: `${dc.color}15`, border: `1px solid ${dc.color}30` }}>
                        {dc.label} · +{dc.points}pts
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {active && (
        <div className={`rounded-xl border ${difficultyConfig[active.difficulty].border} ${difficultyConfig[active.difficulty].bg} p-6`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl animate-skull-pulse">💀</span>
            <div>
              <h3 className="font-display text-xl text-white">RETO ACTIVO</h3>
              <p className="font-mono text-xs text-white/40">Jornada {active.matchday} · {active.date}</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"></span>
              <span className="font-mono text-[10px] text-primary-400 uppercase tracking-wider">En curso</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mb-4">
            <div className="text-center">
              <div className="text-2xl mb-1">{winner.avatar}</div>
              <span className="font-mono text-[10px] text-accent-400">👑 Ganador</span>
              <div className="font-body text-xs text-white font-semibold">{winner.name.split(' ')[0]}</div>
            </div>
            <div className="font-display text-2xl text-white/20">VS</div>
            <div className="text-center">
              <div className="text-2xl mb-1">{loser.avatar}</div>
              <span className="font-mono text-[10px] text-primary-400">💀 Último</span>
              <div className="font-body text-xs text-white font-semibold">{loser.name.split(' ')[0]}</div>
            </div>
          </div>

          <div className="bg-black/30 rounded-xl p-4 text-center mb-4">
            <p className="font-body text-sm text-white leading-relaxed">{active.text}</p>
          </div>

          <div className="flex gap-3">
            <button onClick={handleConfirm}
              className="flex-1 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-full transition font-body text-sm">
              ✓ {loser.name.split(' ')[0]} cumplió el reto
            </button>
            <button onClick={() => setActive(null)}
              className="px-4 py-3 text-white/30 hover:text-white transition font-body text-sm">
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Historial */}
      {history.length > 0 && (
        <div>
          <h3 className="font-display text-xl text-white mb-3">HISTORIAL DE RETOS</h3>
          <div className="flex flex-col gap-2">
            {history.map((r, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3">
                <span className="text-lg">✅</span>
                <div className="flex-1">
                  <p className="font-body text-xs text-white leading-relaxed">{r.text}</p>
                  <p className="font-mono text-[10px] text-white/30 mt-1">
                    👑 {r.winnerName.split(' ')[0]} eligió · 💀 {r.loserName.split(' ')[0]} cumplió · Jornada {r.matchday}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}