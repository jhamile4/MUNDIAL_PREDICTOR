import { useState } from 'react'

interface Props {
  name: string
  code: string
  members: number
  maxMembers: number
}

export default function SalaHeader({ name, code, members, maxMembers }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="glass-card p-6 mb-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-primary-500 text-xs tracking-[0.3em] uppercase mb-1">Tu sala</p>
          <h1 className="font-display text-4xl text-white">{name}</h1>
          <p className="font-mono text-white/40 text-sm mt-1">{members}/{maxMembers} participantes</p>
        </div>
        <button onClick={handleCopy}
          className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition font-body ${
            copied
              ? 'border-green-500/30 bg-green-500/10 text-green-400'
              : 'border-white/10 bg-white/5 text-white/60 hover:border-white/30 hover:text-white'
          }`}>
          <span className="font-display text-2xl tracking-widest text-white">{code}</span>
          <i className={`ri-${copied ? 'check' : 'file-copy'}-line text-lg`}></i>
          <span className="text-xs">{copied ? '¡Copiado!' : 'Copiar'}</span>
        </button>
      </div>
    </div>
  )
}