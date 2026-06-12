interface Props { days: number; hours: number; size?: 'sm' | 'md' }

export default function CountdownTimer({ days, hours, size = 'md' }: Props) {
  const isSmall = size === 'sm'
  return (
    <div className={`flex items-center gap-1 ${isSmall ? 'text-xs' : 'text-sm'}`}>
      <div className="flex flex-col items-center">
        <span className={`font-mono font-bold text-white ${isSmall ? 'text-sm' : 'text-lg'}`}>{days}d</span>
        <span className="font-mono text-[9px] text-white/30 uppercase">días</span>
      </div>
      <span className="text-white/30 font-mono">:</span>
      <div className="flex flex-col items-center">
        <span className={`font-mono font-bold text-white ${isSmall ? 'text-sm' : 'text-lg'}`}>{hours}h</span>
        <span className="font-mono text-[9px] text-white/30 uppercase">horas</span>
      </div>
    </div>
  )
}