import { useState } from 'react'
import Navbar from '../../components/feature/Navbar'
import Footer from '../../components/feature/Footer'
import { matches } from '../../mocks/matches'

export default function Predecir() {
  const [index, setIndex] = useState(0)
  const [scores, setScores] = useState<Record<string, { home: string; away: string }>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})

  const match = matches.filter(m => m.status === 'upcoming')[index] || matches[index]

  const handleSave = () => {
    setSaved(prev => ({ ...prev, [match.id]: true }))
    setTimeout(() => setSaved(prev => ({ ...prev, [match.id]: false })), 2000)
  }

  const upcomingMatches = matches.filter(m => m.status === 'upcoming')

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono text-primary-500 text-xs tracking-[0.3em] uppercase mb-3">Haz tu predicción</p>
            <h1 className="font-display text-6xl text-white">PREDECIR <span className="text-primary-500">PARTIDOS</span></h1>
          </div>

          {/* Carrusel */}
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 text-white text-center mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-white/40 uppercase tracking-wider">Grupo {match.group}</span>
              <span className="font-mono text-xs text-white/40">{match.date} · {match.time}</span>
            </div>

            <div className="flex items-center justify-center gap-8 my-8">
              <div className="text-center">
                <div className="text-5xl mb-2">{match.homeFlag}</div>
                <div className="font-display text-2xl text-white">{match.homeTeam}</div>
              </div>
              <div className="font-display text-4xl text-primary-500">VS</div>
              <div className="text-center">
                <div className="text-5xl mb-2">{match.awayFlag}</div>
                <div className="font-display text-2xl text-white">{match.awayTeam}</div>
              </div>
            </div>

            {/* Inputs */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <input
                type="number" min="0" max="20" placeholder="0"
                value={scores[match.id]?.home || ''}
                onChange={e => setScores(prev => ({ ...prev, [match.id]: { ...prev[match.id], home: e.target.value, away: prev[match.id]?.away || '' } }))}
                className="w-20 h-20 text-center text-3xl font-display bg-black border border-white/20 rounded-xl text-white focus:border-primary-500 outline-none"
              />
              <span className="font-display text-3xl text-white/30">-</span>
              <input
                type="number" min="0" max="20" placeholder="0"
                value={scores[match.id]?.away || ''}
                onChange={e => setScores(prev => ({ ...prev, [match.id]: { ...prev[match.id], away: e.target.value, home: prev[match.id]?.home || '' } }))}
                className="w-20 h-20 text-center text-3xl font-display bg-black border border-white/20 rounded-xl text-white focus:border-primary-500 outline-none"
              />
            </div>

            <div className="flex items-center justify-center gap-2 mb-4 text-accent-500">
              <span className="text-xs">⚡</span>
              <span className="font-mono text-xs">+1 punto extra por predicción anticipada</span>
            </div>

            <button onClick={handleSave}
              className={`px-8 py-3 font-bold rounded-full transition-all font-body ${
                saved[match.id]
                  ? 'bg-green-500 text-white'
                  : 'bg-primary-500 hover:bg-primary-600 text-white hero-glow-red'
              }`}>
              {saved[match.id] ? '✓ Predicción guardada' : 'Guardar predicción'}
            </button>
          </div>

          {/* Navegación */}
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => setIndex(i => Math.max(0, i - 1))}
              className="p-3 border border-white/10 rounded-full text-white hover:border-white/30 transition">
              <i className="ri-arrow-left-line"></i>
            </button>
            <span className="font-mono text-white/40 text-sm">{index + 1} / {upcomingMatches.length}</span>
            <button onClick={() => setIndex(i => Math.min(upcomingMatches.length - 1, i + 1))}
              className="p-3 border border-white/10 rounded-full text-white hover:border-white/30 transition">
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>

          {/* Lista de partidos */}
          <div className="mt-12">
            <h2 className="font-display text-3xl text-white mb-6">TODOS LOS <span className="text-primary-500">PARTIDOS</span></h2>
            <div className="flex flex-col gap-3">
              {matches.map(m => (
                <div key={m.id} className="flex items-center gap-4 bg-white/[0.02] border border-white/10 rounded-xl px-5 py-4">
                  <div className="flex items-center gap-3 flex-1">
                    <span>{m.homeFlag}</span>
                    <span className="font-body text-sm text-white">{m.homeTeam}</span>
                  </div>
                  {m.status === 'finished' ? (
                    <span className="font-display text-xl text-white/60">{m.homeScore} - {m.awayScore}</span>
                  ) : m.status === 'live' ? (
                    <span className="font-mono text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full animate-pulse">EN VIVO</span>
                  ) : (
                    <span className="font-mono text-xs text-white/30">{m.time}</span>
                  )}
                  <div className="flex items-center gap-3 flex-1 justify-end">
                    <span className="font-body text-sm text-white">{m.awayTeam}</span>
                    <span>{m.awayFlag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}