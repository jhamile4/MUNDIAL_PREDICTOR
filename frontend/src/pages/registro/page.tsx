import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
const TEAMS = [
  { flag: '🇦🇷', name: 'Argentina', code: 'AR' },
  { flag: '🇧🇷', name: 'Brasil', code: 'BR' },
  { flag: '🇪🇸', name: 'España', code: 'ES' },
  { flag: '🇫🇷', name: 'Francia', code: 'FR' },
  { flag: '🇩🇪', name: 'Alemania', code: 'DE' },
  { flag: '🇵🇹', name: 'Portugal', code: 'PT' },
  { flag: '🇵🇪', name: 'Perú', code: 'PE' },
  { flag: '🇲🇽', name: 'México', code: 'MX' },
  { flag: '🇺🇾', name: 'Uruguay', code: 'UY' },
  { flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', name: 'Inglaterra', code: 'GB' },
]

export default function Registro() {
  const [form, setForm] = useState({ name: '', email: '', password: '', username: '' })
  const [selectedTeam, setSelectedTeam] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password || !form.username) {
      setError('Completa todos los campos'); return
    }
    if (!selectedTeam) { setError('Elige tu equipo favorito'); return }
    setLoading(true)
    setError('')
    try {
      const data = await registerUser({
        ...form,
        favoriteTeam: selectedTeam,
        avatar: selectedAvatar,
      })
      if (data.error) { setError(data.error); return }
      login(data.token, data.user)
      navigate('/')
    } catch {
      setError('Error al conectar con el servidor')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="font-display text-3xl text-white">
            MUNDIAL<span className="text-primary-500">PREDICTOR</span>
          </Link>
          <p className="text-white/40 mt-2 font-body text-sm">Crea tu cuenta gratis</p>
        </div>

        <div className="glass-card p-8 space-y-4">
          <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-100 transition font-body">
            <i className="ri-google-fill text-xl"></i>
            Continuar con Google
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-white/10"></div>
            <span className="text-white/30 text-xs font-mono">o</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

          {error && (
            <div className="px-4 py-3 bg-primary-500/10 border border-primary-500/20 rounded-xl text-primary-400 text-sm font-body">
              {error}
            </div>
          )}

          <input placeholder="Tu nombre completo" value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-primary-500/50 transition font-body text-sm" />
          <input placeholder="Apodo / username" value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-primary-500/50 transition font-body text-sm" />
          <input type="email" placeholder="Correo electrónico" value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-primary-500/50 transition font-body text-sm" />
          <input type="password" placeholder="Contraseña" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-primary-500/50 transition font-body text-sm" />

          <div>
            <p className="text-white/50 text-xs font-mono mb-3 uppercase tracking-wider">Elige tu equipo favorito</p>
            <div className="grid grid-cols-5 gap-2">
              {TEAMS.map(team => (
                <button key={team.code}
                  onClick={() => { setSelectedTeam(team.name); setSelectedAvatar(team.flag) }}
                  className={`p-2 rounded-xl text-2xl transition border ${
                    selectedTeam === team.name
                      ? 'border-primary-500 bg-primary-500/20'
                      : 'border-white/10 bg-white/5 hover:border-white/30'
                  }`} title={team.name}>
                  {team.flag}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleRegister} disabled={loading}
            className="w-full py-3 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white font-bold rounded-xl transition font-body">
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>

          <p className="text-center text-white/40 text-sm font-body">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 transition">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}