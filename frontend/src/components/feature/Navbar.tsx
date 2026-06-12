import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const NAV_ITEMS = [
  { label: 'Partidos', href: '#partidos' },
  { label: 'Ranking', href: '#ranking' },
  { label: 'Salas', href: '#salas' },
  { label: 'Estadísticas', href: '#estadisticas' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setMobileOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled || !isHome
        ? 'bg-black/95 backdrop-blur-xl border-b border-white/5'
        : 'bg-gradient-to-b from-black/70 via-black/40 to-transparent'
    }`}>
      <div className="flex items-center justify-between px-6 md:px-10 h-16">

        {/* Logo */}
        <Link to="/" className="font-display text-2xl md:text-3xl text-white tracking-wider">
          MUNDIAL<span className="text-primary-500">PREDICTOR</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <a key={item.href} href={item.href}
              className="nav-link text-sm font-medium text-white/50 hover:text-white tracking-wide transition-colors duration-200">
              {item.label}
            </a>
          ))}
        </div>

        {/* Sin login */}
        {!user && (
          <div className="hidden md:flex items-center gap-3">
            <Link to="/registro"
              className="px-4 py-2 border border-white/20 hover:border-white/40 text-white/70 hover:text-white text-sm font-body rounded-full transition-all">
              Registrarse
            </Link>
            <Link to="/login"
              className="flex items-center gap-2 px-4 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-gray-100 transition-all">
              <i className="ri-google-fill text-base"></i>
              Iniciar Sesión
            </Link>
          </div>
        )}

        {/* Con login */}
        {user && (
          <div className="hidden md:flex items-center gap-3">
            <Link to="/predecir"
              className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1.5 border border-white/10 hover:border-white/20 transition-colors">
              <i className="ri-football-line text-white/50 text-sm"></i>
              <span className="font-body text-white/50 text-sm">Predecir</span>
            </Link>
            <Link to="/mi-sala"
              className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1.5 border border-white/10 hover:border-white/20 transition-colors">
              <i className="ri-team-line text-accent-400 text-sm"></i>
              <span className="font-body text-accent-400 font-bold text-sm">Mi Sala</span>
            </Link>
            {user.streak >= 3 && (
              <div className="flex items-center gap-1.5 bg-orange-500/10 rounded-full px-3 py-1.5 border border-orange-500/20">
                <span className="text-sm">🔥</span>
                <span className="font-mono text-orange-400 font-bold text-sm">×{user.streak}</span>
              </div>
            )}
            <div className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1.5 border border-white/10">
              <i className="ri-trophy-line text-accent-400 text-sm"></i>
              <span className="font-mono text-accent-400 font-bold text-sm">{user.total_points}</span>
            </div>
            <div className="relative group">
              <button className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center hover:scale-110 transition-transform">
                <span className="text-sm">{user.avatar}</span>
              </button>
              {/* Dropdown */}
              <div className="absolute right-0 top-12 w-48 bg-black/95 border border-white/10 rounded-xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-xl">
                <Link to="/perfil" className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition text-sm font-body">
                  <i className="ri-user-line text-sm"></i>
                  {user.name}
                </Link>
                <Link to="/mis-predicciones" className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition text-sm font-body">
                  <i className="ri-history-line text-sm"></i>
                  Mis predicciones
                </Link>
                <div className="h-px bg-white/5 my-1"></div>
                <button onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-primary-400 hover:bg-primary-500/10 transition text-sm font-body">
                  <i className="ri-logout-box-line text-sm"></i>
                  Cerrar sesión
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile button */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          <i className={`ri-${mobileOpen ? 'close' : 'menu'}-line text-xl`}></i>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur border-t border-white/5 px-6 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map(item => (
            <a key={item.href} href={item.href}
              className="text-sm text-white/50 hover:text-white transition-colors py-1"
              onClick={() => setMobileOpen(false)}>
              {item.label}
            </a>
          ))}
          <div className="h-px bg-white/5 my-1"></div>
          {!user ? (
            <>
              <Link to="/registro" className="py-2 text-sm text-white/50 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
                Registrarse
              </Link>
              <Link to="/login"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white text-black text-sm font-bold rounded-full"
                onClick={() => setMobileOpen(false)}>
                <i className="ri-google-fill"></i> Iniciar Sesión
              </Link>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 py-2 border-b border-white/5 mb-1">
                <span className="text-xl">{user.avatar}</span>
                <div>
                  <div className="font-body text-sm text-white font-semibold">{user.name}</div>
                  <div className="font-mono text-xs text-accent-400">{user.total_points} pts</div>
                </div>
              </div>
              <Link to="/predecir" className="text-sm text-white/50 hover:text-white py-1" onClick={() => setMobileOpen(false)}>Predecir</Link>
              <Link to="/mi-sala" className="text-sm text-accent-400 py-1" onClick={() => setMobileOpen(false)}>Mi Sala</Link>
              <Link to="/perfil" className="text-sm text-white/50 hover:text-white py-1" onClick={() => setMobileOpen(false)}>Perfil</Link>
              <Link to="/mis-predicciones" className="text-sm text-white/50 hover:text-white py-1" onClick={() => setMobileOpen(false)}>Mis Predicciones</Link>
              <button onClick={handleLogout}
                className="mt-1 py-2 text-sm text-primary-400 text-left">
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  )
}