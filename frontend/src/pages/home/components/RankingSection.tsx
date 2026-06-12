import { rankings } from '../../../mocks/rankings'

export default function RankingSection() {
  return (
    <section className="bg-[#0A0A0A] py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-mono text-primary-500 text-xs tracking-[0.3em] uppercase mb-3">Tabla de líderes</p>
          <h2 className="font-display text-5xl text-white">RANKING <span className="text-primary-500">GLOBAL</span></h2>
        </div>
        <div className="flex flex-col gap-3">
          {rankings.slice(0, 5).map((player, i) => (
            <div key={player.id} className="iso-row flex items-center gap-4 bg-white/[0.02] border border-white/10 rounded-xl px-5 py-4 text-white">
              <span className={`font-display text-2xl w-8 ${i === 0 ? 'text-accent-500' : i === 1 ? 'text-gray-300' : i === 2 ? 'text-orange-400' : 'text-white/30'}`}>
                {i + 1}
              </span>
              <span className="text-2xl">{player.avatar}</span>
              <div className="flex-1">
                <div className="font-semibold text-sm font-body">{player.name}</div>
                <div className="text-white/30 text-xs font-mono">{player.username}</div>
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
        <div className="text-center mt-8">
          <a href="/ranking" className="px-6 py-3 border border-white/10 hover:border-white/30 text-white/60 hover:text-white rounded-full transition font-body text-sm">
            Ver ranking completo →
          </a>
        </div>
      </div>
    </section>
  )
}