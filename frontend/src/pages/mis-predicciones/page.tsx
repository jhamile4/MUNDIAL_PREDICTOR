import Navbar from '../../components/feature/Navbar'
import Footer from '../../components/feature/Footer'
import { predictions } from '../../mocks/predictions'

export default function MisPredicciones() {
  const total = predictions.reduce((acc, p) => acc + (p.points || 0), 0)
  const correct = predictions.filter(p => p.status === 'correct').length

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono text-primary-500 text-xs tracking-[0.3em] uppercase mb-3">Tu historial</p>
            <h1 className="font-display text-6xl text-white">MIS <span className="text-primary-500">PREDICCIONES</span></h1>
          </div>

          {/* Stats rápidos */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { label: 'Total', value: predictions.length, color: 'text-white' },
              { label: 'Correctas', value: correct, color: 'text-green-400' },
              { label: 'Puntos', value: total, color: 'text-accent-500' },
            ].map(s => (
              <div key={s.label} className="glass-card p-5 text-center">
                <div className={`font-display text-4xl ${s.color}`}>{s.value}</div>
                <div className="text-white/40 text-xs font-mono uppercase tracking-wider mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Lista */}
          <div className="flex flex-col gap-3">
            {predictions.map(p => (
              <div key={p.id} className={`flex items-center gap-4 border rounded-xl px-5 py-4 ${
                p.status === 'correct' ? 'bg-green-500/5 border-green-500/20' :
                p.status === 'wrong' ? 'bg-primary-500/5 border-primary-500/20' :
                'bg-white/[0.02] border-white/10'
              }`}>
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-xl">{p.homeFlag}</span>
                  <span className="font-body text-sm text-white hidden md:block">{p.homeTeam}</span>
                </div>
                <div className="text-center min-w-[120px]">
                  <div className="font-display text-xl text-white">{p.predictedHome} - {p.predictedAway}</div>
                  {p.actualHome !== undefined && (
                    <div className="font-mono text-xs text-white/30 mt-1">Real: {p.actualHome} - {p.actualAway}</div>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-1 justify-end">
                  <span className="font-body text-sm text-white hidden md:block">{p.awayTeam}</span>
                  <span className="text-xl">{p.awayFlag}</span>
                </div>
                <div className={`font-display text-2xl min-w-[4rem] text-right ${
                  p.status === 'correct' ? 'text-green-400' :
                  p.status === 'wrong' ? 'text-primary-500' :
                  p.status === 'partial' ? 'text-accent-500' : 'text-white/20'
                }`}>
                  {p.status === 'pending' ? '⏳' : `+${p.points}`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}