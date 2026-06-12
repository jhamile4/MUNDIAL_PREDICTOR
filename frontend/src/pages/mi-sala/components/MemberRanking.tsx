import type { SalaMember } from '../../../mocks/sala-members'

interface Props {
  members: SalaMember[]
}

export default function MemberRanking({ members }: Props) {
  const sorted = [...members].sort((a, b) => b.points - a.points)

  return (
    <div className="glass-card p-6">
      <h2 className="font-display text-2xl text-white mb-4">RANKING <span className="text-primary-500">DE LA SALA</span></h2>
      <div className="flex flex-col gap-3">
        {sorted.map((member, i) => (
          <div key={member.id} className={`iso-row flex items-center gap-3 rounded-xl px-4 py-3 border transition ${
            i === 0
              ? 'bg-accent-500/10 border-accent-500/30'
              : 'bg-white/[0.02] border-white/10'
          }`}>
            <span className={`font-display text-xl w-7 ${
              i === 0 ? 'text-accent-500' : i === 1 ? 'text-gray-300' : i === 2 ? 'text-orange-400' : 'text-white/30'
            }`}>
              {i === 0 ? '👑' : i + 1}
            </span>
            <span className="text-xl">{member.avatar}</span>
            <div className="flex-1">
              <div className="font-body text-sm text-white font-semibold">{member.name}</div>
              <div className="font-mono text-xs text-white/30">{member.username}</div>
            </div>
            {member.streak >= 3 && (
              <div className="flex items-center gap-1 bg-orange-500/10 rounded-full px-2 py-1">
                <span className="text-xs">🔥</span>
                <span className="font-mono text-orange-400 text-xs">×{member.streak}</span>
              </div>
            )}
            {i === sorted.length - 1 && (
              <span className="text-lg animate-skull-pulse">💀</span>
            )}
            <span className="font-display text-xl text-primary-500">{member.points}</span>
            <span className="font-mono text-xs text-white/30">pts</span>
          </div>
        ))}
      </div>
    </div>
  )
}