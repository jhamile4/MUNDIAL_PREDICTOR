import Navbar from '../../components/feature/Navbar'
import Footer from '../../components/feature/Footer'
import { profile } from '../../mocks/profile'
import { predictions } from '../../mocks/predictions'

export default function Perfil() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">

          {/* Header perfil */}
          <div className="glass-card p-8 mb-6 text-center">
            <div className="text-6xl mb-4">{profile.avatar}</div>
            <h1 className="font-display text-4xl text-white">{profile.name}</h1>
            <p className="font-mono text-white/40 text-sm">{profile.username}</p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="text-sm">{profile.avatar}</span>
              <span className="font-body text-sm text-white/60">{profile.team}</span>
            </div>
            {profile.streak >= 3 && (
              <div className="inline-flex items-center gap-2 mt-4 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2">
                <span>🔥</span>
                <span className="font-mono text-orange-400 text-sm">Racha de {profile.streak} aciertos</span>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Puntos', value: profile.points, icon: '⚡', color: 'text-accent-500' },
              { label: 'Predicciones', value: profile.predictions, icon: '📊', color: 'text-white' },
              { label: 'Aciertos', value: profile.correct, icon: '✓', color: 'text-green-400' },
              { label: 'Precisión', value: `${profile.accuracy}%`, icon: '🎯', color: 'text-primary-500' },
            ].map(stat => (
              <div key={stat.label} className="glass-card p-5 text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className={`font-display text-3xl ${stat.color}`}>{stat.value}</div>
                <div className="text-white/40 text-xs font-mono uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Insignias */}
          <div className="glass-card p-6 mb-6">
            <h2 className="font-display text-2xl text-white mb-4">INSIGNIAS</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {profile.badges.map(badge => (
                <div key={badge.id} className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition ${
                  badge.unlocked
                    ? 'border-accent-500/30 bg-accent-500/10'
                    : 'border-white/5 bg-white/[0.02] opacity-40'
                }`}>
                  <span className="text-2xl">{badge.icon}</span>
                  <span className="font-mono text-[10px] text-white/60 text-center leading-tight">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Historial */}
          <div className="glass-card p-6">
            <h2 className="font-display text-2xl text-white mb-4">HISTORIAL</h2>
            <div className="flex flex-col gap-3">
              {predictions.map(p => (
                <div key={p.id} className="flex items-center gap-4 bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-2 flex-1">
                    <span>{p.homeFlag}</span>
                    <span className="font-body text-xs text-white">{p.homeTeam}</span>
                  </div>
                  <div className="text-center">
                    <div className="font-display text-lg text-white">{p.predictedHome} - {p.predictedAway}</div>
                    {p.actualHome !== undefined && (
                      <div className="font-mono text-xs text-white/30">{p.actualHome} - {p.actualAway} real</div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-1 justify-end">
                    <span className="font-body text-xs text-white">{p.awayTeam}</span>
                    <span>{p.awayFlag}</span>
                  </div>
                  <div className={`font-display text-lg min-w-[3rem] text-right ${
                    p.status === 'correct' ? 'text-green-400' :
                    p.status === 'partial' ? 'text-accent-500' :
                    p.status === 'wrong' ? 'text-primary-500' : 'text-white/30'
                  }`}>
                    {p.status === 'pending' ? '—' : `+${p.points}`}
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