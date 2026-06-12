import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-white">
      <h1 className="font-display text-9xl text-primary-500">404</h1>
      <p className="text-xl mt-4 text-white/40 font-body">Página no encontrada</p>
      <Link to="/" className="mt-6 px-6 py-3 bg-primary-500 rounded-full hover:bg-primary-600 transition font-bold">
        Volver al inicio
      </Link>
    </div>
  )
}