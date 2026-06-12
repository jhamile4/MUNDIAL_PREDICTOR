import Navbar from '../../components/feature/Navbar'
import Footer from '../../components/feature/Footer'
import { rankings } from '../../mocks/rankings'

export default function Ranking() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono text-primary-500 text-xs tracking-[0.3em] uppercase mb-3">Tabla de líderes</p>
            <h1 className="font-display text-6xl text-white">RANKING <span className="text-primary-500">GLOBAL</span></h1>
          </div>

          {/* Podio top 3 */}
          <div className="flex items-end justify-center gap-4 mb-12">
            {[rankings[1], rankings[0], rankings[2]].map((player, i) => {
              const heights = ['h-28', 'h-36', 'h-24']
              const medals = ['🥈', '🥇', '🥉']
              const positions = [2, 1, 3]
              return (
                <div key={player.id} className="flex flex-col items-center gap-2">
                  <span className="text-3xl">{player.avatar}</span>
                  <span className="font-body text-sm text-white font-semibold">{player.name.split(' ')[0]}</span>
                  <span className="font-display text-xl text-primary-500">{player.points}pts</span>
                  <div className={`w-20 ${heights[i]} bg-white/5 border border-white/10 rounded-t-xl flex items-center justify-center`}>
                    <span className="text-2xl">{medals[i]}</span>
                  </div>
                  <span className="font-display text-lg text-white/50">{positions[i]}</span>
                </div>
              )
            })}
          </div>

          {/* Lista completa */}
          <div className="flex flex-col gap-3">
            {rankings.map((player, i) => (
              <div key={player.id} className="iso-row flex items-center gap-4 bg-white/[0.02] border border-white/10 rounded-xl px-5 py-4 text-white">
                <span className={`font-display text-2xl w-8 ${i === 0 ? 'text-accent-500' : i === 1 ? 'text-gray-300' : i === 2 ? 'text-orange-400' : 'text-white/30'}`}>
                  {i + 1}
                </span>
                <span className="text-2xl">{player.avatar}</span>
                <div className="flex-1">
                  <div className="font-semibold text-sm font-body">{player.name}</div>
                  <div className="text-white/30 text-xs font-mono">{player.username}</div>
                </div>
                <div className="hidden md:flex items-center gap-4 text-xs text-white/40 font-mono">
                  <span>{player.predictions} pred.</span>
                  <span>{player.correct} ✓</span>
                  <span>{Math.round((player.correct / player.predictions) * 100)}%</span>
                </div>
                {player.streak >= 3 && (
                  <div className="flex items-center gap-1 bg-orange-500/10 rounded-full px-2 py-1">
                    <span className="text-xs">🔥</span>
                    <span className="font-mono text-orange-400 text-xs">×{player.streak}</span>
                  </div>
                )}
                <span className="font-display text-2xl text-primary-500">{player.points}</span>
                <span className="text-white/30 text-xs font-mono">pts</span>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}