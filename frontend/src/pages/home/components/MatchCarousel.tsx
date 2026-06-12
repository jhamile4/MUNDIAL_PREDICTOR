import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import type { Match } from '../../../mocks/matches'
import { matches } from '../../../mocks/matches'
import CountdownTimer from './CountdownTimer'
import ConfettiEffect from './ConfettiEffect'

const FLAG_EMOJIS: Record<string, string> = {
  MX: '🇲🇽', CA: '🇨🇦', AR: '🇦🇷', BR: '🇧🇷', ES: '🇪🇸', FR: '🇫🇷',
  DE: '🇩🇪', GB: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', PT: '🇵🇹', NL: '🇳🇱', IT: '🇮🇹',
  UY: '🇺🇾', CO: '🇨🇴', XX: '🏆',
}

const STAGES = ['Todos', 'Fase de Grupos', 'Octavos', 'Cuartos', 'Semifinal', 'Final']

export default function MatchCarousel() {
  const [filter, setFilter] = useState('Todos')
  const [activeMatch, setActiveMatch] = useState<string | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const filteredMatches = filter === 'Todos' ? matches : matches.filter(m => m.stage === filter)

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const el = scrollRef.current
        const max = el.scrollWidth - el.clientWidth
        if (el.scrollLeft >= max - 10) el.scrollTo({ left: 0, behavior: 'smooth' })
        else el.scrollBy({ left: 350, behavior: 'smooth' })
      }
    }, 4000)
    return () => clearInterval(interval)
  }, [filteredMatches.length])

    const handlePredict = () => {
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 4000)
        setTimeout(() => setActiveMatch(null), 2500)
    }

  return (
    <section id="partidos" className="relative py-20 bg-black">
      <ConfettiEffect active={showConfetti} />
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="font-mono text-primary-400 text-xs tracking-[0.3em] uppercase mb-2">Calendario</p>
            <h2 className="font-display text-5xl text-white">PRÓXIMOS <span className="text-primary-500">PARTIDOS</span></h2>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {STAGES.map(stage => (
              <button key={stage} onClick={() => setFilter(stage)}
                className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all whitespace-nowrap ${filter === stage ? 'bg-primary-500 text-white' : 'bg-white/5 text-white/40 hover:text-white border border-white/10'}`}>
                {stage}
              </button>
            ))}
            <Link to="/predecir" className="flex items-center gap-1.5 ml-1 px-4 py-1.5 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold text-xs rounded-full transition">
              Predecir <i className="ri-arrow-right-line text-sm"></i>
            </Link>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-5 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
          {filteredMatches.map(match => (
            <MatchCard key={match.id} match={match}
              isFlipped={activeMatch === match.id}
              onFlip={() => setActiveMatch(activeMatch === match.id ? null : match.id)}
              onPredict={handlePredict}
              flagEmojis={FLAG_EMOJIS}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function MatchCard({ match, isFlipped, onFlip, onPredict, flagEmojis }: {
  match: Match; isFlipped: boolean; onFlip: () => void
  onPredict: (id: string) => void
  flagEmojis: Record<string, string>
}) {
  const [homeScore, setHomeScore] = useState(0)
  const [awayScore, setAwayScore] = useState(0)
  const [justPredicted, setJustPredicted] = useState(false)

  const handlePredict = (e: React.MouseEvent) => {
    e.stopPropagation()
    setJustPredicted(true)
    onPredict(match.id)
    setTimeout(() => setJustPredicted(false), 2500)
  }

  return (
    <div
      className="flip-card flex-shrink-0 w-[320px] md:w-[380px] h-[420px] snap-center cursor-pointer"
      onMouseEnter={() => !match.locked && !justPredicted && onFlip()}
      onMouseLeave={() => !match.locked && !justPredicted && onFlip()}
    >
      <div className={`flip-card-inner ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        {/* FRONT */}
        <div className="flip-card-front p-5 flex flex-col justify-between rounded-2xl"
          style={{ background: 'linear-gradient(180deg, #003DA5 0%, #0A0A0A 100%)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-white/60 bg-white/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
              {match.stage} {match.group ? `· ${match.group}` : ''}
            </span>
            {match.status === 'live' && (
              <span className="flex items-center gap-1 text-green-400 text-xs font-body">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span> EN VIVO
              </span>
            )}
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl">{flagEmojis[match.homeFlag] || '🏳️'}</span>
              <span className="font-display text-xl text-white text-center">{match.homeTeam}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="font-display text-3xl text-white/30">VS</span>
              <CountdownTimer days={match.countdownDays} hours={match.countdownHours} size="sm" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl">{flagEmojis[match.awayFlag] || '🏳️'}</span>
              <span className="font-display text-xl text-white text-center">{match.awayTeam}</span>
            </div>
          </div>

          <div className="text-center">
            <p className="font-body text-xs text-white/50">{match.date} · {match.time}</p>
            <p className="font-body text-xs text-white/30 mt-0.5 flex items-center justify-center gap-1">
              <i className="ri-building-2-line text-[10px]"></i> {match.stadium}
            </p>
            <div className="mt-3 flex items-center justify-center gap-1.5">
              <i className="ri-copper-coin-line text-accent-500 text-xs"></i>
              <span className="font-mono text-xs text-accent-500 font-bold">+{match.pointsAtStake} pts</span>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className="flip-card-back p-5 flex flex-col items-center justify-center gap-4 rounded-2xl"
          style={{ background: 'linear-gradient(180deg, #003DA5 0%, #0A0A0A 100%)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <span className="font-display text-lg text-primary-400 tracking-wider">TU PREDICCIÓN</span>
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl">{flagEmojis[match.homeFlag] || '🏳️'}</span>
              <span className="font-display text-sm text-white">{match.homeTeam}</span>
              <div className="flex items-center gap-1">
                <button onClick={e => { e.stopPropagation(); setHomeScore(Math.max(0, homeScore - 1)) }}
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors">
                  <i className="ri-subtract-line text-sm text-white"></i>
                </button>
                <span className="font-mono text-2xl font-bold text-white w-8 text-center">{homeScore}</span>
                <button onClick={e => { e.stopPropagation(); setHomeScore(homeScore + 1) }}
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors">
                  <i className="ri-add-line text-sm text-white"></i>
                </button>
              </div>
            </div>
            <span className="font-display text-white/30 text-lg">-</span>
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl">{flagEmojis[match.awayFlag] || '🏳️'}</span>
              <span className="font-display text-sm text-white">{match.awayTeam}</span>
              <div className="flex items-center gap-1">
                <button onClick={e => { e.stopPropagation(); setAwayScore(Math.max(0, awayScore - 1)) }}
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors">
                  <i className="ri-subtract-line text-sm text-white"></i>
                </button>
                <span className="font-mono text-2xl font-bold text-white w-8 text-center">{awayScore}</span>
                <button onClick={e => { e.stopPropagation(); setAwayScore(awayScore + 1) }}
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors">
                  <i className="ri-add-line text-sm text-white"></i>
                </button>
              </div>
            </div>
          </div>
       <button onClick={handlePredict}
        className="mt-2 px-8 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold text-sm rounded-full transition hover:scale-105 shadow-[0_4px_15px_rgba(232,0,45,0.4)]">
        {justPredicted ? '✓ Predicción guardada!' : 'ENVIAR PREDICCIÓN'}
       </button>
          <div className="flex items-center gap-2 text-accent-400">
            <i className="ri-copper-coin-line text-xs"></i>
            <span className="font-mono text-xs font-bold">+{match.pointsAtStake} pts por anticipación</span>
          </div>
        </div>
      </div>
    </div>
  )
}