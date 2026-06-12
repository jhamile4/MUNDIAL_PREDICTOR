import { useState } from 'react'
import Navbar from '../../components/feature/Navbar'
import Footer from '../../components/feature/Footer'

export default function CrearSala() {
  const [name, setName] = useState('')
  const [max, setMax] = useState(10)
  const [created, setCreated] = useState<{ code: string } | null>(null)

  const handleCreate = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase()
    setCreated({ code })
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(created?.code || '')
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-6">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono text-primary-500 text-xs tracking-[0.3em] uppercase mb-3">Nueva sala</p>
            <h1 className="font-display text-6xl text-white">CREAR <span className="text-primary-500">SALA</span></h1>
          </div>

          {!created ? (
            <div className="glass-card p-8 space-y-5">
              <div>
                <label className="font-mono text-xs text-white/40 uppercase tracking-wider block mb-2">Nombre de la sala</label>
                <input value={name} onChange={e => setName(e.target.value)}
                  placeholder="Ej: Los Cracks del Barrio"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 outline-none focus:border-primary-500/50 transition font-body" />
              </div>
              <div>
                <label className="font-mono text-xs text-white/40 uppercase tracking-wider block mb-2">Máximo de participantes</label>
                <div className="flex items-center gap-3">
                  {[5, 10, 15, 20].map(n => (
                    <button key={n} onClick={() => setMax(n)}
                      className={`flex-1 py-3 rounded-xl font-display text-xl transition ${
                        max === n ? 'bg-primary-500 text-white' : 'bg-white/5 border border-white/10 text-white/60 hover:border-white/30'
                      }`}>
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={handleCreate} disabled={!name.trim()}
                className="w-full py-4 bg-primary-500 hover:bg-primary-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold rounded-xl transition hero-glow-red font-body">
                CREAR SALA
              </button>
            </div>
          ) : (
            <div className="glass-card p-8 text-center space-y-6">
              <div className="text-5xl">🎉</div>
              <div>
                <h2 className="font-display text-3xl text-white mb-2">¡Sala creada!</h2>
                <p className="text-white/40 font-body text-sm">Comparte este código con tus amigos</p>
              </div>
              <div className="bg-black border border-white/10 rounded-2xl p-6">
                <div className="font-display text-5xl text-primary-500 tracking-widest mb-2">{created.code}</div>
                <p className="font-mono text-xs text-white/30">Código de invitación</p>
              </div>
              <button onClick={handleCopy}
                className="w-full py-3 border border-white/10 hover:border-white/30 text-white/60 hover:text-white rounded-xl transition font-body flex items-center justify-center gap-2">
                <i className="ri-file-copy-line"></i>
                Copiar código
              </button>
              <a href="/mi-sala" className="block w-full py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition font-body">
                IR A MI SALA →
              </a>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}