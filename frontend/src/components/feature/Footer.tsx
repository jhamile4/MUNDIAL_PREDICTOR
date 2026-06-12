import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to="/" className="font-display text-2xl text-white">
            MUNDIAL<span className="text-primary-500">PREDICTOR</span>
          </Link>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link to="/ranking" className="hover:text-white transition-colors">Ranking</Link>
            <Link to="/predecir" className="hover:text-white transition-colors">Predecir</Link>
            <Link to="/mi-sala" className="hover:text-white transition-colors">Mi Sala</Link>
          </div>
          <p className="text-white/30 text-xs font-mono">© 2026 MundialPredictor · Proyecto educativo</p>
        </div>
      </div>
    </footer>
  )
}